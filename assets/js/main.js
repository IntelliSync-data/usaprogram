// Shared: mobile menu toggle for the site header.
const appHeader = document.querySelector('.app-header');
const menuBtn = appHeader && appHeader.querySelector('.app-menu-btn');
if (menuBtn) {
  const setOpen = open => { appHeader.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
  menuBtn.addEventListener('click', () => setOpen(!appHeader.classList.contains('open')));
  appHeader.querySelectorAll('.app-nav a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}

// If an image file is missing, show a brand gradient instead of a broken-image icon.
const fallbackImg = img => { if (img.dataset.fallback) return; img.dataset.fallback = '1'; img.style.background = 'linear-gradient(135deg,#1b4473,#8fb4d1)'; img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='; };
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') fallbackImg(e.target); }, true);
document.querySelectorAll('img').forEach(img => { if (img.complete && !img.naturalWidth) fallbackImg(img); });
