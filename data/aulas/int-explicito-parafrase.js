(window.AULAS = window.AULAS || []).push({
  id: "int-explicito-parafrase",
  resumo: "Itens introduzidos por “de acordo com o texto”, “segundo o texto” ou “o texto informa” pedem a localização de uma informação explícita, muitas vezes reformulada em paráfrase. O Cebraspe troca uma palavra, um quantificador, um tempo verbal ou uma relação lógica para ver se o candidato percebe que o sentido mudou. A paráfrase só é fiel se mantiver todas as informações e as relações entre elas.",
  regras: [
    "<strong>Informação explícita</strong> é a que está dita no texto, ainda que com outras palavras; não depende de dedução.",
    "<strong>Paráfrase</strong> é a reformulação que muda a forma (vocabulário, ordem, voz verbal, estrutura) e <strong>preserva o sentido</strong>.",
    "Compare a afirmativa com o trecho <strong>palavra-chave por palavra-chave</strong>: sujeito, ação, objeto, circunstâncias, quantidade e modalidade.",
    "Mudanças que quebram a paráfrase: <em>parte</em> → <em>todo</em>; <em>pode</em> → <em>vai</em>/<em>deve</em>; <em>alguns</em> → <em>todos</em>; passado → presente; causa → finalidade; simultaneidade → causa.",
    "A troca da voz ativa pela passiva (com o mesmo agente, tempo e modo) mantém o sentido: <em>Os técnicos atribuem X a Y</em> = <em>X é atribuído a Y pelos técnicos</em>.",
    "Conectores equivalentes podem ser trocados com os ajustes necessários: <em>A, mas B</em> ≈ <em>Embora A, B</em> (com o verbo da concessiva no subjuntivo).",
    "Para o Cebraspe, vale o que o texto diz: afirmação verdadeira no mundo, mas ausente do texto, torna errado um item “de acordo com o texto”."
  ],
  secoes: [
    {
      titulo: "1. O que é informação explícita",
      html: "<p>Informação explícita é aquela que pode ser apontada no texto: um dado, uma afirmação, uma atribuição de opinião. O item de compreensão literal costuma vir com comandos como <em>de acordo com o texto</em>, <em>segundo o texto</em>, <em>conforme o autor</em>, <em>o texto informa que</em>.</p><p>Nesses itens, o caminho é <strong>localizar o trecho</strong> e compará-lo com a afirmativa. Não se aceita completar o texto com conhecimento de mundo nem com deduções prováveis: a afirmação precisa estar lá, ainda que reformulada.</p>"
    },
    {
      titulo: "2. Paráfrase fiel: o que pode mudar e o que não pode",
      html: "<table><tr><th>Pode mudar (mantém o sentido)</th><th>Não pode mudar (altera o sentido)</th></tr><tr><td>Sinônimos adequados ao contexto</td><td>Quantificadores (<em>parte</em>, <em>alguns</em>, <em>todos</em>)</td></tr><tr><td>Ordem dos termos e das orações</td><td>Modalidade (<em>pode</em>, <em>deve</em>, <em>certamente</em>)</td></tr><tr><td>Voz ativa ↔ passiva</td><td>Tempo e aspecto (<em>cresceu</em> ≠ <em>cresce</em>)</td></tr><tr><td>Oração desenvolvida ↔ reduzida</td><td>Relação lógica (causa, concessão, condição, finalidade)</td></tr><tr><td>Nominalização (<em>crescer</em> → <em>crescimento</em>)</td><td>Agente da ação ou fonte da opinião</td></tr></table><p>Lembre-se de que a paráfrase pode tornar o texto mais curto ou mais longo, desde que não acrescente nem suprima informação relevante.</p>"
    },
    {
      titulo: "3. Fonte da informação: quem diz o quê",
      html: "<p>Em textos jornalísticos e de divulgação, o autor frequentemente <strong>atribui</strong> afirmações a terceiros: <em>segundo o instituto</em>, <em>os técnicos atribuem</em>, <em>o relatório recomenda</em>. A paráfrase deve manter essa atribuição.</p><ul><li>Se o texto diz que <em>os técnicos atribuem</em> parte do aumento ao trabalho remoto, não se pode afirmar que <em>o autor demonstra</em> essa causa.</li><li>Se o texto diz que o relatório <em>recomenda</em>, não se pode afirmar que ele <em>determina</em> ou <em>exige</em>.</li></ul>"
    },
    {
      titulo: "4. Roteiro de checagem para itens de reescrita com manutenção de sentido",
      html: "<ol><li>Sublinhe no trecho original os <strong>núcleos de sentido</strong>: quem, o quê, quanto, quando, com que certeza.</li><li>Verifique, na reescrita, se cada núcleo foi mantido.</li><li>Confira os <strong>conectores</strong>: <em>enquanto</em> (tempo/contraste) não equivale a <em>porque</em> (causa); <em>mas</em> pode virar <em>embora</em>, com ajuste de modo verbal.</li><li>Confira a <strong>modalização</strong>: <em>pode ter</em> não equivale a <em>terá</em>.</li><li>Só então avalie a correção gramatical (concordância, regência, pontuação), porque muitos itens pedem sentido <em>e</em> correção.</li></ol>"
    }
  ],
  pegadinhas: [
    { titulo: "“Parte” que vira “todo”", texto: "O texto diz que os técnicos atribuem <em>parte</em> do aumento a um fator; o item diz que esse fator é <em>a causa</em> ou <em>a causa exclusiva</em>. A supressão do quantificador muda o sentido e torna o item Errado." },
    { titulo: "Troca de modalidade", texto: "O texto diz que algo <em>pode</em> ter efeito; o item reescreve com <em>terá</em> ou <em>tem</em>. A possibilidade vira certeza, e a reescrita deixa de ser paráfrase." },
    { titulo: "Conector que muda a relação lógica", texto: "O texto usa <em>enquanto</em> para comparar dois dados simultâneos; o item reescreve com <em>porque</em>, criando uma causa que o texto não estabelece. Confira sempre o valor do conector substituto." },
    { titulo: "Item verdadeiro no mundo, ausente do texto", texto: "Comando “de acordo com o texto” seguido de uma afirmação correta na realidade, mas que o texto não menciona. Para o Cebraspe, vale o texto: o item é Errado." }
  ],
  exemplos: [
    { frase: "Original: “O consumo cresceu 12%, enquanto a população aumentou 4%.” Reescrita: “Enquanto a população aumentou 4%, o consumo cresceu 12%.”", comentario: "Paráfrase fiel. Apenas a ordem das orações mudou; os dados e a relação de simultaneidade/contraste foram mantidos." },
    { frase: "Original: “A medida pode reduzir as filas.” Reescrita: “A medida reduzirá as filas.”", comentario: "Não é paráfrase. O verbo modal <em>pode</em> indica possibilidade; o futuro <em>reduzirá</em> apresenta o fato como certo." },
    { frase: "Original: “Os técnicos atribuem parte do aumento ao trabalho remoto.” Reescrita: “Parte do aumento é atribuída ao trabalho remoto pelos técnicos.”", comentario: "Paráfrase fiel. A voz passiva analítica mantém o agente (<em>pelos técnicos</em>), o tempo (presente) e o quantificador (<em>parte</em>)." },
    { frase: "Original: “O relatório recomenda campanhas, mas ressalva que a redução de perdas pode ser mais eficaz.” Reescrita: “Embora recomende campanhas, o relatório ressalva que a redução de perdas pode ser mais eficaz.”", comentario: "Paráfrase fiel. A relação adversativa foi convertida em concessiva, com o verbo no subjuntivo (<em>recomende</em>), sem prejuízo do sentido." },
    { frase: "Original: “Segundo o instituto, a inflação desacelerou.” Item: “O autor do texto comprova que a inflação desacelerou.”", comentario: "Errado. A informação é atribuída ao instituto, e o autor apenas a relata; além disso, <em>comprova</em> acrescenta uma ação que o texto não registra." }
  ],
  referencias: [
    "KOCH, Ingedore Villaça; ELIAS, Vanda Maria. Ler e compreender: os sentidos do texto. São Paulo: Contexto, 2006.",
    "FIORIN, José Luiz; SAVIOLI, Francisco Platão. Para entender o texto: leitura e redação. São Paulo: Ática.",
    "https://concursos.estrategia.com/portal/questoes-de-interpretacao-de-texto-dez-dicas-para-nao-errar/ (comparação do sentido das assertivas com o texto e palavras-chave)",
    "https://blog.grancursosonline.com.br/interpretacao-de-texto-como-parar-de-achar-e-comecar-a-acertar-questoes/amp/ (o Cebraspe trabalha reescrita de trechos e alterações sutis de sentido)"
  ]
});
