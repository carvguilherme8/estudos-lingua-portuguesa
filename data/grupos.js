/* Mapa do conteúdo: grupos (eixos do edital Cebraspe) e aulas curtas.
   Cada aula tem seu arquivo em data/aulas/<id>.js e suas questões em data/q/<id>.js.
   peso: incidência estimada na banca (1 a 5). */
window.GRUPOS = [
  { id: "int", titulo: "Compreensão e interpretação de textos", aulas: [
    { id: "int-ideia-central", titulo: "Tema, ideia central e tese", peso: 5 },
    { id: "int-explicito-parafrase", titulo: "Informações explícitas e paráfrase", peso: 5 },
    { id: "int-inferencia", titulo: "Inferência, pressuposto e subentendido", peso: 5 },
    { id: "int-intencao-ponto-de-vista", titulo: "Intenção comunicativa e ponto de vista do autor", peso: 5 },
    { id: "int-erros-leitura", titulo: "Extrapolação, redução e contradição", peso: 5 },
    { id: "int-sentido-contextual", titulo: "Sentido contextual de palavras e expressões", peso: 5 }
  ]},
  { id: "tip", titulo: "Tipologia, gêneros e variação", aulas: [
    { id: "tip-tipos-textuais", titulo: "Tipos textuais", peso: 4 },
    { id: "tip-generos", titulo: "Gêneros textuais", peso: 4 },
    { id: "tip-argumentacao", titulo: "Argumentação e tipos de argumento", peso: 4 },
    { id: "tip-variacao-formalidade", titulo: "Variação linguística e níveis de formalidade", peso: 3 },
    { id: "tip-funcoes-linguagem", titulo: "Funções da linguagem", peso: 2 },
    { id: "tip-discurso-relatado", titulo: "Discurso direto, indireto e indireto livre", peso: 3 }
  ]},
  { id: "coe", titulo: "Coesão e coerência", aulas: [
    { id: "coe-referenciacao", titulo: "Referenciação: anáfora, catáfora e elipse", peso: 5 },
    { id: "coe-pronomes-retomada", titulo: "Pronomes de retomada (este, esse, aquele, o qual, cujo)", peso: 5 },
    { id: "coe-substituicao-lexical", titulo: "Substituição lexical: sinônimos, hiperônimos e nominalização", peso: 4 },
    { id: "coe-repeticao", titulo: "Repetição como recurso coesivo", peso: 3 },
    { id: "coe-conectores-valores", titulo: "Conectores e seus valores semânticos", peso: 5 },
    { id: "coe-conectores-troca", titulo: "Troca de conectores e ajustes de modo verbal", peso: 5 },
    { id: "coe-coerencia-progressao", titulo: "Coerência, progressão e não contradição", peso: 4 },
    { id: "coe-tempos-modos", titulo: "Tempos e modos verbais na coesão e correlação verbal", peso: 4 }
  ]},
  { id: "mor", titulo: "Classes de palavras e morfologia", aulas: [
    { id: "mor-substantivo-adjetivo", titulo: "Substantivo e adjetivo: flexão e substantivação", peso: 3 },
    { id: "mor-artigo-numeral", titulo: "Artigo, numeral e interjeição", peso: 2 },
    { id: "mor-pronomes", titulo: "Pronomes: classificação e emprego", peso: 4 },
    { id: "mor-verbos-flexao", titulo: "Verbos: flexão e verbos irregulares", peso: 3 },
    { id: "mor-vozes-verbais", titulo: "Vozes verbais e transposição", peso: 4 },
    { id: "mor-adverbio", titulo: "Advérbio e locução adverbial", peso: 3 },
    { id: "mor-preposicao", titulo: "Preposição: valores e combinações", peso: 3 },
    { id: "mor-conjuncao", titulo: "Conjunção: classificação", peso: 4 },
    { id: "mor-funcoes-que", titulo: "Funções da palavra \"que\"", peso: 4 },
    { id: "mor-funcoes-se", titulo: "Funções da palavra \"se\"", peso: 4 },
    { id: "mor-formacao-palavras", titulo: "Estrutura e formação de palavras", peso: 2 }
  ]},
  { id: "sin", titulo: "Sintaxe da oração", aulas: [
    { id: "sin-sujeito", titulo: "Sujeito e oração sem sujeito", peso: 4 },
    { id: "sin-predicacao", titulo: "Predicado e transitividade verbal", peso: 4 },
    { id: "sin-complementos", titulo: "Objetos, complemento nominal e agente da passiva", peso: 4 },
    { id: "sin-adjuntos", titulo: "Adjunto adnominal x complemento nominal e adjunto adverbial", peso: 3 },
    { id: "sin-aposto-vocativo-predicativo", titulo: "Aposto, vocativo e predicativo", peso: 3 }
  ]},
  { id: "per", titulo: "Período composto", aulas: [
    { id: "per-coordenacao-termos", titulo: "Coordenação entre termos da oração", peso: 3 },
    { id: "per-coordenacao", titulo: "Orações coordenadas", peso: 4 },
    { id: "per-substantivas", titulo: "Orações subordinadas substantivas", peso: 4 },
    { id: "per-adjetivas", titulo: "Orações adjetivas: restritivas e explicativas", peso: 5 },
    { id: "per-adverbiais", titulo: "Orações subordinadas adverbiais", peso: 4 },
    { id: "per-reduzidas", titulo: "Orações reduzidas e desenvolvidas", peso: 3 }
  ]},
  { id: "pon", titulo: "Pontuação", aulas: [
    { id: "pon-virgula-proibicoes", titulo: "Vírgula: quando é proibida", peso: 5 },
    { id: "pon-virgula-termos", titulo: "Vírgula com adjunto adverbial, aposto e vocativo", peso: 5 },
    { id: "pon-virgula-oracoes", titulo: "Vírgula entre orações", peso: 5 },
    { id: "pon-ponto-virgula-dois-pontos", titulo: "Ponto e vírgula e dois-pontos", peso: 4 },
    { id: "pon-travessao-parenteses-aspas", titulo: "Travessão, parênteses e aspas", peso: 4 },
    { id: "pon-ponto-reticencias", titulo: "Ponto final, interrogação, exclamação e reticências", peso: 2 }
  ]},
  { id: "con", titulo: "Concordância", aulas: [
    { id: "con-verbal-geral", titulo: "Concordância verbal: regra geral e sujeito composto", peso: 4 },
    { id: "con-verbal-especial", titulo: "Concordância verbal: casos especiais", peso: 4 },
    { id: "con-verbos-impessoais-se", titulo: "Haver, fazer e verbos com \"se\"", peso: 4 },
    { id: "con-verbo-ser", titulo: "Concordância do verbo ser", peso: 3 },
    { id: "con-nominal", titulo: "Concordância nominal", peso: 4 }
  ]},
  { id: "reg", titulo: "Regência e crase", aulas: [
    { id: "reg-verbal", titulo: "Regência verbal", peso: 4 },
    { id: "reg-nominal", titulo: "Regência nominal", peso: 3 },
    { id: "reg-relativo-preposicao", titulo: "Preposição antes do pronome relativo", peso: 4 },
    { id: "cra-regra-geral", titulo: "Crase: regra geral e casos proibidos", peso: 4 },
    { id: "cra-casos-especiais", titulo: "Crase: casos facultativos e especiais", peso: 4 }
  ]},
  { id: "col", titulo: "Colocação pronominal", aulas: [
    { id: "col-proclise", titulo: "Próclise: fatores de atração", peso: 4 },
    { id: "col-enclise-mesoclise", titulo: "Ênclise e mesóclise", peso: 3 },
    { id: "col-locucoes-verbais", titulo: "Pronomes átonos em locuções verbais", peso: 3 }
  ]},
  { id: "ree", titulo: "Reescrita de frases e parágrafos", aulas: [
    { id: "ree-substituicao", titulo: "Substituição de palavras e trechos", peso: 5 },
    { id: "ree-reorganizacao", titulo: "Reorganização de orações e períodos", peso: 5 },
    { id: "ree-formalidade", titulo: "Reescrita e níveis de formalidade", peso: 4 },
    { id: "ree-paralelismo", titulo: "Paralelismo sintático e semântico", peso: 3 }
  ]},
  { id: "sem", titulo: "Semântica e ortografia", aulas: [
    { id: "sem-relacoes-sentido", titulo: "Sinonímia, antonímia, polissemia e ambiguidade", peso: 4 },
    { id: "sem-paronimos-homonimos", titulo: "Parônimos e homônimos", peso: 3 },
    { id: "sem-figuras-linguagem", titulo: "Figuras de linguagem", peso: 3 },
    { id: "ort-acentuacao", titulo: "Acentuação gráfica", peso: 3 },
    { id: "ort-hifen", titulo: "Emprego do hífen", peso: 2 },
    { id: "ort-grafia", titulo: "Grafia: porquês, mal/mau, onde/aonde e letras", peso: 3 }
  ]},
  { id: "red", titulo: "Redação oficial", aulas: [
    { id: "red-atributos", titulo: "Atributos da redação oficial", peso: 3 },
    { id: "red-tratamento-fechos", titulo: "Pronomes de tratamento, vocativos e fechos", peso: 3 },
    { id: "red-documentos", titulo: "Padrão ofício e documentos oficiais", peso: 3 }
  ]}
];
