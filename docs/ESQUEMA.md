# Esquema de dados

Cada arquivo registra itens em variáveis globais (sem backend, sem módulos ES).

## Conteúdo: `data/conteudo/mNN.js`
```js
(window.CONTEUDO = window.CONTEUDO || []).push({
  id: "m01",                // m01..m10
  titulo: "…",
  peso: 5,                  // 1..5 (incidência no Cebraspe)
  resumo: "texto curto (string simples)",
  regras: ["regra-chave 1 (pode ter <strong>, <em>, <code>)", "…"],
  secoes: [                 // corpo teórico
    { titulo: "…", html: "<p>…</p><ul><li>…</li></ul>" }   // apenas p, ul, ol, li, strong, em, table simples
  ],
  pegadinhas: [ { titulo: "…", texto: "como o Cebraspe cobra e como evitar" } ],
  exemplos: [ { frase: "…", comentario: "…" } ],
  referencias: ["Autor. Obra. Edição/ano, capítulo/seção."]
});
```

## Questões: `data/questoes/qNN.js`
```js
(window.QUESTOES = window.QUESTOES || []).push(
  {
    id: "m01-01",            // único: <módulo>-<nn>
    modulo: "m01",
    textoBase: "texto-base opcional (string ou null)",
    afirmativa: "Julgue o item: afirmação a ser julgada",
    gabarito: "C",           // "C" (certo) ou "E" (errado)
    comentario: "justificativa detalhada citando a regra ou o trecho",
    origem: { tipo: "inedita" }
      // ou { tipo: "real", orgao: "…", ano: 2023, cargo: "…" } — SOMENTE se verificável
  },
  …
);
```
