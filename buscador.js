
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.remove('theme-light'); document.body.classList.add('theme-dark');
  }
  var caja = document.getElementById('buscar'), res = document.getElementById('resultados');
  if (!caja || !window.WIKI_INDICE) return;
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function buscar(q) {
    q = norm(q.trim()); if (!q) return [];
    var ps = q.split(/\s+/), out = [];
    window.WIKI_INDICE.forEach(function (p) {
      var t = norm(p.t), x = norm(p.x), puntos = 0, ok = true;
      ps.forEach(function (w) {
        if (t.indexOf(w) >= 0) puntos += 10; else if (x.indexOf(w) >= 0) puntos += 1; else ok = false;
      });
      if (ok) out.push({ p: p, s: puntos, i: x.indexOf(ps[0]) });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, 12);
  }
  function fragmento(p, i) {
    if (i < 0) return p.x.slice(0, 110);
    var a = Math.max(0, i - 40);
    return (a > 0 ? '…' : '') + p.x.slice(a, a + 130) + '…';
  }
  caja.addEventListener('input', function () {
    var r = buscar(caja.value);
    if (!caja.value.trim()) { res.style.display = 'none'; return; }
    res.innerHTML = r.length ? '' : '<a>Sin resultados</a>';
    r.forEach(function (o) {
      var a = document.createElement('a'); a.href = o.p.u;
      var b = document.createElement('b'); b.textContent = o.p.t;
      var s = document.createElement('small'); s.textContent = fragmento(o.p, o.i);
      a.appendChild(b); a.appendChild(s); res.appendChild(a);
    });
    res.style.display = 'block';
  });
  document.addEventListener('click', function (e) { if (!res.contains(e.target) && e.target !== caja) res.style.display = 'none'; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') res.style.display = 'none'; });
})();
