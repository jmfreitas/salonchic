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
let S = { nome: NOME, precos: {}, caixa: 0, contas: [], opinioes: [], area: 'cabelo', pedido: null };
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
const ico = n => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const nivel = l => { const n = { 'fácil': 1, 'médio': 2, 'caprichado': 3 }[l.nivel] || 1; return `<span class="nv" role="img" aria-label="Nível ${l.nivel}">${[1, 2, 3].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`; };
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
  rev.innerHTML = `<section class="pg capa" style="background:${A.cor}"><h1>${esc(S.nome)}</h1><span class="im" style="${url(a, A.capa, 'final')}" role="img" aria-label="${look(a, A.capa).nome}"></span><div class="chama"><p>${ls.length} ${A.plural} para escolheres</p><button class="b" data-a="vai" data-p="1">${ico('livro')}Abrir a revista</button></div></section>
<section class="pg indice"><h2>${ico('casa')}Índice e preços</h2><ul>${ls.map((l, i) => `<li><button data-a="vai" data-p="${i + 2}"><span class="im" style="background-color:${l.cor};${url(a, l.id, 'final')}"></span><span class="nm">${l.nome}<small>${l.nivel}</small></span>${nivel(l)}${din(preco(l))}</button></li>`).join('')}</ul></section>
${ls.map(l => `<section class="pg look" style="background:${l.cor}"><header><h2>${l.nome}</h2><div class="selo" role="img" aria-label="${fala(preco(l))}"><b>${preco(l)}</b>${preco(l) === 1 ? 'brilho' : 'brilhos'}</div><p>${l.frase}${nivel(l)}</p></header><span class="im" style="${url(a, l.id, 'final')}" role="img" aria-label="${l.nome}"></span><footer><button class="b" data-a="quero" data-area="${a}" data-id="${l.id}">${ico('saco')}Quero este</button><button class="b cl" data-a="como" data-area="${a}" data-id="${l.id}">${ico('ver')}Como se faz</button></footer></section>`).join('')}
<section class="pg ex"><h2>${ico('extras')}Extras</h2><ul>${extrasDe([a]).map(e => `<li>${ic(e)}<div>${e.nome}<small>${e.nota}</small></div>${din(preco(e))}</li>`).join('')}</ul></section>`;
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
  $('irCaixa').innerHTML = ico('caixa') + `<span>Caixa ${din(S.caixa)}</span>`;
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
  abre('como', `<div class="cab" style="background:${l.cor}"><h2 id="comoT">${l.nome}</h2><p>${nivel(l)} Nível ${l.nivel}. Precisas de ${l.precisa}.${antes ? ` Treina primeiro: ${antes.nome}.` : ''}</p></div>
<div class="cp"><ol class="ps">${l.passos.map((p, i) => `<li data-a="passo" data-i="${i}"><span class="im" style="background-color:${l.cor};${url(area, id, i === 3 && !l.passo4 ? 'final' : i + 1)}"></span><div><button class="np" data-a="passo" data-i="${i}" aria-label="Passo ${i + 1}">${i + 1}</button><p>${p}</p></div></li>`).join('')}</ol>
<p class="av">${ico('dica')}<span><strong>Dica:</strong> ${l.dica}</span></p><p class="av">${ico('atencao')}<span><strong>Atenção:</strong> ${AREAS[area].aviso}</span></p></div>
<div class="fim"><button class="b cl so" data-a="recua" aria-label="Passo anterior">${ico('antes')}</button><div class="pts" role="status"></div><button class="b" data-a="avanca">Seguinte${ico('depois')}</button>${doTalao ? `<button class="b" data-a="talao">${ico('certo')}Já está!</button>` : `<button class="b" data-a="quero" data-area="${area}" data-id="${id}">${ico('saco')}Quero, ${din(preco(l))}</button>`}</div>`);
  mostraPasso(0, false);
}
// O passo atual fica grande; os outros continuam à vista, mais pequenos.
let passoAtual = 0;
function mostraPasso(i, rolar = true) {
  const d = $('como'), ls = [...d.querySelectorAll('.ps li')], fim = ls.length - 1;
  passoAtual = i = Math.max(0, Math.min(i, fim));
  ls.forEach((x, k) => {
    x.classList.toggle('atual', k === i); x.classList.toggle('feito', k < i);
    x.querySelector('.np').toggleAttribute('aria-current', k === i);
  });
  d.querySelector('.pts').innerHTML = `<span class="so-voz">Passo ${i + 1} de ${fim + 1}</span>${ls.map((x, k) => `<i${k <= i ? ' class="on"' : ''}></i>`).join('')}`;
  d.querySelector('[data-a=recua]').disabled = i === 0;
  d.querySelector('[data-a=avanca]').hidden = i === fim;
  d.querySelector('.fim > .b:last-child').hidden = i !== fim;
  if (rolar) ls[i].scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}
function quero(area, id) {
  if (!S.pedido || S.pedido.pago) S.pedido = { cabelo: '', maquilhagem: '', extras: [], cliente: '' };
  S.pedido[area] = id; S.pedido.confirmado = false;
  grava(); barra(); pedido();
}
function pedido() {
  const p = S.pedido, as = areasDoPedido(p), faltam = NOMES_AREA.filter(a => !p[a]);
  abre('pedido', `<div class="cab" style="background:${look(as[0], p[as[0]]).cor}"><h2 id="pedidoT">${ico('saco')}O teu pedido</h2></div><div class="cp">
${as.map(a => { const l = look(a, p[a]); return `<div class="pd"><span class="im" style="background-color:${l.cor};${url(a, l.id, 'final')}"></span><div>${l.nome}<small>${din(preco(l))}</small></div><button class="li" data-a="trocar" data-area="${a}" aria-label="Trocar ${l.nome}">${ico('trocar')}Trocar</button>${as.length > 1 ? `<button class="li" data-a="tirar" data-area="${a}" aria-label="Tirar ${l.nome}">${ico('lixo')}Tirar</button>` : ''}</div>`; }).join('')}
${faltam.map(a => `<button class="mais" data-a="trocar" data-area="${a}">${ico(a)}${AREAS[a].juntar}</button>`).join('')}
<h3>${ico('extras')}Queres mais alguma coisa?</h3><div class="op">${extrasDe(as).map(e => `<label>${ic(e)}<div>${e.nome}<small>${e.nota}</small></div>${din(preco(e))}<input type="checkbox" id="x-${e.id}" data-x="${e.id}" ${p.extras.includes(e.id) ? 'checked' : ''}></label>`).join('')}</div>
<h3>${ico('pessoa')}<label for="cliente">Nome da cliente</label></h3><input class="tx" id="cliente" maxlength="24" autocomplete="off" value="${esc(p.cliente)}"></div>
<div class="fim"><div class="tot" aria-live="polite"><small>Total</small><span id="tot">${din(total(p))}</span></div><button class="b" data-a="confirmar">${ico('certo')}Confirmar</button></div>`);
}
function talao() {
  const p = S.pedido, t = total(p), pago = p.pago;
  doTalao = false;
  abre('talao', `<div class="papel"><h2 id="talaoT">${esc(S.nome)}</h2><p>${p.cliente ? 'Cliente: ' + esc(p.cliente) : 'Conta da cliente'}</p>${linhas(p).map(l => `<div class="ln"><span>${esc(l[0])}</span>${din(l[1])}</div>`).join('')}<div class="ln t"><span>Total</span>${din(t)}</div>${pago ? '<div class="pago">Pago</div>' : ''}<p style="margin:${pago ? '92px' : '16px'} 0 0">${pago ? 'Obrigada e até à próxima!' : 'Paga no fim, quando estiver tudo pronto.'}</p></div>
<div class="ac">${pago ? `${p.avaliado ? '' : `<button class="b" data-a="opiniao">${ico('carinha')}Dar a tua opinião</button>`}<button class="b${p.avaliado ? '' : ' cl'}" data-a="nova">${ico('pessoa')}Próxima cliente</button>` : `${areasDoPedido(p).map(a => `<button class="b" data-a="fazer" data-area="${a}">${ico(a)}${AREAS[a].fazer}</button>`).join('')}<button class="b" data-a="cobrar">${ico('moeda')}Receber ${fala(t)}</button><button class="b cl" data-a="mudar">${ico('lapis')}Mudar o pedido</button>`}</div>`);
}
// ---------- Inquérito de satisfação ----------
const PERGUNTAS = [['carinha', 'Gostaste do resultado?'], ['pessoa', 'Foram simpáticas contigo?'], ['casa', 'Queres voltar ao salão?']];
const CARAS = [
  { nome: 'Sim, muito', cor: '#8EDDB0', boca: 'M13 24c3 8 11 8 14 0z' },
  { nome: 'Mais ou menos', cor: '#FFCB4D', boca: 'M13 27h14' },
  { nome: 'Não', cor: '#FF9B7D', boca: 'M13 29c3-6 11-6 14 0' }
];
const cara = c => `<svg class="cara" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.5" fill="${c.cor}"/><path d="M14 14v3M26 14v3M${c.boca.slice(1)}"/></svg>`;
function opiniao() {
  const o = S.pedido.opiniao ||= { respostas: [], recado: '' };
  abre('opiniao', `<div class="cab" style="background:#A9E0C6"><h2 id="opiniaoT">${ico('carinha')}A tua opinião</h2><p>Toca na carinha que escolheres.</p></div><div class="cp">
${PERGUNTAS.map(([i, q], n) => `<fieldset><legend>${ico(i)}${q}</legend><div class="caras">${CARAS.map((c, k) => `<label><input type="radio" name="q${n}" id="q${n}-${k}" data-q="${n}" value="${k}"${o.respostas[n] === k ? ' checked' : ''}>${cara(c)}<span>${c.nome}</span></label>`).join('')}</div></fieldset>`).join('')}
<h3>${ico('lapis')}<label for="recado">Um recado, se quiseres</label></h3><input class="tx" id="recado" maxlength="80" autocomplete="off" value="${esc(o.recado)}"></div>
<div class="fim"><button class="b" id="enviar" data-a="enviar"${o.respostas.some(r => r != null) ? '' : ' disabled'}>${ico('certo')}Entregar</button></div>`);
}
function obrigada() {
  abre('opiniao', `<div class="obg"><h2 id="opiniaoT">Obrigada!</h2>${cara(CARAS[0])}<p>A tua opinião ajuda o ${esc(S.nome)} a ficar ainda melhor.</p><button class="b" data-a="nova">${ico('pessoa')}Próxima cliente</button></div>`);
}
function resumoOpinioes() {
  if (!S.opinioes.length) return '';
  const recados = S.opinioes.filter(o => o.recado).slice(0, 5);
  return `<h3>${ico('carinha')}O que dizem as clientes</h3>${PERGUNTAS.map(([i, q], n) => `<div class="res"><span>${ico(i)}${q}</span><div>${CARAS.map((c, k) => { const v = S.opinioes.filter(o => o.respostas[n] === k).length; return `<b role="img" aria-label="${c.nome}: ${v}">${cara(c)}${v}</b>`; }).join('')}</div></div>`).join('')}${recados.map(o => `<p class="rec">“${esc(o.recado)}”${o.cliente ? `<small>${esc(o.cliente)}</small>` : ''}</p>`).join('')}`;
}
function caixa() {
  const campo = x => `<div class="pc"><label for="pr-${x.id}">${x.nome}</label><input id="pr-${x.id}" data-pr="${x.id}" type="number" inputmode="numeric" min="0" max="999" value="${preco(x)}"></div>`;
  abre('caixa', `<div class="cab" style="background:#FFCB4D"><h2 id="caixaT">${ico('caixa')}Caixa do salão</h2><p class="gd" aria-label="${fala(S.caixa)}">${S.caixa}${br}</p></div><div class="cp">
${S.contas.length ? `<h3 style="margin-top:0">${ico('pessoa')}Últimas clientes</h3>${S.contas.map(c => `<div class="ln"><span>${esc(c[0] || 'Cliente')}: ${esc(c[1])}</span>${din(+c[2])}</div>`).join('')}` : '<p>Ainda não há contas pagas. Quando a primeira cliente pagar, aparece aqui.</p>'}
${resumoOpinioes()}
<h3>${ico('loja')}<label for="nomeSalao">Nome do salão</label></h3><input class="tx" id="nomeSalao" maxlength="22" autocomplete="off" value="${esc(S.nome)}">
<details><summary>${ico('cabelo')}Preços do cabelo</summary>${CATALOGO.cabelo.map(campo).join('')}</details><details><summary>${ico('maquilhagem')}Preços da maquilhagem</summary>${CATALOGO.maquilhagem.map(campo).join('')}</details><details><summary>${ico('extras')}Preços dos extras</summary>${EXTRAS.map(campo).join('')}</details>
<div style="margin-top:22px"><button class="b cl" data-a="zerar">${ico('lixo')}Esvaziar a caixa</button></div></div>`);
}

// ---------- Botões ----------
let certeza = false;
const ACOES = {
  fecha: b => b.closest('dialog').close(),
  vai: b => vai(+b.dataset.p),
  como: b => { doTalao = false; como(b.dataset.area, b.dataset.id); },
  fazer: b => { doTalao = true; como(b.dataset.area, S.pedido[b.dataset.area]); },
  passo: b => mostraPasso(+b.dataset.i),
  avanca: () => mostraPasso(passoAtual + 1),
  recua: () => mostraPasso(passoAtual - 1),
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
  opiniao,
  enviar: () => {
    const p = S.pedido; if (p.avaliado) return;
    p.avaliado = true;
    S.opinioes = [{ ...p.opiniao, recado: p.opiniao.recado.trim(), cliente: p.cliente }, ...S.opinioes].slice(0, 50);
    grava(); obrigada();
  },
  nova: b => { S.pedido = null; b.closest('dialog').close(); mudaArea('cabelo'); },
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
  else if (t.dataset.q) { p.opiniao.respostas[+t.dataset.q] = +t.value; $('enviar').disabled = false; }
  else if (t.id === 'recado') p.opiniao.recado = t.value;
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
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (d && $('como').open) { e.preventDefault(); mostraPasso(passoAtual + d); return; }
  if (document.querySelector('dialog[open]')) return;
  if (d) { e.preventDefault(); vai(pagina() + d * passo()); }
});
addEventListener('resize', barra);
revista();
}
