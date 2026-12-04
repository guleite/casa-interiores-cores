# Casa Interiores e Design: proposta de layout 2 (Cores)

Segunda proposta de layout para a loja virtual da Casa Interiores e Design, loja de móveis e decoração em Vicente Pires, Brasília (DF). Usa a mesma estrutura da primeira proposta e também foi pensada para ser montada no tema **Ipanema da Nuvemshop**. A diferença é o uso da cor: faixas coloridas chapadas e, nos estofados, a escolha do tecido e da cor com o móvel mostrado naquela cor.

A primeira proposta continua no ar: [guleite.github.io/casa-interiores-layout](https://guleite.github.io/casa-interiores-layout/).

## Páginas

- `index.html`: página inicial, aberta por um banner de imagem na largura toda, com três slides que trocam sozinhos (e podem ser pausados). As artes ficam em `assets/img/banner/`, uma de computador (1920 × 640) e uma de celular (800 × 900) por slide, com o texto na própria imagem, como a loja vai subir no Banner rotativo do Ipanema. As fotos dos ambientes são do Unsplash: trocar pelas da loja. Seguem os tecidos da fábrica, os cenários e a coleção Cerrado.
- `categoria.html`: lista de produtos com filtros por cor (famílias como Verdes, Azuis, Terrosos) e por tecido, busca e o guia "Qual tecido escolher?" em sofás e poltronas.
- `produto.html`: página de produto com escolha de tecido e cor por miniaturas, foto do tecido de perto, desenho com as medidas, "Compre junto" (conjunto com 15% de desconto) e avaliações dos clientes.
- `ambientes.html`: inspiração por ambiente.
- `carrinho.html`: carrinho com cálculo de frete. Cada cor do mesmo sofá entra como um item, com a foto daquela cor.
- `sobre.html`: institucional, fábrica, loja física, FAQ e contato.

## Como ver

Abra `index.html` no navegador. O site é HTML, CSS e JavaScript puros, sem instalação.

O botão **"Ver seções do Ipanema"**, no canto inferior esquerdo, marca cada bloco com o recurso do tema que o monta: nativo, seção do tema ou app.

## Cores e tecidos

- **Seletor.** Na página do produto, cada cor aparece como uma miniatura da própria foto. Ao clicar, trocam a foto principal, o tecido de perto, o nome da cor e o endereço da página (`produto.html?id=…&cor=…`), que pode ser enviado direto ao cliente. Nos cards da categoria, as bolinhas de cor trocam a foto ao passar o mouse ou com o Tab do teclado.
- **Fotos por cor.** As 24 fotos de estúdio dos seis estofados (sofás Jatobá, Ipê e Paranoá; poltronas Nuvem, Buriti e Pequi) foram **geradas por IA a partir das fotos de referência**, para mostrar a ideia. Devem ser trocadas pelas fotos reais de cada tecido antes da publicação. Os demais produtos continuam com fotos do Unsplash.
- **Textos de tecido (a confirmar).** Composição, toque, limpeza e indicação para pets e crianças de veludo, bouclé, linho e couro foram escritos por nós e precisam ser conferidos com a fábrica. Ficam em `assets/js/data.js` (`TECIDOS`).
- **Cor esgotada.** O veludo bordô do Sofá Jatobá está marcado como esgotado para mostrar como fica: a miniatura aparece riscada, a página abre normalmente nessa cor e troca a compra por "Avise-me quando chegar" pelo WhatsApp. Quando ela voltar, basta tirar o último `true` da linha `cor('bordo', …)` em `assets/js/data.js`.
- **Preço.** O preço não muda por cor nem por tecido.

## Observações

- Depoimentos, avaliações, CNPJ, horário, endereço e políticas são textos provisórios.
- As avaliações dos produtos são fictícias, geradas a partir de textos de exemplo em `assets/js/avaliacoes.js`. Na loja publicada, elas vêm de um app de avaliações da Nuvemshop, com as avaliações reais dos clientes.
- Os pares do "Compre junto" e o desconto de 15% ficam em `assets/js/data.js` (`compreJunto`). Na loja publicada, o bloco vem de um app de compre junto da Nuvemshop, onde a loja escolhe as peças e o desconto de cada conjunto.
- As miniaturas de cor, o filtro por família de cor e o risco da cor esgotada pedem personalização de CSS e JavaScript no tema, ou um app de variações. O botão do Ipanema indica cada caso.
- O checkout é ilustrativo: na loja publicada, o cliente segue para o checkout nativo da Nuvemshop.
- As páginas têm `noindex` para não aparecerem nos buscadores.
