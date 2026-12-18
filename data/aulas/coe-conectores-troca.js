(window.AULAS = window.AULAS || []).push({
  id: "coe-conectores-troca",
  resumo: "O item mais típico do Cebraspe sobre conectores é o de substituição: “a substituição de X por Y manteria a correção gramatical e o sentido do texto”. Para julgá-lo, é preciso verificar três coisas: se a relação lógica se mantém, se o modo e o tempo verbais continuam compatíveis com o novo conector (indicativo, subjuntivo, infinitivo) e se a pontuação e a estrutura sintática se ajustam à troca.",
  regras: [
    "Primeiro, nomeie a relação nas duas versões (causa, concessão, oposição, conclusão etc.). Relação diferente = sentido alterado = item errado.",
    "Concessivas (<strong>embora, ainda que, mesmo que, conquanto, se bem que</strong>) exigem <strong>subjuntivo</strong>; <strong>apesar de</strong> exige substantivo ou <strong>infinitivo</strong> (<em>apesar de ter estudado</em>).",
    "<strong>Caso</strong> exige presente ou imperfeito do subjuntivo (<em>caso falte</em>, <em>caso faltasse</em>); <strong>se</strong> admite futuro do subjuntivo (<em>se faltar</em>). <em>Caso faltar</em> é erro.",
    "Trocar <strong>mas</strong> (adversativa) por <strong>embora</strong> (concessiva) exige reestruturação: o conector passa para a outra oração e o verbo vai para o subjuntivo (<em>Estudou, mas não passou</em> → <em>Embora tenha estudado, não passou</em>).",
    "Adversativas pospostas (<strong>contudo, todavia, no entanto, porém, entretanto</strong>) podem deslocar-se na oração, isoladas por vírgulas; <strong>mas</strong> fica sempre no início da oração.",
    "<strong>Porquanto</strong> é causal/explicativo (= porque), e não conclusivo; <strong>portanto</strong> é conclusivo. Parônimos são alvo frequente.",
    "Equivalências seguras: <em>porque = visto que = uma vez que = já que</em> (causa); <em>para que = a fim de que</em> (finalidade); <em>portanto = logo = por conseguinte</em> (conclusão); <em>mas = porém = contudo = todavia</em> (oposição)."
  ],
  secoes: [
    {
      titulo: "1. Roteiro para julgar a substituição",
      html: `<ol>
<li><strong>Relação lógica</strong>: qual o valor do conector original? E do proposto? Devem coincidir.</li>
<li><strong>Modo verbal</strong>: o novo conector exige subjuntivo, indicativo ou infinitivo? O verbo da oração foi ajustado?</li>
<li><strong>Posição e pontuação</strong>: o novo conector pode ocupar a mesma posição? Requer vírgulas, ponto e vírgula?</li>
<li><strong>Estrutura</strong>: coordenação e subordinação não se trocam sem reorganizar o período.</li>
<li><strong>Correlação de tempos</strong>: passado na principal pede imperfeito do subjuntivo na subordinada; presente pede presente.</li>
</ol>
<p>Só se a resposta for “sim” em todos os passos o item é certo.</p>`
    },
    {
      titulo: "2. Conectores e o modo verbal que exigem",
      html: `<table>
<tr><th>Conector</th><th>Exige</th><th>Exemplo correto</th></tr>
<tr><td>embora, ainda que, mesmo que, conquanto</td><td>subjuntivo</td><td><em>Embora os recursos <strong>sejam</strong> escassos...</em></td></tr>
<tr><td>apesar de, a despeito de</td><td>infinitivo ou substantivo</td><td><em>Apesar de os recursos <strong>serem</strong> escassos...</em></td></tr>
<tr><td>caso, contanto que, a menos que, desde que (condicional)</td><td>subjuntivo (presente/imperfeito)</td><td><em>Caso o candidato <strong>falte</strong>...</em></td></tr>
<tr><td>se (condicional)</td><td>futuro ou imperfeito do subjuntivo</td><td><em>Se o candidato <strong>faltar</strong>...</em></td></tr>
<tr><td>para que, a fim de que</td><td>subjuntivo</td><td><em>para que os interessados <strong>se preparem</strong></em></td></tr>
<tr><td>para, a fim de</td><td>infinitivo</td><td><em>a fim de <strong>se prepararem</strong></em></td></tr>
<tr><td>porque, visto que, já que, uma vez que</td><td>indicativo</td><td><em>visto que o sistema <strong>apresentou</strong> falhas</em></td></tr>
</table>`
    },
    {
      titulo: "3. De coordenação para subordinação (e vice-versa)",
      html: `<p>Adversativa → concessiva: <em>Os índices melhoraram, <strong>mas</strong> o desemprego persiste.</em> → <em><strong>Embora</strong> os índices tenham melhorado, o desemprego persiste.</em> O conector muda de oração (passa a introduzir o fato que se admite) e o verbo vai para o subjuntivo.</p>
<p>Concessiva → adversativa: <em><strong>Embora</strong> a lei seja clara, há divergências.</em> → <em>A lei é clara; há, <strong>no entanto</strong>, divergências.</em> O verbo volta ao indicativo.</p>
<p>Causa → conclusão: <em>O relatório foi refeito <strong>porque</strong> os dados eram inconsistentes.</em> → <em>Os dados eram inconsistentes; <strong>portanto</strong>, o relatório foi refeito.</em> A ordem das orações se inverte.</p>
<p>Trocas que apenas substituem a palavra sem ajustar o restante costumam gerar erro gramatical ou mudança de sentido.</p>`
    },
    {
      titulo: "4. Pontuação na troca",
      html: `<ul>
<li><strong>Mas</strong> é precedido de vírgula e inicia a oração: <em>Estudou, mas não passou.</em></li>
<li><strong>Contudo, todavia, no entanto</strong> podem vir no início (após vírgula ou ponto e vírgula) ou intercalados: <em>Estudou; não passou, contudo.</em> / <em>Estudou; não foi, contudo, aprovado.</em></li>
<li><strong>Portanto, logo, por isso</strong> após ponto e vírgula ou ponto, normalmente seguidos de vírgula quando iniciam a oração.</li>
<li>Conjunções subordinativas deslocadas para o início do período levam vírgula após a oração: <em>Embora chova, sairemos.</em></li>
</ul>`
    }
  ],
  pegadinhas: [
    { titulo: "Troca de conector sem ajuste de modo", texto: "“Mesmo que os recursos são escassos”, “Embora o desemprego persiste”, “Caso o candidato faltar”: o conector novo exige subjuntivo (<em>sejam, persista, falte</em>). O Cebraspe propõe a troca sem o ajuste e afirma que a correção se mantém." },
    { titulo: "Conector de valor diferente apresentado como sinônimo", texto: "<em>Já que</em> (causa) por <em>ainda que</em> (concessão); <em>portanto</em> (conclusão) por <em>porquanto</em> (causa); <em>porque</em> (causa) por <em>para que</em> (finalidade). A gramática pode até ficar correta, mas o sentido muda." },
    { titulo: "Concessão ↔ adversativa aceita com ajustes", texto: "Quando a reescrita transforma “Embora a lei seja clara, há divergências” em “A lei é clara; há, no entanto, divergências”, o sentido de contraste se mantém e o modo foi ajustado: costuma ser certo. Não marque errado só porque a estrutura mudou." },
    { titulo: "Infinitivo com “apesar de”", texto: "<em>Apesar de</em> não aceita verbo flexionado no subjuntivo (<em>apesar de que</em> é outra construção). A forma correta é <em>apesar de ter estudado</em> / <em>apesar de os recursos serem escassos</em>." }
  ],
  exemplos: [
    { frase: "“Embora tenha estudado, foi reprovado.” → “Apesar de ter estudado, foi reprovado.”", comentario: "Correto: mantém a concessão e troca o subjuntivo pelo infinitivo, exigido por <em>apesar de</em>." },
    { frase: "“O prazo foi prorrogado porque o sistema apresentou falhas.” → “...visto que o sistema apresentou falhas.”", comentario: "Correto: ambos são causais e pedem indicativo." },
    { frase: "“Se o candidato faltar, será eliminado.” → “Caso o candidato falte, será eliminado.”", comentario: "Correto: <em>caso</em> exige presente do subjuntivo; <em>Caso o candidato faltar</em> seria erro." },
    { frase: "“Os índices melhoraram, mas o desemprego persiste.” → “Embora os índices tenham melhorado, o desemprego persiste.”", comentario: "Correto: o conector concessivo passa à oração que exprime o fato admitido, com verbo no subjuntivo." },
    { frase: "“Os dados eram inconsistentes; portanto, o relatório foi refeito.” → “...; porquanto, o relatório foi refeito.”", comentario: "Incorreto: <em>porquanto</em> é causal, e o trecho exige conclusão." }
  ],
  referencias: [
    "BECHARA, Evanildo. Moderna Gramática Portuguesa. Rio de Janeiro: Nova Fronteira (conjunções; emprego do subjuntivo nas orações subordinadas).",
    "CUNHA, Celso; CINTRA, Lindley. Nova Gramática do Português Contemporâneo. Rio de Janeiro: Lexikon (conjunções subordinativas; emprego dos modos).",
    "https://concursos.estrategia.com/portal/conjuncao/ (quadro de conjunções por valor semântico)"
  ]
});
