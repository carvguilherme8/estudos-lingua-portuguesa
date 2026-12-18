(function () {
'use strict';

/* ================= Dados e estado ================= */
const KEY = 'lp-cebraspe-v1';
const DIA = 864e5;
const INTERVALOS_REVISAO = [1, 3, 7, 15, 30, 60]; // dias

const MODS = () => (window.CONTEUDO || []).slice().sort((a, b) => a.id.localeCompare(b.id));
const QS = () => window.QUESTOES || [];
const mod = id => MODS().find(m => m.id === id);
const qsDe = id => QS().filter(q => q.modulo === id);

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

  const motivos = [`${m.titulo.split(/[:—(]/)[0].trim()} tem peso ${m.peso} no Cebraspe`];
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

/* ================= Tema ================= */
function temaAtual() { return document.documentElement.getAttribute('data-tema') || 'claro'; }
document.getElementById('btnTema').addEventListener('click', () => {
  const t = temaAtual() === 'escuro' ? 'claro' : 'escuro';
  document.documentElement.setAttribute('data-tema', t);
  S.config.tema = t; marcar();
});

/* ================= Componentes ================= */
function badgeOrigem(q) {
  const o = q.origem || { tipo: 'inedita' };
  if (o.tipo === 'real') return `<span class="tag real">Real — ${esc(o.orgao)} ${esc(o.ano)}${o.cargo ? ' · ' + esc(o.cargo) : ''}</span>`;
  return '<span class="tag ined">[Inédita - Estilo Cebraspe]</span>';
}
function barra(valor, cls) { return `<div class="barra"><i class="${cls || ''}" style="width:${Math.max(0, Math.min(100, valor))}%"></i></div>`; }
function corTaxa(t) { return t == null ? '' : t >= .7 ? 'ok' : t >= .5 ? 'warn' : 'err'; }

function graficoBarras(lista) {
  // lista: [{rot, valor(0-1|null)}]
  const W = 640, L = 150, H = lista.length * 26 + 10;
  const linhas = lista.map((it, i) => {
    const y = i * 26 + 6, w = it.valor == null ? 0 : (W - L - 50) * it.valor;
    const cor = it.valor == null ? 'var(--bord)' : `var(--${corTaxa(it.valor)})`;
    return `<text x="0" y="${y + 13}">${esc(it.rot)}</text>
      <rect x="${L}" y="${y}" width="${W - L - 50}" height="16" rx="4" fill="var(--bord)" opacity=".5"/>
      <rect x="${L}" y="${y}" width="${w}" height="16" rx="4" fill="${cor}"/>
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
    <line x1="${P}" x2="${W - 10}" y1="${y(0)}" y2="${y(0)}" stroke="var(--bord)"/>
    <text x="0" y="${y(0) + 4}">0%</text><text x="0" y="${y(100) + 4}">100%</text>
    <polyline points="${pts}" fill="none" stroke="var(--pri)" stroke-width="2.5"/>
    ${sims.map((s, i) => `<circle cx="${x(i)}" cy="${y(val(s))}" r="4" fill="var(--pri)"><title>${fmtData(s.data)}: ${s.nota} / ${s.total}</title></circle>`).join('')}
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
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navegar);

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
    proximo = `<div class="card destaque ${topo.nivel === 'alta' ? 'alta' : topo.nivel === 'média' ? 'media' : ''}">
      <span class="tag">Próximo passo recomendado</span><span class="tag peso">Índice ${Math.round(topo.indice)}</span>
      <h2 style="margin-top:.5rem">${esc(topo.m.titulo)}</h2>
      <p>${esc(topo.texto)}</p>
      <div class="acoes">${qBtn}${aulaBtn}</div></div>`;
  }

  app.innerHTML = `<h1>O que estudar agora?</h1>${sem}${proximo}
    <div class="grade">
      <div class="card stat"><b>${fmtTempo(hojeSeg)}</b><span>estudado hoje</span></div>
      <div class="card stat"><b>${fmtTempo(S.tempo.total)}</b><span>tempo total</span></div>
      <div class="card stat"><b>${lidas}/${MODS().length}</b><span>aulas lidas</span></div>
      <div class="card stat"><b>${respTot}/${totQ}</b><span>questões respondidas</span></div>
      <div class="card stat"><b>${S.simulados.length}</b><span>simulados concluídos</span></div>
    </div>
    ${venc.length ? `<div class="card"><h3>Revisões vencidas</h3>${venc.map(m => `<div class="linha"><span class="t">${esc(m.titulo)}</span><a class="btn sec" href="#/aula/${m.id}">Revisar</a></div>`).join('')}</div>` : ''}
    <h2>Ranking de prioridade</h2>
    <div class="card">${rk.map((p, i) => `<div class="linha">
      <span class="n mut">${i + 1}º</span>
      <span class="t"><a href="#/aula/${p.m.id}">${esc(p.m.titulo)}</a><br><small class="mut">Peso ${p.m.peso} · acerto ${p.st.taxa == null ? '—' : pct(p.st.taxa) + '%'} · ${p.st.resp}/${p.st.total} questões</small></span>
      <span class="b">${barra(p.indice, p.nivel === 'alta' ? 'err' : p.nivel === 'média' ? 'warn' : 'ok')}</span>
      <span class="n">${Math.round(p.indice)}</span></div>`).join('')}</div>
    <h2>Desempenho por tópico</h2>
    <div class="card">${graficoBarras(MODS().map(m => ({ rot: m.id.toUpperCase() + ' · ' + m.titulo.split(/[:—(]/)[0].trim().slice(0, 18), valor: statsMod(m.id).taxa })))}</div>
    <h2>Evolução nos simulados</h2>
    <div class="card">${graficoSimulados()}</div>`;
}

/* ================= Aulas ================= */
function vAulas() {
  app.innerHTML = `<h1>Aulas</h1>` + MODS().map(m => {
    const st = statsMod(m.id);
    return `<div class="card"><span class="tag peso">Peso ${m.peso}</span>${st.lida ? '<span class="tag ok">lida</span>' : ''}${st.vencida ? '<span class="tag ined">revisão vencida</span>' : ''}
      <h3><a href="#/aula/${m.id}">${esc(m.titulo)}</a></h3><p class="mut">${esc(m.resumo)}</p>
      <small class="mut">${st.total} questões · acerto ${st.taxa == null ? '—' : pct(st.taxa) + '%'}</small></div>`;
  }).join('');
}

function vAula(id) {
  const m = mod(id);
  if (!m) { app.innerHTML = '<p>Aula não encontrada. <a href="#/aulas">Voltar</a></p>'; return; }
  const st = statsMod(id), a = S.aulas[id];
  app.innerHTML = `<div class="aula"><p><a href="#/aulas">← Aulas</a></p>
    <span class="tag peso">Peso ${m.peso}</span>${a && a.lida ? `<span class="tag">lida em ${fmtData(a.lida)}${a.proxima ? ' · próxima revisão ' + fmtData(a.proxima) : ''}</span>` : ''}
    <h1>${esc(m.titulo)}</h1><p>${esc(m.resumo)}</p>
    <h2>Regras-chave</h2><div class="card"><ul>${m.regras.map(r => `<li>${r}</li>`).join('')}</ul></div>
    ${m.secoes.map(s => `<h2>${esc(s.titulo)}</h2>${s.html}`).join('')}
    <h2>Pegadinhas clássicas do Cebraspe</h2>${m.pegadinhas.map(p => `<div class="pegadinha"><b>${esc(p.titulo)}</b><br>${p.texto}</div>`).join('')}
    <h2>Exemplos comentados</h2>${m.exemplos.map(e => `<div class="exemplo"><em>${e.frase}</em>${e.comentario}</div>`).join('')}
    <h2>Referências</h2><ul class="mut">${m.referencias.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
    <div class="acoes">
      <button class="btn" id="btnLida">${a && a.lida ? 'Marcar como revisada' : 'Marcar como lida'}</button>
      ${st.total ? `<a class="btn sec" href="#/treino?mod=${id}&filtro=todas&iniciar=1">Praticar ${st.total} questões</a>` : ''}
    </div></div>`;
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
  let qs = modId && modId !== 'todos' ? qsDe(modId) : QS();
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
  const opts = MODS().map(m => `<option value="${m.id}">${esc(m.titulo)} (${qsDe(m.id).length})</option>`).join('');
  app.innerHTML = `<h1>Treino por tópico</h1><div class="card"><div class="form">
    <div><label for="fMod">Tópico</label><select id="fMod"><option value="todos">Todos os tópicos (${QS().length})</option>${opts}</select></div>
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
  const m = mod(q.modulo);
  const resp = T.resp;
  const cls = v => resp ? (v === q.gabarito ? 'certa' : v === resp ? 'errada' : '') : '';
  app.innerHTML = `<p class="mut">Questão ${T.i + 1} de ${T.fila.length} · ${esc(m ? m.titulo : q.modulo)}</p>
    <div class="card">${badgeOrigem(q)}
    ${q.textoBase ? `<div class="texto-base">${esc(q.textoBase)}</div>` : ''}
    <p class="afirm">${esc(q.afirmativa)}</p>
    <div class="resp"><button data-v="C" class="${cls('C')}" ${resp ? 'disabled' : ''}>CERTO</button><button data-v="E" class="${cls('E')}" ${resp ? 'disabled' : ''}>ERRADO</button></div>
    ${resp ? `<div class="feedback ${resp === q.gabarito ? 'ok' : 'err'}"><b>${resp === q.gabarito ? 'Você acertou!' : 'Você errou.'}</b> Gabarito: ${q.gabarito === 'C' ? 'CERTO' : 'ERRADO'}.<br>${esc(q.comentario)}</div>
      <div class="acoes"><button class="btn" id="prox">${T.i + 1 < T.fila.length ? 'Próxima' : 'Finalizar'}</button></div>`
    : `<div class="acoes"><button class="btn sec" id="pular">Pular</button></div>`}</div>`;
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
  // distribui as questões proporcionalmente ao peso (maior resto), limitado ao banco disponível
  const mods = MODS().filter(m => qsDe(m.id).length);
  const somaPeso = mods.reduce((s, m) => s + m.peso, 0);
  n = Math.min(n, QS().length);
  const cota = {}; let atrib = 0;
  mods.forEach(m => { const x = n * m.peso / somaPeso; cota[m.id] = { f: Math.floor(x), r: x % 1 }; atrib += Math.floor(x); });
  mods.slice().sort((a, b) => cota[b.id].r - cota[a.id].r).forEach(m => { if (atrib < n) { cota[m.id].f++; atrib++; } });
  let fila = [];
  const sobra = [];
  mods.forEach(m => {
    const emb = embaralhar(qsDe(m.id)), k = Math.min(cota[m.id].f, emb.length);
    fila = fila.concat(emb.slice(0, k)); sobra.push(...emb.slice(k));
  });
  fila = fila.concat(embaralhar(sobra).slice(0, n - fila.length));
  return embaralhar(fila);
}

function vSimulado() {
  if (SIM && !SIM.fim) return vSimQuestao();
  if (SIM && SIM.fim) return vSimResultado();
  const disp = QS().length, c = S.config;
  const padrao = Math.min(30, disp);
  app.innerHTML = `<h1>Simulado cronometrado</h1><div class="card">
    <p>Prova mista com proporção dos temas baseada no <b>peso</b> de cada módulo na banca. Nota líquida no padrão Cebraspe.</p>
    <div class="form">
      <div><label for="sN">Nº de itens (máx. ${disp})</label><input id="sN" type="number" min="5" max="${disp}" value="${padrao}"></div>
      <div><label for="sT">Tempo (minutos)</label><input id="sT" type="number" min="5" max="300" value="${Math.round(padrao * 2.5)}"></div>
    </div>
    <p><label class="chk"><input type="checkbox" id="cAnula" ${c.regraAnula ? 'checked' : ''}> Regra real: 1 item errado anula 1 certo</label>
    <label class="chk"><input type="checkbox" id="cBranco" ${c.permitirBranco ? 'checked' : ''}> Permitir deixar em branco (sem pontuação)</label></p>
    <button class="btn" id="go" ${disp ? '' : 'disabled'}>Iniciar simulado</button></div>
    ${S.simulados.length ? `<h2>Histórico</h2><div class="card">${S.simulados.slice().reverse().map(s => `<div class="linha"><span class="t">${fmtData(s.data)} · ${s.total} itens · ${fmtTempo(s.duracao)}</span><span>${s.certos}C / ${s.errados}E / ${s.branco}B</span><b>${s.nota}</b></div>`).join('')}</div>` : ''}`;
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
  const m = mod(q.modulo), branco = S.config.permitirBranco;
  app.innerHTML = `<div class="card" style="display:flex;justify-content:space-between;align-items:center">
      <span>Item <b>${SIM.i + 1}</b>/${SIM.fila.length}</span><span class="cron" id="cron"></span></div>
    <div class="card"><p class="mut">${esc(m ? m.titulo : '')}</p>
      ${q.textoBase ? `<div class="texto-base">${esc(q.textoBase)}</div>` : ''}
      <p class="afirm">${esc(q.afirmativa)}</p>
      <div class="resp"><button data-v="C" class="${sel === 'C' ? 'sel' : ''}">CERTO</button><button data-v="E" class="${sel === 'E' ? 'sel' : ''}">ERRADO</button>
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
    <div class="grade"><div class="card stat"><b>${r.nota}</b><span>nota líquida (${r.anula ? 'C − E' : 'apenas C'}) de ${r.total}</span></div>
    <div class="card stat"><b style="color:var(--ok)">${r.certos}</b><span>certos</span></div>
    <div class="card stat"><b style="color:var(--err)">${r.errados}</b><span>errados</span></div>
    <div class="card stat"><b>${r.branco}</b><span>em branco</span></div>
    <div class="card stat"><b>${fmtTempo(r.duracao)}</b><span>tempo gasto</span></div></div>
    <h2>Gabarito comentado</h2>
    ${SIM.fila.map((q, i) => {
      const u = SIM.resp[q.id], ok = u === q.gabarito, br = !u || u === 'B';
      return `<details class="card"><summary><b>${i + 1}.</b> ${br ? '⚪ em branco' : ok ? '✅ certo' : '❌ errado'} — ${esc(q.afirmativa.slice(0, 90))}…</summary>
        ${badgeOrigem(q)}${q.textoBase ? `<div class="texto-base">${esc(q.textoBase)}</div>` : ''}<p class="afirm">${esc(q.afirmativa)}</p>
        <p>Sua resposta: <b>${br ? 'em branco' : u === 'C' ? 'CERTO' : 'ERRADO'}</b> · Gabarito: <b>${q.gabarito === 'C' ? 'CERTO' : 'ERRADO'}</b></p>
        <div class="feedback ${ok ? 'ok' : 'err'}">${esc(q.comentario)}</div></details>`;
    }).join('')}
    <div class="acoes"><button class="btn" id="novo">Novo simulado</button><a class="btn sec" href="#/">Painel</a></div>`;
  document.getElementById('novo').onclick = () => { SIM = null; vSimulado(); };
}

/* ================= Progresso e backup ================= */
function vProgresso() {
  const rk = MODS().map(m => ({ m, st: statsMod(m.id) }));
  const dias = Object.keys(S.tempo.porDia).sort().slice(-7);
  app.innerHTML = `<h1>Progresso</h1>
    <div class="card"><h3>Por tópico</h3>${rk.map(({ m, st }) => `<div class="linha"><span class="t">${esc(m.titulo)}<br><small class="mut">${st.resp}/${st.total} respondidas · ${st.tentOk}/${st.tent} acertos em ${st.tent} tentativas${st.lida ? ' · aula lida' : ''}</small></span>
      <span class="b">${barra(st.taxa == null ? 0 : st.taxa * 100, corTaxa(st.taxa))}</span><span class="n">${st.taxa == null ? '—' : pct(st.taxa) + '%'}</span></div>`).join('')}</div>
    <div class="card"><h3>Tempo de estudo (últimos dias)</h3>${dias.length ? dias.map(d => `<div class="linha"><span class="t">${d.split('-').reverse().join('/')}</span><span>${fmtTempo(S.tempo.porDia[d])}</span></div>`).join('') : '<p class="mut">Ainda sem registro.</p>'}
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

navegar();
})();
