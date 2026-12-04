/* Categoria — título, filtros, ordenação e "Carregar mais".
   Simula a seção "Lista de produtos" do Ipanema (filtros e ordenação nativos da Nuvemshop). */
document.addEventListener('DOMContentLoaded', function () {
  var CI = window.CI, UI = window.UI, $ = UI.$, $$ = UI.$$, esc = UI.esc, I = UI.icons;
  var POR_PAGINA = 12;
  var mq = window.matchMedia('(max-width: 900px)');
  var norm = function (s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };

  $$('[data-src-id]').forEach(function (img) {
    img.src = CI.img(CI.P[img.getAttribute('data-src-id')], +img.getAttribute('data-w'), +img.getAttribute('data-h'));
  });

  /* ---------- opções dos filtros ---------- */
  var FAIXAS = [
    { v: 'ate-1000', nome: 'Até R$ 1.000', ok: function (n) { return n <= 1000; } },
    { v: '1000-3000', nome: 'De R$ 1.000 a R$ 3.000', ok: function (n) { return n > 1000 && n <= 3000; } },
    { v: '3000-6000', nome: 'De R$ 3.000 a R$ 6.000', ok: function (n) { return n > 3000 && n <= 6000; } },
    { v: 'acima-6000', nome: 'Acima de R$ 6.000', ok: function (n) { return n > 6000; } }
  ];
  // famílias de cor (data.js): um produto entra se tiver alguma cor da família
  var CORES = CI.FAMILIAS;
  var TECIDOS_F = [
    { v: 'veludo', nome: 'Veludo' },
    { v: 'boucle', nome: 'Bouclé' },
    { v: 'linho', nome: 'Linho' },
    { v: 'couro', nome: 'Couro' }
  ];
  var temCor = function (c) { return function (p) { return !!CI.corDaFamilia(p, c.v); }; };
  var temTec = function (t) { return function (p) { return CI.temTecido(p, t.v); }; };
  var achar = function (lista, v) { for (var i = 0; i < lista.length; i++) if (lista[i].v === v) return lista[i]; return null; };

  var DESC = {
    todos: 'Móveis, iluminação, tapetes e objetos escolhidos para casas de Brasília.',
    sofas: 'Sofás feitos na nossa fábrica, com tecido, medida e cor escolhidos por você.',
    poltronas: 'Poltronas para ler e cadeiras para receber, em madeira maciça, couro e bouclé.',
    mesas: 'Mesas de jantar, de centro e aparadores em madeira com os veios à mostra.',
    iluminacao: 'Luminárias de piso e abajures para uma luz mais baixa e acolhedora.',
    tapetes: 'Tapetes de fibra natural e cortinas de linho que deixam a luz entrar.',
    decoracao: 'Almofadas, quadros e vasos para terminar o ambiente.'
  };

  /* ---------- parâmetros da URL ---------- */
  var qs = new URLSearchParams(location.search);
  var par = function (k) { return (qs.get(k) || '').trim(); };
  var cat = CI.categories.some(function (c) { return c.slug === par('cat'); }) ? par('cat') : '';
  var sub = cat && CI.subs[par('sub')] && CI.products.some(function (p) { return p.categoria === cat && p.sub === par('sub'); }) ? par('sub') : '';
  var amb = CI.ambientes.some(function (a) { return a.slug === par('amb'); }) ? par('amb') : '';
  var col = CI.colecoes[par('colecao')];
  var busca = par('q');

  // recorte fixo (coleção, lançamentos, ofertas ou busca): os filtros agem dentro dele
  var modo = null, base = CI.products.slice();
  if (col) {
    modo = { tit: col.nome, desc: 'Madeira de demolição, couro caramelo e tons de terra. Peças inspiradas na paisagem do Planalto Central.' };
    base = col.ids.map(CI.byId).filter(Boolean);
  } else if (par('selo') === 'Novo') {
    modo = { tit: 'Lançamentos', desc: 'As peças que acabaram de chegar à loja e à nossa fábrica.' };
    base = base.filter(function (p) { return p.selo === 'Novo'; });
  } else if (par('oferta')) {
    modo = { tit: 'Ofertas', desc: 'Peças com preço especial enquanto durar o estoque.' };
    base = base.filter(function (p) { return p.precoAntigo; });
  } else if (busca) {
    modo = { tit: 'Resultados para “' + busca + '”', crumb: 'Busca', desc: 'Buscamos no nome, no material e na categoria de cada produto.' };
    base = base.filter(function (p) { return norm(p.nome + ' ' + p.material + ' ' + CI.catName(p.categoria) + ' ' + (p.sub ? CI.subs[p.sub] : '')).indexOf(norm(busca)) > -1; });
  }

  var st = { cats: cat ? [cat] : [], sub: sub, ambs: amb ? [amb] : [], preco: '', cores: [], mats: [], ordem: 'relevancia', mostrar: POR_PAGINA };

  /* ---------- filtros (montados uma vez; o estado só marca e desmarca) ---------- */
  var conta = function (fn) { return base.filter(fn).length; };
  var grupos = [
    { k: 'cats', nome: 'Categoria', ops: CI.categories.map(function (c) { return { v: c.slug, nome: c.nome, n: conta(function (p) { return p.categoria === c.slug; }) }; }) },
    { k: 'ambs', nome: 'Ambiente', ip: ['Ambientes cadastrados como categorias', 'nativo'], ops: CI.ambientes.map(function (a) { return { v: a.slug, nome: a.nome, n: conta(function (p) { return p.ambientes.indexOf(a.slug) > -1; }) }; }) },
    { k: 'preco', nome: 'Preço', radio: true, ops: [{ v: '', nome: 'Qualquer preço' }].concat(FAIXAS.map(function (f) { return { v: f.v, nome: f.nome, n: conta(function (p) { return f.ok(p.preco); }) }; })) },
    // o filtro nativo usa os nomes exatos das variações; agrupar em famílias de cor pede app ou ajuste
    { k: 'cores', nome: 'Cor', cor: true, ip: ['Cores agrupadas por família (a confirmar)', 'app'], ops: CORES.map(function (c) { return { v: c.v, nome: c.nome, hex: c.hex, n: conta(temCor(c)) }; }) },
    { k: 'mats', nome: 'Tecido', ip: ['Filtro por tecido (campos personalizados)', 'app'], ops: TECIDOS_F.map(function (t) { return { v: t.v, nome: t.nome, n: conta(temTec(t)) }; }) }
  ];
  var corpo = $('[data-filtros-corpo]');
  corpo.innerHTML = grupos.map(function (g) {
    var ops = g.ops.filter(function (o) { return o.n == null || o.n > 0; });
    if (!ops.length) return '';
    return '<details class="f-grupo"' + (g.fechado ? '' : ' open') + (g.ip ? ' data-ipanema="' + g.ip[0] + '" data-tipo="' + g.ip[1] + '"' : '') + '>' +
      '<summary>' + g.nome + I.baixo + '</summary>' +
      '<fieldset class="f-ops' + (g.cor ? ' f-ops-cor' : '') + '"><legend class="sr-only">' + g.nome + '</legend>' +
      ops.map(function (o) {
        return '<label class="f-op' + (g.cor ? ' f-cor' : '') + '"><input type="' + (g.radio ? 'radio' : 'checkbox') + '" name="' + g.k + '" value="' + o.v + '"' + (o.hex ? ' style="--c:' + o.hex + '"' : '') + '>' +
          '<span>' + esc(o.nome) + '</span>' + (o.n == null ? '' : '<small>' + o.n + '</small>') + '</label>';
      }).join('') +
      '</fieldset></details>';
  }).join('');

  function marcarInputs() {
    $$('input', corpo).forEach(function (i) {
      i.checked = i.name === 'preco' ? st.preco === i.value : st[i.name].indexOf(i.value) > -1;
    });
  }

  /* ---------- lista ---------- */
  function passa(p) {
    if (st.cats.length && st.cats.indexOf(p.categoria) < 0) return false;
    if (st.sub && p.sub !== st.sub) return false;
    if (st.ambs.length && !p.ambientes.some(function (a) { return st.ambs.indexOf(a) > -1; })) return false;
    if (st.preco && !achar(FAIXAS, st.preco).ok(p.preco)) return false;
    if (st.cores.length && !st.cores.some(function (v) { return temCor(achar(CORES, v))(p); })) return false;
    if (st.mats.length && !st.mats.some(function (v) { return temTec(achar(TECIDOS_F, v))(p); })) return false;
    return true;
  }
  function ordenar(lista) {
    var f = {
      menor: function (a, b) { return a.preco - b.preco; },
      maior: function (a, b) { return b.preco - a.preco; },
      novos: function (a, b) { return (b.selo === 'Novo') - (a.selo === 'Novo'); },
      az: function (a, b) { return a.nome.localeCompare(b.nome, 'pt-BR'); }
    }[st.ordem];
    return lista.slice().sort(function (a, b) { return (f ? f(a, b) : 0) || base.indexOf(a) - base.indexOf(b); });
  }

  /* ---------- cabeçalho: título, descrição, breadcrumb e chips ---------- */
  function cabecalho() {
    var tit, desc, trilha = [['index.html', 'Início'], ['categoria.html', 'Produtos']];
    if (modo) { tit = modo.tit; desc = modo.desc; trilha.push([null, modo.crumb || tit]); }
    else if (st.cats.length === 1) {
      var c = st.cats[0];
      tit = st.sub ? CI.subs[st.sub] : CI.catName(c); desc = DESC[c];
      trilha.push([st.sub ? 'categoria.html?cat=' + c : null, CI.catName(c)]);
      if (st.sub) trilha.push([null, CI.subs[st.sub]]);
    } else if (!st.cats.length && st.ambs.length === 1) {
      var a = CI.ambientes.filter(function (x) { return x.slug === st.ambs[0]; })[0];
      tit = a.nome; desc = a.texto; trilha.push([null, a.nome]);
    } else { tit = 'Todos os produtos'; desc = DESC.todos; trilha[1][0] = null; }

    $('[data-cat-tit]').textContent = tit;
    $('[data-cat-desc]').textContent = desc;
    document.title = tit + ' — Casa Interiores e Design';
    $('[data-migalhas]').innerHTML = trilha.map(function (t, i) {
      var ultimo = i === trilha.length - 1;
      return (i ? '<span aria-hidden="true">/</span>' : '') + (t[0] && !ultimo ? '<a href="' + t[0] + '">' + esc(t[1]) + '</a>' : '<span' + (ultimo ? ' aria-current="page"' : '') + '>' + esc(t[1]) + '</span>');
    }).join('');

    // chips: subcategorias da categoria aberta; senão, atalhos para as categorias
    var unica = st.cats.length === 1 ? st.cats[0] : '';
    var subs = [];
    if (unica) base.forEach(function (p) { if (p.categoria === unica && p.sub && subs.indexOf(p.sub) < 0) subs.push(p.sub); });
    var chip = function (tipo, v, nome, on) { return '<button type="button" class="chip" data-chip-' + tipo + '="' + v + '" aria-pressed="' + on + '">' + esc(nome) + '</button>'; };
    $('[data-cat-chips]').innerHTML = subs.length > 1
      ? chip('sub', '', 'Tudo em ' + CI.catName(unica), !st.sub) + subs.map(function (s) { return chip('sub', s, CI.subs[s], st.sub === s); }).join('')
      : chip('cat', '', 'Todos', !st.cats.length) + CI.categories.filter(function (c) { return base.some(function (p) { return p.categoria === c.slug; }); })
          .map(function (c) { return chip('cat', c.slug, c.nome, unica === c.slug); }).join('');
  }

  function ativos() {
    var t = [];
    st.cats.forEach(function (v) { t.push(['cats', v, CI.catName(v)]); });
    if (st.sub) t.push(['sub', st.sub, CI.subs[st.sub]]);
    st.ambs.forEach(function (v) { t.push(['ambs', v, CI.ambName(v)]); });
    if (st.preco) t.push(['preco', st.preco, achar(FAIXAS, st.preco).nome]);
    st.cores.forEach(function (v) { t.push(['cores', v, achar(CORES, v).nome]); });
    st.mats.forEach(function (v) { t.push(['mats', v, achar(TECIDOS_F, v).nome]); });
    $('[data-ativos]').innerHTML = t.map(function (x) {
      return '<button type="button" class="ativo-chip" data-tira="' + x[0] + ':' + x[1] + '" aria-label="Tirar o filtro ' + esc(x[2]) + '">' + esc(x[2]) + I.fechar + '</button>';
    }).join('') + (t.length > 1 ? '<button type="button" class="limpar-tudo" data-limpar>Limpar filtros</button>' : '');
    $('[data-n-filtros]').textContent = t.length || '';
  }

  function syncUrl() {
    if (modo) return;
    var p = new URLSearchParams();
    if (st.cats.length === 1) p.set('cat', st.cats[0]);
    if (st.sub) p.set('sub', st.sub);
    if (!st.cats.length && st.ambs.length === 1) p.set('amb', st.ambs[0]);
    var s = p.toString();
    try { history.replaceState(null, '', 'categoria.html' + (s ? '?' + s : '')); } catch (e) { /* file:// pode recusar; a página segue funcionando */ }
  }

  var grade = $('[data-lista]'), vazio = $('[data-vazio]'), mais = $('.mais-wrap'), guia = $('[data-guia-tecidos]');
  // com o filtro de cor ativo, o card abre na primeira cor do produto que cai numa família marcada
  function corDoFiltro(p) {
    for (var i = 0; i < st.cores.length; i++) { var c = CI.corDaFamilia(p, st.cores[i]); if (c && c.slug) return c.slug; }
    return '';
  }
  function render() {
    var lista = ordenar(base.filter(passa));
    var n = lista.length, vis = lista.slice(0, st.mostrar);
    grade.innerHTML = vis.map(function (p) { return UI.productCard(p, { cor: corDoFiltro(p) }); }).join('');
    grade.hidden = !n; vazio.hidden = !!n;
    $('[data-contagem]').innerHTML = '<strong>' + n + '</strong> ' + (n === 1 ? 'produto' : 'produtos');
    $('[data-contagem-2]').textContent = n === 0 ? 'Nenhum produto' : 'Ver ' + n + (n === 1 ? ' produto' : ' produtos');
    mais.hidden = n <= st.mostrar;
    $('[data-mostrando]').textContent = 'Você viu ' + vis.length + ' de ' + n + ' produtos';
    $('[data-barra-mais]').style.width = (n ? Math.round(vis.length / n * 100) : 0) + '%';
    // guia de tecidos: só na lista geral e em sofás/poltronas (não na busca)
    guia.hidden = !!busca || !st.cats.every(function (c) { return c === 'sofas' || c === 'poltronas'; });
    // "Ver peças em <tecido>" só aparece quando esse tecido tem peças na lista atual (sem beco sem saída)
    $$('[data-guia-tecido]').forEach(function (b) { b.hidden = !comTecido(b.getAttribute('data-guia-tecido')); });
    cabecalho(); ativos(); marcarInputs(); syncUrl();
  }
  function comTecido(v) { var m = st.mats; st.mats = [v]; var n = base.filter(passa).length; st.mats = m; return n; }
  function reinicia() { st.mostrar = POR_PAGINA; render(); }

  /* ---------- eventos ---------- */
  corpo.addEventListener('change', function (e) {
    var t = e.target; if (!t.name) return;
    if (t.name === 'preco') st.preco = t.value;
    else st[t.name] = $$('input[name="' + t.name + '"]:checked', corpo).map(function (i) { return i.value; });
    if (t.name === 'cats') st.sub = '';
    reinicia();
  });

  $('[data-cat-chips]').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    var sel;
    if (b.hasAttribute('data-chip-cat')) { var v = b.getAttribute('data-chip-cat'); st.cats = v ? [v] : []; st.sub = ''; sel = '[data-chip-cat="' + v + '"]'; }
    else { st.sub = b.getAttribute('data-chip-sub'); sel = '[data-chip-sub="' + st.sub + '"]'; }
    reinicia();
    var novo = $('[data-cat-chips] ' + sel) || $('[data-cat-chips] .chip');
    if (novo) novo.focus();
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentElement;
    var tira = t.closest('[data-tira]');
    if (tira) {
      var kv = tira.getAttribute('data-tira').split(':');
      if (kv[0] === 'preco') st.preco = '';
      else if (kv[0] === 'sub') st.sub = '';
      else { st[kv[0]] = st[kv[0]].filter(function (x) { return x !== kv[1]; }); if (kv[0] === 'cats') st.sub = ''; }
      reinicia();
      var prox = $('[data-ativos] .ativo-chip') || $('[data-contagem]');
      if (prox) { if (!prox.hasAttribute('tabindex') && prox.tagName !== 'BUTTON') prox.setAttribute('tabindex', '-1'); prox.focus(); }
      return;
    }
    if (t.closest('[data-limpar]')) {
      st.cats = []; st.sub = ''; st.ambs = []; st.preco = ''; st.cores = []; st.mats = [];
      reinicia();
    }
  });

  /* ---------- guia "Qual tecido escolher?" (Descrição da categoria) ---------- */
  var GUIA = [
    { v: 'veludo', tipo: 'Veludo', id: 'sofa-jatoba', cor: 'mostarda', pos: [40, 71] },
    { v: 'boucle', tipo: 'Bouclé', id: 'poltrona-nuvem', cor: 'rosa' },
    { v: 'linho', tipo: 'Linho', id: 'sofa-paranoa', cor: 'oliva', pos: [40, 48] },
    { v: 'couro', tipo: 'Couro', id: 'poltrona-pequi', cor: 'caramelo' }
  ];
  $('[data-guia-lista]').innerHTML = GUIA.map(function (g) {
    var p = CI.byId(g.id), c = p && CI.corPorSlug(p, g.cor), t = CI.TECIDOS[g.tipo];
    if (!p || !c || !t) return '';
    // amostra = recorte de perto da foto grande (a miniatura fica borrada ampliada)
    var pos = g.pos || p.recorte.perto; // a amostra quadrada mostra menos altura que o slide 4:5 da galeria
    return '<li class="guia-item">' +
      '<span class="guia-amostra" role="img" aria-label="' + esc(c.nome) + ' visto de perto" style="background-image:url(' + CI.foto(c.foto) + ');background-position:' + pos[0] + '% ' + pos[1] + '%"></span>' +
      '<h3>' + g.tipo + '</h3>' +
      '<p><strong>Para que serve.</strong> ' + esc(t.uso) + '</p>' +
      '<p class="muted"><strong>Cuidados.</strong> ' + esc(t.limpeza) + '</p>' +
      '<button type="button" class="link" data-guia-tecido="' + g.v + '">Ver peças em ' + g.tipo.toLowerCase() + '</button>' +
      '</li>';
  }).join('');
  $('[data-guia-lista]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-guia-tecido]'); if (!b) return;
    st.mats = [b.getAttribute('data-guia-tecido')];
    reinicia();
    var alvo = $('[data-contagem]');
    alvo.setAttribute('tabindex', '-1');
    $('.lista').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    alvo.focus({ preventScroll: true });
  });

  $('[data-ordem]').addEventListener('change', function (e) { st.ordem = e.target.value; render(); });

  $('[data-mais]').addEventListener('click', function () {
    var antes = st.mostrar;
    st.mostrar += POR_PAGINA;
    render();
    var c = grade.children[antes], a = c && c.querySelector('a');
    if (a) a.focus({ preventScroll: true });
  });

  // filtros: lateral no desktop, gaveta abaixo de 900 px
  var filtros = $('#filtros');
  $('[data-abrir-filtros]').addEventListener('click', function () { UI.open('filtros'); });
  $$('[data-fechar-filtros]').forEach(function (b) { b.addEventListener('click', function () { UI.close(); }); });
  function modoFiltros() {
    if (mq.matches) { if (!filtros.classList.contains('aberto')) filtros.setAttribute('aria-hidden', 'true'); }
    else { if (filtros.classList.contains('aberto')) UI.close(); filtros.removeAttribute('aria-hidden'); }
  }
  if (mq.addEventListener) mq.addEventListener('change', modoFiltros); else mq.addListener(modoFiltros);
  modoFiltros();

  render();
});
