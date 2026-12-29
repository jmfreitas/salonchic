// Service worker do Salon Chic: funciona sem internet e atualiza-se sozinho.
//
// Como se atualiza (não há número de versão para mudar):
//  1. A app abre sempre a partir da cópia guardada, por isso abre logo, mesmo sem rede.
//  2. A seguir, a página pede para verificar: os ficheiros de CODIGO são comparados com os do site.
//  3. Se algum mudou, a cópia é trocada toda de uma vez e as páginas abertas são avisadas (js/pwa.js).
// As imagens mostram-se da cópia e são renovadas por trás.
//
// Se juntares um ficheiro .js ou .css à app, acrescenta-o a CODIGO.
const CODIGO = ['./', 'css/estilo.css', 'js/dados.js', 'js/extras.js', 'js/app.js', 'js/pwa.js', 'manifest.webmanifest'];
const FIXOS = ['fontes/abril-fatface.woff2', 'fontes/figtree.woff2', 'img/icone-192.png'];
const CACHE_CODIGO = 'salon-chic-codigo', CACHE_MEDIA = 'salon-chic-media';

const abs = u => new URL(u, self.registration.scope).href;
const busca = u => fetch(abs(u), { cache: 'no-cache' }).then(r => { if (!r.ok || r.redirected) throw new Error(u + ' ' + r.status); return r; });

// O GitHub Pages diz ao browser que cada ficheiro vale 10 minutos; sem isto, uma página
// recarregada podia usar o código antigo que ainda tinha em memória.
async function semValidade(r) {
  const h = new Headers(r.headers); h.set('Cache-Control', 'no-store');
  return new Response(await r.blob(), { status: r.status, headers: h });
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const codigo = await Promise.all(CODIGO.map(busca));
    const c = await caches.open(CACHE_CODIGO);
    await Promise.all(CODIGO.map(async (u, i) => c.put(abs(u), await semValidade(codigo[i]))));
    await guarda(FIXOS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const n of await caches.keys()) if (n.startsWith('salon-chic-') && n !== CACHE_CODIGO && n !== CACHE_MEDIA) await caches.delete(n);
    await self.clients.claim();
  })());
});

// Guarda o que ainda falta, poucos de cada vez; uma falha não estraga o resto.
async function guarda(urls) {
  const c = await caches.open(CACHE_MEDIA), fila = [...urls];
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let u; (u = fila.shift());) {
      try { if (!await c.match(abs(u))) await c.put(abs(u), await busca(u)); } catch (e) {}
    }
  }));
}

let aVerificar = null;
function verifica() { return aVerificar ||= compara().finally(() => { aVerificar = null; }); }
async function compara() {
  const c = await caches.open(CACHE_CODIGO);
  let novos;
  try { novos = await Promise.all(CODIGO.map(busca)); } catch (e) { return; } // sem rede: fica como está
  const mudou = await Promise.all(CODIGO.map(async (u, i) => {
    const velho = await c.match(abs(u));
    return !velho || await velho.text() !== await novos[i].clone().text();
  }));
  if (!mudou.includes(true)) return;
  const copias = await Promise.all(novos.map(semValidade));
  await Promise.all(copias.map((n, i) => c.put(abs(CODIGO[i]), n)));
  for (const p of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) p.postMessage({ tipo: 'nova-versao' });
}

self.addEventListener('message', e => {
  if (e.data?.tipo === 'verificar') e.waitUntil(verifica());
  if (e.data?.tipo === 'guardar') e.waitUntil(guarda(e.data.urls));
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  const limpo = u.origin + u.pathname, raiz = abs('./');
  const pagina = limpo === raiz || limpo === abs('index.html');
  if (pagina || CODIGO.some(x => abs(x) === limpo)) {
    e.respondWith((async () => (await (await caches.open(CACHE_CODIGO)).match(pagina ? raiz : limpo)) || fetch(r))());
    return;
  }
  if (!/\.(webp|png|woff2)$/.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE_MEDIA), velho = await c.match(limpo);
    const rede = busca(limpo).then(async n => { await c.put(limpo, n.clone()); return n; });
    if (!velho) return rede;
    e.waitUntil(rede.catch(() => {}));
    return velho;
  })());
});
