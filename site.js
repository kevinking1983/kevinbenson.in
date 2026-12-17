// Measures the route so it can draw itself once, and shows reading progress on posts.
(function () {
  var road = document.querySelector('.route-map .road');
  if (road && road.getTotalLength) {
    road.style.setProperty('--len', Math.ceil(road.getTotalLength()));
  }
  var bar = document.querySelector('.progress');
  var body = document.querySelector('.prose');
  if (bar && body) {
    var update = function () {
      var r = body.getBoundingClientRect();
      var seen = Math.min(Math.max(-r.top / Math.max(r.height - window.innerHeight, 1), 0), 1);
      bar.style.width = (seen * 100).toFixed(1) + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
})();
