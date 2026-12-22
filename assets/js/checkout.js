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
});
