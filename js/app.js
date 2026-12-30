(function(){
  'use strict';
  var d = document.documentElement;
  var $ = function(s, c){ return (c||document).querySelector(s); };
  var $$ = function(s, c){ return Array.prototype.slice.call((c||document).querySelectorAll(s)); };
  var rand = function(a,b){ return a + Math.random()*(b-a); };
  var fine = d.classList.contains('fine');
  var gsap = window.gsap, ST = window.ScrollTrigger;
  if (!gsap || !ST){ d.classList.add('rm'); d.classList.remove('intro-on'); }
  var rm = d.classList.contains('rm');
  if (gsap && ST) gsap.registerPlugin(ST);

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  if (!rm && window.Lenis){
    lenis = new window.Lenis({lerp:.1, smoothWheel:true, wheelMultiplier:1});
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function(t){ lenis.raf(t*1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- Menu + anchors ---------- */
  var menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
  function closeMenu(){ if (!menuBtn) return; menuBtn.setAttribute('aria-expanded','false'); navLinks.classList.remove('open'); }
  menuBtn && menuBtn.addEventListener('click', function(){
    var open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(open)); navLinks.classList.toggle('open', open);
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeMenu(); });
  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click', function(e){
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var el = id === '#top' ? null : $(id);
      if (id !== '#top' && !el) return;
      e.preventDefault(); closeMenu();
      if (lenis) lenis.scrollTo(el || 0, {duration:1.4, offset: el ? -10 : 0});
      else if (el) el.scrollIntoView({behavior: rm ? 'auto' : 'smooth'}); else window.scrollTo(0,0);
      if (el){ el.setAttribute('tabindex','-1'); el.focus({preventScroll:true}); }
    });
  });

  /* ---------- Nav hide/show + active ---------- */
  // On touch screens the back-to-top button only shows while scrolling back up, so it never covers text.
  var coarse = matchMedia('(pointer: coarse)').matches, goingUp = false;
  var nav = $('#nav'), lastY = 0, toTop = $('#toTop'), ring = $('#ringFg');
  function onScroll(){
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('hide', y > 300 && y > lastY + 2 && !navLinks.classList.contains('open'));
    if (y < lastY - 2 || y < 300) nav && nav.classList.remove('hide');
    if (Math.abs(y - lastY) > 2) goingUp = y < lastY;
    lastY = y;
    var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? y/max : 0;
    if (ring) ring.style.strokeDashoffset = String(113.1*(1-p));
    if (toTop) toTop.classList.toggle('show', y > innerHeight && (!coarse || goingUp));
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  if (ST){
    ['work','comics','about','skills','journey','contact'].forEach(function(id){
      var sec = document.getElementById(id), link = $('.nav-links a[href="#'+id+'"]');
      if (sec && link) ST.create({trigger:sec, start:'top 50%', end:'bottom 50%', onToggle:function(s){ link.classList.toggle('on', s.isActive); }});
    });
  }

  /* ---------- Cursor ---------- */
  if (fine && gsap){
    var cur = $('.cursor'), dot = $('.cursor-dot'), rg = $('.cursor-ring'), lbl = $('.cursor-label');
    var dx = gsap.quickSetter(dot,'x','px'), dy = gsap.quickSetter(dot,'y','px');
    var rx = gsap.quickTo(rg,'x',{duration:.35, ease:'power3'}), ry = gsap.quickTo(rg,'y',{duration:.35, ease:'power3'});
    window.addEventListener('pointermove', function(e){ dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); }, {passive:true});
    document.addEventListener('pointerover', function(e){
      var t = e.target.closest ? e.target.closest('[data-cursor],a,button,.pill,.svc') : null;
      cur.classList.remove('is-link','is-label');
      if (!t) return;
      if (t.hasAttribute('data-cursor')){ lbl.textContent = t.getAttribute('data-cursor'); cur.classList.add('is-label'); }
      else cur.classList.add('is-link');
    });
    document.addEventListener('pointerleave', function(){ gsap.to(cur,{autoAlpha:0, duration:.2}); });
    document.addEventListener('pointerenter', function(){ gsap.to(cur,{autoAlpha:1, duration:.2}); });
  }

  /* ---------- Magnetic buttons ---------- */
  if (fine && gsap && !rm){
    $$('.magnetic').forEach(function(b){
      var qx = gsap.quickTo(b,'x',{duration:.5, ease:'elastic.out(1,.4)'}), qy = gsap.quickTo(b,'y',{duration:.5, ease:'elastic.out(1,.4)'});
      b.addEventListener('pointermove', function(e){ var r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width/2)*.3); qy((e.clientY - r.top - r.height/2)*.4); });
      b.addEventListener('pointerleave', function(){ qx(0); qy(0); });
    });
  }

  /* ---------- Intro ---------- */
  function runIntro(done){
    var intro = $('#intro');
    if (!d.classList.contains('intro-on') || !intro){ if (intro) intro.remove(); done(); return; }
    if (lenis) lenis.stop();
    window.scrollTo(0,0);
    var cnt = $('#introCount'), o = {n:0}, hole = {r:0};
    var full = Math.hypot(innerWidth, innerHeight)/2 + 40;
    var tl = gsap.timeline({onComplete:function(){
      intro.remove(); d.classList.remove('intro-on');
      try{ sessionStorage.setItem('ag-intro','1'); }catch(e){}
      if (lenis) lenis.start();
    }});
    tl.from('.intro-l',{xPercent:-40, autoAlpha:0, duration:1, ease:'expo.out'},0)
      .from('.intro-r',{xPercent:40, autoAlpha:0, duration:1, ease:'expo.out'},0)
      .to('.intro-dot',{scale:1, duration:.8, ease:'back.out(1.7)'},.15)
      .to(o,{n:100, duration:1.35, ease:'power2.inOut', onUpdate:function(){ cnt.textContent = String(Math.round(o.n)).padStart(2,'0'); }},0)
      .to('.intro-word',{autoAlpha:0, duration:.35, ease:'power2.in'},1.3)
      .to('.intro-dot',{scale:2.2, duration:.45, ease:'power2.in'},1.3)
      .to(hole,{r:full, duration:1.05, ease:'expo.inOut', onUpdate:function(){ intro.style.setProperty('--hole', hole.r+'px'); }},1.5)
      .to('.intro-dot,.intro-count',{autoAlpha:0, duration:.3},1.55)
      .add(done, 1.65);
  }

  /* ---------- Hero ---------- */
  function heroIn(){
    if (window.Head && window.Head.ready){ if (rm) window.Head.drawStill(); else window.Head.assemble(); }
    if (rm || !gsap) return;
    gsap.from('.hn-1',{xPercent:-25, autoAlpha:0, duration:1.4, ease:'expo.out'});
    gsap.from('.hn-2',{xPercent:25, autoAlpha:0, duration:1.4, ease:'expo.out'});
    gsap.from('.hn-3',{yPercent:60, autoAlpha:0, duration:1.4, delay:.15, ease:'expo.out'});
    gsap.from('.hero-meta,.scroll-cue',{y:30, autoAlpha:0, duration:1, delay:.5, stagger:.1, ease:'power3.out'});
  }
  var introDone = false, headReady = false;
  function maybeHero(){ if (introDone && headReady) heroIn(); }
  if (window.Head) window.Head.init(function(){ headReady = true; maybeHero(); });
  runIntro(function(){ introDone = true; maybeHero(); });

  if (!rm && gsap){
    var portrait = $('#portrait'), canvas = $('#headCanvas'), glow = $('#heroGlow');
    if (fine){
      var tx = gsap.quickTo(canvas,'rotationY',{duration:.8, ease:'power3'}), ty = gsap.quickTo(canvas,'rotationX',{duration:.8, ease:'power3'});
      var gx = gsap.quickTo(glow,'x',{duration:1.2, ease:'power3'}), gy = gsap.quickTo(glow,'y',{duration:1.2, ease:'power3'});
      window.addEventListener('pointermove', function(e){
        if (window.scrollY > innerHeight*1.5) return;
        var nx = e.clientX/innerWidth - .5, ny = e.clientY/innerHeight - .5;
        tx(nx*16); ty(-ny*10); gx(nx*innerWidth*.35); gy(ny*innerHeight*.35);
      }, {passive:true});
    }
    var htl = gsap.timeline({defaults:{ease:'none'}, scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom bottom', scrub:.6,
      onUpdate:function(s){ var p = (s.progress - .38)/.5; if (window.Head) window.Head.setExplode(Math.max(0, Math.min(1, p))); }}});
    htl.to('.hero-meta,.scroll-cue',{autoAlpha:0, y:-20, duration:.12},.03)
       .to('.hn-1',{xPercent:-40, autoAlpha:.12, duration:.32},.04)
       .to('.hn-2',{xPercent:40, autoAlpha:.12, duration:.32},.04)
       .to('.hn-3',{yPercent:50, autoAlpha:0, duration:.2},.04)
       .to(portrait,{scale:1.06, duration:.35},.04)
       .fromTo('.hc-1',{autoAlpha:0, y:40},{autoAlpha:1, y:0, duration:.1},.16)
       .to('.hc-1',{autoAlpha:0, y:-40, duration:.08},.4)
       .fromTo('.hc-2',{autoAlpha:0, y:40},{autoAlpha:1, y:0, duration:.1},.56)
       .from('.shards li',{autoAlpha:0, y:20, scale:.8, stagger:.025, duration:.08},.62)
       .to('.hero-glow',{scale:1.6, autoAlpha:.5, duration:.5},.45)
       .to('.hc-2',{autoAlpha:0, y:-30, duration:.06},.94);
  } else if (rm){
    d.classList.add('no-pin');
  }

  /* ---------- Scroll-lit statement ---------- */
  function splitWords(el){
    var out = [];
    (function walk(node, parent){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if (n.nodeType === 3){
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(part){
            if (!part) return;
            if (/^\s+$/.test(part)){ frag.appendChild(document.createTextNode(part)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); out.push(s);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
    return out;
  }
  $$('[data-lit]').forEach(function(el){
    var words = splitWords(el);
    if (rm || !gsap) return;
    gsap.to(words,{opacity:1, stagger:.1, ease:'none', scrollTrigger:{trigger:el, start:'top 78%', end:'bottom 42%', scrub:true}});
  });

  /* ---------- Reveals, counters, tilt ---------- */
  if (!rm && gsap){
    $$('.reveal').forEach(function(el){ gsap.to(el,{autoAlpha:1, y:0, duration:1, ease:'power3.out', scrollTrigger:{trigger:el, start:'top 88%'}}); });
    $$('.h2, .cert-h').forEach(function(el){ gsap.from(el,{y:60, autoAlpha:0, duration:1.1, ease:'expo.out', scrollTrigger:{trigger:el, start:'top 88%'}}); });
    gsap.from('.about-photo',{clipPath:'inset(18% 18% 18% 18% round 22px)', scale:1.08, duration:1.4, ease:'expo.out', scrollTrigger:{trigger:'.about-photo', start:'top 80%'}});
    gsap.from('.cert',{y:40, autoAlpha:0, stagger:.07, duration:.8, ease:'power3.out', scrollTrigger:{trigger:'.certs', start:'top 85%'}});
    gsap.from('.also-list li',{y:30, autoAlpha:0, stagger:.08, duration:.8, ease:'power3.out', scrollTrigger:{trigger:'.also', start:'top 88%'}});
    gsap.from('.contact-h',{y:80, autoAlpha:0, duration:1.2, ease:'expo.out', scrollTrigger:{trigger:'.contact', start:'top 70%'}});
    gsap.from('.comic',{y:60, autoAlpha:0, stagger:.15, duration:1, ease:'power3.out', scrollTrigger:{trigger:'.shelf', start:'top 85%'}});
    gsap.from('.svc',{y:50, autoAlpha:0, stagger:.1, duration:.9, ease:'power3.out', scrollTrigger:{trigger:'.svc-list', start:'top 82%'}});
  }
  $$('[data-count]').forEach(function(el){
    var n = +el.getAttribute('data-count');
    if (rm || !gsap){ el.textContent = n; return; }
    var o = {v:0};
    gsap.to(o,{v:n, duration:1.6, ease:'power2.out', scrollTrigger:{trigger:el, start:'top 90%', once:true}, onUpdate:function(){ el.textContent = Math.round(o.v); }});
  });
  if (fine && !rm && gsap){
    $$('.tilt').forEach(function(el){
      gsap.set(el,{transformPerspective:900});
      var qx = gsap.quickTo(el,'rotationY',{duration:.6, ease:'power3'}), qy = gsap.quickTo(el,'rotationX',{duration:.6, ease:'power3'});
      el.addEventListener('pointermove', function(e){ var r = el.getBoundingClientRect(); qx(((e.clientX-r.left)/r.width - .5)*12); qy(-((e.clientY-r.top)/r.height - .5)*10); });
      el.addEventListener('pointerleave', function(){ qx(0); qy(0); });
    });
  }

  /* ---------- Skills: physics pills ---------- */
  (function(){
    var pit = $('#pit'); if (!pit) return;
    var M = window.Matter;
    if (rm || !M){ pit.classList.add('static'); var h = $('.hint-drag'); if (h) h.remove(); return; }
    if (!fine){ var hd = $('.hint-drag'); if (hd) hd.textContent = 'Tap the box to shake them.'; }
    var started = false;
    var io = new IntersectionObserver(function(es){ if (es[0].isIntersecting && !started){ started = true; io.disconnect(); start(); } }, {threshold:.3});
    io.observe(pit);
    function start(){
      var eng = M.Engine.create(); eng.gravity.y = 1;
      var W = pit.clientWidth, H = pit.clientHeight, th = 400;
      var walls = [
        M.Bodies.rectangle(W/2, H + th/2, W*4, th, {isStatic:true}),
        M.Bodies.rectangle(-th/2, 0, th, H*6, {isStatic:true}),
        M.Bodies.rectangle(W + th/2, 0, th, H*6, {isStatic:true})
      ];
      var pills = $$('.pill', pit);
      var bodies = pills.map(function(el, i){
        var w = el.offsetWidth, h = el.offsetHeight;
        var b = M.Bodies.rectangle(rand(w/2 + 6, Math.max(w/2 + 7, W - w/2 - 6)), -h - i*(H*.09) - rand(0, 60), w, h,
          {chamfer:{radius:h/2 - 1}, restitution:.4, friction:.15, frictionAir:.015, angle:rand(-.6,.6), density:.002});
        b.el = el; b.w = w; b.h = h; return b;
      });
      M.Composite.add(eng.world, walls.concat(bodies));
      pit.classList.add('ready');
      if (fine){
        var mouse = M.Mouse.create(pit);
        ['mousewheel','DOMMouseScroll','wheel'].forEach(function(ev){ mouse.element.removeEventListener(ev, mouse.mousewheel); });
        var mc = M.MouseConstraint.create(eng, {mouse:mouse, constraint:{stiffness:.2, render:{visible:false}}});
        M.Composite.add(eng.world, mc);
        pit.addEventListener('mouseleave', function(){ mouse.button = -1; mc.body = null; mc.constraint.bodyB = null; });
      } else {
        pit.addEventListener('click', function(){ bodies.forEach(function(b){ M.Body.setVelocity(b, {x:rand(-6,6), y:rand(-16,-9)}); M.Body.setAngularVelocity(b, rand(-.15,.15)); }); });
      }
      var visible = true;
      new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }).observe(pit);
      window.addEventListener('resize', function(){
        W = pit.clientWidth; H = pit.clientHeight;
        M.Body.setPosition(walls[0], {x:W/2, y:H + th/2}); M.Body.setPosition(walls[2], {x:W + th/2, y:0});
        bodies.forEach(function(b){ if (b.position.x > W - 20) M.Body.setPosition(b, {x:W - b.w/2 - 10, y:b.position.y}); });
      });
      var last = performance.now();
      (function tick(now){
        var dt = Math.min(16.6, now - last); last = now;
        if (visible){
          M.Engine.update(eng, dt);
          for (var i=0;i<bodies.length;i++){
            var b = bodies[i];
            if (b.position.y > H + 200){ M.Body.setPosition(b, {x:W/2, y:-100}); M.Body.setVelocity(b,{x:0,y:0}); }
            b.el.style.transform = 'translate(' + (b.position.x - b.w/2).toFixed(1) + 'px,' + (b.position.y - b.h/2).toFixed(1) + 'px) rotate(' + b.angle.toFixed(3) + 'rad)';
          }
        }
        requestAnimationFrame(tick);
      })(last);
    }
  })();

  /* ---------- Services hover image ---------- */
  if (fine && gsap && !rm){
    var fl = $('#svcFloat'), fimg = $('#svcFloatImg');
    var fx = gsap.quickTo(fl,'x',{duration:.6, ease:'power3'}), fy = gsap.quickTo(fl,'y',{duration:.6, ease:'power3'});
    $$('.svc').forEach(function(row){
      row.addEventListener('pointerenter', function(){ fimg.src = row.getAttribute('data-img'); gsap.to(fl,{autoAlpha:1, scale:1, rotation:rand(-6,6), duration:.45, ease:'power3.out'}); });
      row.addEventListener('pointerleave', function(){ gsap.to(fl,{autoAlpha:0, scale:.6, duration:.35, ease:'power3.in'}); });
    });
    window.addEventListener('pointermove', function(e){ fx(e.clientX + 30); fy(e.clientY - 100); }, {passive:true});
    window.addEventListener('wheel', function(){ gsap.to(fl,{autoAlpha:0, scale:.6, duration:.25}); }, {passive:true});
  }

  /* ---------- Work: stacked cards + mega title ---------- */
  if (!rm && gsap){
    var cards = window.matchMedia('(min-width: 761px)').matches ? $$('.card') : [];
    cards.forEach(function(card, i){
      var next = cards[i+1]; if (!next) return;
      gsap.to(card,{scale:.92, filter:'brightness(.55)', ease:'none', scrollTrigger:{trigger:next, start:'top 70%', end:'top 18%', scrub:true}});
    });
    gsap.fromTo('.mega span:first-child',{xPercent:20},{xPercent:-6, ease:'none', scrollTrigger:{trigger:'.mega', start:'top bottom', end:'bottom top', scrub:true}});
    gsap.fromTo('.mega span:last-child',{xPercent:-20},{xPercent:6, ease:'none', scrollTrigger:{trigger:'.mega', start:'top bottom', end:'bottom top', scrub:true}});
    $$('.card-media').forEach(function(m){ gsap.from(m,{clipPath:'inset(12% 12% 12% 12% round 18px)', duration:1.2, ease:'expo.out', scrollTrigger:{trigger:m, start:'top 85%'}}); });
  }

  /* ---------- Journey ---------- */
  if (!rm && gsap){
    gsap.to('#tlFill',{scaleY:1, ease:'none', scrollTrigger:{trigger:'.timeline', start:'top 60%', end:'bottom 60%', scrub:true}});
    $$('.tl-row').forEach(function(r){
      ST.create({trigger:r, start:'top 60%', end:'bottom 60%', toggleClass:'on'});
      gsap.from(r,{y:40, autoAlpha:0, duration:.9, ease:'power3.out', scrollTrigger:{trigger:r, start:'top 88%'}});
    });
  } else $$('.tl-row').forEach(function(r){ r.classList.add('on'); });


  /* ---------- Comics reader ---------- */
  (function(){
    var reader = $('#reader'); if (!reader) return;
    var COMICS = {
      'sky-seven': {title:'SKY SEVEN, Arc 1', n:50, dir:'comics/sky-seven/', mode:'paged', ar:'900/1200', end:'End of Arc 1. Arc 2, the National League, comes next.'},
      'level-zero': {title:'Level Zero: The Eclipse', n:210, dir:'comics/level-zero/', mode:'scroll', ar:'580/1039', end:'End of chapter 3. More coming.'}
    };
    var body = $('#readerBody'), title = $('#readerTitle'), count = $('#readerCount'), prog = $('#readerProg');
    var prev = $('#readerPrev'), next = $('#readerNext'), closeBtn = $('#readerClose');
    var onTV = document.documentElement.classList.contains('tv'), wentFull = false;
    function goFull(on){
      var r = document.documentElement;
      try {
        if (on && !document.fullscreenElement && !document.webkitFullscreenElement){
          var f = r.requestFullscreen || r.webkitRequestFullscreen; if (!f) return;
          var p = f.call(r); wentFull = true; if (p && p.catch) p.catch(function(){ wentFull = false; });
        } else if (!on && wentFull){
          wentFull = false; var x = document.exitFullscreen || document.webkitExitFullscreen;
          if (x && (document.fullscreenElement || document.webkitFullscreenElement)){ var q = x.call(document); if (q && q.catch) q.catch(function(){}); }
        }
      } catch(e){}
    }
    var cur = null, page = 1, img = null, img2 = null, lastFocus = null, io = null, busy = false;
    function src(i){ return cur.dir + String(i).padStart(3,'0') + '.webp'; }
    function setCount(i, j){ count.textContent = (j ? 'Pages ' + i + '-' + j : 'Page ' + i) + ' / ' + cur.n; prog.style.width = ((j || i)/cur.n*100) + '%'; }
    // On a TV two pages sit side by side like an open book (the cover alone), each as tall as the screen.
    function step(dir){
      if (!cur.spread) return show(page + dir, dir);
      if (dir > 0) show(page === 1 ? 2 : page + 2, 1); else show(page <= 2 ? 1 : page - 2, -1);
    }
    function preload(i){ if (i >= 1 && i <= cur.n){ var im = new Image(); im.src = src(i); } }
    function show(i, dir){
      if (i < 1 || i > cur.n || busy) return;
      var go = function(){
        page = i; img.src = src(i); img.alt = cur.title + ', page ' + i;
        var j = cur.spread && i > 1 && i < cur.n ? i + 1 : 0;
        if (img2){ img2.hidden = !j; if (j){ img2.src = src(j); img2.alt = cur.title + ', page ' + j; } }
        body.classList.toggle('two', !!j);
        setCount(i, j);
        prev.disabled = i === 1; next.disabled = (j || i) >= cur.n; preload(i+2); preload(i+3);
      };
      if (!dir || rm || !gsap){ go(); return; }
      busy = true;
      gsap.to(img, {rotationY: dir > 0 ? -70 : 70, autoAlpha:0, x: dir > 0 ? -40 : 40, duration:.28, ease:'power2.in', onComplete:function(){
        go();
        gsap.fromTo(img, {rotationY: dir > 0 ? 70 : -70, x: dir > 0 ? 40 : -40, autoAlpha:0}, {rotationY:0, x:0, autoAlpha:1, duration:.38, ease:'power3.out', onComplete:function(){ busy = false; }});
      }});
    }
    function open(key){
      var c = COMICS[key]; if (!c) return;
      // On a TV every comic opens as an open book that fits the screen; Down and Up turn the pages.
      cur = {}; for (var k in c) cur[k] = c[k]; if (onTV){ cur.mode = 'paged'; cur.spread = true; }
      lastFocus = document.activeElement;
      title.textContent = cur.title; body.innerHTML = ''; body.className = 'rd-body ' + cur.mode;
      reader.classList.toggle('is-scroll', cur.mode === 'scroll');
      if (cur.mode === 'paged'){
        img = new Image(); img.decoding = 'async'; img.draggable = false; body.appendChild(img);
        img2 = null; if (cur.spread){ img2 = new Image(); img2.decoding = 'async'; img2.draggable = false; img2.hidden = true; body.appendChild(img2); }
        show(1);
      } else {
        var strip = document.createElement('div'); strip.className = 'rd-strip';
        for (var i=1; i<=cur.n; i++){
          var im = document.createElement('img'); im.loading = i < 4 ? 'eager' : 'lazy'; im.decoding = 'async';
          im.src = src(i); im.alt = cur.title + ', page ' + i; im.style.aspectRatio = cur.ar; im.setAttribute('data-i', i); strip.appendChild(im);
        }
        var end = document.createElement('p'); end.className = 'rd-end'; end.textContent = cur.end; strip.appendChild(end);
        body.appendChild(strip); body.scrollTop = 0; setCount(1);
        io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) setCount(+e.target.getAttribute('data-i')); }); }, {root:body, rootMargin:'-45% 0px -45% 0px'});
        $$('img', strip).forEach(function(im){ io.observe(im); });
      }
      reader.hidden = false;
      if (lenis) lenis.stop();
      document.documentElement.classList.add('reading');
      closeBtn.focus();
      if (onTV) goFull(true);
      if (gsap && !rm) gsap.fromTo(reader, {autoAlpha:0}, {autoAlpha:1, duration:.3});
    }
    function close(){
      if (reader.hidden) return;
      reader.hidden = true; body.innerHTML = ''; if (onTV) goFull(false); if (io){ io.disconnect(); io = null; }
      if (lenis) lenis.start();
      document.documentElement.classList.remove('reading');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    $$('[data-comic]').forEach(function(b){ b.addEventListener('click', function(){ open(b.getAttribute('data-comic')); }); });
    closeBtn.addEventListener('click', close);
    prev.addEventListener('click', function(){ step(-1); });
    next.addEventListener('click', function(){ step(1); });
    body.addEventListener('click', function(e){
      if (!cur || cur.mode !== 'paged') return;
      var r = body.getBoundingClientRect(); if (e.clientX - r.left < r.width/2) step(-1); else step(1);
    });
    var sx = null;
    body.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, {passive:true});
    body.addEventListener('touchend', function(e){
      if (sx === null || !cur || cur.mode !== 'paged') return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50){ if (dx < 0) step(1); else step(-1); }
    }, {passive:true});
    document.addEventListener('keydown', function(e){
      if (reader.hidden) return;
      if (e.key === 'Escape'){ close(); return; }
      if (onTV && cur.mode === 'paged'){
        var k = e.key, kc = e.keyCode;
        if (k === 'ArrowDown' || k === 'Down' || k === 'PageDown' || kc === 40){ e.preventDefault(); step(1); return; }
        if (k === 'ArrowUp' || k === 'Up' || k === 'PageUp' || kc === 38){ e.preventDefault(); step(-1); return; }
      }
      if (cur.mode === 'paged'){
        if (e.key === 'ArrowRight' || e.key === ' '){ e.preventDefault(); step(1); }
        if (e.key === 'ArrowLeft'){ e.preventDefault(); step(-1); }
      }
      if (e.key === 'Tab'){
        var f = $$('button:not([disabled])', reader).filter(function(x){ return x.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length-1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length-1]){ e.preventDefault(); f[0].focus(); }
      }
    });
  })();


  /* ---------- Full view: F toggles fullscreen, Esc exits (keyboard only) ---------- */
  (function(){
    var root = document.documentElement;
    if (!(root.requestFullscreen || root.webkitRequestFullscreen)) return;
    function isFull(){ return !!(document.fullscreenElement || document.webkitFullscreenElement); }
    document.addEventListener('keydown', function(e){
      if (e.key !== 'f' && e.key !== 'F') return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      var t = e.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
      e.preventDefault();
      if (isFull()){ (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
      else {
        var r = (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
        if (r && r.catch) r.catch(function(){});
      }
    });
    document.addEventListener('fullscreenchange', function(){ if (ST) setTimeout(function(){ ST.refresh(); }, 200); });
  })();

  /* ---------- Copy email ---------- */
  var toast = $('#toast'), tt;
  function say(msg){ toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function(){ toast.classList.remove('show'); }, 2200); }
  var ce = $('#copyEmail');
  ce && ce.addEventListener('click', function(){
    var email = 'arnanmutajiri2005@gmail.com';
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(function(){ say('Email copied'); }, function(){ say(email); });
    else say(email);
  });

  window.addEventListener('load', function(){ if (ST) ST.refresh(); });
})();
