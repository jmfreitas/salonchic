// Instalação no aparelho e atualização automática (ver sw.js).
{
const $ = i => document.getElementById(i);
const ler = (s, k) => { try { return s.getItem(k); } catch (e) { return null; } };
const por = (s, k, v) => { try { s.setItem(k, v); } catch (e) {} };
const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function aviso(texto, botao, aoTocar, aoFechar) {
  $('avisoTexto').textContent = texto;
  $('avisoBotao').textContent = botao || '';
  $('avisoBotao').hidden = !botao;
  $('avisoBotao').onclick = aoTocar || null;
  $('avisoFechar').onclick = () => { $('aviso').hidden = true; aoFechar?.(); };
  $('aviso').hidden = false;
}

// ---------- Atualização ----------
let pronta = false;
const ocupada = () => !!document.querySelector('dialog[open]');
function recarrega() {
  por(sessionStorage, 'salon-chic-pagina', $('rev').scrollLeft);
  por(sessionStorage, 'salon-chic-recarga', Date.now());
  location.reload();
}
// Só recarrega sozinha quando ninguém está a meio de um pedido, e no máximo uma vez por minuto.
function tenta() {
  if (!pronta) return;
  const haPouco = Date.now() - (+ler(sessionStorage, 'salon-chic-recarga') || 0) < 60000;
  if (!ocupada() && !haPouco) recarrega();
  else aviso('Há uma versão nova do salão.', 'Atualizar', recarrega);
}
const pagina = ler(sessionStorage, 'salon-chic-pagina');
if (pagina !== null) {
  try { sessionStorage.removeItem('salon-chic-pagina'); } catch (e) {}
  $('rev').scrollTo({ left: +pagina, behavior: 'instant' });
}

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const sw = navigator.serviceWorker;
  sw.addEventListener('message', e => { if (e.data?.tipo === 'nova-versao') { pronta = true; tenta(); } });
  document.addEventListener('close', () => setTimeout(tenta, 50), true); // uma janela fechou
  let ultima = 0;
  const verifica = async () => {
    if (!navigator.onLine || Date.now() - ultima < 60000) return;
    ultima = Date.now();
    const reg = await sw.ready;
    reg.update().catch(() => {});
    reg.active.postMessage({ tipo: 'verificar' });
  };
  addEventListener('load', async () => {
    try {
      await sw.register('sw.js', { updateViaCache: 'none' });
      const reg = await sw.ready;
      const urls = Object.entries(CATALOGO).flatMap(([a, ls]) => ls.flatMap(l => ['1', '2', '3', ...(l.passo4 ? ['4'] : []), 'final'].map(p => `img/${a}/${l.id}-${p}.webp`)));
      reg.active.postMessage({ tipo: 'guardar', urls });
      verifica();
    } catch (e) { console.warn('Modo sem internet indisponível:', e); }
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') verifica(); });
  addEventListener('online', verifica);
  setInterval(verifica, 30 * 60000);
}

// ---------- Ecrã sempre ligado (só na app instalada) ----------
if (instalada && 'wakeLock' in navigator) {
  let trinco = null, aPedir = false;
  const ligaEcra = async () => {
    if (aPedir || (trinco && !trinco.released) || document.visibilityState !== 'visible') return;
    aPedir = true;
    try { trinco = await navigator.wakeLock.request('screen'); } catch (e) {} // recusado (p. ex. pouca bateria): tenta no próximo toque
    aPedir = false;
  };
  ligaEcra();
  // O sistema solta o pedido sempre que a app sai do ecrã, por isso volta a pedir-se.
  document.addEventListener('visibilitychange', ligaEcra);
  document.addEventListener('click', ligaEcra);
}

// ---------- Instalação ----------
const recusou = () => ler(localStorage, 'salon-chic-instalar') === 'nao';
const recusa = () => por(localStorage, 'salon-chic-instalar', 'nao');
addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  if (instalada || recusou()) return;
  aviso('Põe o Salon Chic no teu ecrã principal.', 'Instalar', async () => { $('aviso').hidden = true; await e.prompt(); }, recusa);
});
addEventListener('appinstalled', () => { $('aviso').hidden = true; });
const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if (iOS && !instalada && !recusou()) aviso('Para instalar: toca em Partilhar e depois em "Adicionar ao ecrã principal".', '', null, recusa);
}
