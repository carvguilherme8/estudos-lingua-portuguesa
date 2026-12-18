// Valida o banco de aulas e questões: node tools/validar.js
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
global.window = {};
require(path.join(raiz, 'data', 'grupos.js'));
const erros = [], avisos = [];
let totalQ = 0, reais = 0, certos = 0;
const idsQ = new Set();
for (const g of window.GRUPOS) for (const a of g.aulas) {
  const fa = path.join(raiz, 'data', 'aulas', a.id + '.js'), fq = path.join(raiz, 'data', 'q', a.id + '.js');
  if (!fs.existsSync(fa)) { erros.push(`${a.id}: falta data/aulas/${a.id}.js`); continue; }
  if (!fs.existsSync(fq)) { erros.push(`${a.id}: falta data/q/${a.id}.js`); continue; }
  const antesA = (window.AULAS || []).length, antesQ = (window.QUESTOES || []).length;
  try { require(fa); require(fq); } catch (e) { erros.push(`${a.id}: ${e.message}`); continue; }
  const aula = window.AULAS.slice(antesA).find(x => x.id === a.id);
  if (!aula) erros.push(`${a.id}: arquivo de aula não registra o id ${a.id}`);
  else for (const k of ['resumo', 'regras', 'secoes', 'pegadinhas', 'exemplos', 'referencias'])
    if (!aula[k] || (Array.isArray(aula[k]) && !aula[k].length)) erros.push(`${a.id}: campo vazio ${k}`);
  const qs = window.QUESTOES.slice(antesQ);
  if (qs.length < 10) avisos.push(`${a.id}: só ${qs.length} questões`);
  for (const q of qs) {
    totalQ++;
    if (idsQ.has(q.id)) erros.push(`id repetido ${q.id}`); idsQ.add(q.id);
    if (q.aula !== a.id) erros.push(`${q.id}: aula "${q.aula}" diferente de ${a.id}`);
    if (!['C', 'E'].includes(q.gabarito)) erros.push(`${q.id}: gabarito inválido`);
    if (!q.afirmativa || !q.comentario) erros.push(`${q.id}: afirmativa ou comentário vazio`);
    if (!q.origem || !['real', 'inedita'].includes(q.origem.tipo)) erros.push(`${q.id}: origem inválida`);
    if (q.origem && q.origem.tipo === 'real') { reais++; if (!q.origem.orgao || !q.origem.ano || !q.origem.fonte) erros.push(`${q.id}: questão real sem órgão, ano ou fonte`); }
    if (q.gabarito === 'C') certos++;
  }
}
const nAulas = window.GRUPOS.reduce((s, g) => s + g.aulas.length, 0);
console.log(`${nAulas} aulas no mapa, ${(window.AULAS || []).length} carregadas, ${totalQ} questões (${reais} reais, ${totalQ - reais} inéditas; ${certos} C / ${totalQ - certos} E)`);
avisos.forEach(a => console.log('aviso:', a));
erros.forEach(e => console.log('ERRO:', e));
process.exit(erros.length ? 1 : 0);
