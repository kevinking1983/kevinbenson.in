// Small extras for every page:
//  1. Images with class="zoom" open full-screen when clicked (Esc or click to close).
//  2. Elements with class="reveal" fade in as you scroll to them.
//  3. Footer year stays current.
(function () {
  // 1. Photo viewer
  var zoomables = document.querySelectorAll('img.zoom');
  if (zoomables.length && typeof HTMLDialogElement === 'function') {
    var box = document.createElement('dialog');
    box.className = 'lightbox';
    box.tabIndex = -1;
    box.setAttribute('aria-label', 'Image viewer');
    box.innerHTML = '<button class="lb-close" type="button" aria-label="Close">×</button><img alt=""><p></p>';
    document.body.appendChild(box);
    var big = box.querySelector('img');
    var cap = box.querySelector('p');
    box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) { if (e.target === box || e.target === big) box.close(); });
    zoomables.forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      function open() {
        big.src = img.currentSrc || img.src;
        big.alt = img.alt;
        cap.textContent = img.alt;
        box.showModal();
        box.focus();
      }
      img.addEventListener('click', open);
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  // 2. Fade-in on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // 3. Year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
