// Seçilen sınavın bölümünü gösterir. Adres örneği: index.html#abrsm
// Bölümlerde id yok: olsaydı tarayıcı sayfayı oraya kaydırır, başlık ve tuşlar yukarıda kalırdı.
(function () {
  var keys = document.querySelectorAll('.tus'), parts = document.querySelectorAll('.sinav');
  function show(id) {
    if (!Array.prototype.some.call(parts, function (p) { return p.dataset.id === id; })) id = parts[0].dataset.id;
    parts.forEach(function (p) { p.hidden = p.dataset.id !== id; });
    keys.forEach(function (k) { k.setAttribute('aria-pressed', String(k.dataset.sinav === id)); });
  }
  function fromAddress() { show(location.hash.slice(1)); window.scrollTo(0, 0); }
  var dil = document.querySelector('[data-dil]'); // dil değişince seçili sınav kalır
  if (dil) dil.addEventListener('click', function () { dil.hash = location.hash; });
  keys.forEach(function (k) {
    k.addEventListener('click', function () { show(k.dataset.sinav); history.replaceState(null, '', '#' + k.dataset.sinav); });
  });
  window.addEventListener('hashchange', fromAddress);
  if (location.hash) fromAddress();
})();
