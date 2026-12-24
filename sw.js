/* Arnan's portfolio service worker. Generated: do not edit the lists by hand.
   Core files are saved on the first visit, comics a little later, so the
   whole site keeps working with no internet. */
var VERSION = '69fef893b4';
var CORE = 'ag-core-' + VERSION;
var COMICS = 'ag-comics-' + VERSION;
var CORE_FILES = [
"./",
"favicon.svg",
"manifest.webmanifest",
"css/style.css",
"docs/a-level-graduation-2025.pdf",
"docs/alu-trimester-1-results-2026.pdf",
"docs/alx-certificate.pdf",
"docs/alx-cyber-security.pdf",
"docs/alx-freelancer-academy.pdf",
"docs/best-organised-project-2024.pdf",
"docs/boys-camp-2025.pdf",
"docs/diploma-science-distinction-2025.pdf",
"docs/mother-mary-internship-2024.pdf",
"docs/rwanda-fda-internship-2024.pdf",
"docs/youth-digital-literacy-2023.pdf",
"fonts/anton-latin-400-normal.woff2",
"fonts/instrument-serif-latin-400-italic.woff2",
"fonts/instrument-serif-latin-400-normal.woff2",
"fonts/manrope-latin-wght-normal.woff2",
"img/apple-touch-icon.png",
"img/arnan-bw.jpg",
"img/arnan-colour-depth.png",
"img/arnan-colour.jpg",
"img/cover-level-zero.webp",
"img/cover-spike.webp",
"img/icon-192.png",
"img/icon-512.png",
"img/icon-maskable-512.png",
"img/og.jpg",
"img/p-afriq-2.jpg",
"img/p-afriq.jpg",
"img/p-apad-2.jpg",
"img/p-apad.jpg",
"img/p-f1-2.jpg",
"img/p-f1.jpg",
"img/p-ganza-2.jpg",
"img/p-ganza.jpg",
"img/p-inyange-2.jpg",
"img/p-inyange.jpg",
"img/p-isiganwa-2.jpg",
"img/p-isiganwa.jpg",
"img/p-maison-arnan-2.jpg",
"img/p-maison-arnan.jpg",
"img/p-robot-2.jpg",
"img/p-robot.jpg",
"img/p-rwandair-2.jpg",
"img/p-rwandair.jpg",
"img/p-sixfold-2.jpg",
"img/p-sixfold.jpg",
"img/p-umucyo-2.jpg",
"img/p-umucyo.jpg",
"img/p-visit-2.jpg",
"img/p-visit.jpg",
"img/vb-arnan.webp",
"img/vb-medals.webp",
"img/vb-trophy.webp",
"js/about3d.js",
"js/app.js",
"js/boot.js",
"js/head.js",
"js/pwa.js",
"vendor/ScrollTrigger.min.js",
"vendor/gsap.min.js",
"vendor/lenis.min.js",
"vendor/matter.min.js"
];
var COMIC_FILES = ["comics/level-zero/001.webp", "comics/level-zero/002.webp", "comics/level-zero/003.webp", "comics/level-zero/004.webp", "comics/level-zero/005.webp", "comics/level-zero/006.webp", "comics/level-zero/007.webp", "comics/level-zero/008.webp", "comics/level-zero/009.webp", "comics/level-zero/010.webp", "comics/level-zero/011.webp", "comics/level-zero/012.webp", "comics/level-zero/013.webp", "comics/level-zero/014.webp", "comics/level-zero/015.webp", "comics/level-zero/016.webp", "comics/level-zero/017.webp", "comics/level-zero/018.webp", "comics/level-zero/019.webp", "comics/level-zero/020.webp", "comics/level-zero/021.webp", "comics/level-zero/022.webp", "comics/level-zero/023.webp", "comics/level-zero/024.webp", "comics/level-zero/025.webp", "comics/level-zero/026.webp", "comics/level-zero/027.webp", "comics/level-zero/028.webp", "comics/level-zero/029.webp", "comics/level-zero/030.webp", "comics/level-zero/031.webp", "comics/level-zero/032.webp", "comics/level-zero/033.webp", "comics/level-zero/034.webp", "comics/level-zero/035.webp", "comics/level-zero/036.webp", "comics/level-zero/037.webp", "comics/level-zero/038.webp", "comics/level-zero/039.webp", "comics/level-zero/040.webp", "comics/level-zero/041.webp", "comics/level-zero/042.webp", "comics/level-zero/043.webp", "comics/level-zero/044.webp", "comics/level-zero/045.webp", "comics/level-zero/046.webp", "comics/level-zero/047.webp", "comics/level-zero/048.webp", "comics/level-zero/049.webp", "comics/level-zero/050.webp", "comics/level-zero/051.webp", "comics/level-zero/052.webp", "comics/level-zero/053.webp", "comics/level-zero/054.webp", "comics/level-zero/055.webp", "comics/level-zero/056.webp", "comics/level-zero/057.webp", "comics/level-zero/058.webp", "comics/level-zero/059.webp", "comics/level-zero/060.webp", "comics/level-zero/061.webp", "comics/level-zero/062.webp", "comics/level-zero/063.webp", "comics/level-zero/064.webp", "comics/level-zero/065.webp", "comics/level-zero/066.webp", "comics/level-zero/067.webp", "comics/level-zero/068.webp", "comics/level-zero/069.webp", "comics/level-zero/070.webp", "comics/level-zero/071.webp", "comics/level-zero/072.webp", "comics/level-zero/073.webp", "comics/level-zero/074.webp", "comics/level-zero/075.webp", "comics/level-zero/076.webp", "comics/level-zero/077.webp", "comics/level-zero/078.webp", "comics/level-zero/079.webp", "comics/level-zero/080.webp", "comics/level-zero/081.webp", "comics/level-zero/082.webp", "comics/level-zero/083.webp", "comics/level-zero/084.webp", "comics/level-zero/085.webp", "comics/level-zero/086.webp", "comics/level-zero/087.webp", "comics/level-zero/088.webp", "comics/level-zero/089.webp", "comics/level-zero/090.webp", "comics/level-zero/091.webp", "comics/level-zero/092.webp", "comics/level-zero/093.webp", "comics/level-zero/094.webp", "comics/level-zero/095.webp", "comics/level-zero/096.webp", "comics/level-zero/097.webp", "comics/level-zero/098.webp", "comics/level-zero/099.webp", "comics/level-zero/100.webp", "comics/level-zero/101.webp", "comics/level-zero/102.webp", "comics/level-zero/103.webp", "comics/level-zero/104.webp", "comics/level-zero/105.webp", "comics/level-zero/106.webp", "comics/level-zero/107.webp", "comics/level-zero/108.webp", "comics/level-zero/109.webp", "comics/level-zero/110.webp", "comics/level-zero/111.webp", "comics/level-zero/112.webp", "comics/level-zero/113.webp", "comics/level-zero/114.webp", "comics/level-zero/115.webp", "comics/level-zero/116.webp", "comics/level-zero/117.webp", "comics/level-zero/118.webp", "comics/level-zero/119.webp", "comics/level-zero/120.webp", "comics/level-zero/121.webp", "comics/level-zero/122.webp", "comics/level-zero/123.webp", "comics/level-zero/124.webp", "comics/level-zero/125.webp", "comics/level-zero/126.webp", "comics/level-zero/127.webp", "comics/level-zero/128.webp", "comics/level-zero/129.webp", "comics/level-zero/130.webp", "comics/level-zero/131.webp", "comics/level-zero/132.webp", "comics/level-zero/133.webp", "comics/level-zero/134.webp", "comics/level-zero/135.webp", "comics/level-zero/136.webp", "comics/level-zero/137.webp", "comics/level-zero/138.webp", "comics/level-zero/139.webp", "comics/level-zero/140.webp", "comics/level-zero/141.webp", "comics/level-zero/142.webp", "comics/level-zero/143.webp", "comics/level-zero/144.webp", "comics/level-zero/145.webp", "comics/level-zero/146.webp", "comics/level-zero/147.webp", "comics/level-zero/148.webp", "comics/level-zero/149.webp", "comics/level-zero/150.webp", "comics/level-zero/151.webp", "comics/level-zero/152.webp", "comics/level-zero/153.webp", "comics/level-zero/154.webp", "comics/level-zero/155.webp", "comics/level-zero/156.webp", "comics/level-zero/157.webp", "comics/level-zero/158.webp", "comics/level-zero/159.webp", "comics/level-zero/160.webp", "comics/level-zero/161.webp", "comics/level-zero/162.webp", "comics/level-zero/163.webp", "comics/level-zero/164.webp", "comics/level-zero/165.webp", "comics/level-zero/166.webp", "comics/level-zero/167.webp", "comics/level-zero/168.webp", "comics/level-zero/169.webp", "comics/level-zero/170.webp", "comics/level-zero/171.webp", "comics/level-zero/172.webp", "comics/level-zero/173.webp", "comics/level-zero/174.webp", "comics/level-zero/175.webp", "comics/level-zero/176.webp", "comics/level-zero/177.webp", "comics/level-zero/178.webp", "comics/level-zero/179.webp", "comics/level-zero/180.webp", "comics/level-zero/181.webp", "comics/level-zero/182.webp", "comics/level-zero/183.webp", "comics/level-zero/184.webp", "comics/level-zero/185.webp", "comics/level-zero/186.webp", "comics/level-zero/187.webp", "comics/level-zero/188.webp", "comics/level-zero/189.webp", "comics/level-zero/190.webp", "comics/level-zero/191.webp", "comics/level-zero/192.webp", "comics/level-zero/193.webp", "comics/level-zero/194.webp", "comics/level-zero/195.webp", "comics/level-zero/196.webp", "comics/level-zero/197.webp", "comics/level-zero/198.webp", "comics/level-zero/199.webp", "comics/level-zero/200.webp", "comics/level-zero/201.webp", "comics/level-zero/202.webp", "comics/level-zero/203.webp", "comics/level-zero/204.webp", "comics/level-zero/205.webp", "comics/level-zero/206.webp", "comics/level-zero/207.webp", "comics/level-zero/208.webp", "comics/level-zero/209.webp", "comics/level-zero/210.webp", "comics/spike/001.webp", "comics/spike/002.webp", "comics/spike/003.webp", "comics/spike/004.webp", "comics/spike/005.webp", "comics/spike/006.webp", "comics/spike/007.webp", "comics/spike/008.webp", "comics/spike/009.webp", "comics/spike/010.webp", "comics/spike/011.webp", "comics/spike/012.webp", "comics/spike/013.webp", "comics/spike/014.webp", "comics/spike/015.webp", "comics/spike/016.webp", "comics/spike/017.webp", "comics/spike/018.webp", "comics/spike/019.webp", "comics/spike/020.webp", "comics/spike/021.webp", "comics/spike/022.webp", "comics/spike/023.webp", "comics/spike/024.webp", "comics/spike/025.webp", "comics/spike/026.webp", "comics/spike/027.webp", "comics/spike/028.webp", "comics/spike/029.webp", "comics/spike/030.webp", "comics/spike/031.webp", "comics/spike/032.webp", "comics/spike/033.webp", "comics/spike/034.webp", "comics/spike/035.webp", "comics/spike/036.webp", "comics/spike/037.webp", "comics/spike/038.webp", "comics/spike/039.webp", "comics/spike/040.webp", "comics/spike/041.webp", "comics/spike/042.webp", "comics/spike/043.webp", "comics/spike/044.webp", "comics/spike/045.webp", "comics/spike/046.webp", "comics/spike/047.webp", "comics/spike/048.webp", "comics/spike/049.webp", "comics/spike/050.webp", "comics/spike/051.webp", "comics/spike/052.webp", "comics/spike/053.webp", "comics/spike/054.webp", "comics/spike/055.webp", "comics/spike/056.webp", "comics/spike/057.webp", "comics/spike/058.webp", "comics/spike/059.webp", "comics/spike/060.webp"];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CORE).then(function(c){ return c.addAll(CORE_FILES); }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf('ag-') === 0 && k !== CORE && k !== COMICS; })
      .map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('message', function(e){
  if (e.data !== 'cache-comics') return;
  e.waitUntil(caches.open(COMICS).then(function(c){
    return COMIC_FILES.reduce(function(p, f){
      return p.then(function(){
        return c.match(f).then(function(hit){ return hit || c.add(f).catch(function(){}); });
      });
    }, Promise.resolve());
  }));
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    // Pages: try the network first (fresh content), fall back to the saved copy offline.
    e.respondWith(fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(CORE).then(function(c){ c.put('./', copy); });
      return res;
    }).catch(function(){ return caches.match('./', {ignoreSearch:true}); }));
    return;
  }

  // Files: saved copy first, otherwise download and save it for next time.
  e.respondWith(caches.match(req, {ignoreSearch:true}).then(function(hit){
    if (hit) return hit;
    return fetch(req).then(function(res){
      if (res.ok && res.type === 'basic') {
        var copy = res.clone();
        var name = url.pathname.indexOf('/comics/') !== -1 ? COMICS : CORE;
        caches.open(name).then(function(c){ c.put(req, copy); });
      }
      return res;
    });
  }));
});
