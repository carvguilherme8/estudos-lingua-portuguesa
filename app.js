(function () {
'use strict';

/* ================= Dados e estado ================= */
const KEY = 'lp-cebraspe-v1';
const DIA = 864e5;
const INTERVALOS_REVISAO = [1, 3, 7, 15, 30, 60]; // dias

/* data/grupos.js define o mapa; cada aula tem conteúdo em data/aulas/<id>.js e questões em data/q/<id>.js */
let _aulas = null;
function MODS() {
  if (_aulas) return _aulas;
  const conteudo = {}; (window.AULAS || []).forEach(a => { conteudo[a.id] = a; });
  _aulas = [];
  (window.GRUPOS || []).forEach(g => g.aulas.forEach(a => {
    const c = conteudo[a.id];
    if (c) _aulas.push(Object.assign({}, c, { id: a.id, titulo: a.titulo, peso: a.peso, grupo: g.id, grupoTitulo: g.titulo }));
  }));
  return _aulas;
}
const GRUPOS = () => (window.GRUPOS || []).map(g => Object.assign({}, g, { aulas: MODS().filter(m => m.grupo === g.id) })).filter(g => g.aulas.length);
const QS = () => window.QUESTOES || [];
const mod = id => MODS().find(m => m.id === id);
const _porAula = {};
const qsDe = id => _porAula[id] || (_porAula[id] = QS().filter(q => q.aula === id));
const qsGrupo = gid => MODS().filter(m => m.grupo === gid).flatMap(m => qsDe(m.id));

function estadoPadrao() {
  return {
    versao: 1,
    aulas: {},        // id -> {lida: ts, revisoes: n, proxima: ts}
    respostas: {},    // qid -> {h: [[ts, 1|0], ...]}
    tempo: { total: 0, porDia: {} },
    simulados: [],    // {data, total, certos, errados, branco, nota, duracao}
    config: { tema: null, regraAnula: true, permitirBranco: true }
  };
}

function carregar() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === 'object') return Object.assign(estadoPadrao(), s, {
      config: Object.assign(estadoPadrao().config, s.config || {})
    });
  } catch (e) {}
  return estadoPadrao();
}
let S = carregar();
let sujo = false;
function salvar() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); sujo = false; } catch (e) { /* cota/privacidade */ }
}
function marcar() { sujo = true; salvar(); }

/* ================= Utilidades ================= */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// texto das questões: escapa tudo, mas preserva ênfases simples (<em>, <strong>) usadas nos dados
const rico = s => esc(s).replace(/&lt;(\/?)(em|strong|b|i)&gt;/g, '<$1$2>');
const hoje = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function fmtTempo(seg) {
  seg = Math.round(seg);
  const h = Math.floor(seg / 3600), m = Math.floor(seg % 3600 / 60), s = seg % 60;
  if (h) return h + 'h ' + String(m).padStart(2, '0') + 'min';
  if (m) return m + 'min ' + String(s).padStart(2, '0') + 's';
  return s + 's';
}
const fmtCron = seg => { seg = Math.max(0, seg); const h = Math.floor(seg / 3600), m = Math.floor(seg % 3600 / 60), s = seg % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); };
const fmtData = ts => new Date(ts).toLocaleDateString('pt-BR');
const pct = x => Math.round(x * 100);
function embaralhar(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ================= Estatísticas ================= */
function ultimoResultado(qid) { const r = S.respostas[qid]; return r && r.h.length ? r.h[r.h.length - 1] : null; }

function statsMod(id) {
  const qs = qsDe(id);
  let resp = 0, ok = 0, tent = 0, tentOk = 0, ultima = 0;
  qs.forEach(q => {
    const r = S.respostas[q.id];
    if (!r || !r.h.length) return;
    resp++;
    const u = r.h[r.h.length - 1];
    if (u[1]) ok++;
    r.h.forEach(x => { tent++; if (x[1]) tentOk++; });
    ultima = Math.max(ultima, u[0]);
  });
  const a = S.aulas[id];
  if (a && a.lida) ultima = Math.max(ultima, a.lida, a.ultima || 0);
  return {
    total: qs.length, resp, ok, tent, tentOk, ultima,
    taxa: resp ? ok / resp : null,                  // acerto atual (último resultado por questão)
    suav: (ok + 1) / (resp + 2),                    // suavizada: sem dados = 50%
    lida: !!(a && a.lida),
    vencida: !!(a && a.lida && a.proxima && a.proxima <= Date.now())
  };
}

function statsGrupo(gid) {
  let resp = 0, ok = 0, total = 0, lidas = 0, n = 0;
  MODS().filter(m => m.grupo === gid).forEach(m => { const st = statsMod(m.id); resp += st.resp; ok += st.ok; total += st.total; n++; if (st.lida) lidas++; });
  return { resp, ok, total, lidas, n, taxa: resp ? ok / resp : null };
}

/* Índice de prioridade (0–100): peso da banca 40% + lacuna de acerto 40% + recência/revisão 20% */
function prioridade(m) {
  const st = statsMod(m.id);
  const fPeso = m.peso / 5;
  const fLacuna = 1 - st.suav;
  let fRec, dias = null;
  if (!st.ultima) fRec = 1;
  else { dias = (Date.now() - st.ultima) / DIA; fRec = Math.min(1, dias / 14); }
  if (st.vencida) fRec = 1;
  const indice = 100 * (0.4 * fPeso + 0.4 * fLacuna + 0.2 * fRec);

  const motivos = [`${m.titulo} tem peso ${m.peso} no Cebraspe`];
  if (st.resp === 0) motivos.push('você ainda não respondeu questões desse tema');
  else motivos.push(`sua taxa de acerto atual está em ${pct(st.taxa)}%` + (st.resp < 5 ? ` (apenas ${st.resp} questões respondidas)` : ''));
  if (!st.ultima) motivos.push('o tema nunca foi estudado');
  else if (st.vencida) motivos.push('a revisão programada da aula venceu');
  else if (dias >= 3) motivos.push(`faz ${Math.floor(dias)} dias que você não o estuda`);
  const nivel = indice >= 65 ? 'alta' : indice >= 45 ? 'média' : 'baixa';
  return { m, st, indice, nivel, texto: `Prioridade ${nivel}: ` + motivos.join(', ') + '.' };
}
const ranking = () => MODS().map(prioridade).sort((a, b) => b.indice - a.indice);

/* ================= Tempo de estudo ================= */
let tick = 0;
setInterval(() => {
  if (document.hidden || !document.hasFocus()) return;
  S.tempo.total += 1;
  const d = hoje();
  S.tempo.porDia[d] = (S.tempo.porDia[d] || 0) + 1;
  if (++tick % 10 === 0) salvar();
}, 1000);
window.addEventListener('beforeunload', salvar);
document.addEventListener('visibilitychange', () => { if (document.hidden) salvar(); });

/* ================= Tema e rodapé do trilho ================= */
function temaAtual() { return document.documentElement.getAttribute('data-tema') || 'claro'; }
function rotuloTema() { document.querySelector('.tema-rot').textContent = temaAtual() === 'escuro' ? 'Modo claro' : 'Modo escuro'; }
document.getElementById('btnTema').addEventListener('click', () => {
  const t = temaAtual() === 'escuro' ? 'claro' : 'escuro';
  document.documentElement.setAttribute('data-tema', t);
  S.config.tema = t; marcar(); rotuloTema();
});
rotuloTema();
function atualizarHoje() { document.getElementById('hojeTempo').textContent = fmtTempo(S.tempo.porDia[hoje()] || 0); }
setInterval(atualizarHoje, 15000);

/* Sinais de revisão (desenhados em SVG): visto, supressão, inserção, círculo */
const MARCA = {
  visto: '<path d="M4 13l5 5L20 6"/>',
  supressao: '<path d="M4 14c0-6 7-6 7-1 0 4-7 3-7-1zM11 13l9-6"/>',
  insercao: '<path d="M5 20l7-9 7 9M12 11V4"/>',
  circulo: '<circle cx="12" cy="12" r="8"/>'
};
const marcaSvg = (tipo, cls) => `<svg class="marca-svg ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MARCA[tipo]}</svg>`;

/* ================= Componentes ================= */
function badgeOrigem(q) {
  const o = q.origem || { tipo: 'inedita' };
  if (o.tipo === 'real') return `<span class="tag real">Real — ${esc(o.orgao)} ${esc(o.ano)}${o.cargo ? ' · ' + esc(o.cargo) : ''}</span>`;
  return '<span class="tag ined">[Inédita - Estilo Cebraspe]</span>';
}
function barra(valor, cls) { return `<div class="barra"><i class="${cls || ''}" style="width:${Math.max(0, Math.min(100, valor))}%"></i></div>`; }
function corTaxa(t) { return t == null ? '' : t >= .7 ? 'ok' : t >= .5 ? 'warn' : 'err'; }
const VAR_COR = { ok: 'var(--visto)', warn: 'var(--aviso)', err: 'var(--lapis)' };

function graficoBarras(lista) {
  // lista: [{rot, valor(0-1|null)}]
  const W = 640, L = 190, H = lista.length * 26 + 10;
  const linhas = lista.map((it, i) => {
    const y = i * 26 + 6, w = it.valor == null ? 0 : (W - L - 50) * it.valor;
    const cor = it.valor == null ? 'var(--pauta)' : VAR_COR[corTaxa(it.valor)];
    return `<text x="0" y="${y + 13}">${esc(it.rot)}</text>
      <rect x="${L}" y="${y}" width="${W - L - 50}" height="16" fill="var(--folha2)" stroke="var(--pauta)"/>
      <rect x="${L}" y="${y}" width="${w}" height="16" fill="${cor}"/>
      <text x="${L + (W - L - 50) + 6}" y="${y + 13}">${it.valor == null ? '—' : pct(it.valor) + '%'}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Taxa de acerto por tópico">${linhas}</svg>`;
}

function graficoSimulados() {
  const sims = S.simulados.slice(-15);
  if (sims.length < 2) return `<p class="mut">${sims.length ? 'Faça mais um simulado para ver a evolução.' : 'Nenhum simulado concluído ainda.'}</p>`;
  const W = 640, H = 200, P = 34;
  const val = s => s.nota / s.total * 100; // nota líquida em % do máximo (pode ser negativa)
  const min = Math.min(0, ...sims.map(val)), max = Math.max(100, ...sims.map(val));
  const x = i => P + i * (W - P - 10) / (sims.length - 1);
  const y = v => 10 + (max - v) / (max - min) * (H - 30);
  const pts = sims.map((s, i) => `${x(i)},${y(val(s))}`).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Evolução nos simulados">
    <line x1="${P}" x2="${W - 10}" y1="${y(0)}" y2="${y(0)}" stroke="var(--pauta-2)"/>
    <text x="0" y="${y(0) + 4}">0%</text><text x="0" y="${y(100) + 4}">100%</text>
    <polyline points="${pts}" fill="none" stroke="var(--noite-2)" stroke-width="2.5"/>
    ${sims.map((s, i) => `<circle cx="${x(i)}" cy="${y(val(s))}" r="4" fill="var(--noite-2)"><title>${fmtData(s.data)}: ${s.nota} / ${s.total}</title></circle>`).join('')}
  </svg>`;
}

/* ================= Roteador ================= */
const app = document.getElementById('app');
let limpar = null; // limpeza da view atual (timers)

function rota() {
  const h = location.hash.replace(/^#\/?/, '');
  const [caminho, q] = h.split('?');
  const partes = caminho.split('/').filter(Boolean);
  const params = Object.fromEntries(new URLSearchParams(q || ''));
  return { partes, params };
}
function navegar() {
  if (limpar) { limpar(); limpar = null; }
  const { partes, params } = rota();
  const r = partes[0] || '';
  document.querySelectorAll('#menu a').forEach(a => a.classList.toggle('ativo', a.dataset.r === (r === 'aula' ? 'aulas' : r)));
  const views = { '': vPainel, aulas: vAulas, aula: () => vAula(partes[1]), treino: () => vTreino(params), simulado: vSimulado, progresso: vProgresso };
  (views[r] || vPainel)();
  atualizarHoje();
  window.scrollTo(0, 0);
}

/* ================= Painel ================= */
function vPainel() {
  const rk = ranking();
  const topo = rk[0];
  const hojeSeg = S.tempo.porDia[hoje()] || 0;
  const totQ = QS().length;
  const respTot = Object.keys(S.respostas).filter(id => S.respostas[id].h.length).length;
  const lidas = MODS().filter(m => S.aulas[m.id] && S.aulas[m.id].lida).length;
  const venc = MODS().filter(m => statsMod(m.id).vencida);
  const sem = !MODS().length ? '<div class="aviso">Nenhum conteúdo carregado. Verifique os arquivos em <code>data/</code>.</div>' : '';

  let proximo = '';
  if (topo) {
    const aulaBtn = `<a class="btn sec" href="#/aula/${topo.m.id}">Abrir aula</a>`;
    const qBtn = qsDe(topo.m.id).length ? `<a class="btn" href="#/treino?mod=${topo.m.id}&filtro=todas&iniciar=1">Iniciar questões</a>` : '';
    proximo = `<section class="passo ${topo.nivel === 'alta' ? 'alta' : ''}" aria-labelledby="passoT">
      <div><h2 id="passoT">Próximo passo: ${esc(topo.m.titulo)}</h2>
      <p>${esc(topo.texto)}</p>
      <div class="acoes">${qBtn}${aulaBtn}</div></div>
      <div class="indice">${marcaSvg(topo.nivel === 'alta' ? 'insercao' : 'circulo')}<b>${Math.round(topo.indice)}</b><span>índice de prioridade (0–100), nível ${topo.nivel}</span></div></section>`;
  }

  app.innerHTML = `<h1>O que estudar agora?</h1>${sem}${proximo}
    <dl class="folha" aria-label="Resumo do estudo">
      <div><dt>Hoje</dt><dd>${fmtTempo(hojeSeg)}</dd></div>
      <div><dt>Total</dt><dd>${fmtTempo(S.tempo.total)}</dd></div>
      <div><dt>Aulas lidas</dt><dd>${lidas}/${MODS().length}</dd></div>
      <div><dt>Questões</dt><dd>${respTot}/${totQ}</dd></div>
      <div><dt>Simulados</dt><dd>${S.simulados.length}</dd></div>
    </dl>
    ${venc.length ? `<div class="card"><h3>Revisões vencidas</h3>${venc.map(m => `<div class="linha"><span class="t"><span class="estado venc">${marcaSvg('circulo')}Revisão vencida</span><br>${esc(m.titulo)}</span><a class="btn sec" href="#/aula/${m.id}">Revisar</a></div>`).join('')}</div>` : ''}
    <h2>Ranking de prioridade <small class="mut">(10 primeiras de ${rk.length} aulas)</small></h2>
    <div class="card">${rk.slice(0, 10).map((p, i) => `<div class="linha">
      <span class="n ordem">${i + 1}º</span>
      <span class="t"><a href="#/aula/${p.m.id}">${esc(p.m.titulo)}</a><br><small class="mut">${esc(p.m.grupoTitulo)} · peso ${p.m.peso} · acerto ${p.st.taxa == null ? '—' : pct(p.st.taxa) + '%'} · ${p.st.resp}/${p.st.total} questões</small></span>
      <span class="b">${barra(p.indice, p.nivel === 'alta' ? 'err' : p.nivel === 'média' ? 'warn' : 'ok')}</span>
      <span class="n">${Math.round(p.indice)}</span></div>`).join('')}</div>
    <h2>Desempenho por grupo</h2>
    <div class="card">${graficoBarras(GRUPOS().map(g => ({ rot: g.titulo.length > 24 ? g.titulo.slice(0, 23) + '…' : g.titulo, valor: statsGrupo(g.id).taxa })))}</div>
    <h2>Evolução nos simulados</h2>
    <div class="card">${graficoSimulados()}</div>`;
}

/* ================= Aulas ================= */
function vAulas() {
  app.innerHTML = `<h1>Aulas</h1><p class="mut">${MODS().length} aulas curtas em ${GRUPOS().length} grupos do edital Cebraspe, cada uma com as próprias questões.</p>` + GRUPOS().map(g => {
    const sg = statsGrupo(g.id);
    return `<section class="grupo"><h2 id="g-${g.id}">${esc(g.titulo)} <small class="mut">${sg.lidas}/${sg.n} lidas · acerto ${sg.taxa == null ? '—' : pct(sg.taxa) + '%'}</small></h2>
    <div class="card">${g.aulas.map(m => { const st = statsMod(m.id); return `<div class="linha">
      <span class="t"><a href="#/aula/${m.id}">${esc(m.titulo)}</a><br><small class="mut">peso ${m.peso} · ${st.total} questões · acerto ${st.taxa == null ? '—' : pct(st.taxa) + '%'}</small></span>
      <span class="b">${st.vencida ? `<span class="estado venc">${marcaSvg('circulo')}Revisão vencida</span>` : st.lida ? `<span class="estado lida">${marcaSvg('visto')}Lida</span>` : '<small class="mut">Não lida</small>'}</span>
      <a class="btn sec" href="#/treino?mod=${m.id}&filtro=todas&iniciar=1" ${st.total ? '' : 'hidden'}>Questões</a></div>`; }).join('')}</div></section>`;
  }).join('');
}

function vAula(id) {
  const m = mod(id);
  if (!m) { app.innerHTML = '<p>Aula não encontrada. <a href="#/aulas">Voltar</a></p>'; return; }
  const st = statsMod(id), a = S.aulas[id];
  const irmas = MODS().filter(x => x.grupo === m.grupo), pos = irmas.findIndex(x => x.id === id);
  const ant = irmas[pos - 1], prox = irmas[pos + 1];
  app.innerHTML = `<div class="aula"><p class="trilha"><a href="#/aulas">← Aulas</a> · <a href="#/aulas">${esc(m.grupoTitulo)}</a> · aula ${pos + 1} de ${irmas.length}</p>
    <span class="tag peso">Peso ${m.peso}</span>${a && a.lida ? `<span class="tag">lida em ${fmtData(a.lida)}${a.proxima ? ' · próxima revisão ' + fmtData(a.proxima) : ''}</span>` : ''}
    <h1>${esc(m.titulo)}</h1><p class="resumo">${esc(m.resumo)}</p>
    <h2>Regras-chave</h2><div class="regras"><ol>${m.regras.map(r => `<li>${r}</li>`).join('')}</ol></div>
    ${m.secoes.map(s => `<section class="secao"><h2>${esc(s.titulo)}</h2>${s.html}</section>`).join('')}
    <h2>Pegadinhas clássicas do Cebraspe</h2>${m.pegadinhas.map(p => `<div class="pegadinha"><div class="pg-marca">${marcaSvg('supressao')}<span>Pegadinha</span></div><div><h3>${esc(p.titulo)}</h3><p>${p.texto}</p></div></div>`).join('')}
    <h2>Exemplos comentados</h2>${m.exemplos.map(e => `<figure class="exemplo"><blockquote>${e.frase}</blockquote><figcaption>${e.comentario}</figcaption></figure>`).join('')}
    <h2>Referências</h2><ul class="refs">${m.referencias.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
    <div class="acoes">
      <button class="btn" id="btnLida">${a && a.lida ? 'Marcar como revisada' : 'Marcar como lida'}</button>
      ${st.total ? `<a class="btn sec" href="#/treino?mod=${id}&filtro=todas&iniciar=1">Praticar ${st.total} questões</a>` : ''}
    </div>
    <nav class="vizinhas" aria-label="Aulas do grupo">${ant ? `<a href="#/aula/${ant.id}">← ${esc(ant.titulo)}</a>` : '<span></span>'}${prox ? `<a href="#/aula/${prox.id}">${esc(prox.titulo)} →</a>` : ''}</nav></div>`;
  document.getElementById('btnLida').onclick = () => {
    const x = S.aulas[id] || { revisoes: -1 };
    x.revisoes = (x.revisoes || 0) + (x.lida ? 1 : 0);
    x.lida = x.lida || Date.now(); x.ultima = Date.now();
    x.proxima = Date.now() + INTERVALOS_REVISAO[Math.min(x.revisoes, INTERVALOS_REVISAO.length - 1)] * DIA;
    S.aulas[id] = x; marcar(); vAula(id);
  };
}

/* ================= Treino por tópico ================= */
let T = null; // sessão de treino
function registrar(q, ok) {
  const r = S.respostas[q.id] || (S.respostas[q.id] = { h: [] });
  r.h.push([Date.now(), ok ? 1 : 0]);
  if (r.h.length > 20) r.h.shift();
}
function filtrar(modId, filtro) {
  let qs = !modId || modId === 'todos' ? QS() : modId.startsWith('g:') ? qsGrupo(modId.slice(2)) : qsDe(modId);
  if (filtro === 'erradas') qs = qs.filter(q => { const u = ultimoResultado(q.id); return u && !u[1]; });
  if (filtro === 'nao') qs = qs.filter(q => !ultimoResultado(q.id));
  return qs;
}

function vTreino(params) {
  if (params.iniciar) {
    const fila = embaralhar(filtrar(params.mod, params.filtro || 'todas'));
    T = { fila, i: 0, resp: null, acertos: 0, feitas: 0 };
    if (fila.length) return vQuestaoTreino();
    history.replaceState(null, '', '#/treino');
  }
  const opts = GRUPOS().map(g => `<optgroup label="${esc(g.titulo)}"><option value="g:${g.id}">Todo o grupo (${qsGrupo(g.id).length})</option>${g.aulas.map(m => `<option value="${m.id}">${esc(m.titulo)} (${qsDe(m.id).length})</option>`).join('')}</optgroup>`).join('');
  app.innerHTML = `<h1>Treino por tópico</h1><div class="card"><div class="form">
    <div><label for="fMod">Aula ou grupo</label><select id="fMod"><option value="todos">Todas as aulas (${QS().length})</option>${opts}</select></div>
    <div><label for="fFil">Filtro</label><select id="fFil"><option value="todas">Todas</option><option value="erradas">Apenas erradas</option><option value="nao">Não respondidas</option></select></div>
    <div><button class="btn" id="go">Iniciar</button></div></div>
    <p class="mut" id="cont"></p></div>
    <p class="mut">Cada questão é julgada <b>Certo</b> ou <b>Errado</b>, com gabarito comentado logo após a resposta.</p>`;
  const fm = document.getElementById('fMod'), ff = document.getElementById('fFil'), c = document.getElementById('cont');
  if (params.mod) fm.value = params.mod;
  const atual = () => { const n = filtrar(fm.value, ff.value).length; c.textContent = n + ' questão(ões) disponível(is) neste filtro.'; document.getElementById('go').disabled = !n; };
  fm.onchange = ff.onchange = atual; atual();
  document.getElementById('go').onclick = () => { location.hash = `#/treino?mod=${fm.value}&filtro=${ff.value}&iniciar=1`; };
}

function vQuestaoTreino() {
  const q = T.fila[T.i];
  if (!q) {
    app.innerHTML = `<h1>Fim da sessão</h1><div class="card"><p>Você acertou <b>${T.acertos}</b> de <b>${T.feitas}</b> (${T.feitas ? pct(T.acertos / T.feitas) : 0}%).</p>
      <div class="acoes"><a class="btn" href="#/treino">Nova sessão</a><a class="btn sec" href="#/">Painel</a></div></div>`;
    return;
  }
  const m = mod(q.aula);
  const resp = T.resp;
  const cls = v => resp ? (v === q.gabarito ? 'certa' : v === resp ? 'errada' : '') : '';
  const certa = resp === q.gabarito;
  const margem = resp
    ? `<div class="correcao ${certa ? 'acerto' : 'erro'}"><div class="veredito">${marcaSvg(certa ? 'visto' : 'supressao')}${certa ? 'Certo, você acertou' : 'Errado, correção:'}</div>
        <div class="gab">Gabarito: ${q.gabarito === 'C' ? 'CERTO' : 'ERRADO'}</div><div class="regra">${rico(q.comentario)}</div></div>`
    : '<span>A correção aparece aqui depois da sua resposta.</span>';
  app.innerHTML = `<div class="progresso-q"><span>Questão ${T.i + 1} de ${T.fila.length} · ${esc(m ? m.titulo : q.aula)}</span><span>${T.acertos}/${T.feitas} certas</span></div>
    <div class="card"><div class="prova"><div class="texto">${badgeOrigem(q)}
    ${q.textoBase ? `<div class="texto-base">${rico(q.textoBase)}</div>` : ''}
    <p class="afirm ${resp && !certa && resp === 'C' ? 'errada' : ''}">${rico(q.afirmativa)}</p>
    <div class="resp" role="group" aria-label="Julgue o item"><button data-v="C" class="${cls('C')}" ${resp ? 'disabled' : ''}>CERTO</button><button data-v="E" class="${cls('E')}" ${resp ? 'disabled' : ''}>ERRADO</button></div>
    <div class="acoes" style="margin-top:0">${resp ? `<button class="btn" id="prox">${T.i + 1 < T.fila.length ? 'Próxima questão' : 'Finalizar'}</button>` : '<button class="btn sec" id="pular">Pular</button>'}</div></div>
    <aside class="margem ${resp ? '' : 'vazia'}" aria-live="polite">${margem}</aside></div></div>`;
  app.querySelectorAll('.resp button').forEach(b => b.onclick = () => {
    T.resp = b.dataset.v; const ok = T.resp === q.gabarito;
    registrar(q, ok); T.feitas++; if (ok) T.acertos++; marcar(); vQuestaoTreino();
  });
  const p = document.getElementById('prox'); if (p) p.onclick = () => { T.i++; T.resp = null; vQuestaoTreino(); };
  const pl = document.getElementById('pular'); if (pl) pl.onclick = () => { T.i++; vQuestaoTreino(); };
}

/* ================= Simulado ================= */
let SIM = null;
function montarSimulado(n) {
  // amostragem ponderada sem reposição (Efraimidis–Spirakis): cada aula pesa o seu "peso",
  // dividido igualmente entre as suas questões; assim temas de peso 5 aparecem mais.
  const pool = QS().filter(q => mod(q.aula));
  return pool.map(q => { const m = mod(q.aula); const w = m.peso / qsDe(m.id).length; return { q, k: Math.pow(Math.random(), 1 / w) }; })
    .sort((a, b) => b.k - a.k).slice(0, Math.min(n, pool.length)).map(x => x.q);
}

function vSimulado() {
  if (SIM && !SIM.fim) return vSimQuestao();
  if (SIM && SIM.fim) return vSimResultado();
  const disp = QS().length, c = S.config;
  const padrao = Math.min(30, disp);
  app.innerHTML = `<h1>Simulado cronometrado</h1><div class="card">
    <p>Prova mista com proporção dos temas sorteada com peso maior para as aulas de maior incidência no Cebraspe. Nota líquida no padrão Cebraspe.</p>
    <div class="form">
      <div><label for="sN">Nº de itens (máx. ${disp})</label><input id="sN" type="number" min="5" max="${disp}" value="${padrao}"></div>
      <div><label for="sT">Tempo (minutos)</label><input id="sT" type="number" min="5" max="300" value="${Math.round(padrao * 2.5)}"></div>
    </div>
    <p><label class="chk"><input type="checkbox" id="cAnula" ${c.regraAnula ? 'checked' : ''}> Regra real: 1 item errado anula 1 certo</label>
    <label class="chk"><input type="checkbox" id="cBranco" ${c.permitirBranco ? 'checked' : ''}> Permitir deixar em branco (sem pontuação)</label></p>
    <button class="btn" id="go" ${disp ? '' : 'disabled'}>Iniciar simulado</button></div>
    ${S.simulados.length ? `<h2>Histórico</h2><div class="card">${S.simulados.slice().reverse().map(s => `<div class="linha"><span class="t">${fmtData(s.data)} · ${s.total} itens · ${fmtTempo(s.duracao)}<br><small class="mut">${s.certos} certos · ${s.errados} errados · ${s.branco} em branco</small></span><span class="b">${barra(Math.max(0, s.nota / s.total * 100), s.nota / s.total >= .5 ? 'ok' : 'err')}</span><b class="n">${s.nota}</b></div>`).join('')}</div>` : ''}`;
  document.getElementById('sN').oninput = e => { document.getElementById('sT').value = Math.round((+e.target.value || 0) * 2.5); };
  document.getElementById('go').onclick = () => {
    const n = Math.max(1, Math.min(disp, +document.getElementById('sN').value || padrao));
    const min = Math.max(1, +document.getElementById('sT').value || n * 2.5);
    S.config.regraAnula = document.getElementById('cAnula').checked;
    S.config.permitirBranco = document.getElementById('cBranco').checked;
    marcar();
    SIM = { fila: montarSimulado(n), resp: {}, i: 0, inicio: Date.now(), limite: min * 60, fim: false };
    vSimulado();
  };
}

function vSimQuestao() {
  const q = SIM.fila[SIM.i], sel = SIM.resp[q.id];
  const m = mod(q.aula), branco = S.config.permitirBranco;
  app.innerHTML = `<div class="barra-sim">
      <span>Item <b>${SIM.i + 1}</b>/${SIM.fila.length}</span><span class="cron" id="cron"></span></div>
    <div class="card"><p class="mut">${esc(m ? m.titulo : '')}</p>
      ${q.textoBase ? `<div class="texto-base">${rico(q.textoBase)}</div>` : ''}
      <p class="afirm">${rico(q.afirmativa)}</p>
      <div class="resp" role="group" aria-label="Julgue o item"><button data-v="C" class="${sel === 'C' ? 'sel' : ''}">CERTO</button><button data-v="E" class="${sel === 'E' ? 'sel' : ''}">ERRADO</button>
      ${branco ? `<button data-v="B" class="${sel === 'B' ? 'sel' : ''}">EM BRANCO</button>` : ''}</div>
      <div class="acoes"><button class="btn sec" id="ant" ${SIM.i ? '' : 'disabled'}>Anterior</button><button class="btn sec" id="prox" ${SIM.i < SIM.fila.length - 1 ? '' : 'disabled'}>Próximo</button><button class="btn perigo" id="fim">Finalizar</button></div></div>
    <div class="nav-q">${SIM.fila.map((x, i) => `<button data-i="${i}" class="${SIM.resp[x.id] ? 'resp-ok' : ''} ${i === SIM.i ? 'atual' : ''}">${i + 1}</button>`).join('')}</div>`;
  app.querySelectorAll('.resp button').forEach(b => b.onclick = () => { SIM.resp[q.id] = b.dataset.v; vSimQuestao(); });
  app.querySelectorAll('.nav-q button').forEach(b => b.onclick = () => { SIM.i = +b.dataset.i; vSimQuestao(); });
  document.getElementById('ant').onclick = () => { SIM.i--; vSimQuestao(); };
  document.getElementById('prox').onclick = () => { SIM.i++; vSimQuestao(); };
  document.getElementById('fim').onclick = () => {
    const vazios = SIM.fila.filter(x => !SIM.resp[x.id]).length;
    if (!vazios || confirm(`${vazios} item(ns) sem resposta. Finalizar mesmo assim?`)) finalizarSimulado();
  };
  const atualizar = () => {
    const resta = SIM.limite - (Date.now() - SIM.inicio) / 1000;
    const el = document.getElementById('cron');
    if (el) { el.textContent = '⏱ ' + fmtCron(Math.ceil(resta)); el.classList.toggle('pouco', resta < 300); }
    if (resta <= 0) finalizarSimulado();
  };
  atualizar();
  const t = setInterval(atualizar, 1000);
  limpar = () => clearInterval(t);
}

function finalizarSimulado() {
  if (limpar) { limpar(); limpar = null; }
  let certos = 0, errados = 0, branco = 0;
  SIM.fila.forEach(q => {
    let r = SIM.resp[q.id];
    if ((!r || r === 'B') && !S.config.permitirBranco) r = 'X'; // sem opção de branco: não respondido conta como erro
    if (!r || r === 'B') { branco++; return; }
    const ok = r === q.gabarito; registrar(q, ok);
    if (ok) certos++; else errados++;
  });
  const nota = S.config.regraAnula ? certos - errados : certos;
  SIM.res = { data: Date.now(), total: SIM.fila.length, certos, errados, branco, nota, duracao: Math.min(SIM.limite, (Date.now() - SIM.inicio) / 1000), anula: S.config.regraAnula };
  S.simulados.push(SIM.res); SIM.fim = true; marcar();
  vSimResultado();
}

function vSimResultado() {
  const r = SIM.res;
  app.innerHTML = `<h1>Resultado do simulado</h1>
    <div class="resultado-nota"><div><div class="nota">${r.nota}<span class="mut" style="font-size:1.1rem"> / ${r.total}</span></div><small class="mut">nota líquida (${r.anula ? 'certos − errados' : 'apenas certos'})</small></div>
    <dl class="folha" style="margin:0;flex:1">
      <div><dt>Certos</dt><dd style="color:var(--visto)">${r.certos}</dd></div>
      <div><dt>Errados</dt><dd style="color:var(--lapis)">${r.errados}</dd></div>
      <div><dt>Em branco</dt><dd>${r.branco}</dd></div>
      <div><dt>Tempo</dt><dd>${fmtTempo(r.duracao)}</dd></div></dl></div>
    <h2>Gabarito comentado</h2>
    ${SIM.fila.map((q, i) => {
      const u = SIM.resp[q.id], ok = u === q.gabarito, br = !u || u === 'B';
      return `<details class="card"><summary><b>${i + 1}.</b> ${br ? 'em branco' : ok ? 'certo' : 'errado'} — ${esc(q.afirmativa.replace(/<[^>]+>/g, "").slice(0, 90))}…</summary>
        ${badgeOrigem(q)}${q.textoBase ? `<div class="texto-base">${rico(q.textoBase)}</div>` : ''}<p class="afirm">${rico(q.afirmativa)}</p>
        <p>Sua resposta: <b>${br ? 'em branco' : u === 'C' ? 'CERTO' : 'ERRADO'}</b> · Gabarito: <b>${q.gabarito === 'C' ? 'CERTO' : 'ERRADO'}</b></p>
        <div class="feedback ${ok ? 'ok' : 'err'}">${rico(q.comentario)}</div></details>`;
    }).join('')}
    <div class="acoes"><button class="btn" id="novo">Novo simulado</button><a class="btn sec" href="#/">Painel</a></div>`;
  document.getElementById('novo').onclick = () => { SIM = null; vSimulado(); };
}

/* ================= Progresso e backup ================= */
function vProgresso() {
    const dias = Object.keys(S.tempo.porDia).sort().slice(-7);
  app.innerHTML = `<h1>Progresso</h1>
    <div class="card"><h3>Por grupo</h3>${GRUPOS().map(g => { const sg = statsGrupo(g.id); return `<details class="grupo-prog"><summary><span class="linha"><span class="t">${esc(g.titulo)}<br><small class="mut">${sg.resp}/${sg.total} respondidas · ${sg.lidas}/${sg.n} aulas lidas</small></span><span class="b">${barra(sg.taxa == null ? 0 : sg.taxa * 100, corTaxa(sg.taxa))}</span><span class="n">${sg.taxa == null ? '—' : pct(sg.taxa) + '%'}</span></span></summary>
      ${g.aulas.map(m => { const st = statsMod(m.id); return `<div class="linha sub"><span class="t"><a href="#/aula/${m.id}">${esc(m.titulo)}</a><br><small class="mut">${st.resp}/${st.total} respondidas · ${st.tentOk}/${st.tent} acertos nas tentativas${st.lida ? ' · lida' : ''}</small></span><span class="b">${barra(st.taxa == null ? 0 : st.taxa * 100, corTaxa(st.taxa))}</span><span class="n">${st.taxa == null ? '—' : pct(st.taxa) + '%'}</span></div>`; }).join('')}</details>`; }).join('')}</div>
    <div class="card"><h3>Tempo de estudo (últimos dias)</h3>${dias.length ? dias.map(d => { const mx = Math.max(...dias.map(x => S.tempo.porDia[x])); return `<div class="linha"><span class="t">${d.split('-').reverse().join('/')}</span><span class="b" style="width:60%">${barra(S.tempo.porDia[d] / mx * 100)}</span><span class="n" style="width:6rem">${fmtTempo(S.tempo.porDia[d])}</span></div>`; }).join('') : '<p class="mut">Ainda sem registro.</p>'}
      <p class="mut">Total: ${fmtTempo(S.tempo.total)} (contado apenas com a aba em foco)</p></div>
    <div class="card"><h3>Evolução nos simulados</h3>${graficoSimulados()}</div>
    <div class="card"><h3>Backup do progresso</h3>
      <p class="mut">Exporte para um arquivo JSON e importe em outro navegador ou computador.</p>
      <div class="acoes"><button class="btn" id="exp">Exportar JSON</button>
      <button class="btn sec" id="imp">Importar JSON</button><input type="file" id="arq" accept="application/json,.json" hidden>
      <button class="btn perigo" id="zera">Apagar tudo</button></div><p id="msg" class="mut"></p></div>`;
  const msg = t => { document.getElementById('msg').textContent = t; };
  document.getElementById('exp').onclick = () => {
    salvar();
    const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'progresso-portugues-cebraspe-' + hoje() + '.json'; a.click(); URL.revokeObjectURL(a.href);
    msg('Arquivo exportado.');
  };
  document.getElementById('imp').onclick = () => document.getElementById('arq').click();
  document.getElementById('arq').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (!d || typeof d !== 'object' || typeof d.aulas !== 'object' || typeof d.respostas !== 'object') throw new Error('formato');
        if (!confirm('Importar vai SUBSTITUIR o progresso atual deste navegador. Continuar?')) return;
        S = Object.assign(estadoPadrao(), d, { config: Object.assign(estadoPadrao().config, d.config || {}) });
        marcar(); navegar(); document.getElementById('msg').textContent = 'Progresso importado.';
      } catch (err) { msg('Arquivo inválido: não parece um backup desta plataforma.'); }
    };
    rd.readAsText(f);
  };
  document.getElementById('zera').onclick = () => {
    if (confirm('Apagar TODO o progresso deste navegador? Exporte um backup antes. Isso não pode ser desfeito.')) {
      const tema = S.config.tema; S = estadoPadrao(); S.config.tema = tema; marcar(); navegar();
    }
  };
}

function carregarScript(src) {
  return new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = res; document.body.appendChild(s); });
}
app.innerHTML = '<p class="mut">Carregando aulas e questões…</p>';
const ids = (window.GRUPOS || []).flatMap(g => g.aulas.map(a => a.id));
Promise.all(ids.flatMap(id => [carregarScript('data/aulas/' + id + '.js'), carregarScript('data/q/' + id + '.js')])).then(() => { _aulas = null; Object.keys(_porAula).forEach(k => delete _porAula[k]); window.addEventListener('hashchange', navegar); navegar(); });
})();
