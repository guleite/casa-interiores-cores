/* Home — banner de imagem, benefícios, categorias, vitrines, tecidos da fábrica, cenários, Cerrado, depoimentos, Instagram */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, $ = UI.$, $$ = UI.$$, I = UI.icons, esc = UI.esc;
  var semMov = window.matchMedia('(prefers-reduced-motion: reduce)');

  // imagens estáticas das seções
  $$('[data-src-id]').forEach(function (img) {
    img.src = CI.img(CI.P[img.getAttribute('data-src-id')], +img.getAttribute('data-w'), +img.getAttribute('data-h'));
  });
  $$('.seta-btn').forEach(function (b) { b.innerHTML = b.getAttribute('data-trilho-btn') === '-1' ? I.setaEsq : I.seta; });
  var artigo = function (p) { return /^Poltrona|^Cadeira|^Mesa/.test(p.nome) ? 'a ' : 'o '; };

  /* ---------- 1. banner de imagem: "Banner rotativo (Slideshow)" do Ipanema ----------
     Os slides (arte de computador e de celular, com o texto na imagem) estão no HTML; aqui só a troca. */
  var ban = $('[data-banner]'), bSlides = $$('.ban-slide', ban), bBox = $('[data-ban-slides]');
  var bPontosBox = $('[data-ban-pontos]'), bPausa = $('[data-ban-pausa]'), bAtual = 0;
  bPontosBox.innerHTML = bSlides.map(function (s, i) {
    return '<button class="ban-ponto" type="button" aria-label="Mostrar o banner ' + (i + 1) + ' de ' + bSlides.length + '"><span></span></button>';
  }).join('');
  var bPontos = $$('.ban-ponto', bPontosBox);
  $$('[data-ban-seta]', ban).forEach(function (b) { b.innerHTML = b.getAttribute('data-ban-seta') === '-1' ? I.setaEsq : I.seta; });
  function bMostra(i) {
    bAtual = (i + bSlides.length) % bSlides.length;
    bSlides.forEach(function (s, k) { var on = k === bAtual; s.classList.toggle('ativo', on); s.inert = !on; });
    bPontos.forEach(function (p, k) { if (k === bAtual) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); });
  }

  // troca automática a cada 6 s: a barra do ponto atual enche (CSS) e entra o próximo banner.
  // Para com o mouse sobre o banner, quando o foco do teclado entra nele (volta só pelo botão),
  // com o botão de pausa e com "reduzir movimento" (aí nem começa).
  var ICO_PAUSA = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>';
  var ICO_PLAY = '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>';
  var bPausado = false, bMouse = false;
  function bAuto() {
    ban.setAttribute('data-auto', semMov.matches ? 'off' : (bPausado || bMouse ? 'parado' : 'on'));
    bPausa.hidden = semMov.matches;
    bPausa.innerHTML = bPausado ? ICO_PLAY : ICO_PAUSA;
    bPausa.setAttribute('aria-label', bPausado ? 'Retomar a troca automática dos banners' : 'Pausar a troca automática dos banners');
  }
  if (semMov.addEventListener) semMov.addEventListener('change', bAuto);
  bPontosBox.addEventListener('animationend', function (e) {
    if (e.animationName === 'banEnche' && ban.getAttribute('data-auto') === 'on') bMostra(bAtual + 1);
  });
  bPontosBox.addEventListener('click', function (e) {
    var p = e.target.closest('.ban-ponto'); if (p) bMostra(bPontos.indexOf(p));
  });
  $$('[data-ban-seta]', ban).forEach(function (b) {
    b.addEventListener('click', function () { bMostra(bAtual + (+b.getAttribute('data-ban-seta'))); });
  });
  bPausa.addEventListener('click', function () { bPausado = !bPausado; bAuto(); });
  ban.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { bMouse = true; bAuto(); } });
  ban.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { bMouse = false; bAuto(); } });
  ban.addEventListener('focusin', function (e) {
    if (ban.contains(e.relatedTarget)) return;
    if (e.target.matches && e.target.matches(':focus-visible')) { bPausado = true; bAuto(); }
  });
  var bx0 = null, by0 = null;
  bBox.addEventListener('touchstart', function (e) { bx0 = e.touches[0].clientX; by0 = e.touches[0].clientY; }, { passive: true });
  bBox.addEventListener('touchend', function (e) {
    if (bx0 === null) return;
    var dx = e.changedTouches[0].clientX - bx0, dy = e.changedTouches[0].clientY - by0; bx0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) bMostra(bAtual + (dx < 0 ? 1 : -1));
  });
  bMostra(0); bAuto();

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
