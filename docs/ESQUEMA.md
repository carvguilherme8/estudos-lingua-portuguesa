# Esquema de dados

O mapa do conteúdo fica em `data/grupos.js` (grupos do edital → aulas, com id, título e peso).
Cada aula tem dois arquivos com o MESMO id do mapa. Sem backend e sem módulos ES: cada arquivo só registra dados em variáveis globais.

## Aula: `data/aulas/<id>.js`
```js
(window.AULAS = window.AULAS || []).push({
  id: "pon-virgula-proibicoes",       // igual ao id em data/grupos.js
  resumo: "texto curto (string simples, sem HTML)",
  regras: ["regra-chave (pode ter <strong>, <em>, <code>)", "…"],          // 5 a 8
  secoes: [ { titulo: "…", html: "<p>…</p><ul><li>…</li></ul>" } ],        // 3 a 5; só p, ul, ol, li, strong, em, code, table simples
  pegadinhas: [ { titulo: "…", texto: "como o Cebraspe cobra e como não cair" } ],  // 3 a 5
  exemplos: [ { frase: "…", comentario: "…" } ],                          // 4 a 6
  referencias: ["Autor. Obra. Edição/ano, capítulo/seção.", "https://… (fonte consultada)"]
});
```
Título e peso vêm de `data/grupos.js`; não repita aqui.

## Questões: `data/q/<id>.js`
```js
(window.QUESTOES = window.QUESTOES || []).push(
  {
    id: "pon-virgula-proibicoes-01",   // <id da aula>-NN
    aula: "pon-virgula-proibicoes",
    textoBase: null,                   // ou texto-base (string)
    afirmativa: "afirmação a ser julgada (Certo ou Errado)",
    gabarito: "C",                     // "C" ou "E"
    comentario: "justificativa detalhada citando a regra ou o trecho",
    origem: { tipo: "inedita" }
      // ou { tipo: "real", orgao: "…", ano: 2023, cargo: "…", fonte: "URL da prova/gabarito oficial" }
  }
);
```
