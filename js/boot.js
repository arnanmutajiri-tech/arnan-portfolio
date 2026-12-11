(function(){var d=document.documentElement;d.classList.remove('no-js');d.classList.add('js');
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm)d.classList.add('rm');
var seen=false;try{seen=sessionStorage.getItem('ag-intro')==='1'}catch(e){}
if(rm||seen)d.classList.add('no-intro');else d.classList.add('intro-on');
if(window.matchMedia('(hover: hover) and (pointer: fine)').matches)d.classList.add('fine');})();
