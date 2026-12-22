// Seminar wall: "Load more" shows the next batch; the last batch is blurred behind a sign-up prompt.
(function () {
  var btn = document.querySelector('.sw-more');
  if (!btn) return;
  var next = 2;
  btn.addEventListener('click', function () {
    var el = document.querySelector('.sw [data-batch="' + next + '"]');
    if (!el) return;
    el.hidden = false;
    if (el.classList.contains('sw-gate')) {
      btn.hidden = true;
      var first = el.querySelector('input[name="first_name"]');
      el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 400);
    } else {
      var firstNew = el.querySelector('li');
      if (firstNew) { firstNew.setAttribute('tabindex', '-1'); firstNew.focus({ preventScroll: true }); }
    }
    next++;
  });
})();
