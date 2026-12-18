# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Uma única pessoa (o próprio autor), concurseiro(a) que estuda Língua Portuguesa para provas da banca Cebraspe. Usa no computador, em sessões longas (1 a 3 horas): lê aulas, resolve muitas questões Certo/Errado em sequência e faz simulados cronometrados.

## Product Purpose
Plataforma pessoal de estudos, sem backend, que concentra teoria, banco de questões e simulados no padrão Cebraspe, e diz ao usuário o que estudar agora. Sucesso: o usuário sabe em segundos qual é o próximo passo, estuda sem fricção por horas e vê a taxa de acerto subir nos temas de maior peso.

## Positioning
Foco exclusivo no padrão Cebraspe (Certo/Errado, "1 errada anula 1 certa") e um índice de prioridade que combina o peso do tema na banca, a taxa de acerto do usuário e a recência de estudo.

## Operating Context
Abre `index.html` direto no navegador. Progresso fica no `localStorage`, com backup por exportação e importação de JSON. Leitura longa de teoria alterna com resposta rápida de questões.

## Capabilities and Constraints
HTML, CSS e JavaScript puros, sem backend e sem build. Rotas por hash. Painel de recomendação, 10 aulas com peso de 1 a 5, 100 questões, treino por tópico, simulado cronometrado com nota líquida, gráficos simples em SVG, modo claro e escuro. Todas as questões atuais são "[Inédita - Estilo Cebraspe]"; o selo de questão real existe, mas não há questões reais verificadas.

## Evidence on Hand
Conteúdo em `data/conteudo/` e `data/questoes/`. Não há dados reais de uso, depoimentos nem questões reais verificadas; nada disso deve ser inventado.

## Product Principles
1. A resposta à pergunta "o que estudar agora?" vem antes de qualquer outra informação.
2. Leitura e resolução de questões por horas exigem conforto: sem fadiga visual, sem ruído.
3. Honestidade sobre a origem: questão inédita nunca se passa por real.
4. O progresso é do usuário e portátil: backup simples e visível.

## Accessibility & Inclusion
Leitura confortável por sessões longas, contraste adequado nos dois temas e uso completo por teclado.
