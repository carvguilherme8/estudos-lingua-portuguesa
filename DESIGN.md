# Design: Prova de Revisão

Mundo visual do Português Cebraspe: uma prova de gráfica corrigida a lápis vermelho. Modo Operate (aulas em modo Read). Direção sorteada e escolhida pelo usuário (seed:110dd95198679a60).

## Princípio
A correção acontece na margem. O texto da questão fica à esquerda; à direita, a coluna de margem recebe o veredito, o gabarito e a regra, com um sinal de revisão desenhado em SVG (visto, supressão, inserção, círculo).

## Cores (tokens em `styles.css`)
| Papel | Claro | Escuro |
|---|---|---|
| Papel (fundo) `--papel` | #e8eae6 | #0d1330 |
| Folha (superfície) `--folha` | #f6f6f2 | #161e46 |
| Tinta `--tinta` | #14183a | #e8eaf6 |
| Trilho `--noite` | #1c2a5e | #080c20 |
| Lápis (erro, atenção) `--lapis` | #c22a24 | #ff8479 |
| Visto (acerto, lida) `--visto` | #2a6a58 | #6fd1ae |
| Aviso (questão inédita) `--aviso` | #8a5200 | #f2bd6c |

Vermelho só para correção e prioridade alta; verde só para acerto e aula lida.

## Tipografia
- Leitura (enunciados, aulas, títulos): Source Serif 4, variável, hospedada em `assets/fonts/`.
- Interface (navegação, botões, rótulos, dados): Public Sans, variável, hospedada em `assets/fonts/`.
- Escala 1,2: 13 / 15 / 17 / 20 / 24 / 30 px. Números tabulares.

## Componentes
- **Trilho**: coluna azul-noite de 14,5rem com navegação padrão; o item ativo leva um sinal de inserção vermelho. Em telas estreitas vira barra superior.
- **Folha**: borda de 1px, cantos de 2px, sem sombra. Uma elevação só, por borda.
- **Próximo passo**: folha com texto em prova e, à direita, o índice de prioridade com marca vermelha.
- **Prova**: enunciado + coluna de margem tracejada com a correção (`aria-live`).
- **Barras em escala**: comprimento é valor real (prioridade, acerto, tempo por dia, nota do simulado).
- **Botões**: primário preenchido azul-noite, secundário com contorno, perigo com contorno vermelho; cantos de 2px.
- **Estado**: marcas no próprio item (círculo vermelho para revisão vencida, visto verde para aula lida).

## Movimento
Só de estado, 150 ms. Respeita `prefers-reduced-motion`.
