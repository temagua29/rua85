# RUA 85 · Drop 01 — Território

Campanha digital e loja demonstrativa para uma marca fictícia de streetwear de Fortaleza. O site usa HTML, CSS e JavaScript nativos. Imagens, fontes e ícones são servidos localmente.

## Executar e publicar

Extraia todos os arquivos e abra `index.html` no navegador. Para testar a persistência da sacola de forma consistente, use um servidor HTTP estático. Se você tiver Python, execute `python -m http.server 8000` na pasta e abra http://localhost:8000.

Na Vercel, importe o repositório como projeto estático, selecione o preset Other e deixe o comando de build vazio e configure o diretório de saída como `.`. O site pode ser servido diretamente da raiz do repositório. Também funciona em hospedagens estáticas equivalentes.

## Funcionalidades

- Seis peças com filtros, visualização rápida e seleção de cor, tamanho e quantidade.
- Sacola com contador, subtotal em reais, edição, remoção e persistência em LocalStorage.
- Lookbook com galeria por teclado, navegação móvel e diálogos nativos com Escape.
- Newsletter com validação do navegador e confirmação demonstrativa. O e-mail não é enviado ou armazenado.
- Finalização simulada, sem cobrança, envio de pedidos ou coleta de dados bancários.

## Direção de arte

O número 85 remete ao DDD de Fortaleza. O hero combina fotografia em preto e branco com um recorte laranja de cartaz. Verde ácido sinaliza ações e seleções. Barlow Condensed dá escala às manchetes e Space Mono identifica preços e legendas. A linguagem visual adota bordas pretas, cores chapadas, sombras rígidas e grão discreto nos desenhos das peças.

As referências foram design-taste-frontend, web-design-guidelines e Neobrutalism/Bold, do Awesome Design Skills. Os tamanhos e estados das peças são representados com desenhos vetoriais que mudam de cor de acordo com a seleção.

## Créditos e licenças

- Editorial original gerado com OpenAI ImageGen. As quatro imagens WebP mostram personagens fictícios em cenários inspirados em Fortaleza. A direção inclui concreto, luz dura, retratos junto a um viaduto e um portão, e um macro da malha com assinatura RUA 85.
- Marca tipográfica, textos e desenhos de peças criados para o projeto.
- Barlow Condensed (Jeremy Tribby) e Space Mono (Colophon Foundry), distribuídas pelo Fontsource sob SIL Open Font License 1.1. Os textos de licença acompanham as fontes em `public/`.
- Ícones Lucide com atribuições e licenças em `public/lucide-LICENSE.txt`.
