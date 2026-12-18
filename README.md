# Estudos de Língua Portuguesa — Padrão Cebraspe

Plataforma pessoal de estudos (HTML, CSS e JavaScript puros, sem backend) para concursos da banca Cebraspe.

## Como usar
Abra `index.html` no navegador. O progresso fica no `localStorage`; use **Progresso → Exportar JSON** para fazer backup.

## Estrutura
```
index.html            página única (rotas por hash)
styles.css            estilos, modo claro/escuro
app.js                lógica: painel, recomendação, treino, simulado, backup
data/grupos.js        mapa do conteúdo: 13 grupos do edital e 74 aulas (com peso 1–5)
data/aulas/<id>.js    teoria de cada aula
data/q/<id>.js        10 questões Certo/Errado de cada aula (740 no total)
tools/validar.js      valida o banco: node tools/validar.js
docs/ESQUEMA.md       formato dos dados para expandir o banco
```
index.html            página única (rotas por hash)
styles.css            estilos, modo claro/escuro
app.js                lógica: painel, recomendação, treino, simulado, backup
data/conteudo/mNN.js  aulas (10 módulos, com peso 1–5)
data/questoes/qNN.js  questões Certo/Errado (10 por módulo)
docs/ESQUEMA.md       formato dos dados para expandir o banco
```

## Observações
- Todas as questões atuais são **[Inédita - Estilo Cebraspe]**. Para incluir uma real, use `origem: { tipo: "real", orgao, ano, cargo }`.
- O conteúdo foi redigido sem consulta direta às fontes; confira pontos sensíveis (Manual de Redação, hífen, regência) antes de confiar neles.
