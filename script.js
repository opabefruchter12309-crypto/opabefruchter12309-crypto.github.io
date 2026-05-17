const slider = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevButton = document.querySelector('[data-action="prev"]');
const nextButton = document.querySelector('[data-action="next"]');
const navLinks = document.querySelectorAll('.nav-link');
const noTextToggle = document.getElementById('noTextToggle');
const cartToggle = document.getElementById('cartToggle');
const stickyCart = document.getElementById('stickyCart');
const cartClose = document.getElementById('cartClose');
const cursor = document.getElementById('customCursor');
const loader = document.getElementById('loader');
const productPopup = document.getElementById('productPopup');
const popupClose = document.getElementById('popupClose');
const popupTitle = document.getElementById('popupTitle');
const popupText = document.getElementById('popupText');

let activeSlide = 0;

function setSlide(index) {
  slider.forEach((slide) => slide.classList.remove('active'));
  dots.forEach((dot) => dot.classList.remove('active'));
  slider[index].classList.add('active');
  dots[index].classList.add('active');
  activeSlide = index;
}

function buildProductUrl(product) {
  const base = window.location.href.split('#')[0];
  return `${base}#product=${encodeURIComponent(product)}`;
}

function setHashForProduct(product) {
  const hash = `product=${encodeURIComponent(product)}`;
  history.replaceState(null, '', '#' + hash);
}

function parseHashProduct() {
  const h = location.hash.slice(1);
  const params = new URLSearchParams(h);
  return params.get('product');
}

function handleHashOnLoad() {
  const product = parseHashProduct();
  if (product) {
    openPopup(product);
  }
}

function clearHash() {
  history.replaceState(null, '', window.location.pathname + window.location.search);
}

function openPopup(product) {
  popupTitle.textContent = product;
  popupText.textContent = `Join our Discord um mehr über ${product} zu erfahren.`;
  const productLink = document.getElementById('productLink');
  if (productLink) productLink.value = buildProductUrl(product);
  productPopup.classList.remove('hidden');
  setHashForProduct(product);
}

function closePopup() {
  productPopup.classList.add('hidden');
  const buyInput = document.getElementById('popupBuy');
  if (buyInput) buyInput.checked = false;
  clearHash();
}

prevButton.addEventListener('click', () => {
  setSlide((activeSlide - 1 + slider.length) % slider.length);
});

nextButton.addEventListener('click', () => {
  setSlide((activeSlide + 1) % slider.length);
});

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    setSlide(Number(dot.dataset.slide));
  });
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    const target = document.getElementById(link.dataset.target);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

noTextToggle.addEventListener('click', () => {
  document.body.classList.toggle('no-text');
  noTextToggle.classList.toggle('active');
});

cartToggle.addEventListener('click', () => {
  stickyCart.classList.toggle('open');
  stickyCart.setAttribute('aria-hidden', stickyCart.classList.contains('open') ? 'false' : 'true');
});

cartClose.addEventListener('click', () => {
  stickyCart.classList.remove('open');
  stickyCart.setAttribute('aria-hidden', 'true');
});

window.addEventListener('mousemove', (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});

window.addEventListener('load', () => {
  if (loader) {
    loader.classList.add('loaded');
    setTimeout(() => loader.style.display = 'none', 400);
  }
  document.querySelectorAll('[data-product]').forEach((card) => {
    card.addEventListener('click', () => openPopup(card.dataset.product));
  });

  const copyBtn = document.getElementById('copyLink');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const linkInput = document.getElementById('productLink');
      if (!linkInput) return;
      linkInput.select();
      try {
        document.execCommand('copy');
        copyBtn.textContent = 'Kopiert';
        setTimeout(() => { copyBtn.textContent = 'Link kopieren'; }, 1400);
      } catch (e) {
        // fallback: select so user can copy manually
      }
    });
  }

  handleHashOnLoad();
});

popupClose.addEventListener('click', closePopup);

setInterval(() => {
  setSlide((activeSlide + 1) % slider.length);
}, 9000);
