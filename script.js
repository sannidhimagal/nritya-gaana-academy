document.documentElement.classList.add('js');
// ===== Mobile menu =====
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.nav ul');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

// ===== Scroll animations =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== Gallery lightbox =====
const figures = document.querySelectorAll('.gallery figure');
const box = document.querySelector('.lightbox');
if (figures.length && box) {
  const boxImg = box.querySelector('img');
  let current = 0;
  const show = i => {
    current = (i + figures.length) % figures.length;
    const img = figures[current].querySelector('img');
    boxImg.src = img.src;
    boxImg.alt = img.alt;
    box.classList.add('open');
  };
  figures.forEach((f, i) => f.addEventListener('click', () => show(i)));
  box.querySelector('.lb-close').addEventListener('click', () => box.classList.remove('open'));
  box.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
  box.addEventListener('click', e => { if (e.target === box) box.classList.remove('open'); });
  document.addEventListener('keydown', e => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') box.classList.remove('open');
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}
