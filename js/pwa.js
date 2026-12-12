/* Offline support: register the service worker, then (on a good connection)
   ask it to save the comics too so they can be read offline. */
(function(){
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('sw.js').then(function(reg){
      var c = navigator.connection || {};
      if (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')) return;
      setTimeout(function(){
        navigator.serviceWorker.ready.then(function(r){ r.active && r.active.postMessage('cache-comics'); });
      }, 6000);
    }).catch(function(){});
  });
})();
