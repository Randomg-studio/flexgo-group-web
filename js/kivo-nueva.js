(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
$$('[data-open-chat]').forEach(function(b){b.addEventListener('click',function(){var c=$('#chat-boton');if(c)c.click()})});
function tabs(list){
  var bt=$$('[role=tab]',list);
  function sel(b,focus){bt.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on});if(focus)b.focus({preventScroll:true})}
  bt.forEach(function(b,i){b.addEventListener('click',function(){sel(b)});b.addEventListener('keydown',function(e){var n={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(n){e.preventDefault();sel(bt[(i+n+bt.length)%bt.length],true)}})});
  return sel;
}
var byId={};
$$('.kn-tabs').forEach(function(l){var s=tabs(l);$$('[role=tab]',l).forEach(function(b){byId[b.id]=function(){s(b)}})});
var btn=$('.kn-mega-btn'),barra=$('.barra'),mega=$('#kn-mega');
if(btn){
function open(v){mega.hidden=!v;btn.setAttribute('aria-expanded',v)}
btn.addEventListener('click',function(){var o=mega.hidden;open(o);if(o&&barra.classList.contains('abierta')){var m=$('.barra-menu');if(m)m.click()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mega.hidden){open(false);btn.focus({preventScroll:true})}});
document.addEventListener('click',function(e){if(!mega.hidden&&!e.target.closest('.barra'))open(false)});
}
if(!btn)var open=function(){};
var mq=window.matchMedia('(max-width:980px)');
$$('.kn-col').forEach(function(d){d.querySelector('summary').addEventListener('click',function(e){if(!mq.matches)e.preventDefault()})});
function sync(){$$('.kn-col').forEach(function(d){if(!mq.matches)d.open=true})}
sync();if(mq.addEventListener)mq.addEventListener('change',sync);
var pt=$('.kn-prev-t'),pl=$('.kn-prev-l'),pi=$('.kn-prev-ill'),pg=$('.kn-prev-go');
function prev(a){
  var id=a.getAttribute('data-tab'),k=a.getAttribute('data-kind');
  $$('.kn-col a').forEach(function(x){x.classList.toggle('on',x===a)});
  if(k==='f'){var p=document.getElementById('kp-'+id);if(!p)return;pt.textContent=p.getAttribute('data-title');pl.textContent=p.getAttribute('data-line');pi.innerHTML=$('.kn-ill',p).outerHTML;pg.setAttribute('href','#funciones')}
  else{var r=document.getElementById('rp-'+id);if(!r)return;pt.textContent=$('h3',r).textContent;pl.textContent=$('.kn-p-line',r).textContent;pi.innerHTML=$('.kn-ill',document.getElementById('kp-canales')).outerHTML;pg.setAttribute('href','#industrias')}
}
$$('.kn-col a').forEach(function(a){
  a.addEventListener('mouseenter',function(){prev(a)});a.addEventListener('focus',function(){prev(a)});
  a.addEventListener('click',function(){var k=a.getAttribute('data-kind'),id=a.getAttribute('data-tab');var f=byId[(k==='f'?'kt-':'rt-')+id];if(f)f();open(false)});
});
var f0=$('.kn-fl a');if(f0)prev(f0);
var fl=$('#kn-float'),hero=$('#inicio');if(fl&&hero&&'IntersectionObserver' in window){new IntersectionObserver(function(en){fl.classList.toggle('on',!en[0].isIntersecting)}).observe(hero)}
})();

(function(){var q=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function eq(){q('.kn-panels').forEach(function(box){var ps=q('.kn-panel',box),cur=ps.filter(function(p){return !p.hidden})[0],max=0;box.style.minHeight='0px';ps.forEach(function(p){ps.forEach(function(x){x.hidden=x!==p});max=Math.max(max,p.offsetHeight)});ps.forEach(function(x){x.hidden=x!==cur});box.style.minHeight=max+'px'})}
var rt;function eqs(){clearTimeout(rt);rt=setTimeout(eq,120)}
eq();window.addEventListener('resize',eqs);window.addEventListener('load',eq);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(eq)})();
