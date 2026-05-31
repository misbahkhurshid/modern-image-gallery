/* ===================== GALLERY DATA ===================== */
const images = [
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&auto=format&fit=crop&q=80', title: 'Alpine Serenity', cat: 'nature' },
  { src: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=700&auto=format&fit=crop&q=80', title: 'City of Lights', cat: 'travel' },
  { src: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=700&auto=format&fit=crop&q=80', title: 'Golden Fox', cat: 'animals' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&auto=format&fit=crop&q=80', title: 'Artisan Feast', cat: 'food' },
  { src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&auto=format&fit=crop&q=80', title: 'Circuit Dreams', cat: 'technology' },
  { src: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=700&auto=format&fit=crop&q=80', title: 'Ocean Mist', cat: 'nature' },
  { src: 'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=700&auto=format&fit=crop&q=80', title: 'Santorini Blue', cat: 'travel' },
  { src: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=700&auto=format&fit=crop&q=80', title: 'Sea Turtle Grace', cat: 'animals' },
  { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&auto=format&fit=crop&q=80', title: 'Wood-fired Bloom', cat: 'food' },
  { src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=700&auto=format&fit=crop&q=80', title: 'Neural Pathways', cat: 'technology' },
  { src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=700&auto=format&fit=crop&q=80', title: 'Forest Cathedral', cat: 'nature' },
  { src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=700&auto=format&fit=crop&q=80', title: 'Kyoto Temple', cat: 'travel' },
  { src: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=700&auto=format&fit=crop&q=80', title: 'Curious Panda', cat: 'animals' },
  { src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=700&auto=format&fit=crop&q=80', title: 'Spice Market', cat: 'food' },
  { src: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=700&auto=format&fit=crop&q=80', title: 'Pixel Motion', cat: 'technology' },
  { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=700&auto=format&fit=crop&q=80', title: 'Velvet Peaks', cat: 'nature' },
  { src: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=700&auto=format&fit=crop&q=80', title: 'Parisian Dawn', cat: 'travel' },
  { src: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=700&auto=format&fit=crop&q=80', title: 'King of the Plains', cat: 'animals' },
  { src: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=700&auto=format&fit=crop&q=80', title: 'Morning Ritual', cat: 'food' },
  { src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=700&auto=format&fit=crop&q=80', title: 'Binary Cosmos', cat: 'technology' },
];

let liked = new Set();
let filteredImages = [...images];
let currentIndex = 0;

/* ===================== RENDER GALLERY ===================== */
function renderGallery(data) {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = '';
  data.forEach((img, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Open ${img.title}`);
    item.innerHTML = `
      <img src="${img.src}" alt="${img.title}" loading="lazy" />
      <div class="gallery-overlay">
        <p class="overlay-cat">${img.cat}</p>
        <p class="overlay-title">${img.title}</p>
      </div>
      <div class="zoom-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
      </div>
      <button class="heart-btn ${liked.has(i) ? 'liked' : ''}" data-idx="${i}" aria-label="Favourite ${img.title}">
        <svg viewBox="0 0 24 24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>`;
    const globalIdx = images.indexOf(img);
    item.addEventListener('click', (e) => {
      if (e.target.closest('.heart-btn')) { toggleHeart(e, globalIdx); return; }
      openLightbox(i, data);
    });
    item.addEventListener('keydown', e => { if (e.key === 'Enter') item.click(); });
    grid.appendChild(item);
  });
}

function toggleHeart(e, idx) {
  e.stopPropagation();
  const btn = e.currentTarget.closest('.heart-btn') || e.target.closest('.heart-btn');
  if (!btn) return;
  if (liked.has(idx)) { liked.delete(idx); btn.classList.remove('liked'); }
  else { liked.add(idx); btn.classList.add('liked'); }
}

/* ===================== FILTER ===================== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    filteredImages = f === 'all' ? [...images] : images.filter(img => img.cat === f);
    renderGallery(filteredImages);
  });
});

/* ===================== LIGHTBOX ===================== */
const lightbox = document.getElementById('lightbox');
const lbImage  = document.getElementById('lb-image');
const lbCat    = document.getElementById('lb-cat');
const lbTitle  = document.getElementById('lb-title');
const lbCount  = document.getElementById('lb-counter');
const lbDl     = document.getElementById('lb-download');

function openLightbox(idx, data) {
  currentIndex = idx;
  filteredImages = data;
  showLightboxImage();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showLightboxImage() {
  const img = filteredImages[currentIndex];
  lbImage.classList.add('switching');
  setTimeout(() => {
    lbImage.src = img.src.replace('w=700', 'w=1400');
    lbImage.alt = img.title;
    lbCat.textContent = img.cat;
    lbTitle.textContent = img.title;
    lbCount.textContent = `${currentIndex + 1} / ${filteredImages.length}`;
    lbDl.href = img.src;
    lbImage.classList.remove('switching');
  }, 200);
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
  showLightboxImage();
});
document.getElementById('lb-next').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % filteredImages.length;
  showLightboxImage();
});
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  { currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length; showLightboxImage(); }
  if (e.key === 'ArrowRight') { currentIndex = (currentIndex + 1) % filteredImages.length; showLightboxImage(); }
});

/* ===================== NAVBAR SCROLL ===================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===================== HAMBURGER ===================== */
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobileMenu');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mob.classList.toggle('open');
  document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
});
function closeMobile() {
  ham.classList.remove('open');
  mob.classList.remove('open');
  document.body.style.overflow = '';
}

/* ===================== THEME TOGGLE ===================== */
document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('light');
});

/* ===================== CURSOR ===================== */
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.style.left = mx + 'px'; cur.style.top = my + 'px'; });
(function animRing() {
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
})();
document.querySelectorAll('a, button, .gallery-item, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => { cur.classList.add('expanded'); ring.classList.add('expanded'); });
  el.addEventListener('mouseleave', () => { cur.classList.remove('expanded'); ring.classList.remove('expanded'); });
});

/* ===================== SCROLL REVEAL ===================== */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ===================== LOADER ===================== */
window.addEventListener('load', () => {
  setTimeout(() => { document.getElementById('loader').classList.add('hidden'); }, 1800);
});

/* ===================== INIT ===================== */
renderGallery(images);
