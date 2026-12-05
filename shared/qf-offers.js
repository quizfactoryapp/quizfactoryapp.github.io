/*! qf-offers.js 20261205a — affiliate A/B tests (copy x format) + affiliate_impression for quizfactoryapp.github.io
 *  Standalone on purpose: survives Expo re-exports as long as index.html keeps the <script src="/shared/qf-offers.js"> tag.
 *  - Sticky assignment (localStorage "qf_ab2"): copy A/B (A = existing text, B = benefit/score text),
 *    fmt A/B (A = existing in-flow card, B = compact bar pinned above the tab bar; on /guide/ pages: A = bottom, B = top).
 *  - Sends affiliate_impression (card >=50% visible for 1s, once per slot/offer/page load) and adds ab_copy/ab_fmt to
 *    affiliate_click (sent by qf-ga-events) and rewrites the /r/ link "v" with ".c{A|B}.f{A|B}" so server click_log has it too.
 *  - Never touches programs/URLs; only text of already-served placements. PR label is kept on every variant.
 *  - Test mode: ?qf_ab=BA (copy B, fmt A) forces an arm and sends NO analytics events. ?qf_ab=off disables everything. */
(function(){
if(window.__qfOffers)return;
try{
var EP='openclaw-affiliate.twoapplesaas.workers.dev',RURL=EP+'/r/',VER='20261205a',BAR_ID='qf-offer-bar';
var LAYOUT_BAR='qf_bar_20261205',LAYOUT_GUIDE='qf_guide_card_20261205';
var q=(location.search.match(/[?&]qf_ab=([^&]*)/)||[])[1];
if(q==='off')return;
function load(){try{return JSON.parse(localStorage.getItem('qf_ab2')||'null')}catch(e){return null}}
function save(o){try{localStorage.setItem('qf_ab2',JSON.stringify(o))}catch(e){}}
var ab=null,forced=false;
if(q&&/^[AB]{2}$/i.test(q)){ab={copy:q[0].toUpperCase(),fmt:q[1].toUpperCase()};forced=true;}
else{ab=load();if(!ab||ab.ver!==VER||(ab.copy!=='A'&&ab.copy!=='B')||(ab.fmt!=='A'&&ab.fmt!=='B')){ab={ver:VER,copy:Math.random()<.5?'A':'B',fmt:Math.random()<.5?'A':'B',ts:Date.now()};save(ab);}}
var SLUG=location.pathname.split('/')[1]||'';
var IS_GUIDE=SLUG==='guide';
var EXAM=IS_GUIDE?('guide:'+(location.pathname.split('/')[2]||'index')):SLUG;
var api={ab:ab,forced:forced,log:[],scan:function(){sched(true)}};window.__qfOffers=api;

/* ---------- analytics ---------- */
var gtagWrapped=false;
function wrapGtag(){
  if(gtagWrapped||typeof window.gtag!=='function')return;
  var og=window.gtag;gtagWrapped=true;
  window.gtag=function(){var a=arguments;
    try{if(a[0]==='event'&&(a[1]==='affiliate_click'||a[1]==='affiliate_impression')&&a[2]&&typeof a[2]==='object'){
      a[2].ab_copy=ab.copy;a[2].ab_fmt=ab.fmt;
      api.log.push({n:a[1],p:JSON.parse(JSON.stringify(a[2]))});
      if(forced)return;}}catch(e){}
    return og.apply(this,a);};
}
function ev(n,p){
  try{p=p||{};p.exam_slug=EXAM;p.ab_copy=ab.copy;p.ab_fmt=ab.fmt;p.transport_type='beacon';
    if(forced){api.log.push({n:n,p:p});return;}
    wrapGtag();
    if(typeof window.gtag==='function'){var og=window.gtag;
      /* call the (possibly wrapped) gtag; wrapper only re-adds the same ab params */
      window.gtag('event',n,p);} else {(window.dataLayer=window.dataLayer||[]).push(['event',n,p]);}
  }catch(e){}
}

/* ---------- helpers ---------- */
function parse(a){try{var u=new URL(a.href);var m=u.pathname.match(/^\/r\/(.+)$/);if(u.hostname!==EP||!m)return null;
  return{offer:decodeURIComponent(m[1]),slot:u.searchParams.get('slot')||'',app:u.searchParams.get('app')||'',v:u.searchParams.get('v')||'A'};}catch(e){return null}}
function suffix(){return '.c'+ab.copy+'.f'+ab.fmt}
function baseV(v){return String(v||'A').replace(/\.c[AB]\.f[AB]$/,'')}
function leaves(a){var out=[],all=a.querySelectorAll('*');
  for(var i=0;i<all.length;i++){var e=all[i];if(e.children.length)continue;var t=(e.textContent||'').trim();if(t)out.push({el:e,t:t});}
  return out;}
function setText(el,t){var n=el.firstChild;if(n&&n.nodeType===3){n.nodeValue=t;}else{el.textContent=t;}}
function rootText(){var r=document.getElementById('root');return r?(r.innerText||''):''}
function score(){var m=rootText().match(/(\d+)\s*\/\s*(\d+)\s*問正解/);if(!m||!+m[2])return null;return Math.round(100*(+m[1])/(+m[2]));}

/* ---------- copy B (facts only come from the already-published placement texts) ---------- */
var ONSC='a8.s00000018694001',LEC='a8.s00000006761001',AFB_CREAL='afb.11647',JTEX='a8.s00000002646013';
function examName(t){var m=String(t||'').match(/^([^のをでにがは：、，（(]{2,20}?)(の|を|で|に|が|は)/);return m?m[1]:'';}
function copyB(offer,slot,o,sc){
  var scoped=/^関連学習/.test(o.title)||/ではありません|別の資格|別の検定/.test(o.desc||'');
  var ex=scoped?'':examName(o.title),low=(slot==='result_bottom'&&sc!==null&&sc<60),high=(slot==='result_bottom'&&sc!==null&&sc>=80),mid=(slot==='result_bottom'&&sc!==null&&!low&&!high);
  var t=o.title,c=null;
  if(offer===ONSC){
    c='月額1,078円〜の講座を見る';
    if(scoped)t='関連学習：動画で基礎知識を広げる（月額1,078円〜・税込）';
    else if(low)t=(ex?ex+'の':'')+'苦手分野を動画で復習。月額1,078円（税込）から';
    else if(mid)t='解説で足りない部分は動画で復習。月額1,078円（税込）から';
    else if(high)t='仕上げの復習に動画講座。月額1,078円（税込）から';
    else t=(ex?ex+'を':'')+'スキマ時間に動画で学べる。月額1,078円（税込）から';
  }else if(offer===LEC||offer===AFB_CREAL){
    c='無料で資料を請求する';
    t=low?'独学に不安なら、'+(ex?ex+'の':'')+'講座を無料資料で比較':(ex?ex+'の':'')+'講座を、無料の資料で比べてみる';
  }else if(offer===JTEX){
    c='教材・受講料をチェック';
    t=low?(ex?ex+'の':'')+'苦手分野を通信講座で補強。コース内容と受講料を確認':(ex?ex+'を':'')+'通信講座で学ぶ。コース内容と受講料を確認';
  }else{c='内容と料金をチェック';}
  return{title:t,cta:c};
}
api.copyB=copyB;
/* ---------- CSS ---------- */
function css(){if(document.getElementById('qf-offers-css'))return;var s=document.createElement('style');s.id='qf-offers-css';
s.textContent='#'+BAR_ID+'{position:absolute;left:0;right:0;z-index:5;box-sizing:border-box;padding:6px 4px 6px 10px;background:#fff;border-top:1px solid #CBD5E1;box-shadow:0 -2px 10px rgba(15,23,42,.12);display:flex;align-items:center;gap:6px;font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif}'+
'#'+BAR_ID+' a.qb-main{flex:1;min-width:0;display:flex;align-items:center;gap:8px;text-decoration:none;color:#1E293B}'+
'#'+BAR_ID+' .qb-l{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}'+
'#'+BAR_ID+' .qb-top{display:flex;align-items:center;gap:6px}'+
'#'+BAR_ID+' .qb-pr{background:#475569;color:#fff;font-size:10px;font-weight:700;padding:1px 5px;border-radius:3px}'+
'#'+BAR_ID+' .qb-t{font-size:12px;font-weight:700;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'+
'#'+BAR_ID+' .qb-c{flex:none;max-width:42%;background:#2563EB;color:#fff;font-size:12px;font-weight:700;line-height:1.3;border-radius:8px;padding:6px 10px;min-height:40px;box-sizing:border-box;display:flex;align-items:center;text-align:center}'+
'#'+BAR_ID+' a.qb-r{font-size:10px;color:#475569;text-decoration:underline}'+
'#'+BAR_ID+' button.qb-x{flex:none;border:0;background:transparent;color:#475569;font-size:20px;line-height:1;width:30px;height:40px;cursor:pointer}'+
'.qf-gcard{margin:20px 0;max-width:560px}.qf-gcard>a.qg-main{display:block;text-decoration:none;color:#1E293B;background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:16px}'+
'.qf-gcard .qg-l{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px}.qf-gcard .qg-pr{background:#475569;color:#fff;font-size:12px;font-weight:700;padding:3px 8px;border-radius:4px}.qf-gcard .qg-h{color:#475569;font-size:12px}'+
'.qf-gcard img{display:block;width:100%;max-width:360px;height:auto;border-radius:8px;margin:8px auto}.qf-gcard .qg-t{font-size:16px;font-weight:700;line-height:1.5;margin-bottom:6px}.qf-gcard .qg-d{font-size:14px;line-height:1.6;color:#475569;margin-bottom:12px}'+
'.qf-gcard .qg-c{display:flex;align-items:center;justify-content:center;min-height:44px;background:#2563EB;color:#fff;font-size:14px;font-weight:700;border-radius:8px;padding:0 12px}.qf-gcard a.qg-r{display:block;text-align:center;font-size:12px;color:#475569;margin-top:6px;text-decoration:underline}';
(document.head||document.documentElement).appendChild(s);}

/* ---------- impression (>=50% visible for 1s, once) ---------- */
var sent={};
function observeView(el,key,getP){
  if(!window.IntersectionObserver||sent[key]||el.__qfo)return;el.__qfo=1;
  var timer=null,vis=false,done=false;
  var io=new IntersectionObserver(function(es){
    var en=es[es.length-1];if(!en)return;vis=en.isIntersecting&&en.intersectionRatio>=0.5;upd();},{threshold:[0,.5,1]});
  function upd(){if(timer){clearTimeout(timer);timer=null;}
    if(done||!vis||document.visibilityState!=='visible')return;
    timer=setTimeout(function(){timer=null;if(done||!vis||document.visibilityState!=='visible'||sent[key])return;
      done=true;sent[key]=1;io.disconnect();document.removeEventListener('visibilitychange',upd);ev('affiliate_impression',getP());},1000);}
  io.observe(el);document.addEventListener('visibilitychange',upd);
}

/* ---------- bar (fmt B) ---------- */
var tabCache=null;
function findTab(){if(tabCache&&document.contains(tabCache)&&Math.abs(tabCache.getBoundingClientRect().bottom-innerHeight)<=2)return tabCache;var r=document.getElementById('root');if(!r)return null;var best=null,els=r.querySelectorAll('*');
  for(var i=0;i<els.length;i++){var e=els[i];var cs=getComputedStyle(e);if(cs.position!=='absolute'&&cs.position!=='fixed')continue;
    var b=e.getBoundingClientRect();if(b.height>=40&&b.height<=110&&b.width>=innerWidth*0.9&&Math.abs(b.bottom-innerHeight)<=2&&e.getAttribute('data-qf-offer')===null){if(!best||b.height<best.getBoundingClientRect().height)best=e;}}
  tabCache=best;return best;}
function place(bar){var tab=findTab();
  if(tab&&tab.parentElement){if(bar.parentNode!==tab.parentElement)tab.parentElement.appendChild(bar);bar.style.position='absolute';bar.style.bottom=Math.round(tab.getBoundingClientRect().height)+'px';}
  else{if(bar.parentNode!==document.body)document.body.appendChild(bar);bar.style.position='fixed';bar.style.bottom='env(safe-area-inset-bottom,0px)';}}
function active(a){return a.getClientRects().length>0&&!a.closest('[aria-hidden="true"]');}
function closed(){try{return sessionStorage.getItem('qf_bar_x')==='1'}catch(e){return false}}
function removeBar(){var b=document.getElementById(BAR_ID);if(b&&b.parentNode)b.parentNode.removeChild(b);}
function showBar(a,info,wrap){
  var cur=document.getElementById(BAR_ID);
  if(cur&&cur.__src===a){place(cur);return;}
  removeBar();
  var bar=document.createElement('div');bar.id=BAR_ID;bar.setAttribute('data-affiliate-layout',LAYOUT_BAR);bar.__src=a;
  var m=document.createElement('a');m.className='qb-main';m.href=a.href;m.target='_blank';m.rel='noopener noreferrer sponsored';
  var lc=document.createElement('span');lc.className='qb-l';var top=document.createElement('span');top.className='qb-top';
  var pr=document.createElement('span');pr.className='qb-pr';pr.textContent='広告 / PR';top.appendChild(pr);
  var t=document.createElement('span');t.className='qb-t';t.textContent=info.title;
  var c=document.createElement('span');c.className='qb-c';c.textContent=info.cta;
  var rep=wrap&&wrap.querySelector('a[href*="/report"]');
  lc.appendChild(top);lc.appendChild(t);m.appendChild(lc);m.appendChild(c);bar.appendChild(m);
  if(rep){var r=document.createElement('a');r.className='qb-r';r.href=rep.href;r.target='_blank';r.rel='noopener noreferrer';r.textContent='報告';top.appendChild(r);}
  var x=document.createElement('button');x.className='qb-x';x.type='button';x.setAttribute('aria-label','閉じる');x.textContent='×';
  x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();try{sessionStorage.setItem('qf_bar_x','1')}catch(_){}removeBar();restore(wrap);});
  bar.appendChild(x);
  place(bar);
  var P=parse(a)||{};
  observeView(bar,'bar|'+P.offer+'|'+P.slot,function(){return{offer_id:P.offer,slot:P.slot,variant:baseV(P.v)+suffix(),layout:LAYOUT_BAR,link_domain:EP};});
}
function collapse(w){if(!w||w.__qfc)return;w.__qfc=1;w.__qfs=w.getAttribute('style')||'';w.style.cssText+=';height:0;overflow:hidden;margin:0;padding:0;visibility:hidden;border:0';}
function restore(w){if(!w||!w.__qfc)return;w.__qfc=0;w.setAttribute('style',w.__qfs||'');}

/* ---------- main scan ---------- */
var seen=new WeakSet();
function infoFor(a,wrap){
  var cont=wrap||a,ls=leaves(cont),rest=[],inA=[];
  var rep=cont.querySelectorAll('a[href*="/report"]');
  for(var i=0;i<ls.length;i++){var t=ls[i].t,skip=false;
    for(var k=0;k<rep.length;k++){if(rep[k].contains(ls[i].el))skip=true;}
    if(skip||/^広告/.test(t)||/外部サイトへ移動します/.test(t))continue;
    ls[i].inA=a.contains(ls[i].el);rest.push(ls[i]);}
  for(var m=0;m<rest.length;m++){if(rest[m].inA)inA.push(rest[m]);}
  var cta=null;
  if(inA.length===1)cta=inA[0];
  else if(inA.length>1&&/→\s*$/.test(inA[inA.length-1].t))cta=inA[inA.length-1];
  var title=null,desc=[];
  for(var j=0;j<rest.length;j++){if(rest[j]===cta)continue;if(!title)title=rest[j];else desc.push(rest[j].t);}
  var arrow=!!(cta&&/→\s*$/.test(cta.t));
  return{titleEl:title&&title.el,ctaEl:cta&&cta.el,title:title?title.t:'',cta:cta?cta.t.replace(/\s*→\s*$/,''):'',arrow:arrow,desc:desc.join(' ')};
}
function process(a){
  var P=parse(a);if(!P)return;
  if(a.closest('#'+BAR_ID))return;
  var guide=!!a.closest('[data-qf-offer]');
  var plain=!!a.closest('details'); /* collapsed <details> course cards (cv20261015*ui pilots): leave text/format untouched, measure only */
  var wrap=a.closest('[data-affiliate-layout]')||a.parentElement;
  var info=a.__qfInfo;
  if(!info){
    info=infoFor(a,wrap);a.__qfInfo=info;
    if(ab.copy==='B'&&info.titleEl&&!plain){
      var nb=copyB(P.offer,P.slot,{title:info.title,desc:info.desc},score());
      if(nb.title&&nb.title!==info.title)setText(info.titleEl,nb.title);
      if(nb.cta&&info.ctaEl){var ct=nb.cta+(/（外部）/.test(info.cta)?'（外部）':'')+(info.arrow?' →':'');setText(info.ctaEl,ct);nb.cta=ct.replace(/\s*→\s*$/,'');}
      info.nTitle=nb.title||info.title;info.nCta=nb.cta||info.cta;
    }else{info.nTitle=info.title;info.nCta=info.cta;}
    a.setAttribute('data-qf-ab',ab.copy+ab.fmt);
  }
  /* the card's own impression (fmt A, or guide) */
  if(guide||plain||ab.fmt==='A'||closed()){
    var layout=(wrap&&wrap.getAttribute('data-affiliate-layout'))||'';
    observeView(a.closest('section')||a,'card|'+P.offer+'|'+P.slot+'|'+(guide?'g':'i'),function(){return{offer_id:P.offer,slot:guide?'guide_inline':P.slot,variant:baseV(P.v)+suffix(),layout:layout,link_domain:EP};});
  }
  if(!guide&&!plain&&ab.fmt==='B'&&!closed()){
    if(active(a)){collapse(wrap);showBar(a,{title:info.nTitle,cta:info.nCta+' →'},wrap);}
  }
}
function scan(){
  var as=document.querySelectorAll('a[href*="'+RURL+'"]'),live=false;
  for(var i=0;i<as.length;i++){var a=as[i];
    if(a.closest('#'+BAR_ID))continue;
    if(!seen.has(a)){seen.add(a);}
    try{process(a);}catch(e){}
    if(active(a))live=true;}
  var bar=document.getElementById(BAR_ID);
  if(bar&&(!document.contains(bar.__src)||!active(bar.__src)))removeBar();
  guides();
}
var tmr=null;function sched(now){if(now){clearTimeout(tmr);tmr=null;scan();return;}if(tmr)return;tmr=setTimeout(function(){tmr=null;try{scan();}catch(e){}},200);}

/* ---------- /guide/ articles ---------- */
var guideBusy={};
function guides(){
  var hs=document.querySelectorAll('[data-qf-offer]');
  for(var i=0;i<hs.length;i++){(function(h){
    if(guideBusy[h.getAttribute('data-app')+h.getAttribute('data-slot')]||h.__qfg)return;h.__qfg=1;
    var app=h.getAttribute('data-app'),slot=h.getAttribute('data-slot')||'review_bottom';
    guideBusy[app+slot]=1;
    fetch('https://'+EP+'/v1/placements/'+encodeURIComponent(app)+'?slot='+encodeURIComponent(slot)+'&noAdmob=1').then(function(r){return r.ok?r.json():null}).then(function(d){
      var p=d&&d.placement;if(!p||!p.clickUrl)return;
      if(ab.fmt==='B'){var h2=document.querySelector('h2');if(h2&&h2.parentNode&&h!==h2)h2.parentNode.insertBefore(h,h2);}
      var w=document.createElement('div');w.className='qf-gcard';w.setAttribute('data-affiliate-layout',LAYOUT_GUIDE);
      var a=document.createElement('a');a.className='qg-main';a.href=p.clickUrl;a.target='_blank';a.rel='noopener noreferrer sponsored';
      var l=document.createElement('div');l.className='qg-l';var b1=document.createElement('span');b1.className='qg-pr';b1.textContent='広告 / PR';var b2=document.createElement('span');b2.className='qg-h';b2.textContent='外部サイトへ移動します';l.appendChild(b1);l.appendChild(b2);a.appendChild(l);
      if(p.imageUrl){var im=document.createElement('img');im.src=p.imageUrl;im.alt='';im.loading='lazy';a.appendChild(im);}
      var t=document.createElement('div');t.className='qg-t';t.textContent=p.title||'';a.appendChild(t);
      if(p.description){var ds=document.createElement('div');ds.className='qg-d';ds.textContent=p.description;a.appendChild(ds);}
      var c=document.createElement('div');c.className='qg-c';c.textContent=(p.cta||'詳しく見る')+' →';a.appendChild(c);
      w.appendChild(a);
      var rp=document.createElement('a');rp.className='qg-r';rp.href='https://'+EP+'/report?app='+encodeURIComponent(app)+'&offer='+encodeURIComponent(p.offerId)+'&slot='+encodeURIComponent(slot);rp.target='_blank';rp.rel='noopener noreferrer';rp.textContent='この広告を報告';w.appendChild(rp);
      h.appendChild(w);sched(true);
    }).catch(function(){});
  })(hs[i]);}
}

/* ---------- click: tag the /r/ link with the arm, and (guide only) send affiliate_click ---------- */
window.addEventListener('click',function(e){
  try{var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var P=parse(a);if(!P)return;
    var u=new URL(a.href);u.searchParams.set('v',baseV(P.v)+suffix());a.href=u.toString();
    if(a.closest('[data-qf-offer]')&&!document.getElementById('qf-ga-events')){
      var wr=a.closest('[data-affiliate-layout]');
      ev('affiliate_click',{offer_id:P.offer,slot:'guide_inline',variant:baseV(P.v)+suffix(),layout:wr?wr.getAttribute('data-affiliate-layout'):'',link_domain:EP});}
  }catch(x){}
},true);

/* ---------- boot ---------- */
function boot(){css();wrapGtag();if(!window.MutationObserver)return;
  new MutationObserver(function(){sched(false)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-hidden']});
  window.addEventListener('resize',function(){sched(false)});sched(true);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
}catch(e){}
})();
