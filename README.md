# RUA 85 · Drop 01 — Território

Campanha digital e loja demonstrativa de uma marca fictícia de streetwear de Fortaleza. O projeto reúne um editorial, seis peças conceituais e uma experiência de compra para portfólio.

## Execução

Com Node.js 22 ou superior, abra a pasta do projeto e execute:

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para validar e servir a versão de produção:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

Na Vercel, importe a pasta como um projeto Next.js. Use o preset Next.js e os comandos de instalação e build padrão. O aplicativo não exige variáveis de ambiente ou serviços externos.

## Experiência

- Filtros de camisetas, moletons e acessórios e visualização rápida com seleção de variantes.
- Sacola lateral com contador, subtotal em reais, quantidades editáveis e persistência por navegador em LocalStorage.
- Galeria de quatro imagens, navegação móvel e diálogos nativos com Escape e devolução de foco.
- Newsletter com validação no navegador. Inscrição e finalização são simulações. O formulário não transmite nem armazena os dados.
- HTML semântico, metadados, imagens locais em WebP, fontes locais e respeito à preferência por movimento reduzido.

A aplicação usa Next.js App Router, React, TypeScript, Tailwind CSS, CSS com tokens, Motion e Lucide React. As variantes usam o mesmo desenho técnico de cada peça, com mudança de cor ao selecionar. Os preços são armazenados em centavos.

## Direção de arte

O número 85 remete ao DDD de Fortaleza. O hero combina uma fotografia em preto e branco com o recorte laranja de um cartaz. O verde ácido marca ações e estados selecionados. Barlow Condensed dá escala às manchetes, Space Mono identifica preços e legendas, e Arial é usada nos textos corridos. O conjunto usa bordas pretas, superfícies chapadas, sombras rígidas e grão discreto nos desenhos de produto.

## Créditos e licenças

- Fotografias sintéticas originais da campanha, geradas com a ferramenta integrada OpenAI ImageGen e preparadas em quatro WebP locais em `public/`. Os retratos representam personagens fictícios e compõem um cenário inspirado em Fortaleza.
- Prompt de campanha: folha de contato 2 × 2 com retrato de modelo de camiseta preta sob viaduto, retrato ao sol de modelo de camiseta off-white, dupla em frente a portão industrial e macro de malha com assinatura RUA 85. Direção analógica, concreto, luz dura e nenhuma marca de terceiros. 
- Marca tipográfica, textos e desenhos de peças criados para este projeto.
- Barlow Condensed (Jeremy Tribby) e Space Mono (Colophon Foundry), distribuídas pelo Fontsource sob a SIL Open Font License 1.1. Os pacotes incluem os textos de licença.
- Ícones Lucide, sob licença ISC, com atribuições incluídas no pacote.

## Referências de implementação

Foram executadas as instalações locais de Taste Skill, Vercel Agent Skills e Awesome Design Skills. A aplicação incorpora a direção fotográfica e a entrada do hero de design-taste-frontend, carregamento seletivo de imagens e estado derivado de vercel-react-best-practices, e critérios de teclado, foco e formulários de web-design-guidelines. Neobrutalism orienta bordas, superfícies e seleção. Bold orienta escala e peso tipográficos. A paleta e as fontes seguem o briefing.

As skills são ferramentas de desenvolvimento e ficam fora do pacote da aplicação.
