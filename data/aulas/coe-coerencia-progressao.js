(window.AULAS = window.AULAS || []).push({
  id: "coe-coerencia-progressao",
  resumo: "Coerência é a propriedade que faz o texto ter sentido como um todo: as ideias se relacionam, não se contradizem, avançam e são compatíveis com o conhecimento de mundo partilhado. Coesão (as marcas linguísticas) ajuda, mas não garante coerência. O Cebraspe cobra o tema em itens sobre contradição, conectivo incompatível com a relação lógica, circularidade, função de um trecho na progressão do texto e manutenção da coerência quando períodos são deslocados ou invertidos.",
  regras: [
    "<strong>Coesão</strong> é a ligação formal entre as partes; <strong>coerência</strong> é a unidade de sentido. Um texto pode ter conectivos e pronomes e, ainda assim, ser incoerente; e pode ser coerente com poucos conectivos explícitos.",
    "<strong>Não contradição</strong>: o texto não pode afirmar e negar a mesma coisa nas mesmas condições, nem usar conectivo que contrarie a relação entre as ideias.",
    "<strong>Progressão</strong>: cada trecho retoma algo conhecido (tema) e acrescenta informação nova (rema). Repetir a mesma ideia com outras palavras gera <strong>circularidade</strong>.",
    "<strong>Continuidade/repetição</strong>: os referentes precisam ser mantidos ao longo do texto (por pronomes, sinônimos, elipse), para que o leitor saiba de que se fala.",
    "<strong>Relação/pertinência</strong>: os fatos relacionados precisam ser compatíveis com o conhecimento de mundo (choveu muito → reservatórios sobem, não baixam).",
    "Ao <strong>deslocar ou inverter períodos</strong>, verifique se algum pronome, expressão definida ou conectivo fica sem referente (<em>esse período</em>, <em>já</em>, <em>contudo</em> abrindo o texto).",
    "Ressalva não é contradição: <em>contudo</em>, <em>porém</em>, <em>no entanto</em> introduzem limitação ou contraponto, sem negar a afirmação anterior."
  ],
  secoes: [
    {
      titulo: "1. Coesão × coerência",
      html: `<p><strong>Coesão</strong> é visível na superfície: pronomes, conectivos, sinônimos, elipses. <strong>Coerência</strong> é construída na leitura: depende da lógica, do contexto e do conhecimento de mundo.</p>
<ul>
<li><strong>Coeso e incoerente</strong>: <em>Choveu muito na região; consequentemente, os reservatórios baixaram.</em> (há conectivo, mas a relação contraria o conhecimento de mundo)</li>
<li><strong>Coerente com pouca coesão explícita</strong>: <em>Chuva forte. Ruas alagadas. Aulas suspensas.</em> (o leitor infere causa e consequência)</li>
</ul>
<p>Por isso, item que afirma que “a ausência de conectivos torna o texto necessariamente incoerente” é errado.</p>`
    },
    {
      titulo: "2. As metarregras de coerência",
      html: `<p>A linguística textual (Charolles, retomado por Koch e Travaglia) descreve quatro requisitos:</p>
<ol>
<li><strong>Repetição (continuidade)</strong>: os elementos do texto se mantêm e são retomados.</li>
<li><strong>Progressão</strong>: há acréscimo de informação nova; o texto não anda em círculos.</li>
<li><strong>Não contradição</strong>: nenhuma afirmação anula outra, nem explícita nem implicitamente.</li>
<li><strong>Relação</strong>: os fatos apresentados são pertinentes entre si e ao tema.</li>
</ol>
<p>Circularidade (tautologia) fere a progressão: <em>A educação é importante porque educar é fundamental.</em> A “justificativa” apenas repete a tese.</p>`
    },
    {
      titulo: "3. Progressão temática",
      html: `<p>Em cada período, há um <strong>tema</strong> (o que já é conhecido) e um <strong>rema</strong> (o que se diz de novo). A progressão pode ser:</p>
<ul>
<li><strong>Linear</strong>: o rema de um período vira tema do seguinte. <em>O Brasil tem grandes reservas de água. <strong>Essa abundância</strong>, contudo, é mal distribuída.</em></li>
<li><strong>Com tema constante</strong>: o mesmo tema recebe informações novas. <em>O ministro viajou a Genebra. Lá, ele se reuniu... Depois, ele seguiu...</em></li>
<li><strong>Com tema derivado</strong>: um hipertema se divide em subtemas (<em>O Norte... Já o Sudeste...</em>).</li>
</ul>
<p>Itens podem afirmar que um período “retoma informação anterior e acrescenta informação nova”: verifique os dois movimentos.</p>`
    },
    {
      titulo: "4. Ordem dos períodos e rupturas",
      html: `<p>Para julgar se a inversão ou o deslocamento de períodos preserva a coerência, procure:</p>
<ul>
<li><strong>Anáforas</strong> que perderiam o antecedente (<em>esse período</em>, <em>tal medida</em>, <em>ele</em>).</li>
<li><strong>Conectivos</strong> que pressupõem algo anterior (<em>contudo</em>, <em>além disso</em>, <em>já</em> contrastivo, <em>por isso</em>).</li>
<li><strong>Artigo definido</strong> com referente ainda não introduzido.</li>
<li><strong>Sequência temporal ou causal</strong> que seria invertida.</li>
</ul>
<p>Rupturas típicas: conectivo ilógico (<em>Estudou muito, portanto foi reprovado</em>), contradição interna (<em>a evasão caiu pela metade; por isso, segue crescendo</em>), mudança injustificada de referente, de tempo verbal ou de ponto de vista.</p>`
    }
  ],
  pegadinhas: [
    { titulo: "Ressalva confundida com contradição", texto: "Em “O Brasil tem grandes reservas de água. Essa abundância, contudo, é mal distribuída”, o item diz que <em>contudo</em> contradiz a primeira afirmação. Errado: a ressalva limita, não nega. O texto continua coerente." },
    { titulo: "Inversão de períodos com anáfora órfã", texto: "A banca propõe trocar a ordem de dois períodos e diz que a coerência se mantém. Se o período deslocado para o início traz <em>Durante esse período</em>, <em>Já</em>, <em>Contudo</em>, o referente ou o termo contrastado ainda não existe: errado." },
    { titulo: "Coesão tomada por coerência", texto: "O item afirma que, por haver conectivo (“consequentemente”), o texto é coerente. Conectivo não garante coerência: se a relação contraria a lógica ou o conhecimento de mundo, há incoerência." },
    { titulo: "Exigência de conectivos explícitos", texto: "Afirmações como “sem conectivos não há coerência” são falsas. Justaposição, pontuação (dois-pontos, ponto e vírgula) e a própria ordem das ideias podem estabelecer relações lógicas." },
    { titulo: "Paráfrase circular apresentada como progressão", texto: "Um trecho que repete a tese com outras palavras não faz o texto progredir. Itens que dizem que esse trecho “acrescenta argumento novo” são errados." }
  ],
  exemplos: [
    { frase: "“Estudou muito, portanto foi reprovado.”", comentario: "Incoerente: estudar muito leva a esperar aprovação; a relação adequada é de oposição (<em>mas</em>), não de conclusão." },
    { frase: "“A medida é imprescindível, embora seja desnecessária.”", comentario: "Contradição interna: algo não pode ser, ao mesmo tempo, imprescindível e desnecessário." },
    { frase: "“A segurança pública é essencial, pois sem segurança nada funciona, e a segurança é algo fundamental.”", comentario: "Circularidade: a justificativa repete a tese e não há progressão." },
    { frase: "“A biblioteca será reformada a partir de segunda. Durante esse período, o acervo ficará na escola vizinha.”", comentario: "Coerente na ordem dada; se os períodos forem invertidos, <em>esse período</em> perde o referente e a coerência se rompe." },
    { frase: "“Chuva forte. Ruas alagadas. Aulas suspensas.”", comentario: "Coerente sem conectivos: o leitor infere a sequência de causa e consequência pela ordem e pelo conhecimento de mundo." }
  ],
  referencias: [
    "KOCH, Ingedore Villaça; TRAVAGLIA, Luiz Carlos. A coerência textual. São Paulo: Contexto.",
    "KOCH, Ingedore Villaça. A coesão textual. São Paulo: Contexto.",
    "https://descomplica.com.br/blog/coesao-referencial-pronomes-retomadas-interpretacao-2/ (relação entre retomada, coerência e interpretação)"
  ]
});
