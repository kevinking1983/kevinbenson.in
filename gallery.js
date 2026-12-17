// Opens gallery photos in a full-screen viewer.
// Keys: Esc closes, ← and → move between photos.
(function () {
  var figures = Array.prototype.slice.call(document.querySelectorAll('.gallery figure'));
  var box = document.querySelector('.lightbox');
  if (!figures.length || !box || typeof box.showModal !== 'function') return;

  var bigImg = box.querySelector('img');
  var caption = box.querySelector('figcaption');
  var current = 0;

  function open(i) { show(i); box.showModal(); box.focus(); }

  function show(i) {
    current = (i + figures.length) % figures.length;
    var img = figures[current].querySelector('img');
    var cap = figures[current].querySelector('figcaption');
    bigImg.src = img.currentSrc || img.src;
    bigImg.alt = img.alt;
    caption.textContent = cap ? cap.textContent : '';
  }

  figures.forEach(function (fig, i) {
    fig.tabIndex = 0;
    fig.setAttribute('role', 'button');
    fig.addEventListener('click', function () { open(i); });
    fig.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
    });
  });

  box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });
  box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });

  // Click on the dark background (not the photo or buttons) closes the viewer.
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });

  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
