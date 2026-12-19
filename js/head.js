/* Dot portrait: assembles on load, breaks apart under the cursor, explodes on scroll. */
(function(){
  'use strict';
  var Head = {ready:false};
  window.Head = Head;

  var canvas, ctx, src, sctx, img, dpr = 1, W = 0, H = 0, T = 12, tiles = [];
  var ptr = {x:-9999, y:-9999, in:false}, explode = 0, running = false, born = 0, assembling = false;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var EMBER = '255,91,46';
  // dot colour (bright end) and the dim end it fades to
  var DOT = (document.documentElement.getAttribute('data-dot') || '236,240,255').split(',').map(Number);
  var LV = 24, sprites = [];

  function rand(a,b){return a + Math.random()*(b-a);}

  function build(){
    var box = canvas.parentNode.getBoundingClientRect();
    if (!box.width) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(box.width); H = Math.round(box.height);
    canvas.width = W*dpr; canvas.height = H*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);

    // source: photo lifted to page black, faded at the edges
    src.width = W*dpr; src.height = H*dpr;
    sctx.setTransform(1,0,0,1,0,0);
    sctx.globalCompositeOperation = 'source-over';
    sctx.clearRect(0,0,src.width,src.height);
    sctx.drawImage(img, 0, 0, src.width, src.height);
    sctx.globalCompositeOperation = 'lighten';
    sctx.fillStyle = 'rgb(11,11,12)';
    sctx.fillRect(0,0,src.width,src.height);
    sctx.globalCompositeOperation = 'destination-in';
    var g = sctx.createRadialGradient(src.width*.5, src.height*.42, src.width*.22, src.width*.5, src.height*.5, src.width*.78);
    g.addColorStop(0,'rgba(0,0,0,1)'); g.addColorStop(.75,'rgba(0,0,0,.92)'); g.addColorStop(1,'rgba(0,0,0,0)');
    sctx.fillStyle = g; sctx.fillRect(0,0,src.width,src.height);
    var g2 = sctx.createLinearGradient(0, 0, 0, src.height);
    g2.addColorStop(0,'rgba(0,0,0,1)'); g2.addColorStop(.8,'rgba(0,0,0,1)'); g2.addColorStop(1,'rgba(0,0,0,0)');
    sctx.fillStyle = g2; sctx.fillRect(0, 0, src.width, src.height);
    var g3 = sctx.createLinearGradient(0, 0, src.width, 0);
    g3.addColorStop(0,'rgba(0,0,0,0)'); g3.addColorStop(.2,'rgba(0,0,0,1)'); g3.addColorStop(.8,'rgba(0,0,0,1)'); g3.addColorStop(1,'rgba(0,0,0,0)');
    sctx.fillStyle = g3; sctx.fillRect(0, 0, src.width, src.height);
    var g4 = sctx.createLinearGradient(0, 0, 0, src.height*.12);
    g4.addColorStop(0,'rgba(0,0,0,0)'); g4.addColorStop(1,'rgba(0,0,0,1)');
    sctx.fillStyle = g4; sctx.fillRect(0, 0, src.width, src.height);
    sctx.globalCompositeOperation = 'source-over';

    T = fine ? 7 : 8;
    if (W < 360) T = 7;
    makeSprites();
    var cols = Math.ceil(W/T), rows = Math.ceil(H/T);
    var data = sctx.getImageData(0,0,src.width,src.height).data, sw = src.width;
    var old = tiles; tiles = [];
    var cx = W*.5, cy = H*.38;
    for (var r=0; r<rows; r++) for (var c=0; c<cols; c++){
      var hx = c*T, hy = r*T;
      var px = Math.min(sw-1, Math.round((hx+T/2)*dpr)), py = Math.min(src.height-1, Math.round((hy+T/2)*dpr));
      var i = (py*sw+px)*4, a = data[i+3], lum = (data[i]+data[i+1]+data[i+2])/3 * (a/255);
      var lv = Math.max(0, Math.min(1, (lum - 18) / 200)); lv = Math.pow(lv, .8);
      var ang = Math.atan2(hy-cy, hx-cx) + rand(-.6,.6);
      var t = {hx:hx, hy:hy, ox:0, oy:0, vx:0, vy:0, lum:lum,
        dx:Math.cos(ang), dy:Math.sin(ang), sp:rand(.35,1.25), rnd:Math.random(), rot:rand(-1,1),
        delay: rand(0,.55) + (r/rows)*.45, alpha:1, solid: lum > 26,
        lv: Math.min(LV-1, Math.round(lv*(LV-1))), jx: rand(-.18,.18)*T, jy: rand(-.18,.18)*T};
      tiles.push(t);
    }
    Head.ready = true;
    kick();
  }

  // one soft round dot per brightness level: brighter = bigger and lighter
  function makeSprites(){
    sprites = [];
    var S = Math.ceil(T*dpr*1.6);
    for (var l=0; l<LV; l++){
      var c = document.createElement('canvas'); c.width = c.height = S;
      var x = c.getContext('2d'), v = l/(LV-1), rad = T*dpr*(.1 + .36*Math.sqrt(v));
      var cr = Math.round(DOT[0]*(.28+.72*v)), cg = Math.round(DOT[1]*(.28+.72*v)), cb = Math.round(DOT[2]*(.32+.68*v));
      var g = x.createRadialGradient(S/2,S/2,0,S/2,S/2,rad*1.35);
      g.addColorStop(0,'rgba('+cr+','+cg+','+cb+','+(.5+.5*v)+')');
      g.addColorStop(.7,'rgba('+cr+','+cg+','+cb+','+(.45+.5*v)+')');
      g.addColorStop(1,'rgba('+cr+','+cg+','+cb+',0)');
      x.fillStyle = g; x.beginPath(); x.arc(S/2,S/2,rad*1.35,0,Math.PI*2); x.fill();
      sprites.push(c);
    }
  }

  Head.assemble = function(){
    if (!tiles.length) return;
    assembling = true; born = performance.now();
    for (var i=0;i<tiles.length;i++){
      var t = tiles[i];
      t.ox = rand(-1,1)*W*.9; t.oy = rand(-1,1)*H*.6 - H*.2; t.vx = t.vy = 0; t.alpha = 0;
    }
    kick();
  };
  Head.setExplode = function(p){ p = Math.max(0, Math.min(1, p)); if (p !== explode){ explode = p; kick(); } };
  Head.drawStill = function(){ explode = 0; for (var i=0;i<tiles.length;i++){var t=tiles[i];t.ox=t.oy=t.vx=t.vy=0;t.alpha=1;} draw(true); };

  function kick(){ if (!running){ running = true; requestAnimationFrame(loop); } }

  function loop(now){
    var active = step(now);
    draw(!active);
    if (active) requestAnimationFrame(loop); else running = false;
  }

  function step(now){
    var moving = false, R = fine ? 95 : 80, R2 = R*R, el = (now - born)/1000;
    for (var i=0;i<tiles.length;i++){
      var t = tiles[i], tx = 0, ty = 0;
      if (assembling){
        if (el < t.delay){ moving = true; continue; }
        t.alpha = Math.min(1, t.alpha + .06);
      }
      if (ptr.in && explode < .02){
        var ddx = t.hx + T/2 - ptr.x, ddy = t.hy + T/2 - ptr.y, d2 = ddx*ddx + ddy*ddy;
        if (d2 < R2){
          var d = Math.sqrt(d2) || 1, f = 1 - d/R, push = f*f*(22 + t.rnd*26);
          tx = ddx/d*push + t.rot*f*8; ty = ddy/d*push - f*6;
        }
      }
      var k = assembling ? .07 : .12, damp = assembling ? .8 : .72;
      t.vx = (t.vx + (tx - t.ox)*k)*damp; t.vy = (t.vy + (ty - t.oy)*k)*damp;
      t.ox += t.vx; t.oy += t.vy;
      if (Math.abs(t.vx) > .05 || Math.abs(t.vy) > .05 || Math.abs(t.ox - tx) > .3 || Math.abs(t.oy - ty) > .3 || t.alpha < 1) moving = true;
    }
    if (assembling && !moving) assembling = false;
    return moving || assembling;
  }

  function draw(rest){
    ctx.clearRect(0,0,W,H);
    var p = explode, ep = Math.pow(p, 1.35), maxD = Math.max(W,H)*1.15, R = fine ? 95 : 80;
    var S = T*1.6, half = S/2;
    for (var i=0;i<tiles.length;i++){
      var t = tiles[i];
      if (!t.solid) continue;
      if (t.alpha <= 0) continue;
      var x = t.hx + T/2 + t.jx + t.ox + t.dx*ep*maxD*t.sp, y = t.hy + T/2 + t.jy + t.oy + t.dy*ep*maxD*t.sp;
      var a = t.alpha * (p > .62 ? Math.max(0, 1 - (p-.62)/.38) : 1);
      if (a <= .01) continue;
      var lv = t.lv, sc = 1;
      if (p > 0) sc = 1 - ep*.35*t.rnd;
      // pushed dots glow brighter, a few catch the ember accent
      var pushed = ptr.in && p < .02 ? Math.min(1, (Math.abs(t.ox) + Math.abs(t.oy))/40) : 0;
      if (pushed > 0) lv = Math.min(LV-1, lv + Math.round(pushed*8));
      ctx.globalAlpha = a;
      ctx.drawImage(sprites[lv], x - half*sc, y - half*sc, S*sc, S*sc);
      if (pushed > .1 && t.rnd < .14){
        ctx.globalAlpha = pushed*.9; ctx.fillStyle = 'rgb('+EMBER+')';
        ctx.beginPath(); ctx.arc(x, y, T*.32*sc, 0, Math.PI*2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    // soft light that follows the pointer
    if (ptr.in && p < .3){
      ctx.globalCompositeOperation = 'lighter';
      var g = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, R*2.2);
      g.addColorStop(0,'rgba('+DOT.join(',')+',.10)'); g.addColorStop(1,'rgba('+DOT.join(',')+',0)');
      ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
      ctx.globalCompositeOperation = 'source-over';
    }
  }

  function onMove(e){
    var r = canvas.getBoundingClientRect();
    // account for 3D tilt only roughly; canvas box is close enough
    ptr.x = (e.clientX - r.left) * (W / r.width); ptr.y = (e.clientY - r.top) * (H / r.height);
    ptr.in = ptr.x > -40 && ptr.y > -40 && ptr.x < W+40 && ptr.y < H+40;
    if (ptr.in) kick();
  }
  function onLeave(){ ptr.in = false; ptr.x = ptr.y = -9999; kick(); }

  Head.init = function(onReady){
    canvas = document.getElementById('headCanvas');
    if (!canvas || !canvas.getContext) return;
    ctx = canvas.getContext('2d');
    src = document.createElement('canvas'); sctx = src.getContext('2d', {willReadFrequently:true});
    img = new Image();
    img.decoding = 'async';
    img.onload = function(){ build(); if (onReady) onReady(); };
    img.src = 'img/arnan-bw.jpg';
    var rt; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(build, 150); });
    window.addEventListener('pointermove', onMove, {passive:true});
    document.documentElement.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerleave', function(e){ if (e.pointerType !== 'mouse') onLeave(); });
    window.addEventListener('touchend', onLeave, {passive:true});
  };
})();
