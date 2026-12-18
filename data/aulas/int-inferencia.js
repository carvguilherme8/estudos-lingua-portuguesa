(window.AULAS = window.AULAS || []).push({
  id: "int-inferencia",
  resumo: "Inferir é extrair do texto uma informação que não está dita, mas que decorre necessariamente de suas pistas. Os implícitos dividem-se em pressupostos, marcados na própria estrutura linguística e resistentes à negação, e subentendidos, que dependem do contexto e podem ser negados pelo enunciador. Comandos como “infere-se”, “depreende-se” e “conclui-se” pedem conclusão necessária, e não apenas possível.",
  regras: [
    "<strong>Inferência válida</strong> nasce de pistas do texto; <strong>extrapolação</strong> nasce de suposições do leitor.",
    "<strong>Pressuposto</strong>: informação implícita ligada a uma marca linguística, que se mantém mesmo na negação do enunciado (<em>Ele deixou de fumar</em> / <em>Ele não deixou de fumar</em> → ele fumava).",
    "<strong>Subentendido</strong>: insinuação que depende do contexto e da situação; o enunciador pode negar que a tenha feito.",
    "Marcadores de pressuposição: verbos de mudança ou permanência (<em>deixar de, passar a, voltar a, continuar</em>), verbos factivos (<em>lamentar, saber, descobrir, perceber</em>), advérbios (<em>ainda, já, também, de novo</em>), conjunções e operadores (<em>nem, até, mesmo</em>), clivadas (<em>foi X que</em>) e descrições definidas.",
    "Use o <strong>teste da negação</strong>: negue o enunciado; se a informação implícita sobrevive, é pressuposto.",
    "<em>Até</em> e <em>mesmo</em> indicam o ponto extremo de uma escala e incluem os demais casos; não significam exclusividade.",
    "Inferência exige <strong>necessidade lógica</strong>: se a conclusão é apenas provável ou compatível com o texto, o item de “infere-se” tende a ser errado."
  ],
  secoes: [
    {
      titulo: "1. Inferência: dizer sem dizer",
      html: "<p>Todo texto comunica mais do que explicita. O leitor competente reconstrói o não dito a partir de pistas: palavras escolhidas, conectores, tempos verbais, pontuação, contexto. Nas provas, os comandos <em>infere-se</em>, <em>depreende-se</em>, <em>conclui-se</em>, <em>o texto permite concluir</em> e <em>subentende-se</em> pedem esse tipo de leitura.</p><p>O critério de correção é rigoroso: a inferência deve ser <strong>autorizada</strong> pelo texto. Não basta que seja plausível. Se o texto diz que <em>a safra deste ano superou as expectativas, ao contrário do ano passado</em>, infere-se que no ano passado a safra não superou as expectativas; não se infere que tenha sido menor que a deste ano, porque as expectativas de cada ano podem ser diferentes.</p>"
    },
    {
      titulo: "2. Pressupostos e seus marcadores",
      html: "<p>O pressuposto é apresentado como informação já aceita, que o enunciado não discute. Ele está ancorado em marcas linguísticas:</p><table><tr><th>Marcador</th><th>Exemplo</th><th>Pressuposto</th></tr><tr><td>Verbos de mudança/continuidade</td><td>A biblioteca <em>voltou a</em> abrir aos sábados.</td><td>Já abria antes e deixou de abrir.</td></tr><tr><td>Verbos factivos</td><td>A empresa <em>lamentou</em> que o sistema tenha falhado.</td><td>O sistema falhou.</td></tr><tr><td>Advérbios</td><td>Marcos <em>também</em> perdeu o voo.</td><td>Outra pessoa perdeu o voo.</td></tr><tr><td><em>Nem</em></td><td><em>Nem</em> o diretor resolveu o problema.</td><td>Outros também não resolveram.</td></tr><tr><td>Clivadas</td><td><em>Foi</em> a equipe B <em>que</em> venceu.</td><td>Alguma equipe venceu.</td></tr><tr><td>Descrição definida</td><td><em>O novo diretor</em> chegou.</td><td>Existe um novo diretor.</td></tr></table>"
    },
    {
      titulo: "3. Subentendidos: o que depende do contexto",
      html: "<p>O subentendido não está preso a uma palavra; resulta da situação. Quando a mãe pergunta <em>Você vai sair com esse casaco?</em> olhando o céu carregado, o filho entende uma advertência (vai chover, o casaco é inadequado). Mas a mãe pode dizer que apenas fez uma pergunta: o subentendido é <strong>cancelável</strong>.</p><p>Por isso, a banca considera errado o item que classifica um subentendido como pressuposto ou que apresenta uma insinuação contextual como informação garantida por marca linguística.</p>"
    },
    {
      titulo: "4. Teste da negação e limites da inferência",
      html: "<ol><li>Negue o enunciado: <em>A biblioteca não voltou a abrir aos sábados.</em></li><li>Verifique se a informação implícita continua: ainda se entende que ela abria aos sábados antes. Logo, é pressuposto.</li><li>Faça o mesmo com o subentendido: <em>Você não vai sair com esse casaco?</em> já não sugere a mesma advertência.</li></ol><p>Cuidado com restrições. Em <em>Os aprovados que apresentarem a documentação até sexta-feira serão nomeados</em>, a oração adjetiva restritiva limita o grupo: não se infere que <em>todos</em> os aprovados serão nomeados.</p>"
    }
  ],
  pegadinhas: [
    { titulo: "Subentendido vendido como pressuposto", texto: "O item afirma que o enunciado “pressupõe”, por marca linguística, algo que só se depreende do contexto (uma advertência, uma crítica velada). Se não há marcador e a insinuação pode ser negada, é subentendido, e o item é Errado." },
    { titulo: "“Até” lido como exclusividade", texto: "Em <em>Até os especialistas se surpreenderam</em>, o operador indica que os especialistas são o caso mais improvável de uma série de surpreendidos. Afirmar que só eles se surpreenderam inverte o sentido." },
    { titulo: "Inferência provável, mas não necessária", texto: "O item propõe uma conclusão compatível com o texto (por exemplo, comparar safras de anos diferentes), mas que não decorre dele. Comandos como “infere-se” exigem necessidade lógica." },
    { titulo: "Restrição ignorada", texto: "Orações adjetivas restritivas, condicionais e expressões como <em>desde que</em> limitam o alcance da afirmação. O item que generaliza para <em>todos</em> ignora essa limitação." }
  ],
  exemplos: [
    { frase: "“O governo continua investindo em saneamento.”", comentario: "Pressupõe que o governo já investia antes. A informação se mantém em “O governo não continua investindo em saneamento”." },
    { frase: "“Ainda há vagas para o curso.”", comentario: "<em>Ainda</em> pressupõe a continuidade de uma situação anterior (havia vagas e continua havendo). A ideia de que as vagas acabarão em breve é, no máximo, subentendido contextual." },
    { frase: "“Descobri que o contrato estava vencido.”", comentario: "O verbo factivo <em>descobrir</em> pressupõe que o contrato estava, de fato, vencido; a negação (“Não descobri que...”) mantém esse pressuposto." },
    { frase: "Chefe, às 18h30, ao funcionário: “Ainda por aqui?”", comentario: "O subentendido (elogio à dedicação ou sugestão de que já devia ter saído) depende do contexto e pode ser negado. Já o pressuposto de <em>ainda</em> (o funcionário estava ali antes) é linguístico." },
    { frase: "“Ao contrário do ano passado, a safra deste ano superou as expectativas.”", comentario: "Infere-se que a safra anterior não superou as expectativas. Não se infere que tenha sido menor em volume, pois a comparação é com as expectativas de cada ano." }
  ],
  referencias: [
    "DUCROT, Oswald. Princípios de semântica linguística (dizer e não dizer). São Paulo: Cultrix, 1977.",
    "KOCH, Ingedore Villaça. Argumentação e linguagem. São Paulo: Cortez.",
    "FIORIN, José Luiz; SAVIOLI, Francisco Platão. Para entender o texto: leitura e redação. São Paulo: Ática (lição sobre implícitos: pressupostos e subentendidos).",
    "https://www.todamateria.com.br/pressuposto-e-subentendido-diferenca-exemplos-e-teste-da-negacao/ (marcadores de pressuposição e teste da negação)",
    "https://blog.grancursosonline.com.br/interpretacao-de-texto-como-parar-de-achar-e-comecar-a-acertar-questoes/amp/ (inferência nasce do texto; extrapolação, do leitor)"
  ]
});
