/* ════════════════════════════════════════════
   LUXE FASHION — MAIN JAVASCRIPT
   Shared across all pages
════════════════════════════════════════════ */

/* ── PRODUCT DATA (40 products) ── */
const products = [
  // ── MALE (20) ──────────────────────────────
  { id:1,  gender:'male',   name:'Merino Wool Turtleneck',       price:148, old:195, badge:'New',  cat:'Knitwear',   img:'https://images.unsplash.com/photo-1614180897768-de4c32d70d0a?w=600&q=80' },
  { id:2,  gender:'male',   name:'Slim-Fit Oxford Shirt',        price:89,  old:null,badge:null,   cat:'Shirts',     img:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80' },
  { id:3,  gender:'male',   name:'Tailored Wool Blazer',         price:295, old:380, badge:'Sale', cat:'Blazers',    img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80' },
  { id:4,  gender:'male',   name:'Classic Chino Trousers',       price:115, old:null,badge:null,   cat:'Trousers',   img:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80' },
  { id:5,  gender:'male',   name:'Premium Leather Sneakers',     price:185, old:240, badge:'Sale', cat:'Footwear',   img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80' },
  { id:6,  gender:'male',   name:'Cashmere Crewneck Sweater',    price:225, old:null,badge:'New',  cat:'Knitwear',   img:'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=600&q=80' },
  { id:7,  gender:'male',   name:'Linen Summer Shirt',           price:79,  old:null,badge:null,   cat:'Shirts',     img:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80' },
  { id:8,  gender:'male',   name:'Raw Denim Jeans',              price:135, old:null,badge:null,   cat:'Denim',      img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80' },
  { id:9,  gender:'male',   name:'Technical Running Jacket',     price:198, old:260, badge:'Sale', cat:'Outerwear',  img:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80' },
  { id:10, gender:'male',   name:'Italian Leather Derby Shoes',  price:310, old:null,badge:'New',  cat:'Footwear',   img:'https://images.unsplash.com/photo-1484589065579-248aad0d8b13?w=600&q=80' },
  { id:11, gender:'male',   name:'Structured Overcoat',          price:425, old:560, badge:'Sale', cat:'Outerwear',  img:'https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?w=600&q=80' },
  { id:12, gender:'male',   name:'Organic Cotton Polo',          price:68,  old:null,badge:null,   cat:'Polo',       img:'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80' },
  { id:13, gender:'male',   name:'Slim Corduroy Trousers',       price:128, old:160, badge:'Sale', cat:'Trousers',   img:'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80' },
  { id:14, gender:'male',   name:'Quilted Gilet Vest',           price:155, old:null,badge:'New',  cat:'Outerwear',  img:'https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=80' },
  { id:15, gender:'male',   name:'Silk Tie — Midnight Blue',     price:58,  old:null,badge:null,   cat:'Accessories',img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80' },
  { id:16, gender:'male',   name:'Washed Canvas Chore Coat',     price:175, old:null,badge:'New',  cat:'Outerwear',  img:'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80' },
  { id:17, gender:'male',   name:'Ribbed Merino Cardigan',       price:168, old:210, badge:'Sale', cat:'Knitwear',   img:'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=600&q=80' },
  { id:18, gender:'male',   name:'Slim Fit Dress Shirt',         price:95,  old:null,badge:null,   cat:'Shirts',     img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80' },
  { id:19, gender:'male',   name:'Suede Chelsea Boots',          price:245, old:300, badge:'Sale', cat:'Footwear',   img:'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&q=80' },
  { id:20, gender:'male',   name:'Premium Sports Cap',           price:45,  old:null,badge:null,   cat:'Accessories',img:'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&q=80' },

  // ── FEMALE (20) ────────────────────────────
  { id:21, gender:'female', name:'Silk Wrap Midi Dress',         price:185, old:240, badge:'New',  cat:'Dresses',    img:'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80' },
  { id:22, gender:'female', name:'Wide-Leg Palazzo Trousers',    price:128, old:null,badge:null,   cat:'Trousers',   img:'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80' },
  { id:23, gender:'female', name:'Cashmere Boxy Sweater',        price:210, old:275, badge:'Sale', cat:'Knitwear',   img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80' },
  { id:24, gender:'female', name:'Tailored Blazer — Ivory',      price:265, old:null,badge:'New',  cat:'Blazers',    img:'https://images.unsplash.com/photo-1548549557-dbe9946621da?w=600&q=80' },
  { id:25, gender:'female', name:'High-Rise Straight Jeans',     price:118, old:150, badge:'Sale', cat:'Denim',      img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80' },
  { id:26, gender:'female', name:'Strappy Block-Heel Sandals',   price:148, old:null,badge:null,   cat:'Footwear',   img:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80' },
  { id:27, gender:'female', name:'Linen Shirt Dress',            price:138, old:175, badge:'Sale', cat:'Dresses',    img:'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80' },
  { id:28, gender:'female', name:'Ribbed Knit Crop Top',         price:58,  old:null,badge:null,   cat:'Tops',       img:'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&q=80' },
  { id:29, gender:'female', name:'Pleated Midi Skirt',           price:105, old:null,badge:'New',  cat:'Skirts',     img:'https://images.unsplash.com/photo-1583496661160-fb5974ca5e1f?w=600&q=80' },
  { id:30, gender:'female', name:'Trench Coat — Camel',          price:365, old:460, badge:'Sale', cat:'Outerwear',  img:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80' },
  { id:31, gender:'female', name:'Leather Ankle Boots',          price:225, old:null,badge:'New',  cat:'Footwear',   img:'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80' },
  { id:32, gender:'female', name:'Floral Wrap Blouse',           price:88,  old:null,badge:null,   cat:'Tops',       img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80' },
  { id:33, gender:'female', name:'Velvet Evening Blazer',        price:295, old:380, badge:'Sale', cat:'Blazers',    img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80' },
  { id:34, gender:'female', name:'Cotton Broderie Blouse',       price:75,  old:null,badge:null,   cat:'Tops',       img:'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80' },
  { id:35, gender:'female', name:'Mini A-Line Skirt',            price:85,  old:110, badge:'Sale', cat:'Skirts',     img:'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80' },
  { id:36, gender:'female', name:'Oversized Wool Coat',          price:395, old:null,badge:'New',  cat:'Outerwear',  img:'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80' },
  { id:37, gender:'female', name:'Silk Cami Slip Dress',         price:155, old:195, badge:'Sale', cat:'Dresses',    img:'https://images.unsplash.com/photo-1566206091558-7f218b696731?w=600&q=80' },
  { id:38, gender:'female', name:'Leather Tote Bag',             price:198, old:null,badge:'New',  cat:'Bags',       img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80' },
  { id:39, gender:'female', name:'Pointy-Toe Kitten Heels',      price:175, old:225, badge:'Sale', cat:'Footwear',   img:'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=600&q=80' },
  { id:40, gender:'female', name:'Gold Chain Necklace Set',      price:68,  old:null,badge:null,   cat:'Accessories',img:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80' },
];

/* ════════════════════════════════════════════
   CART FUNCTIONS
════════════════════════════════════════════ */
function getCart() {
  return JSON.parse(localStorage.getItem('luxe_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
  updateCartCount();
  showToast(`<i class="fas fa-check"></i> ${product.name} added to cart`);
  const btn = document.getElementById('btn-' + id);
  if (btn) {
    btn.textContent = 'Added ✓'; btn.classList.add('added');
    setTimeout(() => { btn.textContent = 'Add to Cart'; btn.classList.remove('added'); }, 1500);
  }
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  updateCartCount();
  if (typeof renderCart === 'function') renderCart();
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart(cart);
  if (typeof renderCart === 'function') renderCart();
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) el.textContent = total;
}

/* ════════════════════════════════════════════
   RENDER PRODUCT CARD
════════════════════════════════════════════ */
function productCardHTML(p) {
  return `
  <div class="col-6 col-md-4 col-lg-3">
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-body">
        <div class="product-cat">${p.cat} · ${p.gender === 'male' ? 'Men' : 'Women'}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">
          ${p.old ? `<span class="old-price">$${p.old}</span>` : ''}
          $${p.price}
        </div>
        <button class="btn-add" id="btn-${p.id}" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  </div>`;
}

function renderGrid(containerId, items) {
  const el = document.getElementById(containerId);
  if (el) el.innerHTML = items.map(productCardHTML).join('');
}

/* ════════════════════════════════════════════
   TOAST
════════════════════════════════════════════ */
function showToast(msg) {
  let tc = document.getElementById('toastContainer');
  if (!tc) {
    tc = document.createElement('div');
    tc.id = 'toastContainer';
    tc.className = 'toast-container';
    document.body.appendChild(tc);
  }
  const t = document.createElement('div');
  t.className = 'toast-item';
  t.innerHTML = msg;
  tc.appendChild(t);
  setTimeout(() => {
    t.style.animation = 'toastOut .3s forwards';
    setTimeout(() => t.remove(), 300);
  }, 2500);
}

/* ════════════════════════════════════════════
   NAVBAR SCROLL EFFECT
════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

/* ════════════════════════════════════════════
   MOBILE MENU
════════════════════════════════════════════ */
function toggleMenu() {
  const m = document.getElementById('mobileMenu');
  if (m) m.classList.toggle('open');
}
function closeMenu() {
  const m = document.getElementById('mobileMenu');
  if (m) m.classList.remove('open');
}

/* ── Init cart count on every page load ── */
document.addEventListener('DOMContentLoaded', updateCartCount);