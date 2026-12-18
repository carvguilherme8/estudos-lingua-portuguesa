(window.AULAS = window.AULAS || []).push({
  id: "pon-travessao-parenteses-aspas",
  resumo: "Travessão, parênteses e aspas são sinais de isolamento e de destaque. O travessão duplo isola termos ou orações intercaladas, como as vírgulas, com mais ênfase; o simples destaca um elemento final, introduz explicação ou marca a fala em diálogos. Os parênteses isolam informações acessórias (siglas, datas, comentários). As aspas marcam citação literal, ironia, estrangeirismo, neologismo ou uso especial de uma palavra. O Cebraspe cobra sobretudo a substituição de um sinal por outro e a regra do par: sinais de isolamento abrem e fecham com o mesmo sinal.",
  regras: [
    "O <strong>travessão duplo</strong> isola termo ou oração intercalada e pode ser substituído por <strong>par de vírgulas</strong> ou <strong>parênteses</strong>, mudando só o grau de destaque.",
    "Sinais de isolamento vêm <strong>em par e homogêneos</strong>: não se abre com travessão e fecha com vírgula, nem se mantém apenas um travessão de um par intercalado.",
    "O <strong>travessão simples</strong> destaca um elemento final, introduz explicação ou conclusão e, nesse uso, costuma alternar com <strong>dois-pontos</strong> ou vírgula.",
    "Em diálogos, o travessão simples <strong>introduz a fala</strong> do personagem e separa a fala do comentário do narrador.",
    "Os <strong>parênteses</strong> isolam informações acessórias: siglas, datas, referências, comentários. A vírgula, quando necessária, vem <strong>depois</strong> do parêntese de fechamento, nunca antes do de abertura.",
    "As <strong>aspas</strong> marcam citação literal, mas também ironia, estrangeirismo, neologismo, gíria ou palavra empregada em sentido especial.",
    "Travessão (—) não é hífen (-): o hífen une elementos de palavras; não se usa para isolar intercalações."
  ],
  secoes: [
    {
      titulo: "1. Travessão duplo: intercalação com destaque",
      html: `<p>O par de travessões tem a mesma função sintática do par de vírgulas: isola aposto, adjunto ou oração intercalada.</p>
<ul>
<li><em>A reforma — aprovada após longo debate — alterou o regime.</em></li>
<li><em>A reforma, aprovada após longo debate, alterou o regime.</em></li>
<li><em>A reforma (aprovada após longo debate) alterou o regime.</em></li>
</ul>
<p>As três versões são corretas. O travessão dá mais destaque; os parênteses, menos. O travessão é especialmente útil quando o trecho intercalado já contém vírgulas. O Manual de Comunicação do Senado admite vírgula logo após o travessão de fechamento quando a sintaxe exige pausa depois do trecho intercalado.</p>`
    },
    {
      titulo: "2. Travessão simples",
      html: `<ul>
<li><strong>Destaque final ou explicação:</strong> <em>Ele só queria uma coisa — descansar.</em> (equivale a dois-pontos)</li>
<li><strong>Conclusão inesperada:</strong> <em>Gastou tudo o que tinha — e foi pouco.</em></li>
<li><strong>Resumo de enumeração:</strong> <em>Casa, carro, emprego — tudo se perdeu.</em></li>
<li><strong>Fala em diálogo:</strong> <em>— Onde está o processo? — perguntou o juiz.</em></li>
</ul>
<p>Quando o travessão simples marca mudança de interlocutor no diálogo, não pode ser trocado por dois-pontos ou vírgula.</p>`
    },
    {
      titulo: "3. Parênteses",
      html: `<p>Isolam informações complementares, menos integradas à frase do que as isoladas por vírgulas:</p>
<ul>
<li>Siglas: <em>O Instituto Brasileiro de Geografia e Estatística (IBGE) divulgou os dados.</em></li>
<li>Datas e referências: <em>Graciliano Ramos (1892-1953) escreveu Vidas Secas.</em></li>
<li>Comentários e explicações: <em>Os dados (coletados em 2023) indicam queda.</em></li>
</ul>
<p>Pontuação junto aos parênteses: <em>Se o prazo terminar (o que é provável), o recurso será arquivado.</em> A vírgula vem depois do parêntese de fechamento, porque pertence à frase principal.</p>`
    },
    {
      titulo: "4. Aspas",
      html: `<ul>
<li><strong>Citação literal:</strong> <em>O relator afirmou que o texto era “inconstitucional”.</em></li>
<li><strong>Ironia:</strong> <em>O diretor classificou como “exemplar” a gestão que deixou dívidas.</em></li>
<li><strong>Estrangeirismo, neologismo ou gíria:</strong> <em>O “home office” tornou-se regra.</em> (também se usa itálico)</li>
<li><strong>Sentido especial ou metalinguagem:</strong> <em>A palavra “saudade” é difícil de traduzir.</em></li>
<li>Títulos de obras, em alguns padrões editoriais.</li>
</ul>
<p>Para o Cebraspe, a pergunta costuma ser qual o efeito das aspas no texto: citação, distanciamento, ironia ou destaque.</p>`
    }
  ],
  pegadinhas: [
    { titulo: "Par misto ou incompleto", texto: "A reescrita troca só um dos travessões por vírgula (<em>A reforma — aprovada ontem, entrou em vigor</em>) ou retira um deles. É Errado: o isolamento precisa abrir e fechar com o mesmo sinal." },
    { titulo: "Troca de travessões por vírgulas", texto: "Item: “os travessões poderiam ser substituídos por vírgulas, sem prejuízo da correção”. Em geral é Certo quando os travessões isolam termo intercalado. Verifique, porém, se o trecho já tem vírgulas internas, o que pode gerar ambiguidade." },
    { titulo: "Aspas só para citação", texto: "A banca afirma que as aspas indicam necessariamente citação literal. Errado: podem marcar ironia, distanciamento do autor, estrangeirismo ou sentido especial. O contexto define o valor." },
    { titulo: "Travessão simples por dois-pontos", texto: "Quando introduz explicação ou aposto no fim da frase, o travessão simples pode ser trocado por dois-pontos. Quando marca fala em diálogo, não." }
  ],
  exemplos: [
    { frase: "“A comissão — formada por especialistas de várias áreas — apresentou o relatório.”", comentario: "Travessões duplos isolando trecho intercalado; podem ser trocados por vírgulas ou parênteses." },
    { frase: "“A comissão — formada por especialistas, apresentou o relatório.”", comentario: "Errado: o isolamento abre com travessão e fecha com vírgula." },
    { frase: "“O resultado foi um só — a derrota.”", comentario: "Travessão simples com valor explicativo; poderia ser substituído por dois-pontos." },
    { frase: "“O Supremo Tribunal Federal (STF) julgou a ação.”", comentario: "Parênteses isolando a sigla, uso convencional." },
    { frase: "“Que “eficiência”: o serviço levou três meses para responder.”", comentario: "As aspas marcam ironia: o autor usa a palavra em sentido contrário ao literal." }
  ],
  referencias: [
    "BECHARA, Evanildo. Moderna Gramática Portuguesa. 37. ed. Rio de Janeiro: Nova Fronteira, 2009, capítulo sobre pontuação (travessão, parênteses e aspas).",
    "CUNHA, Celso; CINTRA, Lindley. Nova Gramática do Português Contemporâneo. Rio de Janeiro: Lexikon, capítulo “Pontuação”.",
    "https://www12.senado.leg.br/manualdecomunicacao/estilos/travessao (consultado: travessão duplo e simples, vírgula após o travessão, diferença entre travessão e hífen)",
    "https://www.direcaoconcursos.com.br/artigos/quando-usar-virgula (consultado: aposto isolado por vírgulas, travessões ou parênteses)"
  ]
});
