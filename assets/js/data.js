/* Casa Interiores e Design — dados do protótipo (produtos, categorias, ambientes).
   Fotos: Unsplash (licença gratuita), via hotlink. Substituir pelas fotos reais na versão final. */
(function () {
  var P = {
    hero1: '1675767528183-628d7e46ae59', // sala, sofá mostarda e luminária
    hero2: '1775029676739-86443af4010d', // sofá claro, almofada oliva
    hero3: '1694721025063-08eff99ba558', // curva em bouclé
    curvoSala: '1605610973140-02080d1905ec',
    cerrado: '1768946131536-39b5f3ec329d', // sofá curvo escuro
    bordoMood: '1745343907783-d978b09ab02e',
    salaNeutra: '1691036561573-4b76998b60de',
    jantar: '1656403002413-2ac6137237d6',
    quarto: '1699942681763-d1da9f692489',
    office: '1772475385529-92037713a057',
    madeira: '1768591189203-8c05a55a36f5',
    boucle: '1643313260651-9c335822ecde',
    linho: '1776278515617-09ab61ec1eb8',
    couro: '1571829604981-ea159f94e5ad',
    fabrica: '1762803841519-25bb12e01579',
    fabrica2: '1762803841292-4bd571730968',
    marcenaria: '1779031242515-205111711b23',
    loja: '1740760540552-11d27a7e8df7',
    tapeteSala: '1778088442792-29c430a4c93f',
    insta: ['1780672823934-1f6b7ebae149', '1677761640321-b80251be00ca', '1753932847231-7949af383b98', '1749476101623-f9e0078029c7', '1689155627959-03a8e553ef33', '1771254077475-175e329486c7']
  };

  function img(id, w, h) {
    return 'https://images.unsplash.com/photo-' + id + '?w=' + w + (h ? '&h=' + h : '') + '&fit=crop&auto=format&q=75';
  }

  var brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  // espaço inseparável entre "R$" e o valor: o preço nunca quebra em duas linhas
  function money(n) { return brl.format(n).replace(/\s/g, '\u00a0'); }
  function pix(n) { return Math.round(n * 0.95 * 100) / 100; }
  function parcela(n) { return Math.round((n / 10) * 100) / 100; }

  // cor de um estofado: slug (vai na URL), nome (vai no carrinho), hex da bolinha, arquivo da foto e se está esgotada
  function cor(slug, nome, hex, peca, esgotado) {
    var c = { slug: slug, nome: nome, hex: hex, foto: peca + '-' + slug };
    if (esgotado) c.esgotado = true;
    return c;
  }

  var products = [
    { id: 'sofa-ipe', nome: 'Sofá Ipê curvo', categoria: 'sofas', ambientes: ['sala'], preco: 8990, selo: 'Novo',
      tecidos: [{ tipo: 'Bouclé', cores: [cor('offwhite', 'Bouclé off-white', '#E8E2D6', 'ipe'), cor('rosa', 'Bouclé rosa argila', '#C99A8C', 'ipe'), cor('salvia', 'Bouclé sálvia', '#A3AE8C', 'ipe')] },
        { tipo: 'Linho', cores: [cor('marinho', 'Linho azul-marinho', '#2F3B5A', 'ipe')] }],
      recorte: { perto: [45, 52], heroi: [50, 50] }, caixa: [3, 34, 93, 32],
      tamanhos: ['2,20 m', '2,60 m', '3,00 m'], material: 'Bouclé ou linho e madeira maciça', dimensoes: { l: 260, p: 105, a: 78 },
      imgs: ['1637846048269-9c04d7b1ab6a', '1694721025063-08eff99ba558'], ambientadas: ['1605610973140-02080d1905ec', '1775029676739-86443af4010d'],
      descricao: 'Linhas curvas e assento profundo para receber a família inteira. Fabricado na nossa fábrica, com estrutura em eucalipto tratado, espuma D33 e acabamento em bouclé de toque macio.' },
    { id: 'sofa-jatoba', nome: 'Sofá Jatobá capitonê', categoria: 'sofas', ambientes: ['sala'], preco: 7490, precoAntigo: 8290,
      tecidos: [{ tipo: 'Veludo', cores: [cor('mostarda', 'Veludo mostarda', '#B8862E', 'jatoba'), cor('terracota', 'Veludo terracota', '#A8431F', 'jatoba'),
        cor('petroleo', 'Veludo azul petróleo', '#1D4A55', 'jatoba'), cor('oliva', 'Veludo oliva', '#6B6E2A', 'jatoba'),
        cor('bordo', 'Veludo bordô', '#6E1A24', 'jatoba', true), cor('rosa', 'Veludo rosa antigo', '#C0817A', 'jatoba')] }],
      recorte: { perto: [40, 78], heroi: [50, 70] }, caixa: [2, 53, 96, 35],
      tamanhos: ['2,10 m', '2,40 m'], material: 'Veludo e base preta', dimensoes: { l: 240, p: 95, a: 82 },
      imgs: ['1659005766979-45ab682d1d0b', '1675767528183-628d7e46ae59'], ambientadas: ['1675767528183-628d7e46ae59', '1768946131536-39b5f3ec329d'],
      descricao: 'Capitonê discreto no encosto e veludo encorpado. Um sofá com presença, que aquece a sala sem pesar.' },
    { id: 'sofa-paranoa', nome: 'Sofá Paranoá', categoria: 'sofas', ambientes: ['sala'], preco: 6290,
      tecidos: [{ tipo: 'Linho', cores: [cor('cru', 'Linho cru', '#DDD3C2', 'paranoa'), cor('oliva', 'Linho oliva', '#5F6B3A', 'paranoa'),
        cor('terracota', 'Linho terracota', '#B4532F', 'paranoa'), cor('marinho', 'Linho azul-marinho', '#2E3E57', 'paranoa')] }],
      recorte: { perto: [40, 52], heroi: [50, 52] }, caixa: [5, 38, 90, 28],
      tamanhos: ['2,00 m', '2,30 m'], material: 'Linho e base em madeira', dimensoes: { l: 230, p: 92, a: 80 },
      imgs: ['1555041469-a586c61ea9bc', '1604061986761-d9d0cc41b0d1'], ambientadas: ['1604061986761-d9d0cc41b0d1'],
      descricao: 'Desenho reto, braços finos e almofadas soltas. Funciona bem em salas compactas de apartamento.' },
    { id: 'poltrona-nuvem', nome: 'Poltrona Nuvem', categoria: 'poltronas', ambientes: ['sala', 'quarto'], preco: 3290, selo: 'Novo',
      tecidos: [{ tipo: 'Bouclé', cores: [cor('offwhite', 'Bouclé off-white', '#E9E2D6', 'nuvem'), cor('rosa', 'Bouclé rosa argila', '#CF9686', 'nuvem'),
        cor('salvia', 'Bouclé sálvia', '#9AA585', 'nuvem'), cor('mostarda', 'Bouclé mostarda', '#D4A21C', 'nuvem')] }],
      recorte: { perto: [50, 46], heroi: [50, 51] }, caixa: [19, 32, 64, 38],
      material: 'Bouclé', dimensoes: { l: 88, p: 82, a: 70 },
      imgs: ['1684165610413-2401399e0e59', '1768946131690-247c5319f0d8'], ambientadas: ['1739980153522-23e9fbca080b'],
      descricao: 'Formas arredondadas, giratória e envolvente. Fica linda sozinha num canto de leitura.' },
    { id: 'poltrona-buriti', nome: 'Poltrona Buriti', categoria: 'poltronas', ambientes: ['sala', 'quarto'], preco: 2190,
      tecidos: [{ tipo: 'Bouclé', cores: [cor('cru', 'Bouclé cru', '#E3DACB', 'buriti'), cor('terracota', 'Bouclé terracota', '#B04E2C', 'buriti'), cor('oliva', 'Bouclé oliva', '#5F6B33', 'buriti')] }],
      recorte: { perto: [45, 55], heroi: [50, 54] }, caixa: [25, 31, 49, 46],
      material: 'Bouclé e pés em madeira maciça', dimensoes: { l: 70, p: 78, a: 86 },
      imgs: ['1634148737510-727f137375e0', '1634148739177-775032f3feb1'], ambientadas: ['1634148739177-775032f3feb1'],
      descricao: 'Encosto alto, bouclé macio e pés em madeira maciça. Leve no visual, firme no uso.' },
    { id: 'poltrona-pequi', nome: 'Poltrona Pequi', categoria: 'poltronas', ambientes: ['office', 'sala'], preco: 3890,
      tecidos: [{ tipo: 'Couro', cores: [cor('caramelo', 'Couro caramelo', '#B8642F', 'pequi'), cor('cafe', 'Couro café', '#4E2E22', 'pequi'), cor('musgo', 'Couro verde musgo', '#3F5426', 'pequi')] }],
      recorte: { perto: [45, 30], heroi: [50, 52] }, caixa: [21, 15, 60, 76],
      material: 'Couro natural', dimensoes: { l: 74, p: 72, a: 80 },
      imgs: ['1612372606404-0ab33e7187ee', '1571829604981-ea159f94e5ad'], ambientadas: ['1612372606404-0ab33e7187ee'],
      descricao: 'Couro natural com costura aparente. Ganha tons mais profundos com o tempo de uso.' },
    { id: 'cadeira-sucupira', nome: 'Cadeira Sucupira', categoria: 'poltronas', ambientes: ['jantar'], preco: 890,
      cores: [{ nome: 'Freijó natural', hex: '#B98B5E' }, { nome: 'Nogueira', hex: '#6A4A32' }],
      material: 'Madeira maciça', dimensoes: { l: 46, p: 52, a: 82 },
      imgs: ['1699588772787-1eed3b726e0a', '1774294067819-91abcd349372'], ambientadas: ['1771254077475-175e329486c7'],
      descricao: 'Encosto anatômico em madeira maciça. Combina com a Mesa Alvorada.' },
    { id: 'mesa-alvorada', nome: 'Mesa de jantar Alvorada', categoria: 'mesas', ambientes: ['jantar'], preco: 5490,
      cores: [{ nome: 'Freijó natural', hex: '#B98B5E' }, { nome: 'Nogueira', hex: '#6A4A32' }],
      tamanhos: ['6 lugares', '8 lugares'], material: 'Madeira maciça', dimensoes: { l: 200, p: 95, a: 76, tam: '6 lugares' },
      imgs: ['1758977404038-8aa1845d6635', '1643036078703-61c3a61fecb5'], ambientadas: ['1656403002413-2ac6137237d6'],
      descricao: 'Tampo em freijó maciço com veios aparentes e pés levemente inclinados. Feita para receber.' },
    { id: 'aparador-noroeste', nome: 'Aparador Noroeste ripado', categoria: 'mesas', ambientes: ['sala', 'jantar', 'office'], preco: 3990,
      cores: [{ nome: 'Freijó natural', hex: '#B98B5E' }, { nome: 'Carvalho claro', hex: '#D2B48C' }],
      material: 'MDF com lâmina natural', dimensoes: { l: 180, p: 45, a: 75 },
      imgs: ['1767963758785-b9def36c13e3', '1713810958247-01dbd76b4a61'], ambientadas: ['1767963758785-b9def36c13e3'],
      descricao: 'Portas ripadas que escondem a bagunça e deixam o ambiente em ordem.' },
    { id: 'mesa-centro-lago', nome: 'Mesa de centro Lago', categoria: 'mesas', ambientes: ['sala'], preco: 1790,
      cores: [{ nome: 'Madeira de demolição', hex: '#8A6446' }],
      material: 'Madeira maciça', dimensoes: { l: 120, p: 60, a: 38 },
      imgs: ['1777513538143-8525eb3943f6', '1581428982868-e410dd047a90'], ambientadas: ['1581428982868-e410dd047a90'],
      descricao: 'Baixa e robusta, com prateleira inferior para livros e cestos.' },
    { id: 'mesa-lateral-baru', nome: 'Mesa lateral Baru', categoria: 'mesas', ambientes: ['sala', 'quarto'], preco: 990, precoAntigo: 1190,
      cores: [{ nome: 'Freijó natural', hex: '#B98B5E' }],
      material: 'Madeira curvada', dimensoes: { l: 45, p: 45, a: 55 },
      imgs: ['1772442364436-6ee6e42302a2', '1749476101623-f9e0078029c7'], ambientadas: ['1749476101623-f9e0078029c7'],
      descricao: 'Lâmina de madeira curvada em peça única. Serve de apoio ao lado do sofá ou da cama.' },
    { id: 'luminaria-cupula', nome: 'Luminária de piso Cúpula', categoria: 'iluminacao', ambientes: ['sala', 'quarto'], preco: 1190,
      cores: [{ nome: 'Cúpula linho', hex: '#E6DCC8' }],
      material: 'Linho e madeira', dimensoes: { l: 40, p: 40, a: 160 },
      imgs: ['1673939859210-23d8444237ff', '1759647020559-2f91a4290ae4'], ambientadas: ['1759647020559-2f91a4290ae4'],
      descricao: 'Cúpula em linho que espalha uma luz quente e difusa. Ideal ao lado da poltrona de leitura.' },
    { id: 'abajur-barro', nome: 'Abajur Barro', categoria: 'iluminacao', ambientes: ['quarto', 'office'], preco: 590, selo: 'Novo',
      cores: [{ nome: 'Cerâmica crua', hex: '#E8E1D6' }, { nome: 'Cerâmica terra', hex: '#9C6B4E' }],
      material: 'Cerâmica artesanal', dimensoes: { l: 30, p: 30, a: 48 },
      imgs: ['1667312939978-64cf31718a6e', '1580130281320-0ef0754f2bf7'], ambientadas: ['1753932847231-7949af383b98'],
      descricao: 'Base em cerâmica modelada à mão. Cada peça sai com pequenas diferenças.' },
    { id: 'tapete-juta', nome: 'Tapete Juta redondo', categoria: 'tapetes', sub: 'tapetes', ambientes: ['sala', 'quarto'], preco: 1390,
      cores: [{ nome: 'Juta natural', hex: '#C7A979' }],
      tamanhos: ['1,50 m', '2,00 m'], material: 'Juta e algodão', dimensoes: { l: 200, p: 200, a: 1 },
      imgs: ['1762758889413-64d717f81b0d', '1759722666813-5b972f5c4625'], ambientadas: ['1778088442792-29c430a4c93f'],
      descricao: 'Trama manual em juta com borda em algodão. Textura natural que aquece o piso.' },
    { id: 'cortina-linho', nome: 'Cortina Linho natural', categoria: 'tapetes', sub: 'cortinas', ambientes: ['quarto', 'sala'], preco: 990,
      cores: [{ nome: 'Linho cru', hex: '#E3D9C6' }, { nome: 'Linho areia', hex: '#CDBFA9' }],
      tamanhos: ['2,80 × 2,50 m', '3,00 × 2,80 m'], material: 'Linho', dimensoes: { l: 300, p: 1, a: 280 },
      imgs: ['1578500467296-441a11d5d55a', '1682421938316-4b186e25174c'], ambientadas: ['1689155627959-03a8e553ef33'],
      descricao: 'Caimento leve, filtra a luz sem escurecer o ambiente. Sob medida sob consulta.' },
    { id: 'almofadas-terra', nome: 'Kit almofadas Terra', categoria: 'decoracao', sub: 'almofadas', ambientes: ['sala', 'quarto'], preco: 289,
      cores: [{ nome: 'Areia e ferrugem', hex: '#B5653A' }],
      material: 'Linho e algodão', dimensoes: { l: 50, p: 15, a: 50 },
      imgs: ['1611490135455-3a02bb9eb653', '1780672823995-72e9a5416f12'], ambientadas: ['1780672823934-1f6b7ebae149'],
      descricao: 'Duas almofadas 50 × 50 cm com capas removíveis e enchimento de fibra.' },
    { id: 'vasos-ceramica', nome: 'Trio de vasos Cerâmica crua', categoria: 'decoracao', sub: 'vasos', ambientes: ['sala', 'jantar'], preco: 349,
      cores: [{ nome: 'Cerâmica crua', hex: '#E8E1D6' }],
      material: 'Cerâmica', dimensoes: { l: 18, p: 18, a: 32 },
      imgs: ['1631125915902-d8abe9225ff2', '1631125915973-e0d155a14e4e'], ambientadas: ['1677761640321-b80251be00ca'],
      descricao: 'Três alturas, mesmo acabamento fosco. Lindos com galhos secos ou sozinhos.' },
    { id: 'quadro-arcos', nome: 'Quadro Arcos', categoria: 'decoracao', sub: 'quadros', ambientes: ['sala', 'office'], preco: 790, selo: 'Novo',
      cores: [{ nome: 'Moldura freijó', hex: '#B98B5E' }, { nome: 'Moldura preta', hex: '#22201E' }],
      tamanhos: ['60 × 80 cm', '80 × 110 cm'], material: 'Impressão fine art e moldura em madeira', dimensoes: { l: 60, p: 3, a: 80 },
      imgs: ['1761156254622-7b66649b1f69', '1767614373251-94259ec635f3'], ambientadas: ['1796152511405-75f2c08c72ec'],
      descricao: 'Composição de arcos em tons de terra, do mesmo desenho que inspira a nossa marca.' }
  ];

  var categories = [
    { slug: 'sofas', nome: 'Sofás', img: '1659005766979-45ab682d1d0b' },
    { slug: 'poltronas', nome: 'Poltronas e cadeiras', img: '1684165610413-2401399e0e59' },
    { slug: 'mesas', nome: 'Mesas e aparadores', img: '1758977404038-8aa1845d6635' },
    { slug: 'iluminacao', nome: 'Iluminação', img: '1759647020559-2f91a4290ae4' },
    { slug: 'tapetes', nome: 'Tapetes e cortinas', img: '1759722666813-5b972f5c4625' },
    { slug: 'decoracao', nome: 'Decoração', img: '1631125915902-d8abe9225ff2' }
  ];

  var ambientes = [
    { slug: 'sala', nome: 'Sala de estar', img: P.salaNeutra, texto: 'Sofás que reúnem, poltronas para ler e luz para as noites longas.' },
    { slug: 'jantar', nome: 'Sala de jantar', img: P.jantar, texto: 'Mesa grande, cadeiras confortáveis e uma conversa que não acaba.' },
    { slug: 'quarto', nome: 'Quarto', img: P.quarto, texto: 'Tecidos naturais, luz baixa e poucos objetos bem escolhidos.' },
    { slug: 'office', nome: 'Home office', img: P.office, texto: 'Madeira, ordem e uma poltrona boa para pensar.' }
  ];

  function byId(id) { for (var i = 0; i < products.length; i++) if (products[i].id === id) return products[i]; return undefined; }
  function catName(slug) { for (var i = 0; i < categories.length; i++) if (categories[i].slug === slug) return categories[i].nome; return slug; }
  function ambName(slug) { for (var i = 0; i < ambientes.length; i++) if (ambientes[i].slug === slug) return ambientes[i].nome; return slug; }

  /* Frete simulado. Retorna {erro} ou {opcoes:[{nome, prazo, valor}]} (valor 0 = grátis). */
  function frete(cep, subtotal) {
    var d = String(cep || '').replace(/\D/g, '');
    if (d.length !== 8 || /[a-z]/i.test(String(cep))) return { erro: 'CEP inválido. Digite os 8 números, por exemplo 72000-000.' };
    var pre = parseInt(d.slice(0, 2), 10);
    var df = pre >= 70 && pre <= 73;
    var opcoes = df
      ? [{ nome: 'Entrega expressa', prazo: '2 dias úteis', valor: 89.9 },
         { nome: 'Entrega padrão', prazo: '4 dias úteis', valor: subtotal >= 1500 ? 0 : 49.9 }]
      : [{ nome: 'Transportadora', prazo: '10 dias úteis', valor: 99.9 },
         { nome: 'Entrega padrão', prazo: '7 dias úteis', valor: 149.9 }];
    opcoes.push({ nome: 'Retirar na loja em Vicente Pires', prazo: 'pronto em 1 dia útil', valor: 0 });
    return { opcoes: opcoes, df: df };
  }

  var colecoes = {
    cerrado: { nome: 'Coleção Cerrado', ids: ['sofa-jatoba', 'poltrona-pequi', 'mesa-centro-lago', 'tapete-juta', 'almofadas-terra', 'abajur-barro'] }
  };
  var subs = { almofadas: 'Almofadas', quadros: 'Quadros', vasos: 'Vasos e objetos', tapetes: 'Tapetes', cortinas: 'Cortinas' };

  /* Compre junto: as duas peças que completam cada produto (na loja real, montadas no app de compre junto)
     e o desconto que elas ganham quando vão junto com o produto principal. */
  var compreJunto = {
    desconto: 15,
    pares: {
      'sofa-ipe': ['almofadas-terra', 'tapete-juta'],
      'sofa-jatoba': ['almofadas-terra', 'mesa-lateral-baru'],
      'sofa-paranoa': ['mesa-centro-lago', 'almofadas-terra'],
      'poltrona-nuvem': ['mesa-lateral-baru', 'luminaria-cupula'],
      'poltrona-buriti': ['mesa-lateral-baru', 'abajur-barro'],
      'poltrona-pequi': ['luminaria-cupula', 'almofadas-terra'],
      'cadeira-sucupira': ['mesa-alvorada', 'vasos-ceramica'],
      'mesa-alvorada': ['cadeira-sucupira', 'vasos-ceramica'],
      'aparador-noroeste': ['vasos-ceramica', 'quadro-arcos'],
      'mesa-centro-lago': ['vasos-ceramica', 'tapete-juta'],
      'mesa-lateral-baru': ['abajur-barro', 'vasos-ceramica'],
      'luminaria-cupula': ['poltrona-buriti', 'mesa-lateral-baru'],
      'abajur-barro': ['mesa-lateral-baru', 'vasos-ceramica'],
      'tapete-juta': ['mesa-centro-lago', 'almofadas-terra'],
      'cortina-linho': ['almofadas-terra', 'tapete-juta'],
      'almofadas-terra': ['vasos-ceramica', 'quadro-arcos'],
      'vasos-ceramica': ['quadro-arcos', 'almofadas-terra'],
      'quadro-arcos': ['vasos-ceramica', 'aparador-noroeste']
    }
  };

  /* ---------- tecidos e cores com foto (estofados) ----------
     p.cores continua sendo a lista de cores de todo produto: nos estofados ela é montada a partir de p.tecidos.
     No carrinho a cor fica guardada pelo nome; na URL da página de produto, pelo slug. */
  products.forEach(function (p) {
    if (!p.tecidos) return;
    p.cores = [];
    p.tecidos.forEach(function (t) { t.cores.forEach(function (c) { c.tipo = t.tipo; p.cores.push(c); }); });
  });

  function foto(arquivo, tam) { return 'assets/img/prod/' + (tam === 'm' ? 'm/' : '') + arquivo + '.jpg'; }
  function corPorSlug(p, slug) { for (var i = 0; i < p.cores.length; i++) if (p.cores[i].slug && p.cores[i].slug === slug) return p.cores[i]; return null; }
  function corPorNome(p, nome) { for (var i = 0; i < p.cores.length; i++) if (p.cores[i].nome === nome) return p.cores[i]; return null; }
  function corPadrao(p) { for (var i = 0; i < p.cores.length; i++) if (!p.cores[i].esgotado) return p.cores[i]; return p.cores[0]; }
  function corInicial(p, slug) { return corPorSlug(p, slug) || corPadrao(p); }
  function normalizaCor(p, nome) { return corPorNome(p, nome) ? nome : corPadrao(p).nome; }
  function podeComprar(p, nome) { var c = corPorNome(p, nome); return !(c && c.esgotado); }
  function fotoDaCor(p, nome, tam) { var c = corPorNome(p, nome); return c && c.foto ? foto(c.foto, tam) : null; }

  /* O que dizer sobre cada tecido (textos a confirmar com a loja). */
  var TECIDOS = {
    'Veludo': { composicao: '100% poliéster com toque aveludado', toque: 'Macio e encorpado, com um brilho suave que muda com a luz.',
      limpeza: 'Aspirador com bocal macio toda semana. Manchas: pano úmido com sabão neutro, sem esfregar.',
      pets: 'Não solta fiapos e os pelos saem com escova. Unhas podem marcar o pelo do tecido.',
      uso: 'Para salas com presença e cor forte.' },
    'Bouclé': { composicao: 'Poliéster e acrílico em fios com laçadas', toque: 'Fofo e texturizado, aconchegante no inverno e fresco no verão.',
      limpeza: 'Aspirador com bocal macio. Manchas: espuma de sabão neutro e pano branco, sem esfregar.',
      pets: 'Pouco indicado: as laçadas podem puxar com unhas de gatos e cachorros.',
      uso: 'Para cantos de leitura e peças de formas arredondadas.' },
    'Linho': { composicao: 'Linho misto (linho, algodão e poliéster)', toque: 'Seco e fresco, com aspecto natural levemente amassado.',
      limpeza: 'Aspirador e pano úmido. Capas removíveis podem ir à lavanderia.',
      pets: 'Boa escolha para casas com crianças: trama firme e fácil de limpar.',
      uso: 'Para o uso de todo dia e salas com muita luz.' },
    'Couro': { composicao: 'Couro bovino natural', toque: 'Liso e firme no começo, fica mais macio e escuro com o uso.',
      limpeza: 'Pano seco ou levemente úmido. Hidratante para couro a cada 6 meses.',
      pets: 'Resistente e não acumula pelos. Unhas podem riscar a superfície.',
      uso: 'Para escritório e para quem quer uma peça que dure décadas.' }
  };

  /* Famílias de cor do filtro da categoria. A primeira que bate com o nome (sem acento) vale. */
  var FAMILIAS = [
    { v: 'madeiras', nome: 'Madeiras', hex: '#8A6446', re: /freijo|nogueira|carvalho|demolicao/ },
    { v: 'vinhos', nome: 'Vinhos', hex: '#6B2C2C', re: /bordo/ },
    { v: 'rosas', nome: 'Rosas', hex: '#D9A28E', re: /rosa/ },
    { v: 'amarelos', nome: 'Amarelos', hex: '#C8962E', re: /mostarda/ },
    { v: 'azuis', nome: 'Azuis', hex: '#1F5662', re: /petroleo|marinho/ },
    { v: 'verdes', nome: 'Verdes', hex: '#5E6440', re: /oliva|salvia|musgo/ },
    { v: 'terrosos', nome: 'Terrosos', hex: '#B4532F', re: /terracota|caramelo|cafe|terra|ferrugem/ },
    { v: 'neutros', nome: 'Neutros', hex: '#E9E3D8', re: /off-white|cru|areia|juta|cupula|preta/ }
  ];
  function semAcento(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function familiaDaCor(nome) { var n = semAcento(nome); for (var i = 0; i < FAMILIAS.length; i++) if (FAMILIAS[i].re.test(n)) return FAMILIAS[i].v; return null; }
  // primeira cor do produto que cai na família (o card do filtro abre nela)
  function corDaFamilia(p, familia) { for (var i = 0; i < p.cores.length; i++) if (familiaDaCor(p.cores[i].nome) === familia) return p.cores[i]; return null; }
  // filtro "Tecido": v = veludo | boucle | linho | couro; vale o tecido do estofado ou a palavra no material
  function temTecido(p, v) {
    return (p.tecidos || []).some(function (t) { return semAcento(t.tipo) === v; }) || semAcento(p.material).indexOf(v) > -1;
  }

  window.CI = {
    P: P, img: img, money: money, pix: pix, parcela: parcela,
    products: products, categories: categories, ambientes: ambientes, colecoes: colecoes, subs: subs, compreJunto: compreJunto,
    byId: byId, catName: catName, ambName: ambName, frete: frete,
    foto: foto, corPorSlug: corPorSlug, corPorNome: corPorNome, corPadrao: corPadrao, corInicial: corInicial,
    normalizaCor: normalizaCor, podeComprar: podeComprar, fotoDaCor: fotoDaCor,
    TECIDOS: TECIDOS, FAMILIAS: FAMILIAS, familiaDaCor: familiaDaCor, corDaFamilia: corDaFamilia, temTecido: temTecido,
    whatsapp: 'https://wa.me/5561981957946',
    freteGratis: 1500
  };
})();
