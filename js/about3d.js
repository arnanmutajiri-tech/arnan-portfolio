/* About photo: the real photo turns toward the cursor in 3D (depth-map parallax, WebGL). */
(function(){
  'use strict';
  var d = document.documentElement;
  if (d.classList.contains('rm')) return;
  var box = document.querySelector('.about-photo'); if (!box) return;
  var img = box.querySelector('img');
  var canvas = document.createElement('canvas'); canvas.className = 'about-gl'; canvas.setAttribute('aria-hidden','true');
  var gl = canvas.getContext('webgl', {premultipliedAlpha:false, antialias:false}) || canvas.getContext('experimental-webgl');
  if (!gl) return;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var VS = 'attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  var FS = 'precision mediump float;uniform sampler2D img;uniform sampler2D dep;uniform vec2 m;varying vec2 uv;' +
    'void main(){float s=.05;float d=texture2D(dep,uv).r;vec2 o=m*(d-.38)*s;' +
    'd=texture2D(dep,uv-o).r;o=m*(d-.38)*s;d=texture2D(dep,uv-o).r;o=m*(d-.38)*s;' +
    'vec2 q=clamp(uv-o,.001,.999);gl_FragColor=texture2D(img,q);}';
  function sh(type, src){ var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
  var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS); if (!vs || !fs) return;
  var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var uM = gl.getUniformLocation(pr, 'm');
  gl.uniform1i(gl.getUniformLocation(pr, 'img'), 0); gl.uniform1i(gl.getUniformLocation(pr, 'dep'), 1);

  function tex(unit, image){
    var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  function load(src){ return new Promise(function(res, rej){ var i = new Image(); i.onload = function(){ res(i); }; i.onerror = rej; i.src = src; }); }

  var target = {x:0, y:0}, cur = {x:0, y:0}, visible = false, running = false, lastMove = 0;
  function size(){
    var r = box.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width*dpr); canvas.height = Math.round(r.height*dpr);
    gl.viewport(0, 0, canvas.width, canvas.height); draw();
  }
  function draw(){ gl.uniform2f(uM, cur.x, cur.y); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  function loop(now){
    // idle: a slow look around, like someone breathing and glancing
    if (now - lastMove > 2500 || !fine){ var t = now/1000; target.x = Math.sin(t*.55)*.45; target.y = Math.cos(t*.43)*.25; }
    cur.x += (target.x - cur.x)*.07; cur.y += (target.y - cur.y)*.07;
    draw();
    if (visible) requestAnimationFrame(loop); else running = false;
  }
  function kick(){ if (!running && visible){ running = true; requestAnimationFrame(loop); } }

  Promise.all([load(img.currentSrc || img.src), load('img/arnan-colour-depth.png')]).then(function(r){
    tex(0, r[0]); tex(1, r[1]);
    box.appendChild(canvas); box.classList.add('gl-on'); size();
    window.addEventListener('resize', size);
    new IntersectionObserver(function(es){ visible = es[0].isIntersecting; kick(); }, {rootMargin:'100px'}).observe(box);
    window.addEventListener('pointermove', function(e){
      if (!visible) return;
      var b = box.getBoundingClientRect();
      var nx = (e.clientX - (b.left + b.width/2)) / (window.innerWidth*.5);
      var ny = (e.clientY - (b.top + b.height*.4)) / (window.innerHeight*.5);
      target.x = Math.max(-1, Math.min(1, nx)); target.y = Math.max(-1, Math.min(1, -ny));
      lastMove = performance.now();
    }, {passive:true});
  }).catch(function(){});
})();
