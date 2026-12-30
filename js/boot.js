(function(){var d=document.documentElement;d.classList.remove('no-js');d.classList.add('js');
var tv=/SmartTV|SMART-TV|Tizen|Web0S|webOS|NetCast|HbbTV|AQUOS|Android TV|GoogleTV|Google TV|BRAVIA|VIDAA|Roku|CrKey|AFT[A-Z]|Viera|Philips|NETTV|TV Safari|\bTV\b/i.test(navigator.userAgent);
try{var q=location.search;if(/[?&]tv=1/.test(q))sessionStorage.setItem('ag-tv','1');if(/[?&]tv=0/.test(q))sessionStorage.removeItem('ag-tv');if(sessionStorage.getItem('ag-tv')==='1')tv=true}catch(e){}
if(tv)d.classList.add('tv');
var rm=tv||window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm)d.classList.add('rm');
var seen=false;try{seen=sessionStorage.getItem('ag-intro')==='1'}catch(e){}
if(rm||seen)d.classList.add('no-intro');else d.classList.add('intro-on');
if(!tv&&window.matchMedia('(hover: hover) and (pointer: fine)').matches)d.classList.add('fine');})();
