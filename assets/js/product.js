/* Produto — galeria, variações, quantidade, frete simulado, sanfonas, relacionados e barra fixa no celular.
   Na loja real: seções "Informações do produto", "Descrição do produto" e "Produtos relacionados" do Ipanema. */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, Cart = window.Cart, $ = UI.$, $$ = UI.$$, esc = UI.esc, I = UI.icons;
  var p = CI.byId(new URLSearchParams(location.search).get('id')) || CI.byId('sofa-ipe');
  // estofados: a cor vem da URL (?cor=slug); sem ela, ou com uma que não existe, a primeira disponível.
  // st.c é a cor (objeto); st.cor é o nome dela, que vai para o carrinho e para o WhatsApp.
  var estofado = !!p.tecidos;
  var c0 = estofado ? CI.corInicial(p, new URLSearchParams(location.search).get('cor')) : p.cores[0];
  var st = { c: c0, cor: c0.nome, tam: p.tamanhos ? p.tamanhos[0] : null, qtd: 1, foto: 0 };
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.title = p.nome + ' — Casa Interiores e Design';
  var catUrl = 'categoria.html?cat=' + p.categoria;
  var sep = '<span aria-hidden="true">/</span>';
  $('[data-migalhas]').innerHTML = '<a href="index.html">Início</a>' + sep + '<a href="' + catUrl + '">' + esc(CI.catName(p.categoria)) + '</a>' +
    (p.sub ? sep + '<a href="' + catUrl + '&amp;sub=' + p.sub + '">' + esc(CI.subs[p.sub]) + '</a>' : '') +
    sep + '<span aria-current="page">' + esc(p.nome) + '</span>';

  /* ---------- galeria ----------
     Estofados: 1) a foto de estúdio na cor escolhida, 2) o tecido de perto (a mesma foto ampliada num ponto do tecido),
     3) as medidas desenhadas sobre a foto. Trocar a cor regrava as três sem remontar o trilho.
     Demais peças: as fotos de produto e ambientadas, como na v1. */
  var fotos = estofado
    ? [{ tipo: 'cor' }, { tipo: 'perto' }, { tipo: 'medidas' }]
    : p.imgs.concat(p.ambientadas || []).map(function (fid, i) {
      return { id: fid, alt: i >= p.imgs.length ? p.nome + ' em um ambiente decorado' : (i === 0 ? p.nome : p.nome + ', outro ângulo') };
    });
  var gal = $('[data-galeria]'), trilho = $('[data-trilho-gal]');
  if (estofado) gal.classList.add('galeria-estudio');
  trilho.innerHTML = fotos.map(function (f, i) {
    if (f.tipo === 'cor') return '<figure class="gal-slide gal-estudio"><img data-gal-cor alt="" width="896" height="1120" fetchpriority="high"></figure>';
    if (f.tipo === 'perto') return '<figure class="gal-slide gal-perto" data-gal-perto role="img" data-ipanema="Recorte do tecido de perto (seção ou campo de descrição)" data-tipo="secao"><span class="gal-legenda kicker">Tecido de perto</span></figure>';
    if (f.tipo === 'medidas') return '<figure class="gal-slide gal-estudio gal-medidas" data-ipanema="Foto com as medidas (imagem extra do produto)" data-tipo="nativo"><img data-gal-medidas alt="" width="896" height="1120" loading="lazy">' + cotas() + '<span class="gal-legenda kicker">Medidas · profundidade ' + p.dimensoes.p + ' cm</span></figure>';
    return '<figure class="gal-slide"><img src="' + CI.img(f.id, 1100, 1375) + '" alt="' + esc(f.alt) + '" width="1100" height="1375"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '></figure>';
  }).join('');
  $('[data-miniaturas]').innerHTML = fotos.map(function (f, i) {
    var dentro = f.tipo === 'perto' ? '<span class="gal-mini-perto" data-mini-perto></span>'
      : '<img ' + (f.tipo ? 'data-mini-' + f.tipo : 'src="' + CI.img(f.id, 200, 250) + '"') + ' alt="" width="100" height="125">';
    var nome = f.tipo === 'perto' ? 'o tecido de perto' : f.tipo === 'medidas' ? 'as medidas' : 'a foto ' + (i + 1) + ' de ' + fotos.length;
    return '<li><button type="button" class="gal-mini" data-foto="' + i + '" aria-label="Ver ' + nome + '"' + (i ? '' : ' aria-current="true"') + '>' + dentro + '</button></li>';
  }).join('');

  function atualizaGaleria() {
    if (!estofado) return;
    var g = CI.foto(st.c.foto, 'g'), m = CI.foto(st.c.foto, 'm'), ponto = p.recorte.perto[0] + '% ' + p.recorte.perto[1] + '%';
    var ic = $('[data-gal-cor]'); ic.src = g; ic.alt = p.nome + ' em ' + st.c.nome;
    var pe = $('[data-gal-perto]'); pe.style.backgroundImage = 'url("' + g + '")'; pe.style.backgroundPosition = ponto; pe.setAttribute('aria-label', st.c.nome + ' visto de perto');
    $('[data-gal-medidas]').src = g;
    $('[data-mini-cor]').src = m; $('[data-mini-medidas]').src = m;
    var mp = $('[data-mini-perto]'); mp.style.backgroundImage = 'url("' + m + '")'; mp.style.backgroundPosition = ponto;
  }

  // cotas sobre a foto de estúdio (896 × 1120): largura abaixo da peça, altura ao lado e profundidade no canto
  function cotas() {
    var d = p.dimensoes, c = p.caixa, X = c[0] * 8.96, Y = c[1] * 11.2, W = c[2] * 8.96, H = c[3] * 11.2;
    var yb = Math.min(Y + H + 46, 1036);
    var dir = X + W + 44 <= 860, esq = !dir && X - 44 >= 30;
    var xa = dir ? X + W + 44 : esq ? X - 44 : X + W - 10;
    // sem espaço dos lados (peça ocupa a largura toda): a altura vai por cima da linha, não sobre a peça
    var tx = dir ? xa + 18 : esq ? xa - 18 : xa + 12, ty = dir || esq ? Y + H / 2 + 12 : Y - 26, ancora = dir ? 'start' : 'end';
    return '<svg class="gal-cotas" viewBox="0 0 896 1120" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Medidas: ' + d.l + ' cm de largura, ' + d.p + ' cm de profundidade e ' + d.a + ' cm de altura">' +
      '<path d="M' + X + ' ' + yb + 'H' + (X + W) + 'M' + X + ' ' + (yb - 12) + 'v24M' + (X + W) + ' ' + (yb - 12) + 'v24"/>' +
      '<text x="' + (X + W / 2) + '" y="' + (yb + 44) + '" text-anchor="middle">' + d.l + ' cm</text>' +
      '<path d="M' + xa + ' ' + Y + 'V' + (Y + H) + 'M' + (xa - 12) + ' ' + Y + 'h24M' + (xa - 12) + ' ' + (Y + H) + 'h24"/>' +
      '<text x="' + tx + '" y="' + ty + '" text-anchor="' + ancora + '">' + d.a + ' cm</text></svg>';
  }
  $('[data-pontos]').innerHTML = fotos.map(function (f, i) { return '<span' + (i ? '' : ' class="on"') + '></span>'; }).join('');
  gal.setAttribute('data-ativa', '0');

  function mostraFoto(i, rolar) {
    i = Math.max(0, Math.min(fotos.length - 1, i));
    st.foto = i;
    gal.setAttribute('data-ativa', i);
    $$('.gal-mini').forEach(function (b, k) { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $$('[data-pontos] span').forEach(function (s, k) { s.classList.toggle('on', k === i); });
    if (rolar) trilho.scrollTo({ left: i * trilho.clientWidth, behavior: reduz ? 'auto' : 'smooth' });
  }
  $('[data-miniaturas]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-foto]'); if (b) mostraFoto(+b.getAttribute('data-foto'), true);
  });
  trilho.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); mostraFoto(st.foto + 1, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); mostraFoto(st.foto - 1, true); }
  });
  var tRol;
  trilho.addEventListener('scroll', function () {
    clearTimeout(tRol);
    tRol = setTimeout(function () { var i = Math.round(trilho.scrollLeft / trilho.clientWidth); if (i !== st.foto) mostraFoto(i, false); }, 90);
  }, { passive: true });
  window.addEventListener('resize', function () { trilho.scrollLeft = st.foto * trilho.clientWidth; });

  // zoom no hover (só com mouse, no desktop): a foto amplia a partir do ponto sob o cursor
  var podeZoom = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1025px)');
  trilho.addEventListener('mousemove', function (e) {
    if (!podeZoom.matches) return;
    var img = e.target.closest && e.target.closest('.gal-slide img'); if (!img || img.closest('.gal-medidas')) return;
    var r = img.getBoundingClientRect();
    img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100).toFixed(1) + '% ' + ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%';
    img.classList.add('zoom');
  });
  trilho.addEventListener('mouseleave', function () { $$('.gal-slide img.zoom').forEach(function (i) { i.classList.remove('zoom'); }); });

  var off = p.precoAntigo ? Math.round((1 - p.preco / p.precoAntigo) * 100) : 0;
  var selo = $('[data-selo]');
  if (off || p.selo) { selo.hidden = false; selo.textContent = off ? '−' + off + '%' : p.selo; if (off) selo.classList.add('selo-oferta'); }

  /* ---------- área de compra ---------- */
  var cat = $('[data-cat]'); cat.textContent = CI.catName(p.categoria); cat.href = catUrl;
  $('[data-nome]').textContent = p.nome;
  $('[data-preco]').textContent = CI.money(p.preco);
  if (p.precoAntigo) { var s = $('[data-preco-antigo]'); s.hidden = false; s.textContent = CI.money(p.precoAntigo); }
  $('[data-pix]').textContent = CI.money(CI.pix(p.preco));
  $('[data-parcela]').textContent = 'ou 10x de ' + CI.money(CI.parcela(p.preco)) + ' sem juros no cartão';

  /* ---------- tecido e cor ----------
     Estofados: fichas de tecido (quando há mais de um) e um carrossel de miniaturas com a foto da peça em cada cor.
     Na loja real: variações "Tecido" e "Cor" com foto própria (nativo); miniaturas no lugar das bolinhas (CSS e JS no tema).
     Demais peças: as bolinhas de acabamento da v1. */
  var trilhoCor = $('[data-cor-trilho]');
  function tecidoDe(tipo) { return p.tecidos.filter(function (t) { return t.tipo === tipo; })[0]; }
  function setasCor() {
    var sobra = trilhoCor.scrollWidth - trilhoCor.clientWidth;
    $$('[data-cor-seta]').forEach(function (b) {
      b.hidden = sobra < 3;
      // aria-disabled (e não disabled) para o foco do teclado continuar na seta quando ela chega ao fim
      b.setAttribute('aria-disabled', String(+b.getAttribute('data-cor-seta') < 0 ? trilhoCor.scrollLeft < 2 : trilhoCor.scrollLeft > sobra - 2));
    });
  }
  function montaCores() {
    var t = tecidoDe(st.c.tipo);
    $('[data-tecido-nome]').textContent = t.tipo;
    $$('[data-tecido]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tecido') === t.tipo)); });
    trilhoCor.innerHTML = t.cores.map(function (c) {
      var nome = esc(c.nome) + (c.esgotado ? ', esgotado' : '');
      return '<li><button type="button" class="cor-mini' + (c.esgotado ? ' esgotada' : '') + '" data-cor-slug="' + c.slug + '" aria-pressed="false" aria-label="' + nome + '" title="' + nome + '">' +
        '<img src="' + CI.foto(c.foto, 'm') + '" alt="" width="72" height="90"></button></li>';
    }).join('');
    trilhoCor.scrollLeft = 0;
    setasCor();
  }
  // rola o carrossel só o bastante para a miniatura escolhida ficar à vista (sem mexer na rolagem da página)
  function mostraMini(b, suave) {
    var li = b.parentElement, x = li.offsetLeft, fim = x + li.offsetWidth;
    if (x < trilhoCor.scrollLeft || fim > trilhoCor.scrollLeft + trilhoCor.clientWidth) trilhoCor.scrollTo({ left: Math.max(0, x - 4), behavior: suave && !reduz ? 'smooth' : 'auto' });
  }
  function selecionaCor(c, pessoa) {
    var mudouTecido = c.tipo !== st.c.tipo || !trilhoCor.children.length;
    st.c = c; st.cor = c.nome;
    if (mudouTecido) { montaCores(); $('[data-sobre-tecido]').innerHTML = sobreTecido(c.tipo); }
    $$('[data-cor-slug]').forEach(function (b) {
      var on = b.getAttribute('data-cor-slug') === c.slug;
      b.setAttribute('aria-pressed', String(on));
      if (on) mostraMini(b, pessoa);
    });
    $('[data-cor-nome]').textContent = c.nome;
    atualizaGaleria(); atualizaEsgotado(); atualizaWhats(); atualizaKit(false);
    var bf = $('[data-barra-foto]'); bf.src = CI.foto(c.foto, 'm'); bf.hidden = false;
    // um endereço por cor (file:// pode recusar; a troca segue funcionando)
    if (pessoa) { try { history.replaceState(null, '', 'produto.html?id=' + encodeURIComponent(p.id) + '&cor=' + c.slug); } catch (e) { /* segue */ } }
  }
  function atualizaEsgotado() {
    var esg = !!st.c.esgotado;
    var txt = 'Olá! Quero ser avisado quando ' + p.nome + ' em ' + st.c.nome + ' voltar ao estoque.';
    $('.compra-acoes').hidden = esg; $('[data-comprar-agora]').hidden = esg;
    $('[data-esgotado-aviso]').hidden = !esg;
    $$('[data-avise], [data-avise-barra]').forEach(function (a) { a.hidden = !esg; a.href = CI.whatsapp + '?text=' + encodeURIComponent(txt); });
    $('[data-barra-compra] [data-comprar]').hidden = esg;
  }

  if (estofado) {
    var blocoCor = $('[data-bloco-cor]');
    blocoCor.setAttribute('data-ipanema', 'Variação Cor com foto própria (nativo) · miniaturas no lugar das bolinhas (CSS/JS no tema)');
    blocoCor.setAttribute('data-tipo', 'app');
    $('[data-cor-rot]').textContent = 'Cor';
    $('[data-cores]').hidden = true;
    $('[data-cor-carrossel]').hidden = false;
    $('[data-bloco-tecido]').hidden = false;
    var fichas = $('[data-tecidos]');
    if (p.tecidos.length > 1) {
      fichas.innerHTML = p.tecidos.map(function (t) { return '<button type="button" class="chip" data-tecido="' + esc(t.tipo) + '" aria-pressed="false">' + esc(t.tipo) + '</button>'; }).join('');
      fichas.addEventListener('click', function (e) {
        var b = e.target.closest('[data-tecido]'); if (!b) return;
        var t = tecidoDe(b.getAttribute('data-tecido')); if (t.tipo === st.c.tipo) return;
        selecionaCor(t.cores.filter(function (x) { return !x.esgotado; })[0] || t.cores[0], true);
      });
    } else fichas.hidden = true;
    trilhoCor.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cor-slug]'); if (b) selecionaCor(CI.corPorSlug(p, b.getAttribute('data-cor-slug')), true);
    });
    // setas do teclado andam entre as cores
    trilhoCor.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var bs = $$('[data-cor-slug]', trilhoCor), i = bs.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault();
      var n = bs[Math.max(0, Math.min(bs.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1)))];
      n.focus(); mostraMini(n, false);
    });
    $$('[data-cor-seta]').forEach(function (b) {
      b.innerHTML = +b.getAttribute('data-cor-seta') < 0 ? I.setaEsq : I.seta;
      b.addEventListener('click', function () { if (b.getAttribute('aria-disabled') === 'true') return; trilhoCor.scrollBy({ left: (+b.getAttribute('data-cor-seta')) * trilhoCor.clientWidth * .75, behavior: reduz ? 'auto' : 'smooth' }); });
    });
    trilhoCor.addEventListener('scroll', setasCor, { passive: true });
    window.addEventListener('resize', setasCor);
  } else {
    // acabamento (variação "Cor" na Nuvemshop)
    $('[data-cores]').innerHTML = p.cores.map(function (c, i) {
      return '<button type="button" class="amostra" data-cor="' + esc(c.nome) + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(c.nome) + '" title="' + esc(c.nome) + '" style="--c:' + c.hex + '"></button>';
    }).join('');
    $('[data-cor-nome]').textContent = st.cor;
    $('[data-cores]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-cor]'); if (!b) return;
      st.cor = b.getAttribute('data-cor');
      $$('[data-cor]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $('[data-cor-nome]').textContent = st.cor;
      atualizaWhats(); atualizaKit(false);
    });
  }

  // tamanho (variação "Tamanho")
  if (p.tamanhos) {
    $('[data-bloco-tam]').hidden = false;
    $('[data-tamanhos]').innerHTML = p.tamanhos.map(function (t, i) { return '<button type="button" class="chip" data-tam="' + esc(t) + '" aria-pressed="' + (i === 0) + '">' + esc(t) + '</button>'; }).join('');
    $('[data-tam-nome]').textContent = st.tam;
    $('[data-tamanhos]').addEventListener('click', function (e) {
      var b = e.target.closest('[data-tam]'); if (!b) return;
      st.tam = b.getAttribute('data-tam');
      $$('[data-tam]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      $('[data-tam-nome]').textContent = st.tam;
      atualizaWhats(); atualizaKit(false);
    });
  }

  // quantidade
  var qBtns = $$('[data-q]');
  qBtns[0].innerHTML = I.menos; qBtns[1].innerHTML = I.mais;
  qBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      st.qtd = Math.max(1, Math.min(10, st.qtd + (+b.getAttribute('data-q'))));
      $('[data-q-n]').textContent = st.qtd;
    });
  });

  $$('[data-comprar]').forEach(function (b) {
    b.addEventListener('click', function () {
      Cart.add(p.id, { cor: st.cor, tamanho: st.tam, qtd: st.qtd });
      UI.openCart();
    });
  });
  // "Comprar agora": adiciona e segue direto para o checkout (na loja real, o da Nuvemshop)
  $('[data-comprar-agora]').addEventListener('click', function () {
    Cart.add(p.id, { cor: st.cor, tamanho: st.tam, qtd: st.qtd });
    UI.open('checkout');
  });

  var wa = $('[data-whats-prod]');
  wa.innerHTML = I.whats.replace('width="26" height="26"', 'width="20" height="20"') + 'Tirar dúvidas no WhatsApp';
  function atualizaWhats() {
    wa.href = CI.whatsapp + '?text=' + encodeURIComponent('Olá! Tenho uma dúvida sobre o produto ' + p.nome + ' (' + st.cor + (st.tam ? ', ' + st.tam : '') + ').');
  }
  atualizaWhats();

  /* ---------- frete simulado (na loja real, calculadora nativa da Nuvemshop) ---------- */
  var cep = $('#cep'), erro = $('[data-cep-erro]'), opcoes = $('[data-frete-opcoes]');
  try { var salvo = localStorage.getItem('cc-cep'); if (salvo) cep.value = salvo; } catch (e) {}
  cep.addEventListener('input', function () {
    var d = cep.value.replace(/\D/g, '').slice(0, 8);
    cep.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
  });
  $('[data-frete]').addEventListener('submit', function (e) {
    e.preventDefault();
    var r = CI.frete(cep.value, p.preco * st.qtd);
    if (r.erro) {
      erro.textContent = r.erro; erro.hidden = false;
      cep.classList.add('erro'); cep.setAttribute('aria-invalid', 'true');
      opcoes.innerHTML = ''; cep.focus();
      return;
    }
    erro.hidden = true; cep.classList.remove('erro'); cep.removeAttribute('aria-invalid');
    try { localStorage.setItem('cc-cep', cep.value); } catch (e2) {}
    opcoes.innerHTML = r.opcoes.map(function (o) {
      return '<li><span><strong>' + esc(o.nome) + '</strong><small>' + esc(o.prazo) + '</small></span><b' + (o.valor ? '' : ' class="gratis"') + '>' + (o.valor ? CI.money(o.valor) : 'Grátis') + '</b></li>';
    }).join('');
  });

  // garantias
  var fabrica = p.categoria === 'sofas'; // a fábrica própria faz os sofás
  $('[data-garantia-1]').innerHTML = fabrica
    ? '<span>' + I.martelo + '</span>Feito na nossa fábrica, com medida e tecido sob encomenda'
    : '<span>' + I.caminhao + '</span>Frete grátis no DF em compras acima de R$ 1.500';
  $$('[data-icone]').forEach(function (el) { el.innerHTML = I[el.getAttribute('data-icone')]; });

  /* ---------- compre junto: o produto e duas peças que o completam, com desconto nelas ----------
     Na loja real: app de compre junto da Loja de Aplicativos Nuvemshop. */
  var pctKit = CI.compreJunto.desconto;
  var kitIds = (CI.compreJunto.pares[p.id] || []).filter(function (id) { return id !== p.id && CI.byId(id); });
  if (kitIds.length < 2) { // produto sem par definido: peças mais baratas do mesmo ambiente, de outras categorias
    CI.products.filter(function (x) {
      return x.id !== p.id && x.categoria !== p.categoria && x.preco < p.preco && kitIds.indexOf(x.id) < 0 &&
        x.ambientes.some(function (a) { return p.ambientes.indexOf(a) > -1; });
    }).sort(function (a, b) { return a.preco - b.preco; }).forEach(function (x) { if (kitIds.length < 2) kitIds.push(x.id); });
  }
  var kit = [p].concat(kitIds.map(CI.byId));
  var precoKit = function (x) { return Math.round(x.preco * (100 - pctKit)) / 100; };
  var cj = $('[data-compre-junto]');
  cj.innerHTML =
    '<div class="cj-cab"><h2 class="cj-tit" id="cj-tit">Compre junto</h2>' +
      '<p>Peças que completam esta escolha, com <b>' + pctKit + '% de desconto</b> quando vão junto.</p></div>' +
    '<div class="cj-corpo"><ul class="cj-itens">' + kit.map(function (x, i) {
      var este = i === 0, link = 'produto.html?id=' + x.id;
      return '<li class="cj-item" data-cj-item="' + x.id + '">' +
        '<div class="cj-foto' + (x.tecidos ? ' cj-estudio' : '') + '">' +
          (este ? '' : '<a href="' + link + '" tabindex="-1" aria-hidden="true">') + '<img src="' + UI.fotoProd(x, este ? st.cor : null, 'm') + '" alt="" loading="lazy" width="400" height="400"' + (este ? ' data-cj-foto' : '') + '>' + (este ? '' : '</a>') +
          '<label class="cj-marca"><input class="cj-check" type="checkbox" checked data-cj="' + x.id + '" aria-label="Levar ' + esc(x.nome) + ' no conjunto"></label>' +
        '</div>' +
        '<div class="cj-info"><p class="cj-nome">' + (este ? '<b>Este item:</b> ' + esc(x.nome) : '<a href="' + link + '">' + esc(x.nome) + '</a>') + '</p>' +
          (este ? '<p class="cj-var" data-cj-var></p>' : '') +
          '<p class="cj-preco" data-cj-preco="' + x.id + '"></p></div></li>';
    }).join('') + '</ul>' +
    '<div class="cj-resumo">' +
      '<p class="cj-de" data-cj-de></p>' +
      '<p class="cj-total-rot" data-cj-rot></p>' +
      '<p class="cj-total" data-cj-total></p>' +
      '<p class="cj-economia" data-cj-economia></p>' +
      '<p class="muted small" data-cj-cond></p>' +
      '<button class="btn btn-escuro btn-bloco" type="button" data-cj-add></button>' +
      '<p class="sr-only" aria-live="polite" data-cj-status></p>' +
    '</div></div>';

  function atualizaKit(anuncia) {
    // cor esgotada: a peça principal sai do conjunto (desmarcada e travada) e volta marcada quando a cor tem estoque
    var cbP = $('[data-cj="' + p.id + '"]', cj), esgP = !!(st.c && st.c.esgotado);
    if (cbP.disabled !== esgP) { cbP.disabled = esgP; cbP.checked = !esgP; }
    var marcados = $$('[data-cj]', cj).filter(function (c) { return c.checked; }).map(function (c) { return CI.byId(c.getAttribute('data-cj')); });
    var comPrincipal = marcados.indexOf(p) > -1, n = marcados.length;
    var preco = function (x) { return x !== p && comPrincipal ? precoKit(x) : x.preco; };
    var de = marcados.reduce(function (s, x) { return s + x.preco; }, 0);
    var total = Math.round(marcados.reduce(function (s, x) { return s + preco(x); }, 0) * 100) / 100;
    var eco = Math.round((de - total) * 100) / 100;
    $('[data-cj-var]', cj).textContent = [st.cor, st.tam].filter(Boolean).join(', ') + (esgP ? ' · esgotado nesta cor' : '');
    $('[data-cj-foto]', cj).src = UI.fotoProd(p, st.cor, 'm');
    kit.forEach(function (x, i) {
      var dentro = marcados.indexOf(x) > -1;
      $('[data-cj-item="' + x.id + '"]', cj).classList.toggle('fora', !dentro);
      $('[data-cj-preco="' + x.id + '"]', cj).innerHTML = i > 0 && comPrincipal
        ? '<s><span class="sr-only">De </span>' + CI.money(x.preco) + '</s><strong><span class="sr-only">por </span>' + CI.money(precoKit(x)) + '</strong><span class="cj-off">−' + pctKit + '%</span>'
        : '<strong>' + CI.money(x.preco) + '</strong>';
    });
    var desc = $('[data-cj-de]', cj);
    desc.hidden = !eco;
    desc.innerHTML = '<span>Preço das ' + n + ' peças separadas</span><s>' + CI.money(de) + '</s>';
    $('[data-cj-rot]', cj).textContent = n > 1 ? 'Comprando junto' : n === 1 ? 'Preço' : 'Nenhuma peça escolhida';
    $('[data-cj-total]', cj).textContent = CI.money(total);
    var ecoEl = $('[data-cj-economia]', cj);
    ecoEl.classList.toggle('aviso', !eco);
    ecoEl.textContent = eco ? 'Você economiza ' + CI.money(eco) : (n && !comPrincipal ? 'O desconto de ' + pctKit + '% vale ao levar junto com ' + p.nome + '.' : '');
    ecoEl.hidden = !ecoEl.textContent;
    var cond = $('[data-cj-cond]', cj);
    cond.textContent = n ? 'ou 10x de ' + CI.money(CI.parcela(total)) + ' sem juros, ou ' + CI.money(CI.pix(total)) + ' no Pix' : 'Marque as peças que quer levar.';
    var add = $('[data-cj-add]', cj);
    add.disabled = !n;
    add.textContent = n > 1 ? 'Adicionar as ' + n + ' ao carrinho' : 'Adicionar ao carrinho';
    if (anuncia) $('[data-cj-status]', cj).textContent = n ? 'Conjunto com ' + (n === 1 ? '1 peça' : n + ' peças') + ': ' + CI.money(total) + (eco ? ', economia de ' + CI.money(eco) : '') + '.' : 'Nenhuma peça escolhida.';
  }
  cj.addEventListener('change', function (e) { if (e.target.matches('[data-cj]')) atualizaKit(true); });
  $('[data-cj-add]', cj).addEventListener('click', function () {
    var marcados = $$('[data-cj]', cj).filter(function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-cj'); });
    var comPrincipal = marcados.indexOf(p.id) > -1;
    // se a peça principal for recusada (cor esgotada), nada do conjunto entra no carrinho
    if (comPrincipal && Cart.add(p.id, { cor: st.cor, tamanho: st.tam, qtd: 1 }) === false) return;
    marcados.forEach(function (id) { if (id !== p.id) Cart.add(id, comPrincipal ? { kitDe: p.id, kitPct: pctKit } : {}); });
    UI.openCart();
  });
  atualizaKit(false);

  /* ---------- descrição e sanfonas ---------- */
  $('[data-descricao]').textContent = p.descricao;

  // fotos ambientadas em grade de 2 (na loja real, imagens inseridas na descrição do produto)
  // nos estofados as fotos ambientadas saem: mostram outro modelo, e o argumento é o mesmo móvel em outro tecido
  var amb2 = estofado ? [] : (p.ambientadas || []).concat(p.imgs.slice(1)).slice(0, 2);
  $('[data-ambientadas]').hidden = estofado;
  $('[data-ambientadas]').innerHTML = amb2.map(function (fid, i) {
    return '<figure><img src="' + CI.img(fid, 700, 875) + '" alt="' + esc(p.nome) + (i ? ', detalhe' : ' em um ambiente decorado') + '" loading="lazy" width="700" height="875"></figure>';
  }).join('');

  var d = p.dimensoes;
  // a qual tamanho as medidas pertencem: o informado em dimensoes.tam (tamanhos sem número, como "6 lugares")
  // ou o que tem a largura cadastrada (2,60 m → 260 cm; 60 × 80 cm → 60 cm)
  var tamMedidas = d.tam || (p.tamanhos || []).filter(function (t) {
    var n = parseFloat(t.replace(',', '.')); if (/ m$/.test(t)) n = Math.round(n * 100);
    return n === d.l;
  })[0];
  var sanfonas = [
    ['Medidas', desenho(d) +
      '<dl class="medidas"><div><dt>Largura</dt><dd>' + d.l + ' cm</dd></div><div><dt>Profundidade</dt><dd>' + d.p + ' cm</dd></div><div><dt>Altura</dt><dd>' + d.a + ' cm</dd></div></dl>' +
      (p.tamanhos ? '<p class="muted small">' + (tamMedidas ? 'Medidas do tamanho ' + esc(tamMedidas) + '. Os outros tamanhos mudam a largura.' : 'Medidas de referência. Elas mudam conforme o tamanho escolhido.') + '</p>' : '')],
    ['Material e acabamento', '<p>' + esc(p.material) + '. Acabamentos disponíveis: ' + p.cores.map(function (c) { return esc(c.nome.toLowerCase()); }).join(', ') + '.</p>' +
      '<p>Para limpar, use um pano macio e seco. Evite sol direto por longos períodos para preservar a cor do tecido e da madeira.</p>'],
    ['Entrega e montagem', '<p>No DF, a entrega é feita pela nossa equipe, que monta a peça no local. Para outros estados, enviamos por transportadora parceira, em embalagem reforçada.</p>' +
      '<p>Se preferir, retire na loja em Vicente Pires. Avisamos pelo WhatsApp quando estiver pronto.</p>'],
    ['Trocas e garantia', '<p>Você tem 7 dias depois do recebimento para desistir da compra. Peças da nossa fábrica têm 1 ano de garantia contra defeitos de fabricação.</p>']
  ];
  if (estofado) sanfonas.unshift(['Sobre o tecido', '<div data-sobre-tecido></div>', ' data-ipanema="Sobre o tecido (campo da descrição)" data-tipo="secao"']);
  $('[data-sanfonas]').innerHTML = sanfonas.map(function (s, i) {
    return '<details class="sanfona"' + (i === 0 ? ' open' : '') + (s[2] || '') + '><summary>' + s[0] + '<span class="sanfona-ic" aria-hidden="true"></span></summary><div class="sanfona-corpo">' + s[1] + '</div></details>';
  }).join('');

  // desenho técnico: frente e lateral na mesma escala (ou vista de cima, para peças planas)
  function desenho(d) {
    var W = 440, H, pad = 40, gap = 60;
    var cota = function (x1, y1, x2, y2, txt, vert) {
      var t = vert
        ? '<text x="' + (x1 - 10) + '" y="' + ((y1 + y2) / 2) + '" transform="rotate(-90 ' + (x1 - 10) + ' ' + ((y1 + y2) / 2) + ')" text-anchor="middle">' + txt + '</text>'
        : '<text x="' + ((x1 + x2) / 2) + '" y="' + (y1 + 18) + '" text-anchor="middle">' + txt + '</text>';
      var tick = vert
        ? '<path d="M' + (x1 - 4) + ' ' + y1 + 'h8M' + (x1 - 4) + ' ' + y2 + 'h8"/>'
        : '<path d="M' + x1 + ' ' + (y1 - 4) + 'v8M' + x2 + ' ' + (y1 - 4) + 'v8"/>';
      return '<g class="cota"><path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/>' + tick + t + '</g>';
    };
    var vista = function (x, y, w, h, nome) { return '<text class="vista" x="' + x + '" y="' + (y - 10) + '">' + nome + '</text><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4"/>'; };
    var svg, Hmax = 220;
    if (d.a < 5) {
      var k1 = Math.min((W - pad * 2) / d.l, (Hmax - pad * 2) / d.p);
      var w1 = d.l * k1, h1 = d.p * k1, x0 = (W - w1) / 2, y0 = pad;
      H = h1 + pad * 2;
      svg = vista(x0, y0, w1, h1, 'Vista de cima') + cota(x0, y0 + h1 + 14, x0 + w1, y0 + h1 + 14, d.l + ' cm') + cota(x0 - 14, y0, x0 - 14, y0 + h1, d.p + ' cm', true);
    } else {
      var k = Math.min((W - pad * 2 - gap) / (d.l + d.p), (Hmax - pad * 2) / d.a);
      var fl = Math.max(d.l * k, 4), lp = Math.max(d.p * k, 4), fa = Math.max(d.a * k, 4);
      H = fa + pad * 2;
      var chao = H - pad, xa = pad, xb = pad + fl + gap;
      svg = vista(xa, chao - fa, fl, fa, 'Frente') + cota(xa, chao + 14, xa + fl, chao + 14, d.l + ' cm') + cota(xa - 14, chao - fa, xa - 14, chao, d.a + ' cm', true) +
        vista(xb, chao - fa, lp, fa, 'Lateral') + cota(xb, chao + 14, xb + lp, chao + 14, d.p + ' cm');
    }
    return '<svg class="desenho" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Desenho com as medidas: ' + d.l + ' cm de largura, ' + d.p + ' cm de profundidade e ' + d.a + ' cm de altura">' + svg + '</svg>';
  }

  // ficha do tecido escolhido (textos de referência, a confirmar com a loja) e pedido de amostras
  function sobreTecido(tipo) {
    var t = CI.TECIDOS[tipo];
    var linha = function (rot, txt) { return '<div><dt>' + rot + '</dt><dd>' + esc(txt) + '</dd></div>'; };
    return '<p class="kicker tecido-tipo">' + esc(tipo) + '</p>' +
      '<dl class="tecido-ficha">' + linha('Composição', t.composicao) + linha('Toque', t.toque) + linha('Limpeza', t.limpeza) + linha('Pets e crianças', t.pets) + '</dl>' +
      '<a class="btn btn-linha" target="_blank" rel="noopener" href="' + CI.whatsapp + '?text=' + encodeURIComponent('Olá! Quero receber amostras de ' + tipo.toLowerCase() + ' (' + p.nome + ').') + '">Peça amostras em casa</a>';
  }

  /* ---------- inspiração: o ambiente da peça ---------- */
  var amb = CI.ambientes.filter(function (a) { return a.slug === p.ambientes[0]; })[0] || CI.ambientes[0];
  $('[data-inspira]').href = 'ambientes.html#' + amb.slug;
  var iimg = $('[data-inspira-img]'); iimg.src = CI.img(amb.img, 1000, 1250); iimg.alt = amb.nome + ' decorada pela Casa Interiores';
  $('[data-inspira-tit]').textContent = amb.nome;
  $('[data-inspira-desc]').textContent = amb.texto + ' Veja as peças que montam este ambiente.';
  if (estofado) $('[data-inspira]').closest('section').hidden = true;

  /* ---------- complete o ambiente: mesmo ambiente, de preferência outra categoria ----------
     (sem repetir as peças que já aparecem no compre junto) */
  var livre = function (x) { return x.id !== p.id && kitIds.indexOf(x.id) < 0; };
  var cand = CI.products.filter(function (x) { return livre(x) && x.ambientes.some(function (a) { return p.ambientes.indexOf(a) > -1; }); })
    .sort(function (a, b) { return (a.categoria === p.categoria) - (b.categoria === p.categoria); })
    .concat(CI.products.filter(livre));
  var rel = [], vistas = {};
  cand.forEach(function (x) { if (rel.length < 4 && !vistas[x.categoria]) { vistas[x.categoria] = 1; rel.push(x); } }); // uma por categoria
  cand.forEach(function (x) { if (rel.length < 4 && rel.indexOf(x) < 0) rel.push(x); });
  $('[data-relacionados]').innerHTML = rel.map(function (p) { return UI.productCard(p); }).join('');

  /* ---------- barra fixa de compra no celular ---------- */
  var barra = $('[data-barra-compra]'), principal = $('.compra [data-comprar]');
  $('[data-barra-nome]').textContent = p.nome;
  $('[data-barra-preco]').textContent = CI.money(p.preco);
  // checa na rolagem (e não com IntersectionObserver) para não falhar quando a rolagem pula o botão de uma vez
  var mostrando = false, pedido = false;
  function confereBarra() {
    pedido = false;
    // na cor esgotada o botão de compra some; a referência passa a ser o "Avise-me"
    var ref = principal.offsetParent ? principal : $('.compra [data-avise]');
    var mostra = ref.getBoundingClientRect().bottom < 0;
    if (mostra === mostrando) return;
    mostrando = mostra;
    barra.classList.toggle('visivel', mostra);
    barra.setAttribute('aria-hidden', !mostra);
    Array.prototype.forEach.call(barra.querySelectorAll('button, a'), function (el) { el.tabIndex = mostra ? 0 : -1; });
    document.body.classList.toggle('com-barra', mostra);
  }
  window.addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(confereBarra); } }, { passive: true });

  if (estofado) selecionaCor(st.c, false);
  confereBarra();
});
