

const CATEGORIES = [
  { slug: 'guitarras', name: 'Guitarras & Baixos', tagline: 'Cordas que cortam o ar', image: 'images/cat-guitars.jpg' },
  { slug: 'teclados', name: 'Teclados & Sintetizadores', tagline: 'Texturas analógicas', image: 'images/cat-keys.jpg' },
  { slug: 'baterias', name: 'Baterias & Percussão', tagline: 'Pulso da banda', image: 'images/cat-drums.jpg' },
  { slug: 'mesas-de-som', name: 'Mesas de Som & Interfaces', tagline: 'Controle total do mix', image: 'images/cat-mixers.jpg' },
  { slug: 'microfones', name: 'Microfones', tagline: 'Captura cirúrgica', image: 'images/cat-mics.jpg' },
  { slug: 'caixas-amplificadores', name: 'Caixas & Amplificadores', tagline: 'Pressão sonora real', image: 'images/cat-speakers.jpg' },
  { slug: 'pedais-efeitos', name: 'Pedais & Efeitos', tagline: 'Tom com personalidade', image: 'images/cat-pedals.jpg' },
  { slug: 'dj-producao', name: 'DJ & Produção', tagline: 'Pista pronta', image: 'images/cat-dj.jpg' },
];

const PRODUCTS = [
  { id: '1', slug: 'fender-strat-player', name: 'Fender Stratocaster Player', brand: 'Fender', category: 'guitarras', price: 7499, oldPrice: 8299, rating: 4.8, reviews: 142, image: 'images/cat-guitars.jpg', badge: 'Promo', description: 'Guitarra clássica em corpo de Alder com captadores Player Series.', stock: 5 },
  { id: '2', slug: 'gibson-les-paul-std', name: 'Gibson Les Paul Standard', brand: 'Gibson', category: 'guitarras', price: 24999, rating: 5.0, reviews: 87, image: 'images/cat-guitars.jpg', description: 'Les Paul Standard com captadores Burstbucker.', stock: 2 },
  { id: '3', slug: 'roland-fantom-08', name: 'Roland Fantom-08', brand: 'Roland', category: 'teclados', price: 18999, rating: 4.9, reviews: 56, image: 'images/cat-keys.jpg', badge: 'Lançamento', description: 'Workstation 88 teclas com action martelado.', stock: 3 },
  { id: '4', slug: 'shure-sm7b', name: 'Shure SM7B', brand: 'Shure', category: 'microfones', price: 3299, oldPrice: 3699, rating: 4.9, reviews: 312, image: 'images/cat-mics.jpg', description: 'Microfone dinâmico cardioide para voz e broadcast.', stock: 12 },
  { id: '5', slug: 'pearl-export-exx', name: 'Pearl Export EXX', brand: 'Pearl', category: 'baterias', price: 6499, rating: 4.7, reviews: 98, image: 'images/cat-drums.jpg', description: 'Bateria 5 peças completa com ferragens.', stock: 4 },
  { id: '6', slug: 'yamaha-mg10xu', name: 'Yamaha MG10XU', brand: 'Yamaha', category: 'mesas-de-som', price: 2899, rating: 4.7, reviews: 211, image: 'images/cat-mixers.jpg', description: 'Mesa de som 10 canais com efeitos SPX e USB.', stock: 8 },
  { id: '7', slug: 'jbl-eon715', name: 'JBL EON715', brand: 'JBL', category: 'caixas-amplificadores', price: 5999, oldPrice: 6499, rating: 4.8, reviews: 73, image: 'images/cat-speakers.jpg', badge: 'Promo', description: 'Caixa ativa 15" com Bluetooth e DSP.', stock: 6 },
  { id: '8', slug: 'boss-katana-100', name: 'Boss Katana 100 MkII', brand: 'Boss', category: 'pedais-efeitos', price: 3499, rating: 4.9, reviews: 188, image: 'images/cat-pedals.jpg', description: 'Amplificador combo 100W com 60 efeitos integrados.', stock: 9 },
  { id: '9', slug: 'pioneer-ddj-flx4', name: 'Pioneer DDJ-FLX4', brand: 'Pioneer', category: 'dj-producao', price: 2799, rating: 4.6, reviews: 145, image: 'images/cat-dj.jpg', badge: 'Novo', description: 'Controladora 2 canais para Rekordbox e Serato.', stock: 7 },
  { id: '10', slug: 'neumann-tlm-103', name: 'Neumann TLM 103', brand: 'Neumann', category: 'microfones', price: 9499, rating: 5.0, reviews: 64, image: 'images/cat-mics.jpg', description: 'Microfone condensador de estúdio referência.', stock: 3 },
  { id: '11', slug: 'fender-precision-bass', name: 'Fender Precision Bass', brand: 'Fender', category: 'guitarras', price: 8299, rating: 4.8, reviews: 121, image: 'images/cat-guitars.jpg', description: 'Baixo P-Bass clássico em Alder.', stock: 5 },
  { id: '12', slug: 'korg-minilogue-xd', name: 'Korg Minilogue XD', brand: 'Korg', category: 'teclados', price: 4999, oldPrice: 5499, rating: 4.7, reviews: 89, image: 'images/cat-keys.jpg', badge: 'Promo', description: 'Sintetizador analógico polifônico 4 vozes.', stock: 4 },
];

const BRANDS = ['Fender', 'Gibson', 'Roland', 'Yamaha', 'Shure', 'Neumann', 'JBL', 'Marshall', 'Pioneer', 'Pearl', 'Ibanez', 'Focusrite'];

function formatPrice(n) {
  return Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}


const CART_KEY = 'mh_cart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function setCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });
  setCart(cart);
  showToast('Produto adicionado ao carrinho');
}
function removeFromCart(productId) {
  setCart(getCart().filter(i => i.id !== productId));
}
function updateCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) { item.qty = Math.max(1, qty); setCart(cart); }
}
function getCartTotal() {
  return getCart().reduce((sum, item) => {
    const p = PRODUCTS.find(p => p.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}
function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  const count = getCartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.style.display = count > 0 ? 'inline-flex' : 'none';
  });
}


function showToast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.cssText = `position:fixed;bottom:24px;right:24px;background:hsl(var(--primary));color:hsl(var(--primary-foreground));padding:12px 20px;border-radius:4px;z-index:1000;font-weight:600;box-shadow:0 10px 30px rgba(0,0,0,0.4);animation:fade-up 300ms ease-out`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}


function getQueryParam(key) {
  return new URLSearchParams(location.search).get(key);
}
