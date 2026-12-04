/* Home — herói "cartela", benefícios, categorias, vitrines, tecidos da fábrica, cenários, Cerrado, depoimentos, Instagram */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, $ = UI.$, $$ = UI.$$, I = UI.icons, esc = UI.esc;
  var semMov = window.matchMedia('(prefers-reduced-motion: reduce)');

  // imagens estáticas das seções
  $$('[data-src-id]').forEach(function (img) {
    img.src = CI.img(CI.P[img.getAttribute('data-src-id')], +img.getAttribute('data-w'), +img.getAttribute('data-h'));
  });
  $$('.seta-btn').forEach(function (b) { b.innerHTML = b.getAttribute('data-trilho-btn') === '-1' ? I.setaEsq : I.seta; });
  var artigo = function (p) { return /^Poltrona|^Cadeira|^Mesa/.test(p.nome) ? 'a ' : 'o '; };

  /* ---------- 1. herói "cartela": o Sofá Jatobá em cinco cores de veludo ----------
     Na loja real: "Banner rotativo (Slideshow)" do Ipanema, um slide por cor, com a imagem de computador
     (painel chapado + foto) e a de celular. As amostras redondas no lugar dos pontos pedem CSS e JS no tema. */
  var jat = CI.byId('sofa-jatoba');
  // a cor do painel é a da cartela com o mesmo nome; a do texto vem de .faixa--<cor> (claro ou carvão)
  var cartela = ['mostarda', 'terracota', 'petroleo', 'oliva', 'rosa'].map(function (slug) {
    return { c: CI.corPorSlug(jat, slug), faixa: 'faixa--' + slug, token: 'var(--' + slug + ')' };
  });
  var cart = $('[data-cartela]'), textos = $('[data-cart-textos]'), fotoBox = $('[data-cart-foto]');
  var amBox = $('[data-cart-amostras]'), cta = $('[data-cart-cta]'), pausaC = $('[data-cart-pausa]');
  var precoJat = '<strong>' + CI.money(jat.preco) + '</strong> ou 10x de ' + CI.money(CI.parcela(jat.preco)) + ' sem juros';
  textos.innerHTML = cartela.map(function (s, i) {
    return '<div class="cart-txt" id="cart-slide-' + i + '" role="tabpanel" aria-roledescription="slide" aria-labelledby="cart-am-' + i + '">' +
      '<span class="kicker">' + esc(jat.nome) + '</span><h2 class="cart-tit">' + esc(s.c.nome) + '</h2><p class="cart-preco">' + precoJat + '</p></div>';
  }).join('');
  var heroi = jat.recorte.heroi;
  fotoBox.innerHTML = cartela.map(function (s, i) {
    return '<img src="' + CI.foto(s.c.foto) + '" alt="" width="896" height="1120" style="object-position:' + heroi[0] + '% ' + heroi[1] + '%"' + (i ? ' fetchpriority="low"' : ' fetchpriority="high"') + '>';
  }).join('');
  amBox.innerHTML = cartela.map(function (s, i) {
    return '<button class="cart-am" type="button" role="tab" id="cart-am-' + i + '" aria-controls="cart-slide-' + i + '" aria-label="' + esc(s.c.nome) + '" style="--am:' + s.token + '">' +
      '<svg class="cart-anel" viewBox="0 0 48 48" aria-hidden="true"><circle class="trilha" cx="24" cy="24" r="22"/><circle class="prog" cx="24" cy="24" r="22"/></svg></button>';
  }).join('');
  var cTxts = $$('.cart-txt', textos), cFotos = $$('img', fotoBox), cAms = $$('.cart-am', amBox), cAtual = 0;
  function cMostra(i, pessoa) {
    cAtual = (i + cartela.length) % cartela.length;
    var s = cartela[cAtual];
    // a troca só é anunciada pelo leitor de tela quando foi a pessoa que pediu
    textos.setAttribute('aria-live', pessoa ? 'polite' : 'off');
    cartela.forEach(function (x) { cart.classList.remove(x.faixa); });
    cart.classList.add(s.faixa);
    cTxts.forEach(function (t, k) { var on = k === cAtual; t.classList.toggle('ativo', on); t.inert = !on; });
    cFotos.forEach(function (f, k) { f.classList.toggle('ativo', k === cAtual); });
    cAms.forEach(function (a, k) { var on = k === cAtual; a.setAttribute('aria-selected', String(on)); a.tabIndex = on ? 0 : -1; });
    cta.href = UI.urlProd(jat, s.c);
    cta.innerHTML = 'Ver nesta cor<span class="sr-only">: ' + esc(jat.nome) + ' em ' + esc(s.c.nome.toLowerCase()) + '</span>';
  }

  // troca automática, como na v1: o anel da amostra ativa fecha (CSS) e entra a próxima cor.
  // Para com o mouse sobre o herói, quando o foco do teclado entra nele (volta só pelo botão),
  // com o botão de pausa e com "reduzir movimento" (aí nem começa).
  var ICO_PAUSA = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>';
  var ICO_PLAY = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  var cPausado = false, cMouse = false;
  function cAuto() {
    cart.setAttribute('data-auto', semMov.matches ? 'off' : (cPausado || cMouse ? 'parado' : 'on'));
    pausaC.hidden = semMov.matches;
    pausaC.innerHTML = cPausado ? ICO_PLAY : ICO_PAUSA;
    pausaC.setAttribute('aria-label', cPausado ? 'Retomar a troca automática das cores' : 'Pausar a troca automática das cores');
  }
  if (semMov.addEventListener) semMov.addEventListener('change', cAuto);
  amBox.addEventListener('animationend', function (e) {
    if (e.animationName === 'anelEnche' && cart.getAttribute('data-auto') === 'on') cMostra(cAtual + 1, false);
  });
  pausaC.addEventListener('click', function () { cPausado = !cPausado; cAuto(); });
  cart.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { cMouse = true; cAuto(); } });
  cart.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { cMouse = false; cAuto(); } });
  cart.addEventListener('focusin', function (e) {
    if (cart.contains(e.relatedTarget)) return;
    if (e.target.matches && e.target.matches(':focus-visible')) { cPausado = true; cAuto(); }
  });
  amBox.addEventListener('click', function (e) {
    var a = e.target.closest('.cart-am'); if (a) cMostra(cAms.indexOf(a), true);
  });
  amBox.addEventListener('keydown', function (e) {
    var de = cAms.indexOf(document.activeElement); if (de < 0) de = cAtual;
    var alvo = { ArrowRight: de + 1, ArrowLeft: de - 1, Home: 0, End: cartela.length - 1 }[e.key];
    if (alvo === undefined) return;
    e.preventDefault(); cMostra(alvo, true); cAms[cAtual].focus();
  });
  var cx0 = null, cy0 = null;
  fotoBox.addEventListener('touchstart', function (e) { cx0 = e.touches[0].clientX; cy0 = e.touches[0].clientY; }, { passive: true });
  fotoBox.addEventListener('touchend', function (e) {
    if (cx0 === null) return;
    var dx = e.changedTouches[0].clientX - cx0, dy = e.changedTouches[0].clientY - cy0; cx0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) cMostra(cAtual + (dx < 0 ? 1 : -1), true);
  });
  cMostra(0, false); cAuto();

  /* ---------- 2. benefícios: três itens em caixa alta ---------- */
  var ben = [
    [I.caminhao, 'Frete grátis no DF acima de R$ 1.500', 'terracota'],
    [I.cartao, '10x sem juros ou 5% no Pix', 'oliva'],
    [I.martelo, 'Fábrica própria em Brasília', 'petroleo']
  ];
  $('[data-beneficios]').innerHTML = ben.map(function (b) { return '<li class="ben kicker" style="--ben-cor:var(--' + b[2] + ')">' + b[0] + '<span>' + b[1] + '</span></li>'; }).join('');

  /* ---------- 3. categorias (trilho), uma faixa da cartela embaixo de cada uma ---------- */
  var FAIXAS_CAT = ['terracota', 'mostarda', 'oliva', 'petroleo', 'rosa', 'marinho'];
  var trilho = $('[data-trilho]');
  trilho.innerHTML = CI.categories.map(function (c, i) {
    var n = CI.products.filter(function (p) { return p.categoria === c.slug; }).length;
    return '<a class="cat" href="categoria.html?cat=' + c.slug + '" style="--cat-cor:var(--' + FAIXAS_CAT[i % FAIXAS_CAT.length] + ')"><div class="cat-img moldura"><img src="' + CI.img(c.img, 600, 800) + '" alt="" loading="lazy" width="600" height="800"></div>' +
      '<h3><span class="cat-n" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' + c.nome + '</h3><p>' + n + (n === 1 ? ' produto' : ' produtos') + '</p></a>';
  }).join('');
  $$('[data-trilho-btn]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = trilho.querySelector('.cat');
      trilho.scrollBy({ left: (+b.getAttribute('data-trilho-btn')) * (c ? c.offsetWidth + 20 : 300) * 2, behavior: semMov.matches ? 'auto' : 'smooth' });
    });
  });

  /* ---------- 4 e 8. vitrines (cards com as bolinhas de cor) ---------- */
  var novos = CI.products.filter(function (p) { return p.selo === 'Novo'; }).slice(0, 4);
  var vendidos = ['sofa-jatoba', 'sofa-paranoa', 'poltrona-buriti', 'mesa-alvorada', 'aparador-noroeste', 'luminaria-cupula', 'tapete-juta', 'mesa-lateral-baru'].map(CI.byId);
  $('[data-grade="novos"]').innerHTML = novos.map(function (p) { return UI.productCard(p); }).join('');
  $('[data-grade="vendidos"]').innerHTML = vendidos.map(function (p) { return UI.productCard(p); }).join('');

  /* ---------- 5. tecidos da fábrica: aba por tecido, amostras que trocam a foto grande ---------- */
  var TEC = [
    { tipo: 'Veludo', id: 'sofa-jatoba' },
    { tipo: 'Bouclé', id: 'poltrona-nuvem' },
    { tipo: 'Linho', id: 'sofa-paranoa' },
    { tipo: 'Couro', id: 'poltrona-pequi' }
  ];
  var tecAbas = $('[data-tec-abas]'), tecAms = $('[data-tec-amostras]'), tecFoto = $('[data-tec-foto]'), tecLink = $('[data-tec-link]');
  var tecCorTxt = $('[data-tec-nome]'), tecToque = $('[data-tec-toque]'), tecPainel = $('[data-tec-painel]');
  var tAtual = 0;
  tecAbas.innerHTML = TEC.map(function (t, i) {
    return '<button class="tec-aba" type="button" role="tab" id="tec-aba-' + i + '" aria-controls="tec-painel">' + t.tipo + '</button>';
  }).join('');
  var tAbas = $$('.tec-aba', tecAbas);
  // quadro quadrado: a janela mostra 80% da altura da foto 4:5; centra na caixa da peça (p.caixa), sem sair da foto
  function tecPos(p) {
    var centro = p.caixa[1] + p.caixa[3] / 2, pos = (centro - 40) / 20 * 100;
    return Math.max(0, Math.min(100, pos)) + '%';
  }
  function tecCor(p, c) {
    tecFoto.src = CI.foto(c.foto);
    tecFoto.style.objectPosition = '50% ' + tecPos(p);
    tecFoto.alt = p.nome + ' em ' + c.nome.toLowerCase();
    tecCorTxt.innerHTML = '<b>' + esc(c.nome) + '</b> · ' + esc(p.nome) + (c.esgotado ? ' · esgotada' : '');
    tecLink.href = UI.urlProd(p, c);
    tecLink.textContent = 'Ver ' + artigo(p) + p.nome + ' nesta cor';
    $$('.tec-am', tecAms).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tec-cor') === c.slug)); });
  }
  function tecAba(i, foco) {
    tAtual = (i + TEC.length) % TEC.length;
    var t = TEC[tAtual], p = CI.byId(t.id), pos = p.recorte.perto;
    var cores = p.cores.filter(function (c) { return c.tipo === t.tipo; });
    tAbas.forEach(function (b, k) { var on = k === tAtual; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    tecPainel.setAttribute('aria-labelledby', 'tec-aba-' + tAtual);
    tecAms.setAttribute('aria-label', 'Cores em ' + t.tipo.toLowerCase());
    // amostra = recorte de perto da foto pequena da cor, com a cor chapada por baixo enquanto carrega
    tecAms.innerHTML = cores.map(function (c) {
      return '<button class="tec-am' + (c.esgotado ? ' esgotada' : '') + '" type="button" data-tec-cor="' + c.slug + '" aria-pressed="false" aria-label="' + esc(c.nome) + (c.esgotado ? ' (esgotada)' : '') + '"' +
        ' style="background-color:' + c.hex + ';background-image:url(' + CI.foto(c.foto, 'm') + ');background-position:' + pos[0] + '% ' + pos[1] + '%"></button>';
    }).join('');
    tecToque.textContent = CI.TECIDOS[t.tipo].toque;
    tecCor(p, CI.corPadrao(p));
    if (foco) tAbas[tAtual].focus();
  }
  tecAbas.addEventListener('click', function (e) {
    var b = e.target.closest('.tec-aba'); if (b) tecAba(tAbas.indexOf(b), false);
  });
  tecAbas.addEventListener('keydown', function (e) {
    var de = tAbas.indexOf(document.activeElement); if (de < 0) de = tAtual;
    var alvo = { ArrowRight: de + 1, ArrowLeft: de - 1, Home: 0, End: TEC.length - 1 }[e.key];
    if (alvo === undefined) return;
    e.preventDefault(); tecAba(alvo, true);
  });
  tecAms.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tec-cor]'); if (!b) return;
    var p = CI.byId(TEC[tAtual].id);
    tecCor(p, CI.corPorSlug(p, b.getAttribute('data-tec-cor')));
  });
  tecAba(0, false);

  /* ---------- 6. cenários completos: três banners com faixa de cor embaixo ---------- */
  var FAIXAS_CEN = ['terracota', 'oliva', 'marinho'];
  $('[data-cenarios]').innerHTML = CI.ambientes.slice(0, 3).map(function (a, i) {
    return '<a class="cen" href="ambientes.html#' + a.slug + '" style="--cen-cor:var(--' + FAIXAS_CEN[i] + ')">' +
      '<div class="cen-img"><img src="' + CI.img(a.img, 800, 1000) + '" alt="" loading="lazy" width="800" height="1000"></div>' +
      '<span class="kicker">Cenário</span><h3>' + esc(a.nome) + '</h3><p>' + esc(a.texto) + '</p><span class="link">Ver o ambiente</span></a>';
  }).join('');

  /* ---------- 7. coleção Cerrado ---------- */
  $('[data-cerrado]').innerHTML = ['sofa-jatoba', 'poltrona-pequi', 'mesa-centro-lago'].map(function (id) {
    var p = CI.byId(id), f = CI.fotoDaCor(p, CI.corPadrao(p).nome, 'm') || CI.img(p.imgs[0], 200, 250);
    return '<li><a href="' + UI.urlProd(p) + '"><img src="' + f + '" alt="" loading="lazy" width="112" height="140"><span>' + esc(p.nome) + '<b>' + CI.money(p.preco) + '</b></span></a></li>';
  }).join('');

  /* ---------- 10. depoimentos ---------- */
  var depo = [
    ['O sofá chegou exatamente na medida que combinamos. A equipe montou e ainda ajudou a posicionar na sala.', 'Mariana R.', 'Águas Claras'],
    ['Fui à loja ver um tapete e saí com a sala resolvida. Atendimento de quem entende de decoração.', 'Felipe S.', 'Sudoeste'],
    ['A Mesa Alvorada é ainda mais bonita pessoalmente. Chegou no prazo e muito bem embalada.', 'Ana Paula M.', 'Lago Sul']
  ];
  var estrelas = new Array(6).join(I.estrela);
  $('[data-depo]').innerHTML = depo.map(function (d) { return '<figure class="depo-card"><div class="estrelas" aria-label="5 de 5 estrelas">' + estrelas + '</div><blockquote>' + d[0] + '</blockquote><figcaption><b>' + d[1] + '</b> ' + d[2] + '</figcaption></figure>'; }).join('');

  /* ---------- 11. Instagram ---------- */
  $('[data-insta]').innerHTML = CI.P.insta.map(function (id) { return '<li><a href="https://www.instagram.com/casa.interioresedesign/" target="_blank" rel="noopener" aria-label="Ver publicação no Instagram"><img src="' + CI.img(id, 500, 500) + '" alt="" loading="lazy" width="500" height="500"></a></li>'; }).join('');

  /* ---------- 13. newsletter ---------- */
  var form = $('[data-news]'), err = $('[data-news-erro]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = form.querySelector('input');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim())) {
      inp.classList.add('erro'); err.hidden = false; err.textContent = 'Digite um e-mail válido, como nome@email.com.'; inp.focus(); return;
    }
    inp.classList.remove('erro'); err.hidden = true; inp.value = '';
    UI.toast('Cadastro feito. Seu cupom de 5% chega no seu e-mail.');
  });
});
