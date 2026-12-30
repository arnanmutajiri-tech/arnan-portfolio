/* TV remote: arrows move between links and buttons, OK opens, Back closes the reader.
   Only on TVs (html.tv). Computers and phones are not touched. */
(function(){
  var d = document.documentElement;
  // Wakes only on a TV browser, or with ?tv=1 (remembered for the visit; ?tv=0 turns it off).
  var tv = /SmartTV|SMART-TV|Tizen|Web0S|webOS|NetCast|HbbTV|AQUOS|Android TV|GoogleTV|Google TV|BRAVIA|VIDAA|Roku|CrKey|AFT[A-Z]|Viera|Philips|NETTV|TV Safari|\bTV\b/i.test(navigator.userAgent);
  try { var q = location.search; if (/[?&]tv=1/.test(q)) sessionStorage.setItem('ag-tv','1'); if (/[?&]tv=0/.test(q)) sessionStorage.removeItem('ag-tv'); if (sessionStorage.getItem('ag-tv') === '1') tv = true; } catch(e){}
  if (!tv) return;
  d.classList.add('tv');
  var SEL = 'a[href], button:not([disabled]), [tabindex="0"]';

  // On a TV, open projects in the same tab so the remote's Back key returns here.
  function sameTab(){ [].forEach.call(document.querySelectorAll('a[target="_blank"]'), function(a){
    if (!/\.pdf($|\?)/i.test(a.getAttribute('href') || '')) a.removeAttribute('target'); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sameTab); else sameTab();

  function visible(el){
    if (el.closest('[hidden],[aria-hidden="true"]')) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    var s = getComputedStyle(el); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return false;
    // Skip things covered by something else (stacked cards); judged only when on screen.
    var x = r.left + r.width/2, y = r.top + r.height/2;
    if (y > 0 && y < innerHeight && x > 0 && x < innerWidth){
      var top = document.elementFromPoint(x, y);
      if (top && top !== el && !el.contains(top) && !top.contains(el)) return false;
    }
    return true;
  }
  function fixed(el){
    for (var n = el; n && n !== document.body; n = n.parentElement){ if (getComputedStyle(n).position === 'fixed') return true; }
    return false;
  }
  function openDialog(){
    var ds = document.querySelectorAll('[role="dialog"], [aria-modal="true"], dialog[open]');
    for (var i = 0; i < ds.length; i++){ if (!ds[i].hidden && ds[i].getAttribute('aria-hidden') !== 'true' && ds[i].getBoundingClientRect().height > 0) return ds[i]; }
    return null;
  }
  function scope(){ return openDialog() || document; }
  function focusEl(el){
    el.focus({preventScroll:true});
    var r = el.getBoundingClientRect(), vh = innerHeight;
    if (r.top < vh*0.15 || r.bottom > vh*0.85) scrollBy(0, r.top - vh*0.4);
  }
  function move(dir){
    var vh = innerHeight, cur = document.activeElement;
    if (!cur || cur === document.body || !visible(cur)) cur = null;
    if (cur){ var cr = cur.getBoundingClientRect(); if (cr.bottom < 0 || cr.top > vh) cur = null; } // scrolled away from it
    var ry = dir === 'up' ? vh : (dir === 'down' ? 0 : vh*0.5);
    var c = cur ? cur.getBoundingClientRect() : {left:innerWidth/2, right:innerWidth/2, top:ry, bottom:ry, width:0, height:0};
    var cx = c.left + c.width/2, cy = c.top + c.height/2, best = null, bd = 1e9;
    var dlg = openDialog();
    [].forEach.call(scope().querySelectorAll(SEL), function(el){
      if (el === cur || !visible(el)) return;
      // Fixed bars and buttons (menu bar, back-to-top) only count at the very top of the page or inside a dialog.
      if (!dlg && scrollY > 10 && fixed(el)) return;
      var r = el.getBoundingClientRect(), x = r.left + r.width/2, y = r.top + r.height/2, main, cross;
      if (dir === 'down'){ if (cur ? (r.top < c.bottom - 4 && y <= cy + 4) : r.top < 0) return; main = y - cy; cross = Math.abs(x - cx); }
      else if (dir === 'up'){ if (cur ? (r.bottom > c.top + 4 && y >= cy - 4) : r.bottom > vh) return; main = cy - y; cross = Math.abs(x - cx); }
      else if (dir === 'right'){ if (x <= cx + 4) return; main = x - cx; cross = Math.abs(y - cy); if (cross > Math.max(c.height, r.height) * 1.5 + 40) return; }
      else { if (x >= cx - 4) return; main = cx - x; cross = Math.abs(y - cy); if (cross > Math.max(c.height, r.height) * 1.5 + 40) return; }
      if (main <= 0) return;
      var dist = main + cross * 2;
      if (dist < bd){ bd = dist; best = el; }
    });
    var vertical = dir === 'up' || dir === 'down';
    if (vertical && !openDialog()){
      // Long text between two links: scroll a step first so nothing is skipped.
      var far = !best || Math.abs(best.getBoundingClientRect().top + best.getBoundingClientRect().height/2 - cy) > vh*0.8;
      if (far){ scrollBy(0, (dir === 'down' ? 1 : -1) * vh*0.6); return true; }
    }
    if (best){ focusEl(best); return true; }
    return vertical;
  }
  var DIR = {ArrowDown:'down', ArrowUp:'up', ArrowRight:'right', ArrowLeft:'left', Down:'down', Up:'up', Right:'right', Left:'left'};
  var CODE = {37:'left', 38:'up', 39:'right', 40:'down'};
  document.addEventListener('keydown', function(e){
    var t = e.target && e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
    var k = e.key, back = k === 'GoBack' || k === 'BrowserBack' || k === 'Backspace' || k === 'XF86Back' || e.keyCode === 10009 || e.keyCode === 461;
    if (back){
      var dlg = openDialog(), menu = document.querySelector('[aria-expanded="true"]');
      if (dlg || menu){
        e.preventDefault();
        var x = null, bs = dlg ? dlg.querySelectorAll('button, a') : [];
        for (var i = 0; i < bs.length; i++){ if (/close|✕|×/i.test((bs[i].getAttribute('aria-label') || '') + bs[i].textContent)) { x = bs[i]; break; } }
        if (x) x.click(); else if (!dlg && menu) menu.click();
        else { var ev; try { ev = new KeyboardEvent('keydown', {key:'Escape', bubbles:true}); } catch(_) { ev = document.createEvent('Event'); ev.initEvent('keydown', true, true); ev.key = 'Escape'; } document.dispatchEvent(ev); }
      }
      return;
    }
    var dir = DIR[k] || CODE[e.keyCode]; if (!dir) return;
    if (openDialog() && (dir === 'left' || dir === 'right') && openDialog().querySelector('img')) return; // a viewer turns pages with left and right
    if (move(dir)) e.preventDefault();
  }, true);
})();
