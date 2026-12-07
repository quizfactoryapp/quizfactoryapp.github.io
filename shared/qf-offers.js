/*! qf-offers.js 20261207a — affiliate A/B tests (copy x format x creative) + affiliate_impression for quizfactoryapp.github.io
 *  Standalone on purpose: survives Expo re-exports as long as index.html keeps the <script src="/shared/qf-offers.js"> tag.
 *  - Sticky assignment (localStorage "qf_ab2"): copy A/B (A = existing text, B = benefit/score text),
 *    fmt A/B (A = existing in-flow card, B = compact bar pinned above the tab bar; on /guide/ pages: A = bottom, B = top),
 *    cr B/T (B = official ASP banner where one exists for the slot's program and size, T = text card/bar).
 *  - affiliate_impression (>=50% visible for 1s, once per slot/offer/page load); ab_copy/ab_fmt/ab_creative on affiliate_click.
 *    ab_creative = banner | text | na (na: no official banner of the needed size exists for that program, so both arms see text).
 *  - Banner/own links use the ASP's official code unchanged (href, img, 1x1 pixel), rel contains nofollow, PR label kept on every variant.
 *  - Home slots that the app does not render (ex112cd111, ex269bbf05) get a pinned bar from here (layout qf_bar_inject_20261205).
 *  - Test mode: ?qf_ab=BAB (copy,fmt,creative; creative B|T, default T) forces an arm and sends NO analytics events. ?qf_ab=off disables everything. */
(function(){
if(window.__qfOffers)return;
try{
var EP='openclaw-affiliate.twoapplesaas.workers.dev',RURL=EP+'/r/',VER='20261205a',BAR_ID='qf-offer-bar';
var LAYOUT_BAR='qf_bar_20261205',LAYOUT_GUIDE='qf_guide_card_20261205',LAYOUT_BN='qf_banner_card_20261205',LAYOUT_BNBAR='qf_banner_bar_20261205',LAYOUT_INJ='qf_bar_inject_20261205',LAYOUT_BNGUIDE='qf_banner_guide_20261205';
var q=(location.search.match(/[?&]qf_ab=([^&]*)/)||[])[1];
if(q==='off')return;
function load(){try{return JSON.parse(localStorage.getItem('qf_ab2')||'null')}catch(e){return null}}
function save(o){try{localStorage.setItem('qf_ab2',JSON.stringify(o))}catch(e){}}
function rnd(a,b){return Math.random()<.5?a:b}
var ab=null,forced=false;
if(q&&/^[AB]{2}[BT]?$/i.test(q)){q=q.toUpperCase();ab={copy:q[0],fmt:q[1],cr:q[2]||'T'};forced=true;}
else{ab=load();
  if(!ab||ab.ver!==VER||(ab.copy!=='A'&&ab.copy!=='B')||(ab.fmt!=='A'&&ab.fmt!=='B')){ab={ver:VER,copy:rnd('A','B'),fmt:rnd('A','B'),cr:rnd('B','T'),of:rnd('A','B'),ts:Date.now()};save(ab);}
  else if(ab.cr!=='B'&&ab.cr!=='T'){ab.cr=rnd('B','T');save(ab);}
  if(ab.of!=='A'&&ab.of!=='B'){ab.of=rnd('A','B');save(ab);}}
var SLUG=location.pathname.split('/')[1]||'';
var IS_GUIDE=SLUG==='guide';
var EXAM=IS_GUIDE?('guide:'+(location.pathname.split('/')[2]||'index')):SLUG;
var api={ab:ab,forced:forced,log:[],cr:'na',scan:function(){sched(true)}};window.__qfOffers=api;

/* ---------- official creatives (codes copied verbatim from the ASP dashboards, 2026-12-05) ---------- */
var A8='https://px.a8.net/svt/ejp?a8mat=';
var CR={
'a8.s00000018694001':{
  b300:{h:A8+'4B614I+9A075E+408S+5ZMCH',i:'https://www26.a8.net/svt/bgt?aid=260621874561&wid=001&eno=01&mid=s00000018694001006000&mc=1',p:'https://www17.a8.net/0.gif?a8mat=4B614I+9A075E+408S+5ZMCH',w:300,ht:250,alt:''},
  b320:{h:A8+'4B614I+9A075E+408S+5ZEMP',i:'https://www28.a8.net/svt/bgt?aid=260621874561&wid=001&eno=01&mid=s00000018694001005000&mc=1',p:'https://www17.a8.net/0.gif?a8mat=4B614I+9A075E+408S+5ZEMP',w:320,ht:50,alt:''},
  t:{h:A8+'4B614I+9A075E+408S+5YJRM',p:'https://www17.a8.net/0.gif?a8mat=4B614I+9A075E+408S+5YJRM'}},
'a8.s00000006761001':{
  b300:{h:A8+'4B614I+9DKSS2+1G62+7MK9D',i:'https://www23.a8.net/svt/bgt?aid=260621874567&wid=001&eno=01&mid=s00000006761001281000&mc=1',p:'https://www12.a8.net/0.gif?a8mat=4B614I+9DKSS2+1G62+7MK9D',w:300,ht:250,alt:''},
  t:{h:A8+'4B614I+9DKSS2+1G62+631SY',p:'https://www14.a8.net/0.gif?a8mat=4B614I+9DKSS2+1G62+631SY'}},
'a8.s00000027186001':{
  b300:{h:A8+'4B5Q81+3GFM7M+5TRO+5YZ75',i:'https://www25.a8.net/svt/bgt?aid=260607745209&wid=001&eno=01&mid=s00000027186001003000&mc=1',p:'https://www18.a8.net/0.gif?a8mat=4B5Q81+3GFM7M+5TRO+5YZ75',w:300,ht:250,alt:''},
  t:{h:A8+'4B5Q81+3GFM7M+5TRO+5YJRM',p:'https://www14.a8.net/0.gif?a8mat=4B5Q81+3GFM7M+5TRO+5YJRM'}},
'a8.s00000002646013':{
  b300:{h:A8+'4B614L+5CX82+KF0+25IUOH',i:'https://www25.a8.net/svt/bgt?aid=260621877009&wid=001&eno=01&mid=s00000002646013021000&mc=1',p:'https://www13.a8.net/0.gif?a8mat=4B614L+5CX82+KF0+25IUOH',w:300,ht:250,alt:''},
  t:{h:A8+'4B614L+5CX82+KF0+25H4YA',p:'https://www13.a8.net/0.gif?a8mat=4B614L+5CX82+KF0+25H4YA'}},
'a8.s00000021473001':{ /* official 300x250 (ID061) is a マイナンバー実務検定 banner, not QC: deliberately not used (text only) */
  t:{h:A8+'4B614I+97MGQA+4LOQ+5YJRM',p:'https://www13.a8.net/0.gif?a8mat=4B614I+97MGQA+4LOQ+5YJRM'}},
'afb.11647':{
  b300:{h:'https://t.afi-b.com/visit.php?a=u11647p-I392648l&p=l983656w',i:'https://www.afi-b.com/upload_image/11647-1589091226-3.jpg',p:'https://t.afi-b.com/lead/u11647p/l983656w/I392648l',w:300,ht:250,alt:'クレアール'},
  b320:{h:'https://t.afi-b.com/visit.php?a=u11647p-a392649J&p=l983656w',i:'https://www.afi-b.com/upload_image/11647-1589463626-3.jpg',p:'https://t.afi-b.com/lead/u11647p/l983656w/a392649J',w:320,ht:50,alt:'クレアール'},
  t:{h:'https://t.afi-b.com/visit.php?a=u11647p-g475705n&p=l983656w',p:'https://t.afi-b.com/lead/u11647p/l983656w/g475705n'}},
'afb.13857':{
  b300:{h:'https://t.afi-b.com/visit.php?a=o138570-U458351j&p=l983656w',i:'https://www.afi-b.com/upload_image/13857-1654701507-3.png',p:'https://t.afi-b.com/lead/o138570/l983656w/U458351j',w:300,ht:250,alt:'NO-LIMIT税理士'},
  b320:{h:'https://t.afi-b.com/visit.php?a=o138570-J458347D&p=l983656w',i:'https://www.afi-b.com/upload_image/13857-1663899064-3.png',p:'https://t.afi-b.com/lead/o138570/l983656w/J458347D',w:320,ht:50,alt:'NO-LIMIT税理士'},
  t:{h:'https://t.afi-b.com/visit.php?a=o138570-04579773&p=l983656w',p:'https://t.afi-b.com/lead/o138570/l983656w/04579773'}},
'afb.13856':{
  b300:{h:'https://t.afi-b.com/visit.php?a=U138560-S458360V&p=l983656w',i:'https://www.afi-b.com/upload_image/13856-1657991541-3.png',p:'https://t.afi-b.com/lead/U138560/l983656w/S458360V',w:300,ht:250,alt:'NO-LIMIT公認会計士'},
  b320:{h:'https://t.afi-b.com/visit.php?a=U138560-y4583564&p=l983656w',i:'https://www.afi-b.com/upload_image/13856-1663032180-3.png',p:'https://t.afi-b.com/lead/U138560/l983656w/y4583564',w:320,ht:50,alt:'NO-LIMIT公認会計士'},
  t:{h:'https://t.afi-b.com/visit.php?a=U138560-A457980N&p=l983656w',p:'https://t.afi-b.com/lead/U138560/l983656w/A457980N'}},
'afb.16236':{
  b300:{h:'https://t.afi-b.com/visit.php?a=m16236J-F522649m&p=l983656w',i:'https://www.afi-b.com/upload_image/16236-1763816055-3.png',p:'https://t.afi-b.com/lead/m16236J/l983656w/F522649m',w:300,ht:250,alt:'キャリコン'},
  b320:{h:'https://t.afi-b.com/visit.php?a=m16236J-E522650H&p=l983656w',i:'https://www.afi-b.com/upload_image/16236-1760698356-3.png',p:'https://t.afi-b.com/lead/m16236J/l983656w/E522650H',w:320,ht:50,alt:'キャリコン'},
  t:{h:'https://t.afi-b.com/visit.php?a=m16236J-2522182X&p=l983656w',p:'https://t.afi-b.com/lead/m16236J/l983656w/2522182X'}},
'afb.16508':{
  b300:{h:'https://t.afi-b.com/visit.php?a=X16508G-M529264h&p=l983656w',i:'https://www.afi-b.com/upload_image/16508-1771067287-3.png',p:'https://t.afi-b.com/lead/X16508G/l983656w/M529264h',w:300,ht:250,alt:'AUTHENTECH'},
  b320:{h:'https://t.afi-b.com/visit.php?a=X16508G-G529265E&p=l983656w',i:'https://www.afi-b.com/upload_image/16508-1774163887-3.png',p:'https://t.afi-b.com/lead/X16508G/l983656w/G529265E',w:320,ht:50,alt:'AUTHENTECH'},
  t:{h:'https://t.afi-b.com/visit.php?a=X16508G-Q5291487&p=l983656w',p:'https://t.afi-b.com/lead/X16508G/l983656w/Q5291487'}},
'afb.12150':{
  b300:{h:'https://t.afi-b.com/visit.php?a=t12150m-w400370l&p=l983656w',i:'https://www.afi-b.com/upload_image/12150-1602878110-3.jpg',p:'https://t.afi-b.com/lead/t12150m/l983656w/w400370l',w:300,ht:250,alt:'ロゼッタストーン・ラーニングセンター'},
  b320:{h:'https://t.afi-b.com/visit.php?a=t12150m-4400372r&p=l983656w',i:'https://www.afi-b.com/upload_image/12150-1603623410-3.jpg',p:'https://t.afi-b.com/lead/t12150m/l983656w/4400372r',w:320,ht:50,alt:'ロゼッタストーン・ラーニングセンター'},
  t:{h:'https://t.afi-b.com/visit.php?a=t12150m-U399886V&p=l983656w',p:'https://t.afi-b.com/lead/t12150m/l983656w/U399886V'}},
'afb.15577':{
  b300:{h:'https://t.afi-b.com/visit.php?a=215577p-k506367T&p=l983656w',i:'https://www.afi-b.com/upload_image/15577-1737339620-3.jpg',p:'https://t.afi-b.com/lead/215577p/l983656w/k506367T',w:300,ht:250,alt:'学研のオンライン英会話 初心者でも安心してレッスンできます！'},
  b320:{h:'https://t.afi-b.com/visit.php?a=215577p-a5063687&p=l983656w',i:'https://www.afi-b.com/upload_image/15577-1731373820-3.jpg',p:'https://t.afi-b.com/lead/215577p/l983656w/a5063687',w:320,ht:50,alt:'学研のオンライン英会話 初心者でも安心してレッスンできます！'},
  t:{h:'https://t.afi-b.com/visit.php?a=215577p-7506325v&p=l983656w',p:'https://t.afi-b.com/lead/215577p/l983656w/7506325v'}},
'afb.11023':{
  b300:{h:'https://t.afi-b.com/visit.php?a=P11023w-R371228o&p=l983656w',i:'https://www.afi-b.com/upload_image/11023-1567953480-3.png',p:'https://t.afi-b.com/lead/P11023w/l983656w/R371228o',w:300,ht:250,alt:'オンライン英会話のネイティブキャンプ'},
  b320:{h:'https://t.afi-b.com/visit.php?a=P11023w-A371229c&p=l983656w',i:'https://www.afi-b.com/upload_image/11023-1568353280-3.png',p:'https://t.afi-b.com/lead/P11023w/l983656w/A371229c',w:320,ht:50,alt:'オンライン英会話のネイティブキャンプ'},
  t:{h:'https://t.afi-b.com/visit.php?a=P11023w-c370232e&p=l983656w',p:'https://t.afi-b.com/lead/P11023w/l983656w/c370232e'}},
'moshimo.1438':{
  b468:{h:'//af.moshimo.com/af/c/click?a_id=5960631&p_id=1438&pc_id=2516&pl_id=21588',i:'//image.moshimo.com/af-img/0718/000000021588.jpg',p:'//i.moshimo.com/af/i/impression?a_id=5960631&p_id=1438&pc_id=2516&pl_id=21588',w:468,ht:60,alt:'',moshimo:true},
  b234:{h:'//af.moshimo.com/af/c/click?a_id=5960631&p_id=1438&pc_id=2516&pl_id=21590',i:'//image.moshimo.com/af-img/0718/000000021590.jpg',p:'//i.moshimo.com/af/i/impression?a_id=5960631&p_id=1438&pc_id=2516&pl_id=21590',w:234,ht:60,alt:'',moshimo:true}}
};
function bn(offer,size){var c=CR[offer];return c&&c[size]?c[size]:null}
var PX_STYLE='border:0;position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
function pixel(u){var i=document.createElement('img');i.src=u;i.width=1;i.height=1;i.alt='';i.setAttribute('style',PX_STYLE);return i;}
var REL='nofollow sponsored noopener noreferrer';

/* ---------- analytics ---------- */
var gtagWrapped=false;
function wrapGtag(){
  if(gtagWrapped||typeof window.gtag!=='function')return;
  var og=window.gtag;gtagWrapped=true;
  window.gtag=function(){var a=arguments;
    try{if(a[0]==='event'&&(a[1]==='affiliate_click'||a[1]==='affiliate_impression')&&a[2]&&typeof a[2]==='object'){
      var p=a[2];if(p.ab_copy===undefined)p.ab_copy=ab.copy;if(p.ab_fmt===undefined)p.ab_fmt=ab.fmt;if(p.ab_creative===undefined)p.ab_creative=api.cr||'na';
      api.log.push({n:a[1],p:JSON.parse(JSON.stringify(p))});
      if(forced)return;}}catch(e){}
    return og.apply(this,a);};
}
function ev(n,p){
  try{p=p||{};p.exam_slug=EXAM;if(p.ab_copy===undefined)p.ab_copy=ab.copy;if(p.ab_fmt===undefined)p.ab_fmt=ab.fmt;if(p.ab_creative===undefined)p.ab_creative='na';p.transport_type='beacon';
    if(forced){api.log.push({n:n,p:p});return;}
    wrapGtag();
    if(typeof window.gtag==='function'){window.gtag('event',n,p);}else{(window.dataLayer=window.dataLayer||[]).push(['event',n,p]);}
  }catch(e){}
}

/* ---------- helpers ---------- */
function parse(a){try{var u=new URL(a.href);var m=u.pathname.match(/^\/r\/(.+)$/);if(u.hostname!==EP||!m)return null;
  return{offer:decodeURIComponent(m[1]),slot:u.searchParams.get('slot')||'',app:u.searchParams.get('app')||'',v:u.searchParams.get('v')||'A'};}catch(e){return null}}
function suffix(){return '.c'+ab.copy+'.f'+ab.fmt+'.k'+ab.cr}
function baseV(v){return String(v||'A').replace(/\.c[AB]\.f[A-Z]+(\.k[BT])?$/,'')}
function leaves(a){var out=[],all=a.querySelectorAll('*');
  for(var i=0;i<all.length;i++){var e=all[i];if(e.children.length)continue;var t=(e.textContent||'').trim();if(t)out.push({el:e,t:t});}
  return out;}
function setText(el,t){var n=el.firstChild;if(n&&n.nodeType===3){n.nodeValue=t;}else{el.textContent=t;}}
function rootText(){var r=document.getElementById('root');return r?(r.innerText||''):''}
function score(){var m=rootText().match(/(\d+)\s*\/\s*(\d+)\s*問正解/);if(!m||!+m[2])return null;return Math.round(100*(+m[1])/(+m[2]));}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function ownLink(c,offer,slot,v,fmt,cr,layoutHint){
  var a=el('a');a.href=c.h;a.target='_blank';a.rel=REL;
  if(c.moshimo){a.setAttribute('attributionsrc','');a.setAttribute('referrerpolicy','no-referrer-when-downgrade');}
  a.setAttribute('data-qf-own','1');a.setAttribute('data-offer',offer);a.setAttribute('data-slot',slot);a.setAttribute('data-v',v);a.setAttribute('data-fmt',fmt||'');a.setAttribute('data-cr',cr);return a;}
function bannerImg(c){var im=el('img');im.src=c.i;im.width=c.w;im.height=c.ht;im.alt=c.alt||'';im.setAttribute('style','border:0;display:block;max-width:100%;height:auto;margin:0 auto');return im;}

/* ---------- copy B (facts only come from the already-published placement texts) ---------- */
var ONSC='a8.s00000018694001',LEC='a8.s00000006761001',AFB_CREAL='afb.11647',JTEX='a8.s00000002646013',SMART='a8.s00000021473001';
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

/* ---------- home slots the app itself does not render: pinned bar from here ---------- */
var INJ={
 ex112cd111:{offer:AFB_CREAL,
  A:{title:'関連学習（損保一般とは別の資格）：クレアールのFP講座を無料資料で確認',cta:'FPの無料資料へ（要登録）'},
  B:{title:'次の資格にFPを。無料の資料で講座の内容・料金を比べられます（損保一般とは別の資格）',cta:'無料で資料を請求（要登録）'}},
 ex269bbf05:{offer:SMART,
  A:{title:'関連学習：QC検定3級（4級の次のステップ）の動画講座',cta:'講座内容・料金を確認'},
  B:{title:'4級の次は3級。動画で対策を始める（4級向けではありません）',cta:'3級講座の内容・料金を見る'}},
 zeirishi:{offer:'afb.13857',vkey:'inject20261207',
  A:{title:'税理士・科目合格者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'},
  B:{title:'税理士・科目合格者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'}},
 boki1:{offer:'afb.13856',vkey:'inject20261207',
  A:{title:'公認会計士・経理/財務の経験者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'},
  B:{title:'公認会計士・経理/財務の経験者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'}},
 boki2:{offer:'afb.13856',vkey:'inject20261207',
  A:{title:'公認会計士・経理/財務の経験者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'},
  B:{title:'公認会計士・経理/財務の経験者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'}},
 ex634dee0f:{offer:'afb.13856',vkey:'inject20261207',
  A:{title:'公認会計士・経理/財務の経験者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'},
  B:{title:'公認会計士・経理/財務の経験者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'}},
 ex9d2b89fc:{offer:'afb.13856',vkey:'inject20261207',
  A:{title:'公認会計士・経理/財務の経験者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'},
  B:{title:'公認会計士・経理/財務の経験者向けの転職サービス（NO-LIMIT）／未経験の方は対象外です',cta:'NO-LIMITで転職を確認する'}},
 nikkei:{offer:'afb.16236',vkey:'inject20261207',
  A:{title:'20代・一都三県で転職を考える方向け：転職エージェントを複数紹介（キャリコン／面談完了で成果）',cta:'転職エージェントを確認する'},
  B:{title:'20代・一都三県で転職を考える方向け：転職エージェントを複数紹介（キャリコン／面談完了で成果）',cta:'転職エージェントを確認する'}},
 toeic:{ofA:'afb.16508',ofB:'afb.12150',vkey:'inject20261207',
  ofCopyA:{title:'ビジネス英語を伸ばしたい方向け：英語コーチング（無料カウンセリング）／AUTHENTECH by アルク',cta:'無料カウンセリングに申し込む'},
  ofCopyB:{title:'ビジネス英語を伸ばしたい方向け：英会話レッスン（入会）／ロゼッタストーン・ラーニングセンター',cta:'英会話レッスンを確認する'}},
 eiken:{ofA:'afb.15577',ofB:'afb.11023',vkey:'inject20261207',
  ofCopyA:{title:'英検対策に学研のオンライン英会話Kimini（無料体験・クレジットカード登録が必要）',cta:'無料体験に申し込む'},
  ofCopyB:{title:'オンライン英会話のネイティブキャンプ 7日間無料体験',cta:'7日間無料で試す'}},
 eiken2:{ofA:'afb.15577',ofB:'afb.11023',vkey:'inject20261207',
  ofCopyA:{title:'英検対策に学研のオンライン英会話Kimini（無料体験・クレジットカード登録が必要）',cta:'無料体験に申し込む'},
  ofCopyB:{title:'オンライン英会話のネイティブキャンプ 7日間無料体験',cta:'7日間無料で試す'}},
 eiken3:{ofA:'afb.15577',ofB:'afb.11023',vkey:'inject20261207',
  ofCopyA:{title:'英検対策に学研のオンライン英会話Kimini（無料体験・クレジットカード登録が必要）',cta:'無料体験に申し込む'},
  ofCopyB:{title:'オンライン英会話のネイティブキャンプ 7日間無料体験',cta:'7日間無料で試す'}},
 ex95bb0408:{offer:'moshimo.1438',moshimo:true,vkey:'inject20261207',A:{},B:{}}
};
var GUIDE_INJ={'smart-qc':{offer:SMART,slot:'review_bottom',
  A:{title:'QC検定3級を動画で学ぶ（SMART合格講座）',desc:'全日本情報学習振興協会のQC検定3級対策講座です。講座内容と料金は公式ページで確認できます。',cta:'講座内容・料金を確認'},
  B:{title:'通勤時間や昼休みに、動画でQC検定3級の対策を',desc:'全日本情報学習振興協会のSMART合格講座（QC検定3級対象・約4時間の動画）。内容と料金は公式ページで確認できます。',cta:'3級講座の内容・料金を見る'}},
'nikkei-career':{offer:'afb.16236',slot:'review_bottom',
  A:{title:'20代・一都三県で転職を考える方向け：転職エージェントを複数紹介（キャリコン／面談完了で成果）',desc:'20代の転職相談に特化した無料サービスです。複数の転職エージェントをまとめて紹介します（面談完了で成果）。',cta:'転職エージェントを確認する'},
  B:{title:'20代・一都三県で転職を考える方向け：転職エージェントを複数紹介（キャリコン／面談完了で成果）',desc:'20代の転職相談に特化した無料サービスです。複数の転職エージェントをまとめて紹介します（面談完了で成果）。',cta:'転職エージェントを確認する'}}};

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
'#'+BAR_ID+' .qb-bw{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px}'+
'#'+BAR_ID+' button.qb-x{flex:none;border:0;background:transparent;color:#475569;font-size:20px;line-height:1;width:30px;height:40px;cursor:pointer}'+
'.qf-bn{margin:8px 16px;text-align:center;position:relative}.qf-bn .qn-l{display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:6px}.qf-bn .qn-pr{background:#475569;color:#fff;font-size:12px;font-weight:700;padding:3px 8px;border-radius:4px}.qf-bn .qn-h{color:#475569;font-size:12px}.qf-bn a.qn-r{display:block;font-size:12px;color:#475569;margin-top:6px;text-decoration:underline}'+
'.qf-gcard{margin:20px 0;max-width:560px}.qf-gcard>a.qg-main{display:block;text-decoration:none;color:#1E293B;background:#fff;border:1px solid #CBD5E1;border-radius:12px;padding:16px}'+
'.qf-gcard .qg-l{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:8px}.qf-gcard .qg-pr{background:#475569;color:#fff;font-size:12px;font-weight:700;padding:3px 8px;border-radius:4px}.qf-gcard .qg-h{color:#475569;font-size:12px}'+
'.qf-gcard img.qg-img{display:block;width:100%;max-width:360px;height:auto;border-radius:8px;margin:8px auto}.qf-gcard .qg-t{font-size:16px;font-weight:700;line-height:1.5;margin-bottom:6px}.qf-gcard .qg-d{font-size:14px;line-height:1.6;color:#475569;margin-bottom:12px}'+
'.qf-gcard .qg-c{display:flex;align-items:center;justify-content:center;min-height:44px;background:#2563EB;color:#fff;font-size:14px;font-weight:700;border-radius:8px;padding:0 12px}.qf-gcard a.qg-r{display:block;text-align:center;font-size:12px;color:#475569;margin-top:6px;text-decoration:underline}'+
'.qf-gcard.qg-bn{text-align:center}.qf-gcard.qg-bn .qg-l{justify-content:center}';
(document.head||document.documentElement).appendChild(s);}

/* ---------- impression (>=50% visible for 1s, once) ---------- */
var sent={};
function observeView(elm,key,getP){
  if(!window.IntersectionObserver||sent[key]||elm.__qfo)return;elm.__qfo=1;
  var timer=null,vis=false,done=false;
  var io=new IntersectionObserver(function(es){
    var en=es[es.length-1];if(!en)return;vis=en.isIntersecting&&en.intersectionRatio>=0.5;upd();},{threshold:[0,.5,1]});
  function upd(){if(timer){clearTimeout(timer);timer=null;}
    if(done||!vis||document.visibilityState!=='visible')return;
    timer=setTimeout(function(){timer=null;if(done||!vis||document.visibilityState!=='visible'||sent[key])return;
      done=true;sent[key]=1;io.disconnect();document.removeEventListener('visibilitychange',upd);ev('affiliate_impression',getP());},1000);}
  io.observe(elm);document.addEventListener('visibilitychange',upd);
}

/* ---------- bar ---------- */
var tabCache=null;
function findTab(){if(tabCache&&document.contains(tabCache)&&Math.abs(tabCache.getBoundingClientRect().bottom-innerHeight)<=2)return tabCache;var r=document.getElementById('root');if(!r)return null;var best=null,els=r.querySelectorAll('*');
  for(var i=0;i<els.length;i++){var e=els[i];var cs=getComputedStyle(e);if(cs.position!=='absolute'&&cs.position!=='fixed')continue;
    var b=e.getBoundingClientRect();if(b.height>=40&&b.height<=110&&b.width>=innerWidth*0.9&&Math.abs(b.bottom-innerHeight)<=2){if(!best||b.height<best.getBoundingClientRect().height)best=e;}}
  tabCache=best;return best;}
function place(bar){var tab=findTab();
  if(tab&&tab.parentElement){if(bar.parentNode!==tab.parentElement)tab.parentElement.appendChild(bar);bar.style.position='absolute';bar.style.bottom=Math.round(tab.getBoundingClientRect().height)+'px';}
  else{if(bar.parentNode!==document.body)document.body.appendChild(bar);bar.style.position='fixed';bar.style.bottom='env(safe-area-inset-bottom,0px)';}}
function active(a){return a.getClientRects().length>0&&!a.closest('[aria-hidden="true"]');}
function closed(){try{return sessionStorage.getItem('qf_bar_x')==='1'}catch(e){return false}}
function removeBar(){var b=document.getElementById(BAR_ID);if(b&&b.parentNode)b.parentNode.removeChild(b);}
/* o: {key, src, wrap, offer, slot, v, fmt, layout, eff, title, cta, href(text, if not worker), banner(c320|null), repHref, restoreWrap, px(text pixel url)} */
function showBar(o){
  var cur=document.getElementById(BAR_ID);
  if(cur&&cur.__key===o.key){place(cur);return;}
  removeBar();
  var bar=el('div');bar.id=BAR_ID;bar.__key=o.key;bar.__src=o.src||null;bar.__inj=!!o.inj;
  bar.setAttribute('data-affiliate-layout',o.layout);bar.setAttribute('data-qf-cr',o.eff);
  var main;
  if(o.banner){
    var bw=el('span','qb-bw'),top=el('span','qb-top');top.appendChild(el('span','qb-pr','広告 / PR'));
    if(o.repHref){var r0=el('a','qb-r','報告');r0.href=o.repHref;r0.target='_blank';r0.rel='noopener noreferrer';top.appendChild(r0);}
    bw.appendChild(top);
    var bl=ownLink(o.banner,o.offer,o.slot,o.v,o.fmt,'banner');bl.appendChild(bannerImg(o.banner));bw.appendChild(bl);var mpx=pixel(o.banner.p);if(o.banner.moshimo)mpx.setAttribute('loading','lazy');bw.appendChild(mpx);
    bar.appendChild(bw);
  }else{
    main=el('a','qb-main');main.href=o.href;main.target='_blank';main.rel=REL;
    if(o.own){main.setAttribute('data-qf-own','1');main.setAttribute('data-offer',o.offer);main.setAttribute('data-slot',o.slot);main.setAttribute('data-v',o.v);main.setAttribute('data-fmt',o.fmt||'');main.setAttribute('data-cr',o.eff);}
    var lc=el('span','qb-l'),top2=el('span','qb-top');top2.appendChild(el('span','qb-pr','広告 / PR'));
    if(o.repHref){var r=el('a','qb-r','報告');r.href=o.repHref;r.target='_blank';r.rel='noopener noreferrer';top2.appendChild(r);}
    lc.appendChild(top2);lc.appendChild(el('span','qb-t',o.title));main.appendChild(lc);main.appendChild(el('span','qb-c',o.cta));bar.appendChild(main);
    if(o.px)bar.appendChild(pixel(o.px));
  }
  var x=el('button','qb-x','×');x.type='button';x.setAttribute('aria-label','閉じる');
  x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();try{sessionStorage.setItem('qf_bar_x','1')}catch(_){}removeBar();if(o.restoreWrap)restore(o.restoreWrap);});
  bar.appendChild(x);
  place(bar);
  observeView(bar,'bar|'+o.key,function(){return{offer_id:o.offer,slot:o.slot,variant:baseV(o.v)+suffix(),layout:o.layout,link_domain:o.banner?'ASP':(o.href||'').replace(/^https?:\/\/([^\/]+).*/,'$1'),ab_fmt:o.fmt||undefined,ab_creative:o.eff};});
}
function collapse(w){if(!w||w.__qfc)return;w.__qfc=1;w.__qfs=w.getAttribute('style')||'';w.style.cssText+=';height:0;overflow:hidden;margin:0;padding:0;visibility:hidden;border:0';}
function restore(w){if(!w||!w.__qfc)return;w.__qfc=0;w.setAttribute('style',w.__qfs||'');}

/* ---------- banner card in place of the in-flow text card (fmt A, creative B) ---------- */
function showBannerCard(a,P,wrap,c){
  if(!wrap||wrap.__qfbn&&wrap.__qfbn.parentNode)return;
  collapse(wrap);
  var box=el('div','qf-bn');box.setAttribute('data-affiliate-layout',LAYOUT_BN);box.setAttribute('data-qf-cr','banner');box.__src=wrap;
  var l=el('div','qn-l');l.appendChild(el('span','qn-pr','広告 / PR'));l.appendChild(el('span','qn-h','外部サイトへ移動します'));box.appendChild(l);
  var lk=ownLink(c,P.offer,P.slot,baseV(P.v),ab.fmt,'banner');lk.appendChild(bannerImg(c));box.appendChild(lk);box.appendChild(pixel(c.p));
  var rep=wrap.querySelector('a[href*="/report"]');if(rep){var r=el('a','qn-r','この広告を報告');r.href=rep.href;r.target='_blank';r.rel='noopener noreferrer';box.appendChild(r);}
  wrap.parentNode.insertBefore(box,wrap.nextSibling);wrap.__qfbn=box;
  observeView(box,'bncard|'+P.offer+'|'+P.slot,function(){return{offer_id:P.offer,slot:P.slot,variant:baseV(P.v)+suffix(),layout:LAYOUT_BN,link_domain:'ASP',ab_creative:'banner'};});
}

/* ---------- main scan ---------- */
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
  if(a.closest('#'+BAR_ID)||a.closest('.qf-bn')||a.closest('.qf-gcard'))return;
  var guide=!!a.closest('[data-qf-offer]');
  var plain=!!a.closest('details'); /* collapsed <details> course cards (cv20261015*ui pilots): leave text/format untouched, measure only */
  var wrap=a.closest('[data-affiliate-layout]')||a.parentElement;
  if(plain&&SLUG==='ex8c25abbb'){var d=a.closest('details');if(d&&!d.__qfopen){d.__qfopen=1;d.open=true;}}
  var b300=bn(P.offer,'b300'),b320=bn(P.offer,'b320');
  var info=a.__qfInfo;
  if(!info){
    info=infoFor(a,wrap);a.__qfInfo=info;
    if(ab.copy==='B'&&info.titleEl&&!plain){
      var nb=copyB(P.offer,P.slot,{title:info.title,desc:info.desc},score());
      if(nb.title&&nb.title!==info.title)setText(info.titleEl,nb.title);
      if(nb.cta&&info.ctaEl){var ct=nb.cta+(/（外部）/.test(info.cta)?'（外部）':'')+(info.arrow?' →':'');setText(info.ctaEl,ct);nb.cta=ct.replace(/\s*→\s*$/,'');}
      info.nTitle=nb.title||info.title;info.nCta=nb.cta||info.cta;
    }else{info.nTitle=info.title;info.nCta=info.cta;}
    a.setAttribute('data-qf-ab',ab.copy+ab.fmt+ab.cr);
  }
  if(guide)return;
  var useBar=!plain&&ab.fmt==='B'&&!closed();
  var eff;
  if(useBar)eff=b320?(ab.cr==='B'?'banner':'text'):'na';
  else eff=b300&&!plain?(ab.cr==='B'?'banner':'text'):'na';
  var holder=a.closest('[data-qf-cr]')||wrap;
  if(wrap&&!plain)wrap.setAttribute('data-qf-cr',eff);else a.setAttribute('data-qf-cr',eff);
  if(!a.__qfpx&&!plain&&CR[P.offer]&&CR[P.offer].t&&!(eff==='banner')){a.__qfpx=1;var px=pixel(CR[P.offer].t.p);if(useBar){a.__qfpxel=px;}else if(wrap&&wrap.parentNode){wrap.parentNode.insertBefore(px,wrap.nextSibling);}}
  if(useBar){
    if(active(a)){collapse(wrap);var rep=wrap&&wrap.querySelector('a[href*="/report"]');
      showBar({key:'s|'+P.offer+'|'+P.slot,src:a,wrap:wrap,restoreWrap:wrap,offer:P.offer,slot:P.slot,v:baseV(P.v),fmt:ab.fmt,layout:(eff==='banner'?LAYOUT_BNBAR:LAYOUT_BAR),eff:eff,
        title:info.nTitle,cta:info.nCta+' →',href:a.href,banner:eff==='banner'?b320:null,repHref:rep?rep.href:'',px:a.__qfpxel?CR[P.offer].t.p:''});}
    return;
  }
  /* in-flow card */
  if(!plain&&eff==='banner'&&b300){if(active(a)||true)showBannerCard(a,P,wrap,b300);return;}
  var layout=(wrap&&wrap.getAttribute('data-affiliate-layout'))||'';
  observeView(a.closest('section')||a,'card|'+P.offer+'|'+P.slot+'|i',function(){return{offer_id:P.offer,slot:P.slot,variant:baseV(P.v)+suffix(),layout:layout,link_domain:EP,ab_creative:eff};});
}
function homeActive(){var h=document.querySelector('[data-testid="home-practice"]');return !!(h&&h.getClientRects().length>0&&!h.closest('[aria-hidden="true"]'));}
function inject(){
  /* Sonpo FP is an optional result-page offer; never inject it on home. */
  if(SLUG==='ex112cd111')return;
  /* Keep reviewed exam pages on their selected/optional/suppressed route until offer-specific review. */
  if(/^(zeirishi|boki1|ex634dee0f|ex9d2b89fc|toeic|eiken|eiken2|eiken3|ex95bb0408)$/.test(SLUG))return;
  var cfg=INJ[SLUG];if(!cfg||IS_GUIDE)return;
  var bar=document.getElementById(BAR_ID);
  var slotActive=false,as=document.querySelectorAll('a[href*="'+RURL+'"]');
  for(var i=0;i<as.length;i++){if(!as[i].closest('#'+BAR_ID)&&!as[i].closest('.qf-bn')&&active(as[i]))slotActive=true;}
  var want=homeActive()&&!slotActive&&!closed();
  if(!want){if(bar&&bar.__inj)removeBar();return;}
  var vkey=cfg.vkey||'inject20261205';
  /* moshimo banner-only offer */
  if(cfg.moshimo){
    var mb=innerWidth<=480?CR[cfg.offer].b234:CR[cfg.offer].b468;if(!mb)return;
    showBar({key:'inj|'+cfg.offer,inj:true,offer:cfg.offer,slot:'review_bottom',v:vkey,fmt:'X',layout:LAYOUT_INJ,eff:'na',title:'',cta:'',href:'',banner:mb});return;}
  /* 50/50 offer variant */
  var offerKey=cfg.ofA?(ab.of==='A'?cfg.ofA:cfg.ofB):cfg.offer;
  var t=cfg.ofA?(ab.of==='A'?cfg.ofCopyA:cfg.ofCopyB):cfg[ab.copy];
  var c=CR[offerKey],b320=bn(offerKey,'b320');
  var eff=b320?(ab.cr==='B'?'banner':'text'):'na';
  showBar({key:'inj|'+offerKey,inj:true,offer:offerKey,slot:'review_bottom',v:vkey,fmt:'X',layout:LAYOUT_INJ,eff:eff,
    title:t.title,cta:t.cta+' →',href:c.t.h,own:true,banner:eff==='banner'?b320:null,px:c.t.p});
}
function scan(){
  var as=document.querySelectorAll('a[href*="'+RURL+'"]');
  for(var i=0;i<as.length;i++){var a=as[i];
    if(a.closest('#'+BAR_ID)||a.closest('.qf-bn')||a.closest('.qf-gcard'))continue;
    try{process(a);}catch(e){}}
  var bar=document.getElementById(BAR_ID);
  if(bar&&bar.__src&&(!document.contains(bar.__src)||!active(bar.__src)))removeBar();
  var bs=document.querySelectorAll('.qf-bn');for(var j=0;j<bs.length;j++){if(!document.contains(bs[j].__src))bs[j].parentNode.removeChild(bs[j]);}
  try{inject();}catch(e){}
  if(SLUG==='ex8c25abbb'){var ds=document.querySelectorAll('details');for(var k=0;k<ds.length;k++){var d=ds[k],sm=d.querySelector('summary');if(!d.__qfopen&&sm&&/^\s*広告\s*\/\s*PR/.test(sm.textContent||'')){d.__qfopen=1;d.open=true;}}}
  guides();
}
var tmr=null;function sched(now){if(now){clearTimeout(tmr);tmr=null;scan();return;}if(tmr)return;tmr=setTimeout(function(){tmr=null;try{scan();}catch(e){}},200);}

/* ---------- /guide/ articles ---------- */
var guideBusy={};
function guideCard(h,d){
  /* d: {offer,app,slot,title,desc,cta,textHref,textPx,v,reportHref} ; worker links (textHref is a /r/ url) or own links */
  if(ab.fmt==='B'){var h2=document.querySelector('h2');if(h2&&h2.parentNode&&h!==h2)h2.parentNode.insertBefore(h,h2);}
  var b300=bn(d.offer,'b300'),useBn=ab.cr==='B'&&!!b300,eff=b300?(useBn?'banner':'text'):'na';
  var w=el('div','qf-gcard'+(useBn?' qg-bn':''));w.setAttribute('data-affiliate-layout',useBn?LAYOUT_BNGUIDE:LAYOUT_GUIDE);w.setAttribute('data-qf-cr',eff);
  var l=el('div','qg-l');l.appendChild(el('span','qg-pr','広告 / PR'));l.appendChild(el('span','qg-h','外部サイトへ移動します'));
  if(useBn){
    w.appendChild(l);var bl=ownLink(b300,d.offer,'guide_inline',d.v,ab.fmt,'banner');bl.appendChild(bannerImg(b300));w.appendChild(bl);w.appendChild(pixel(b300.p));
  }else{
    var a=el('a','qg-main');a.href=d.textHref;a.target='_blank';a.rel=REL;
    if(d.own){a.setAttribute('data-qf-own','1');a.setAttribute('data-offer',d.offer);a.setAttribute('data-slot','guide_inline');a.setAttribute('data-v',d.v);a.setAttribute('data-fmt',ab.fmt);a.setAttribute('data-cr',eff);}
    a.appendChild(l);a.appendChild(el('div','qg-t',d.title));if(d.desc)a.appendChild(el('div','qg-d',d.desc));a.appendChild(el('div','qg-c',d.cta+' →'));w.appendChild(a);
    var t=CR[d.offer]&&CR[d.offer].t;if(t)w.appendChild(pixel(t.p));
  }
  if(d.reportHref){var rp=el('a','qg-r','この広告を報告');rp.href=d.reportHref;rp.target='_blank';rp.rel='noopener noreferrer';w.appendChild(rp);}
  h.appendChild(w);
  observeView(w,'g|'+d.offer+'|'+(d.app||''),function(){return{offer_id:d.offer,slot:'guide_inline',variant:baseV(d.v)+suffix(),layout:useBn?LAYOUT_BNGUIDE:LAYOUT_GUIDE,link_domain:(useBn||d.own)?'ASP':EP,ab_creative:eff};});
}
function guides(){
  var hs=document.querySelectorAll('[data-qf-offer]');
  for(var i=0;i<hs.length;i++){(function(h){
    if(h.__qfg)return;h.__qfg=1;
    var inj=h.getAttribute('data-inject');
    if(inj&&GUIDE_INJ[inj]){var g=GUIDE_INJ[inj],t=g[ab.copy];
      guideCard(h,{offer:g.offer,app:'inj:'+inj,title:t.title,desc:t.desc,cta:t.cta,textHref:CR[g.offer].t.h,own:true,v:'guideinj20261205'});sched(true);return;}
    var app=h.getAttribute('data-app'),slot=h.getAttribute('data-slot')||'review_bottom';
    fetch('https://'+EP+'/v1/placements/'+encodeURIComponent(app)+'?slot='+encodeURIComponent(slot)+'&noAdmob=1').then(function(r){return r.ok?r.json():null}).then(function(dd){
      var p=dd&&dd.placement;if(!p||!p.clickUrl)return;
      var P=parse({href:p.clickUrl})||{v:'A'};
      var t={title:p.title||'',desc:p.description||'',cta:p.cta||'詳しく見る'};
      if(ab.copy==='B'){var nb=copyB(p.offerId,'review_bottom',{title:t.title,desc:t.desc},null);if(nb.title)t.title=nb.title;if(nb.cta)t.cta=nb.cta;}
      guideCard(h,{offer:p.offerId,app:app,title:t.title,desc:t.desc,cta:t.cta,textHref:p.clickUrl,own:false,v:P.v,
        reportHref:'https://'+EP+'/report?app='+encodeURIComponent(app)+'&offer='+encodeURIComponent(p.offerId)+'&slot='+encodeURIComponent(slot)});
      sched(true);
    }).catch(function(){});
  })(hs[i]);}
}

/* ---------- click handling ---------- */
window.addEventListener('click',function(e){
  try{var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
    if(a.getAttribute('data-qf-own')){
      var wr=a.closest('[data-affiliate-layout]');
      ev('affiliate_click',{offer_id:a.getAttribute('data-offer'),slot:a.getAttribute('data-slot'),variant:baseV(a.getAttribute('data-v'))+suffix(),layout:wr?wr.getAttribute('data-affiliate-layout'):'',link_domain:a.hostname,ab_creative:a.getAttribute('data-cr')||'na',ab_fmt:a.getAttribute('data-fmt')==='X'?'X':undefined});
      e.stopPropagation();return;}  /* our own tracked link: skip the generic qf-ga-events click so it is not counted twice */
    var P=parse(a);if(!P)return;
    var u=new URL(a.href);u.searchParams.set('v',baseV(P.v)+suffix());a.href=u.toString();
    var cr=a.closest('[data-qf-cr]');api.cr=cr?cr.getAttribute('data-qf-cr'):'na';
    if(a.closest('[data-qf-offer]')&&!document.getElementById('qf-ga-events')){
      var wr2=a.closest('[data-affiliate-layout]');
      ev('affiliate_click',{offer_id:P.offer,slot:'guide_inline',variant:baseV(P.v)+suffix(),layout:wr2?wr2.getAttribute('data-affiliate-layout'):'',link_domain:EP,ab_creative:api.cr});}
  }catch(x){}
},true);

/* ---------- boot ---------- */
function boot(){css();wrapGtag();if(!window.MutationObserver)return;
  new MutationObserver(function(){sched(false)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-hidden']});
  window.addEventListener('resize',function(){sched(false)});sched(true);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
}catch(e){}
})();
