import { products } from './data.js';

const nav = document.querySelector('nav');
const logo = document.getElementById('logo');
const hamburger = document.getElementById('hamburger-icon');
const sidebar = document.getElementById('sidebar');
const addToCart = document.querySelectorAll('.add-to-cart');
const cartBadge = document.getElementById('cta-number');
const buyBtn = document.getElementById('buy');
const cartModal = document.getElementById('cart-modal');
const details = document.querySelectorAll('.details');
const productModal = document.querySelector('.product-modal');
const modalTitle = document.querySelector('.product-modal-title');
const modalDescription = document.querySelector('.product-modal-description');
const overlay = document.querySelector('.modal-overlay');
const productModalClose = document.querySelector('.product-modal-close');
let cartCount = 0;

if (!nav || !logo || !hamburger || !sidebar || !buyBtn || !cartModal) {
  console.warn('Required layout elements are missing.');
}

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
    logo.setAttribute('src', 'assets/images/logo.webp');
  } else {
    logo.setAttribute('src', 'assets/images/logo-dark.webp');
    nav.classList.remove('scrolled');
  }
});
hamburger.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = sidebar.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', String(isOpen));
  cartModal.classList.remove('active');
});

document.addEventListener('click', () => {
  sidebar.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  cartModal.classList.remove('active');
});
addToCart.forEach((button) => {
  button.addEventListener('click', () => {
    cartCount++;
    cartBadge.textContent = cartCount.toLocaleString('fa-IR');
  });
});

buyBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  sidebar.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');

  cartModal.classList.remove('full-cart');
  cartModal.classList.remove('empty-cart');
  cartModal.classList.toggle('active');

  if (cartCount === 0) {
    cartModal.classList.add('empty-cart');
    cartModal.textContent = 'سبد خرید خالی است.';
  } else {
    cartModal.classList.add('full-cart');
    cartModal.textContent = 'این سایت دمو است و فعلاً خرید آنلاین ندارد.';
  }
});
cartModal.addEventListener('click', (e) => {
  e.stopPropagation();
});

function openProductModal(product) {
  modalTitle.textContent = product.title;
  modalDescription.textContent = product.description;
  productModal.classList.add('show');
  overlay.classList.add('show');
}

function closeProductModal() {
  productModal.classList.remove('show');
  overlay.classList.remove('show');
}

overlay.addEventListener('click', closeProductModal);
productModalClose.addEventListener('click', closeProductModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProductModal();
    sidebar.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    cartModal.classList.remove('active');
  }
});

details.forEach((detail, index) => {
  detail.addEventListener('click', (e) => {
    e.stopPropagation();

    const product = products[index];

    if (!product) return;

    openProductModal(product);
  });
});
