// Seçilen sınavın bölümünü gösterir. Adres örneği: index.html#abrsm
(function () {
  var keys = document.querySelectorAll('.tus'), parts = document.querySelectorAll('.sinav');
  function show(id) {
    if (!Array.prototype.some.call(parts, function (p) { return p.id === id; })) id = parts[0].id;
    parts.forEach(function (p) { p.hidden = p.id !== id; });
    keys.forEach(function (k) { k.setAttribute('aria-pressed', String(k.dataset.sinav === id)); });
  }
  function fromAddress() { show(location.hash.slice(1)); window.scrollTo(0, 0); }
  keys.forEach(function (k) {
    k.addEventListener('click', function () { show(k.dataset.sinav); history.replaceState(null, '', '#' + k.dataset.sinav); });
  });
  window.addEventListener('hashchange', fromAddress);
  if (location.hash) fromAddress();
})();
