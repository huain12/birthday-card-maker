(function(){
'use strict';
if(window.__sectionAds)return;window.__sectionAds=1;
var KEYS=['6755d3ffc65410494851128eed08e20b','be7ffe4332e1e87ba5976d1004d75a06','1433c0808a7e61ecb870334b3aca63a9'];
var css='.ad-slot{display:flex!important;flex-direction:column;align-items:center;justify-content:center;text-align:center;margin-left:auto!important;margin-right:auto!important;width:calc(100% - 24px);max-width:1120px;box-sizing:border-box;overflow:hidden;visibility:visible!important;opacity:1!important}'+'.ad-slot iframe{display:block;margin:0 auto;flex:0 0 auto;border:0}'+'.ad-extra{min-height:0!important;padding:10px 8px!important}'+'@media(max-width:760px){.ad-slot{display:flex!important;visibility:visible!important;width:calc(100% - 16px);margin-top:14px;margin-bottom:14px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function fit(slot,frame){var w=slot.clientWidth-16;if(w<=0)return;var s=Math.min(1,w/728);frame.style.transform='scale('+s+')';frame.style.transformOrigin='center center';slot.style.height=(90*s+22)+'px';slot.style.minHeight=(90*s+22)+'px';}
function fitAll(){document.querySelectorAll('.ad-slot').forEach(function(slot){var f=slot.querySelector('iframe');if(f)fit(slot,f);});}
var n=0;
function makeUnit(){var key=KEYS[n++%KEYS.length];var slot=document.createElement('div');slot.className='ad-slot ad-extra';slot.setAttribute('aria-label','Advertisement');var f=document.createElement('iframe');f.width=728;f.height=90;f.loading='lazy';f.scrolling='no';f.title='Advertisement';f.srcdoc='<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;text-align:center;overflow:hidden}</style></head><body><script>atOptions={key:"'+key+'",format:"iframe",height:90,width:728,params:{}};<\/script><script src="https://www.highperformanceformat.com/'+key+'/invoke.js"><\/script></body></html>';slot.appendChild(f);return slot;}
function nearAd(el,dir){var s=dir<0?el.previousElementSibling:el.nextElementSibling;while(s&&s.nodeType!==1)s=dir<0?s.previousSibling:s.nextSibling;return !!(s&&s.classList&&s.classList.contains('ad-slot'));}
function run(){
 var main=document.querySelector('main')||document.body;
 var heads=Array.prototype.slice.call(main.querySelectorAll('h2'));
 if(heads.length>1){heads.slice(1).forEach(function(h){if(!nearAd(h,-1))h.parentNode.insertBefore(makeUnit(),h);});
  var foot=document.querySelector('footer');
  if(foot&&!nearAd(foot,-1))foot.parentNode.insertBefore(makeUnit(),foot);
 }else{
  var secs=Array.prototype.slice.call(main.querySelectorAll(':scope > section'));
  if(secs.length){secs.forEach(function(s){if(!nearAd(s,1))s.parentNode.insertBefore(makeUnit(),s.nextSibling);});}
  else if(main.children.length>2){var mid=main.children[Math.floor(main.children.length/2)];if(!nearAd(mid,-1))main.insertBefore(makeUnit(),mid);}
 }
 document.querySelectorAll('.maker>.panel:first-of-type,.maker>.panel:nth-of-type(2),.editor>.panel:first-of-type,.editor>.panel:nth-of-type(2)').forEach(function(panel){if(!panel.querySelector('.ad-editor')){var eu=makeUnit();eu.classList.add('ad-editor');eu.style.maxWidth='100%';eu.style.minHeight='130px';eu.style.marginTop='14px';panel.appendChild(eu);if(panel.querySelector('canvas')){var ev=makeUnit();ev.classList.add('ad-editor');ev.style.maxWidth='100%';ev.style.minHeight='130px';ev.style.marginTop='10px';panel.appendChild(ev);}}});fitAll();setTimeout(fitAll,600);setTimeout(fitAll,2000);setInterval(fitAll,1500);var fix=document.createElement('style');fix.textContent='.ad-slot{max-width:760px!important;min-height:112px!important}.maker .panel,.editor .panel{opacity:1!important;transform:none!important}.editor canvas,.maker canvas{max-width:100%!important;height:auto}.panel input,.panel select{min-height:44px;font-size:16px}.panel input[type=range]{min-height:36px;width:100%}.swatches button{width:42px!important;height:42px!important;min-width:42px}dialog{max-height:94dvh;overflow:auto}@media(max-width:700px){.maker,.editor{grid-template-columns:1fr!important}}';document.head.appendChild(fix);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){document.querySelectorAll('.panel input,.panel select').forEach(function(el){el.dispatchEvent(new Event('input',{bubbles:true}));});});document.querySelectorAll('input[type=file]').forEach(function(el){el.setAttribute('accept','image/*');});document.querySelectorAll('.swatches button').forEach(function(b,i){b.type='button';if(!b.getAttribute('aria-label'))b.setAttribute('aria-label','Text colour '+(i+1));});document.querySelectorAll('button').forEach(function(b){if(/Download/.test(b.textContent))b.addEventListener('click',function(){var t=document.createElement('div');t.textContent='Preparing your card download...';t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#111;color:#fff;padding:12px 18px;border-radius:999px;z-index:99999;font:600 15px system-ui';document.body.appendChild(t);setTimeout(function(){t.remove();},3500);});}); fitAll();setTimeout(fitAll,600);setTimeout(fitAll,2000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('resize',fitAll);
})();
