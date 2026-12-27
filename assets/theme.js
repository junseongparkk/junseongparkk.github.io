(function(){
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduceMq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function reduced(){ return !!(reduceMq && reduceMq.matches); }

  /* ---------- theme: light (default) / dark, shared across pages via localStorage ---------- */
  var STORE_KEY = 'jp-theme';
  var RIPPLE_MS = 650;
  var RIPPLE_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  var toggleButtons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-toggle]'));
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function currentTheme(){ return doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function syncThemeUI(t){
    toggleButtons.forEach(function(b){
      b.setAttribute('aria-checked', t === 'dark' ? 'true' : 'false');
      b.setAttribute('title', t === 'dark' ? 'Switch to light appearance' : 'Switch to dark appearance');
    });
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#050507' : '#FAFAFC');
  }

  function notify(t){
    try {
      document.dispatchEvent(new CustomEvent('jp-theme-change', { detail: { theme: t } }));
    } catch (e) {}
  }

  function paintTheme(t){
    doc.setAttribute('data-theme', t);
    syncThemeUI(t);
    notify(t);
    updateNav();
  }

  function setTheme(next, origin){
    if (next === currentTheme()) return;
    try { localStorage.setItem(STORE_KEY, next); } catch (e) {}
    if (!document.startViewTransition || reduced()) { paintTheme(next); return; }
    var vt;
    try { vt = document.startViewTransition(function(){ paintTheme(next); }); }
    catch (e) { paintTheme(next); return; }
    if (!vt || !vt.ready) return;
    vt.ready.then(function(){
      var x = origin ? origin.x : window.innerWidth - 44;
      var y = origin ? origin.y : 30;
      var r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      doc.animate(
        { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + r.toFixed(1) + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: RIPPLE_MS, easing: RIPPLE_EASE, pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(function(){});
  }

  toggleButtons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var rect = btn.getBoundingClientRect();
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark', { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    });
  });
  syncThemeUI(currentTheme());

  window.addEventListener('storage', function(e){
    if (e.key === STORE_KEY && e.newValue && e.newValue !== currentTheme()) {
      paintTheme(e.newValue === 'dark' ? 'dark' : 'light');
    }
  });

  /* ---------- chrome: scroll progress + scrolled header state ---------- */
  var headers = Array.prototype.slice.call(document.querySelectorAll('.site-header'));
  var bars = Array.prototype.slice.call(document.querySelectorAll('.top-progress span'));
  var ticking = false;

  /* ---------- ambient backdrop: bounded GPU scroll drift (translate3d only) ---------- */
  var ambient = document.querySelector('[data-ambient]');
  var ambientLayers = ambient ? Array.prototype.slice.call(ambient.querySelectorAll('[data-ambient-depth]')) : [];
  function paintAmbient(p){
    if (!ambient) return;
    ambient.classList.toggle('is-quiet', (window.scrollY || 0) > window.innerHeight * 0.55);
    if (reduced()) return;
    for (var ai = 0; ai < ambientLayers.length; ai++){
      var el = ambientLayers[ai];
      var d = parseFloat(el.getAttribute('data-ambient-depth')) || 0;
      var ax = Math.sin(p * Math.PI * 2) * 14 * d;
      var ay = -(p * 150 * d);
      el.style.transform = 'translate3d(' + ax.toFixed(2) + 'px,' + ay.toFixed(2) + 'px,0)';
    }
  }

  function onScroll(){
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function(){
      var h = doc.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      var s = 'scaleX(' + p.toFixed(4) + ')';
      for (var i = 0; i < bars.length; i++) bars[i].style.transform = s;
      for (var j = 0; j < headers.length; j++) headers[j].classList.toggle('scrolled', window.scrollY > 8);
      paintAmbient(p);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- nav: horizontal scroll fade when the labels do not fit ---------- */
  var navs = Array.prototype.slice.call(document.querySelectorAll('.site-nav'));
  function updateNav(){
    for (var i = 0; i < navs.length; i++) navs[i].classList.toggle('is-scrollable', navs[i].scrollWidth > navs[i].clientWidth + 1);
  }
  window.addEventListener('resize', updateNav, { passive: true });
  updateNav();
})();
