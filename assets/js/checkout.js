// Keeps the order summary in step with the chosen offer, and preselects ?offer=series|vault.
document.addEventListener('DOMContentLoaded', function () {
  var radios = document.querySelectorAll('input[name="offer"]');
  var want = new URLSearchParams(location.search).get('offer');
  radios.forEach(function (r) { if (r.value === want) r.checked = true; });

  function sync() {
    var r = document.querySelector('input[name="offer"]:checked');
    if (!r) return;
    document.getElementById('sel-name').textContent = r.dataset.name;
    document.getElementById('sel-price').textContent = r.dataset.price;
    document.getElementById('pay-btn').textContent = r.dataset.button;
  }
  radios.forEach(function (r) { r.addEventListener('change', sync); });
  sync();

  // Mockup only: no payment is taken. Shows the member area as the buyer would see it.
  document.getElementById('pay').addEventListener('submit', function (e) {
    e.preventDefault();
    var r = document.querySelector('input[name="offer"]:checked');
    var offer = r ? r.value : 'series';
    var next = new URLSearchParams(location.search).get('next');
    if (next && /^course\.html/.test(next)) location.href = next + (next.indexOf('?') < 0 ? '?' : '&') + 'member=' + offer;
    else location.href = 'library.html?member=' + offer;
  });
});
