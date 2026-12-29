// Salon Chic: revista, pedido, passo a passo, talão e caixa.
{
const $ = i => document.getElementById(i);
const CHAVE = 'salon-chic', NOME = 'Salon Chic';
const AREAS = {
  cabelo: { plural: 'penteados', capa: 'coroa-de-trancas', cor: '#FF8FBC', fazer: 'Fazer o penteado', juntar: 'Juntar um penteado',
    aviso: 'nada de secador, alisador ou ferro ligados, porque o cabelo sintético derrete. Elásticos, ganchos e flores ficam longe de crianças com menos de 3 anos.' },
  maquilhagem: { plural: 'maquilhagens', capa: 'borboleta', cor: '#CDB9F5', fazer: 'Fazer a maquilhagem', juntar: 'Juntar maquilhagem',
    aviso: 'estes passos são para a boneca. Testa primeiro num cantinho, porque há maquilhagem que mancha o plástico. Na pele de uma criança, só maquilhagem própria para crianças, com um adulto por perto e longe dos olhos.' }
};
const NOMES_AREA = Object.keys(AREAS);

// ---------- Estado guardado neste navegador ----------
let S = { nome: NOME, precos: {}, caixa: 0, contas: [], area: 'cabelo', pedido: null };
try { const g = JSON.parse(localStorage.getItem(CHAVE)); if (g && typeof g === 'object') S = { ...S, ...g }; } catch (e) {}
if (!AREAS[S.area]) S.area = 'cabelo';
const grava = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} };
let doTalao = false; // o passo a passo foi aberto a partir do talão?

// ---------- Ajudas ----------
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const look = (area, id) => CATALOGO[area].find(l => l.id === id);
const preco = x => S.precos[x.id] ?? x.preco;
const br = '<svg class="br" aria-hidden="true"><use href="#br"/></svg>';
const din = v => `<span class="pr">${v}${br}</span>`;
const fala = v => v + (v === 1 ? ' brilho' : ' brilhos');
const ic = e => `<svg class="ic" viewBox="0 0 40 40" aria-hidden="true">${e.ic}</svg>`;
const url = (area, id, parte) => `background-image:url('img/${area}/${id}-${parte}.webp')`;
const extrasDe = areas => EXTRAS.filter(e => e.areas.some(a => areas.includes(a)));
const areasDoPedido = p => NOMES_AREA.filter(a => p[a]);
const linhas = p => p.linhas || [
  ...areasDoPedido(p).map(a => look(a, p[a])),
  ...extrasDe(areasDoPedido(p)).filter(e => p.extras.includes(e.id))
].map(x => [x.nome, preco(x)]);
const total = p => linhas(p).reduce((s, l) => s + l[1], 0);
const fechar = '<div class="tp"><button class="x" data-a="fecha" aria-label="Fechar"><svg viewBox="0 0 20 20"><path d="M3 3l14 14M17 3L3 17"/></svg></button></div>';

// ---------- Revista ----------
const rev = $('rev');
function revista(manter) {
  const x = manter ? rev.scrollLeft : 0, a = S.area, A = AREAS[a], ls = CATALOGO[a];
  rev.className = a === 'maquilhagem' ? 'mq' : '';
  rev.innerHTML = `<section class="pg capa" style="background:${A.cor}"><h1>${esc(S.nome)}</h1><span class="im" style="${url(a, A.capa, 'final')}" role="img" aria-label="${look(a, A.capa).nome}"></span><div class="chama"><p>${ls.length} ${A.plural} para escolheres</p><button class="b" data-a="vai" data-p="1">Abrir a revista</button></div></section>
<section class="pg indice"><h2>Índice e preços</h2><ul>${ls.map((l, i) => `<li><button data-a="vai" data-p="${i + 2}"><span>${l.nome}</span><span class="nv">${l.nivel}</span>${din(preco(l))}</button></li>`).join('')}</ul></section>
${ls.map(l => `<section class="pg look" style="background:${l.cor}"><header><h2>${l.nome}</h2><div class="selo" role="img" aria-label="${fala(preco(l))}"><b>${preco(l)}</b>${preco(l) === 1 ? 'brilho' : 'brilhos'}</div><p>${l.frase}</p></header><span class="im" style="${url(a, l.id, 'final')}" role="img" aria-label="${l.nome}"></span><footer><button class="b" data-a="quero" data-area="${a}" data-id="${l.id}">Quero este</button><button class="b cl" data-a="como" data-area="${a}" data-id="${l.id}">Como se faz</button></footer></section>`).join('')}
<section class="pg ex"><h2>Extras</h2><ul>${extrasDe([a]).map(e => `<li>${ic(e)}<div>${e.nome}<small>${e.nota}</small></div>${din(preco(e))}</li>`).join('')}</ul></section>`;
  rev.style.scrollBehavior = 'auto'; rev.scrollLeft = x; rev.style.scrollBehavior = '';
  document.querySelectorAll('#abas button').forEach(b => b.setAttribute('aria-pressed', b.dataset.area === a));
  barra();
}
const largura = () => rev.children[0].getBoundingClientRect().width || 1;
const pagina = () => Math.round(rev.scrollLeft / largura());
const passo = () => rev.clientWidth / largura() > 1.5 ? 2 : 1;
function vai(p) {
  const f = rev.children[Math.max(0, Math.min(p, rev.children.length - 1))];
  rev.scrollTo({ left: f.offsetLeft - rev.children[0].offsetLeft });
}
function mudaArea(a, p = 0) { S.area = a; grava(); revista(); if (p) vai(p); }
function barra() {
  $('ant').disabled = rev.scrollLeft < 4;
  $('seg').disabled = rev.scrollLeft + rev.clientWidth > rev.scrollWidth - 4;
  $('irMarca').hidden = !S.pedido;
  $('irCaixa').innerHTML = 'Caixa ' + din(S.caixa);
}

// ---------- Janelas ----------
function abre(id, html) {
  document.querySelectorAll('dialog[open]').forEach(d => { if (d.id !== id) d.close(); });
  const d = $(id); d.innerHTML = fechar + html;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
function como(area, id) {
  const l = look(area, id), antes = l.antes && look(area, l.antes);
  abre('como', `<div class="cab" style="background:${l.cor}"><h2 id="comoT">${l.nome}</h2><p>Nível ${l.nivel}. Precisas de ${l.precisa}.${antes ? ` Treina primeiro: ${antes.nome}.` : ''}</p></div>
<div class="cp"><ol class="ps">${l.passos.map((p, i) => `<li><span class="im" style="background-color:${l.cor};${url(area, id, i === 3 && !l.passo4 ? 'final' : i + 1)}"></span><p><b>${i + 1}</b>${p}</p></li>`).join('')}</ol>
<p class="av"><strong>Dica:</strong> ${l.dica}</p><p class="av"><strong>Atenção:</strong> ${AREAS[area].aviso}</p></div>
<div class="fim">${doTalao ? '<button class="b" data-a="talao">Já está! Ver a conta</button>' : `<button class="b" data-a="quero" data-area="${area}" data-id="${id}">Quero este, ${din(preco(l))}</button>`}</div>`);
}
function quero(area, id) {
  if (!S.pedido || S.pedido.pago) S.pedido = { cabelo: '', maquilhagem: '', extras: [], cliente: '' };
  S.pedido[area] = id; S.pedido.confirmado = false;
  grava(); barra(); pedido();
}
function pedido() {
  const p = S.pedido, as = areasDoPedido(p), faltam = NOMES_AREA.filter(a => !p[a]);
  abre('pedido', `<div class="cab" style="background:${look(as[0], p[as[0]]).cor}"><h2 id="pedidoT">O teu pedido</h2></div><div class="cp">
${as.map(a => { const l = look(a, p[a]); return `<div class="pd"><span class="im" style="background-color:${l.cor};${url(a, l.id, 'final')}"></span><div>${l.nome}<small>${din(preco(l))}</small></div><button class="li" data-a="trocar" data-area="${a}" aria-label="Trocar ${l.nome}">Trocar</button>${as.length > 1 ? `<button class="li" data-a="tirar" data-area="${a}" aria-label="Tirar ${l.nome}">Tirar</button>` : ''}</div>`; }).join('')}
${faltam.map(a => `<button class="mais" data-a="trocar" data-area="${a}">${AREAS[a].juntar}</button>`).join('')}
<h3>Queres mais alguma coisa?</h3><div class="op">${extrasDe(as).map(e => `<label>${ic(e)}<div>${e.nome}<small>${e.nota}</small></div>${din(preco(e))}<input type="checkbox" id="x-${e.id}" data-x="${e.id}" ${p.extras.includes(e.id) ? 'checked' : ''}></label>`).join('')}</div>
<h3><label for="cliente">Nome da cliente</label></h3><input class="tx" id="cliente" maxlength="24" autocomplete="off" value="${esc(p.cliente)}"></div>
<div class="fim"><div class="tot" aria-live="polite"><small>Total</small><span id="tot">${din(total(p))}</span></div><button class="b" data-a="confirmar">Confirmar</button></div>`);
}
function talao() {
  const p = S.pedido, t = total(p), pago = p.pago;
  doTalao = false;
  abre('talao', `<div class="papel"><h2 id="talaoT">${esc(S.nome)}</h2><p>${p.cliente ? 'Cliente: ' + esc(p.cliente) : 'Conta da cliente'}</p>${linhas(p).map(l => `<div class="ln"><span>${esc(l[0])}</span>${din(l[1])}</div>`).join('')}<div class="ln t"><span>Total</span>${din(t)}</div>${pago ? '<div class="pago">Pago</div>' : ''}<p style="margin:${pago ? '92px' : '16px'} 0 0">${pago ? 'Obrigada e até à próxima!' : 'Paga no fim, quando estiver tudo pronto.'}</p></div>
<div class="ac">${pago ? '<button class="b" data-a="nova">Próxima cliente</button>' : `${areasDoPedido(p).map(a => `<button class="b" data-a="fazer" data-area="${a}">${AREAS[a].fazer}</button>`).join('')}<button class="b" data-a="cobrar">Receber ${fala(t)}</button><button class="b cl" data-a="mudar">Mudar o pedido</button>`}</div>`);
}
function caixa() {
  const campo = x => `<div class="pc"><label for="pr-${x.id}">${x.nome}</label><input id="pr-${x.id}" data-pr="${x.id}" type="number" inputmode="numeric" min="0" max="999" value="${preco(x)}"></div>`;
  abre('caixa', `<div class="cab" style="background:#FFCB4D"><h2 id="caixaT">Caixa do salão</h2><p class="gd" aria-label="${fala(S.caixa)}">${S.caixa}${br}</p></div><div class="cp">
${S.contas.length ? `<h3 style="margin-top:0">Últimas clientes</h3>${S.contas.map(c => `<div class="ln"><span>${esc(c[0] || 'Cliente')}: ${esc(c[1])}</span>${din(+c[2])}</div>`).join('')}` : '<p>Ainda não há contas pagas. Quando a primeira cliente pagar, aparece aqui.</p>'}
<h3><label for="nomeSalao">Nome do salão</label></h3><input class="tx" id="nomeSalao" maxlength="22" autocomplete="off" value="${esc(S.nome)}">
<details><summary>Preços do cabelo</summary>${CATALOGO.cabelo.map(campo).join('')}</details><details><summary>Preços da maquilhagem</summary>${CATALOGO.maquilhagem.map(campo).join('')}</details><details><summary>Preços dos extras</summary>${EXTRAS.map(campo).join('')}</details>
<div style="margin-top:22px"><button class="b cl" data-a="zerar">Esvaziar a caixa</button></div></div>`);
}

// ---------- Botões ----------
let certeza = false;
const ACOES = {
  fecha: b => b.closest('dialog').close(),
  vai: b => vai(+b.dataset.p),
  como: b => { doTalao = false; como(b.dataset.area, b.dataset.id); },
  fazer: b => { doTalao = true; como(b.dataset.area, S.pedido[b.dataset.area]); },
  quero: b => quero(b.dataset.area, b.dataset.id),
  trocar: b => { $('pedido').close(); mudaArea(b.dataset.area, 1); },
  tirar: b => { S.pedido[b.dataset.area] = ''; grava(); pedido(); },
  confirmar: () => { S.pedido.confirmado = true; grava(); talao(); },
  mudar: pedido,
  talao,
  cobrar: () => {
    const p = S.pedido; if (p.pago) return;
    const t = total(p);
    p.linhas = linhas(p); p.pago = true; S.caixa += t;
    S.contas = [[p.cliente, areasDoPedido(p).map(a => look(a, p[a]).nome).join(' e '), t], ...S.contas].slice(0, 20);
    grava(); barra(); talao();
  },
  nova: () => { S.pedido = null; $('talao').close(); mudaArea('cabelo'); },
  zerar: b => {
    if (!certeza) { certeza = true; b.textContent = 'Toca outra vez para esvaziar'; setTimeout(() => { certeza = false; if (b.isConnected) b.textContent = 'Esvaziar a caixa'; }, 4000); return; }
    certeza = false; S.caixa = 0; S.contas = []; grava(); barra(); caixa();
  }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (b) ACOES[b.dataset.a](b); else if (e.target.tagName === 'DIALOG') e.target.close();
});
document.addEventListener('input', e => {
  const t = e.target, p = S.pedido;
  if (t.dataset.x) { p.extras = t.checked ? [...p.extras, t.dataset.x] : p.extras.filter(x => x !== t.dataset.x); $('tot').innerHTML = din(total(p)); }
  else if (t.id === 'cliente') p.cliente = t.value;
  else if (t.id === 'nomeSalao') S.nome = t.value.trim() || NOME;
  else if (t.dataset.pr) { const v = Math.floor(+t.value); if (t.value !== '' && v >= 0 && v <= 999) S.precos[t.dataset.pr] = v; }
  grava();
});
$('caixa').addEventListener('close', () => revista(true));
document.querySelectorAll('#abas button').forEach(b => { b.onclick = () => { if (b.dataset.area !== S.area) mudaArea(b.dataset.area); else vai(0); }; });
$('ant').onclick = () => vai(pagina() - passo());
$('seg').onclick = () => vai(pagina() + passo());
$('irIndice').onclick = () => vai(1);
$('irCaixa').onclick = caixa;
$('irMarca').onclick = () => S.pedido.confirmado || S.pedido.pago ? talao() : pedido();
rev.addEventListener('scroll', barra, { passive: true });
document.addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) return;
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (d) { e.preventDefault(); vai(pagina() + d * passo()); }
});
addEventListener('resize', barra);
revista();
}
