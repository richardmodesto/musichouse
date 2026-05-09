

function renderNavbar(active = '') {
  return `
  <header class="navbar">
    <div class="container navbar-inner">
      <img src="images/logo.png" alt="Music House logo" class="logo-img">
        <span>Music House</span>
      </a>
      <nav>
        <ul class="nav-links">
          <li><a href="loja.html" ${active === 'loja' ? 'style="color:hsl(var(--primary))"' : ''}>Loja</a></li>
          <li><a href="ofertas.html">Ofertas</a></li>
          <li><a href="lancamentos.html">Lançamentos</a></li>
          <li><a href="usados.html">Usados</a></li>
          <li><a href="aulas.html">Aulas</a></li>
          <li><a href="locacao.html">Locação</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="contato.html">Contato</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <a href="busca.html" class="nav-icon-btn" title="Buscar" onclick="document.getElementById('searchOverlay').classList.toggle('open')">
          <img src="images/search.png" alt="Buscar" class="nav-icon">
        </button>
        <a href="conta.html" class="nav-icon-btn" title="Minha conta">
          <img src="images/user.png" alt="Minha conta" class="nav-icon">
        </a>
        <a href="carrinho.html" class="nav-icon-btn nav-cart" title="Carrinho">
          🛒 <span class="cart-badge">0</span>
        </a>
        <button class="mobile-menu-toggle" onclick="document.getElementById('mobileMenu').classList.toggle('open')">☰</button>
      </div>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      <ul>
        <li><a href="loja.html">Loja</a></li>
        <li><a href="ofertas.html">Ofertas</a></li>
        <li><a href="lancamentos.html">Lançamentos</a></li>
        <li><a href="usados.html">Usados</a></li>
        <li><a href="aulas.html">Aulas</a></li>
        <li><a href="locacao.html">Locação</a></li>
        <li><a href="blog.html">Blog</a></li>
        <li><a href="contato.html">Contato</a></li>
      </ul>
    </div>
  </header>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
  <a href="index.html" class="logo" style="margin-bottom:1rem">
    <img src="images/logo.png" alt="Music House logo" class="logo-img">
    <span>Music House</span>
  </a>
  <p style="color:hsl(var(--muted-foreground));font-size:0.875rem;max-width:24rem">
  
  <img src="images/logo.png" alt="Music House logo" class="logo-img">
<span>Music House</span></div>
          <p style="color:hsl(var(--muted-foreground));font-size:0.875rem;max-width:24rem">
            Som que se sente. Equipamento que dura. Mais de 6.000 produtos para músicos e estúdios desde 1998.
          </p>
        </div>
        <div>
          <h4>Loja</h4>
          <ul>
            <li><a href="loja.html">Todos produtos</a></li>
            <li><a href="ofertas.html">Ofertas</a></li>
            <li><a href="lancamentos.html">Lançamentos</a></li>
            <li><a href="usados.html">Usados</a></li>
            <li><a href="marcas.html">Marcas</a></li>
          </ul>
        </div>
        <div>
          <h4>Serviços</h4>
          <ul>
            <li><a href="orcamento.html">Orçamento</a></li>
            <li><a href="assistencia.html">Assistência</a></li>
            <li><a href="revenda.html">Revenda</a></li>
            <li><a href="aulas.html">Aulas</a></li>
            <li><a href="locacao.html">Locação</a></li>
          </ul>
        </div>
        <div>
          <h4>Empresa</h4>
          <ul>
            <li><a href="sobre.html">Sobre nós</a></li>
            <li><a href="lojas.html">Nossas lojas</a></li>
            <li><a href="ajuda.html">Central de ajuda</a></li>
            <li><a href="privacidade.html">Privacidade</a></li>
            <li><a href="termos.html">Termos</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Music House. Todos os direitos reservados.</span>
        <span>CNPJ 00.000.000/0001-00</span>
      </div>
    </div>
  </footer>`;
}

function renderProductCard(p) {
  const oldPriceHtml = p.oldPrice ? `<span class="old">${formatPrice(p.oldPrice)}</span>` : '';
  const badgeHtml = p.badge ? `<span class="product-badge">${p.badge}</span>` : '';
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  return `
  <article class="product-card">
    <a href="produto.html?slug=${p.slug}" class="product-image-wrap">
      ${badgeHtml}
      <img src="${p.image}" alt="${p.name}" loading="lazy">
    </a>
    <div class="product-info">
      <div class="product-brand">${p.brand}</div>
      <a href="produto.html?slug=${p.slug}"><h3 class="product-name">${p.name}</h3></a>
      <div class="product-rating">
        <span class="star">${stars}</span>
        <span>(${p.reviews})</span>
      </div>
      <div class="product-price">
        <span class="current">${formatPrice(p.price)}</span>
        ${oldPriceHtml}
      </div>
      <button class="btn btn-primary btn-sm" style="margin-top:0.75rem;width:100%" onclick="addToCart('${p.id}')">
        Adicionar ao carrinho
      </button>
    </div>
  </article>`;
}

function renderPageHeader(title, subtitle, breadcrumbs) {
  const crumbs = (breadcrumbs || []).map((b, i, arr) => {
    const sep = i < arr.length - 1 ? '<span>/</span>' : '';
    const link = b.to ? `<a href="${b.to}">${b.label}</a>` : `<span style="color:hsl(var(--foreground))">${b.label}</span>`;
    return `<span class="flex gap-2">${link} ${sep}</span>`;
  }).join('');
  return `
  <div class="page-header">
    <div class="grid-bg"></div>
    <div class="container page-header-content">
      ${crumbs ? `<nav class="breadcrumbs">${crumbs}</nav>` : ''}
      <h1>${title}</h1>
      ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ''}
    </div>
  </div>`;
}

function renderFormPage({ title, subtitle, breadcrumbs, fields, submitLabel = 'Enviar', side = '' }) {
  const fieldsHtml = fields.map(f => {
    let input = '';
    if (f.type === 'textarea') {
      input = `<textarea class="form-textarea" name="${f.name}" ${f.required ? 'required' : ''} placeholder="${f.placeholder || ''}"></textarea>`;
    } else if (f.type === 'select') {
      const opts = f.options.map(o => `<option value="${o}">${o}</option>`).join('');
      input = `<select class="form-select" name="${f.name}" ${f.required ? 'required' : ''}>${opts}</select>`;
    } else {
      input = `<input class="form-input" type="${f.type || 'text'}" name="${f.name}" ${f.required ? 'required' : ''} placeholder="${f.placeholder || ''}">`;
    }
    return `<div class="form-field"><label class="form-label">${f.label}</label>${input}${f.hint ? `<span class="form-hint">${f.hint}</span>` : ''}</div>`;
  }).join('');
  return `
  ${renderPageHeader(title, subtitle, breadcrumbs)}
  <div class="container">
    <div class="form-page">
      <form class="form-box" onsubmit="event.preventDefault(); showToast('Recebemos sua mensagem. Em breve entraremos em contato.'); this.reset();">
        ${fieldsHtml}
        <button type="submit" class="btn btn-hero btn-lg">${submitLabel}</button>
      </form>
      ${side ? `<aside>${side}</aside>` : ''}
    </div>
  </div>`;
}

// Mount layout
function mountLayout(contentHtml, navActive = '') {
  document.body.innerHTML = renderNavbar(navActive) + `<main>${contentHtml}</main>` + renderFooter();
  updateCartBadge();
}