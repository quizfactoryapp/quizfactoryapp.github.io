/*! qf-offers.js 20261209a — affiliate A/B tests (copy x format x creative) + affiliate_impression for quizfactoryapp.github.io
 *  Standalone on purpose: survives Expo re-exports as long as index.html keeps the <script src="/shared/qf-offers.js"> tag.
 *  - Sticky assignment (localStorage "qf_ab2"): copy A/B (A = existing text, B = benefit/score text),
 *    fmt A/B (A = existing in-flow card, B = compact bar pinned above the tab bar; on /guide/ pages: A = bottom, B = top),
 *    cr B/T (B = official ASP banner where one exists for the slot's program and size, T = text card/bar).
 *  - affiliate_impression (>=50% visible for 1s, once per slot/offer/page load); ab_copy/ab_fmt/ab_creative on affiliate_click.
 *    ab_creative = banner | text | na (na: no official banner of the needed size exists for that program, so both arms see text).
 *  - Banner/own links use the ASP's official code unchanged (href, img, 1x1 pixel), rel contains nofollow, PR label kept on every variant.
 *  - Home slots that the app does not render (ex112cd111, ex269bbf05) get a pinned bar from here (layout qf_bar_inject_20261205).
 *  - New slots 20261207b: home_inline (home_card A / bar B), practice_inline (3+ answers), seo_inline (#qf-seo FAQ). result_top disabled (RESULT_TOP_ENABLED=false): SPA exam nav unverifiable via CDP.
 *  - 20261208b: afb.1794 みんなの生命保険アドバイザー (free life-insurance consultation) as 2nd offer on FP pages fp2/fp3 only: seo_mid (#qf-seo, before 出題分野) + result_top 50/50 (ab.of).
 *    Not on 生保/損保 pages (insurance staff excluded by the program). Mobile/narrow = text link 58274; desktop + ab_creative B = 468x60 banner 132388.
 *  - 20261209a: result screen dedupe — result_top now also hides the other same-offer result cards (existing_card/course_card/core_context/home_compact/banner card), previously only layouts containing result|review|bar were hidden, so the same offer showed twice.
 *  - 20261217a: ex112cd111 (sonpo ippan) restored: pinned review_bottom bar (afb.11647 Creal FP, labelled as a different qualification) on home/practice/review/stats + result_top card. nikkei/exfb579fb0/ex3b6a89b6: exam-context copy (still labelled as not exam-specific) and duplicate home card hidden when home_inline / pinned bar shows.
 *  - 20261224a: a8.s00000027809001 キャリカレ (free brochure request form) as 2nd offer on color/color2/color3; copy B keeps the reviewed A copy (generic B CTA would not match a request form).
 *  - 20261226a: a8.s00000019260001 アガルートアカデミー as 2nd offer on gyosei/takken/sharoshi/shihoshoshi/takken2/sokuryou: #qf-seo card before FAQ with PR label, unified introduction and official exam text link.
 *  - Test mode: ?qf_ab=BAB (copy,fmt,creative; creative B|T, default T) forces an arm and sends NO analytics events. ?qf_ab=off disables everything. */
(function(){
if(window.__qfOffers)return;
try{
var EP='openclaw-affiliate.twoapplesaas.workers.dev',RURL=EP+'/r/',VER='20261205a',BAR_ID='qf-offer-bar';
var LAYOUT_BAR='qf_bar_20261205',LAYOUT_GUIDE='qf_guide_card_20261205',LAYOUT_BN='qf_banner_card_20261205',LAYOUT_BNBAR='qf_banner_bar_20261205',LAYOUT_INJ='qf_bar_inject_20261205',LAYOUT_BNGUIDE='qf_banner_guide_20261205';
var LAYOUT_LIFE_SEO='qf_life_seo_20261208',LAYOUT_LIFE_RESULT='qf_life_result_20261208';
var LAYOUT_HOME='qf_home_card_20261207',LAYOUT_RESULT='qf_result_card_20261207',LAYOUT_PRACTICE='qf_practice_card_20261207',LAYOUT_SEO='qf_seo_link_20261207';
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
  b234:{h:'//af.moshimo.com/af/c/click?a_id=5960631&p_id=1438&pc_id=2516&pl_id=21590',i:'//image.moshimo.com/af-img/0718/000000021590.jpg',p:'//i.moshimo.com/af/i/impression?a_id=5960631&p_id=1438&pc_id=2516&pl_id=21590',w:234,ht:60,alt:'',moshimo:true}},
'afb.1794':{ /* みんなの生命保険アドバイザー: text 58274, 468x60 banner 132388 (no 300x250 / 320x50) */
  b468:{h:'https://t.afi-b.com/visit.php?a=H17944-H132388i&p=l983656w',i:'https://www.afi-b.com/upload_image/1794-1310752981-3.jpg',p:'https://t.afi-b.com/lead/H17944/l983656w/H132388i',w:468,ht:60,alt:'生命保険 相談'},
  t:{h:'https://t.afi-b.com/visit.php?a=H17944-x58274Q&p=l983656w',p:'https://t.afi-b.com/lead/H17944/l983656w/x58274Q'}}
};
function bn(offer,size){var c=CR[offer];return c&&c[size]?c[size]:null}

/* ---------- app key table (web slug → Worker app key; default: slug+"-quiz") ---------- */
var APP_KEYS={
  'color':'color3-quiz','qc3':'q3b2ff671f-quiz',
  'denki3':'exam7e74071d-quiz','eiken':'examd70c26e0-quiz','kanji':'exam0f10d972-quiz',
  'jlpt':'exama5e0aa5a-quiz','suken':'exam5a8b4f78-quiz',
  'doboku1':'1f2814b72-quiz','doboku2':'203b733c4-quiz','kenchiku1':'1a786b1fd-quiz','rikutoku':'riku_tokubetsu-quiz'
};
function appKey(s){return APP_KEYS[s]||s+'-quiz';}
/* block certain offers from new inline slots (INJ-managed slots are exempt) */
var HISTAR=['afb.13857','afb.13856'];
function blockedInline(offer){
  if(HISTAR.indexOf(offer)>=0)return true; /* NO-LIMIT: INJ-only */
  if(offer==='afb.16236'&&SLUG==='ex8da6b448')return true; /* キャリコン: forbidden on career-con page */
  return false;
}

/* ---------- guard patterns ---------- */
/* Reviewed pages retain their bundle-owned after-answer, audience-gated or suppressed ad route. */
var REVIEWED_INLINE=/^(ap|boiler2|boki1|care_mgr|chinkan|chusho|color|color2|db_spec|denki1|denki2|denki3|doboku1|eiken|eiken2|eiken3|eisei|energy|es|ex013c228f|ex04d7d43c|ex06510504|ex06ad2c69|ex0930432f|ex09f7fb4a|ex0bb837ae|ex0c9e000b|ex0cde326e|ex106354ec|ex112cd111|ex113578ed|ex15183a20|ex1679190c|ex17d7f19c|ex17ec2b68|ex1d98ba44|ex20029301|ex22586fe5|ex269bbf05|ex275dea14|ex277dc6f9|ex2a055bb5|ex2df676f9|ex36fea161|ex37409a83|ex379b4eef|ex3a46fced|ex3f76784a|ex407893ba|ex4d4605ac|ex522f6f0b|ex52d00663|ex5a2d97b3|ex5aaf7094|ex6025df11|ex626dc4bc|ex634dee0f|ex649237e0|ex67214304|ex67265d3b|ex674b2ab0|ex69f837a8|ex6a470e91|ex6c23adc1|ex6d5e461e|ex6e6d6e31|ex7099d8f7|ex7933cb6c|ex7c42d8ab|ex7c941e56|ex7d0d3d4e|ex81469a69|ex8338970d|ex8795ce8f|ex88c6d123|ex89f6a3f0|ex8c0b0a03|ex8c25abbb|ex8c3fbfa1|ex8da6b448|ex95bb0408|ex971f57c8|ex97baa37f|ex9d2b89fc|exa1f5da38|exa27769fb|exa5db14bd|exa81a0bad|exabb379db|exb378a234|exb4b077e2|exb557b798|exb59bf24e|exb848e3d7|exb9a5cfcc|excfb9b294|exd13cddb0|exd14629c6|exd14f1ad5|exd6a1e5c0|exd862ce57|exdb12582d|exdc94f3df|exe0ed6e8d|exe2723613|exe56e7a22|exef1f30e9|exf2a25fd0|exf3fe7edd|exf457f1b9|exf616e943|exf6473e68|exfe364e21|fe|fudosan|g_test|gaimuin1|hisho2|hoiku|hsk|ict|it_sec|jlpt|kaigo|kangoushi|kanji|kanri|kgy_aoiro_shinkoku|kgy_freelance_keiyaku|kgy_fukugyou_zei|kgy_houjinka_handan|kgy_invoice_seido|kgy_kaigyo_todoke|kgy_kakutei_shinkoku|kgy_shikin_chotatsu|kgy_virtual_office|kiken1|kiken4|kishou|mankan|mos|nw_spec|python3|q2cad2|qc3|rikutoku|sc|seishinhoken|shakaifukushi|sharoshi|shihoshiken|shihoshoshi|shoubou6|sokuryou|suken|takken2|takkyo|toeic|topik|touroku|tsukanshi|unten|web|zeirishi)$/;
var GUARD9=/^(zeirishi|boki1|ex634dee0f|ex9d2b89fc|toeic|eiken|eiken2|eiken3|ex95bb0408)$/;
var LANG_SLUGS=/^(jlpt|topik|hsk)$/;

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
/* strip optional .pX placement-marker then existing copy/fmt/cr suffix */
function baseV(v){return String(v||'A').replace(/(\.p[HPRS])?\.c[AB]\.f[A-Z]+(\.k[BT])?$/,'');}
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
var ONSC='a8.s00000018694001',LEC='a8.s00000006761001',AFB_CREAL='afb.11647',JTEX='a8.s00000002646013',SMART='a8.s00000021473001',CARICARE='a8.s00000027809001';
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
  }else if(offer===CARICARE){/* links straight to the free-brochure form: copy B keeps the reviewed A title and CTA */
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
  ofCopyB:{title:'オンライン英会話のネイティブキャンプ 7日間無料体験',cta:'7日間無料で試す'}}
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
'.qf-gcard.qg-bn{text-align:center}.qf-gcard.qg-bn .qg-l{justify-content:center}'+
/* inline cards (home, practice, result) */
'.qf-ic{margin:8px 12px;border:1px solid #CBD5E1;border-radius:12px;overflow:hidden;background:#fff;font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;box-shadow:0 1px 4px rgba(15,23,42,.08)}'+
'.qf-ic .qic-top{display:flex;justify-content:space-between;align-items:center;padding:7px 12px 0;gap:8px}'+
'.qf-ic .qic-pr{background:#475569;color:#fff;font-size:10px;font-weight:700;padding:1px 5px;border-radius:3px;white-space:nowrap}'+
'.qf-ic a.qic-rp{font-size:10px;color:#9CA3AF;text-decoration:underline}'+
'.qf-ic a.qic-main{display:flex;align-items:center;justify-content:space-between;padding:7px 12px 10px;text-decoration:none;color:#1E293B;gap:8px}'+
'.qf-ic .qic-t{font-size:13px;font-weight:700;line-height:1.4;flex:1;min-width:0}'+
'.qf-ic .qic-c{flex:none;background:#2563EB;color:#fff;font-size:11px;font-weight:700;border-radius:8px;padding:5px 9px;min-height:34px;display:flex;align-items:center;text-align:center;max-width:38%}'+
'.qf-ic .qrc-sc{padding:7px 12px 0;font-size:12px;color:#475569;line-height:1.4}'+
'.qf-ic .qic-bn{display:flex;flex-direction:column;align-items:center;gap:4px;padding:0 12px 10px}'+
/* seo inline */
'.qf-seo-offer{margin:16px 0 24px;padding:12px 16px;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafb;font-size:14px}'+
'.qf-seo-offer .qso-top{display:flex;align-items:center;gap:8px;margin-bottom:6px}'+
'.qf-seo-offer .qso-pr{background:#475569;color:#fff;font-size:10px;font-weight:700;padding:1px 5px;border-radius:3px}'+
'.qf-seo-offer .qso-h{font-size:13px;font-weight:600;color:#374151}'+
'.qf-seo-offer a.qso-main{display:block;color:#2563eb;font-weight:600;line-height:1.6;margin-bottom:4px}'+
'.qf-seo-offer a.qso-r{font-size:11px;color:#9ca3af;text-decoration:underline}'+
'.qf-result-hidden{display:none!important}'+
'.qf-life .qfl-intro{font-size:13px;font-weight:700;line-height:1.5;color:#1E293B;margin:6px 0 2px}'+
'.qf-life a.qfl-t{display:block;color:#2563EB;font-weight:600;line-height:1.6;text-decoration:underline;margin:4px 0 2px}'+
'.qf-life .qfl-bn{display:flex;justify-content:center;margin:8px 0 2px}.qf-life .qfl-bn a{display:block;max-width:468px;width:100%}'+
'.qf-seo-offer.qf-life{padding:12px 16px}.qf-ic.qf-life .qic-top{padding-bottom:0}.qf-ic.qf-life{padding-bottom:10px}.qf-ic.qf-life .qfl-intro,.qf-ic.qf-life a.qfl-t,.qf-ic.qf-life .qfl-bn{margin-left:12px;margin-right:12px}';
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
    var bi=bannerImg(o.banner);
    bi.addEventListener('error',function(){
      if(!bar.parentNode||!bw.parentNode)return;
      if(!o.title){bar.parentNode.removeChild(bar);return;}
      bar.setAttribute('data-qf-cr','text');
      var fb=el('a','qb-main');fb.href=o.href||o.banner.h;fb.target='_blank';fb.rel=REL;
      if(o.own){fb.setAttribute('data-qf-own','1');fb.setAttribute('data-offer',o.offer);fb.setAttribute('data-slot',o.slot);fb.setAttribute('data-v',o.v);fb.setAttribute('data-fmt',o.fmt||'');fb.setAttribute('data-cr','text');}
      else if(o.pm){fb.setAttribute('data-qf-pm',o.pm);}
      var lf=el('span','qb-l'),tf=el('span','qb-top');tf.appendChild(el('span','qb-pr','広告 / PR'));
      if(o.repHref){var rf=el('a','qb-r','報告');rf.href=o.repHref;rf.target='_blank';rf.rel='noopener noreferrer';tf.appendChild(rf);}
      lf.appendChild(tf);lf.appendChild(el('span','qb-t',o.title));fb.appendChild(lf);fb.appendChild(el('span','qb-c',o.cta));
      bar.removeChild(bw);var xb=bar.querySelector('button.qb-x');if(xb)bar.insertBefore(fb,xb);else bar.appendChild(fb);
    });
    var bl=ownLink(o.banner,o.offer,o.slot,o.v,o.fmt,'banner');bl.appendChild(bi);bw.appendChild(bl);
    var mpx=pixel(o.banner.p);if(o.banner.moshimo)mpx.setAttribute('loading','lazy');bw.appendChild(mpx);
    bar.appendChild(bw);
  }else{
    main=el('a','qb-main');main.href=o.href;main.target='_blank';main.rel=REL;
    if(o.own){main.setAttribute('data-qf-own','1');main.setAttribute('data-offer',o.offer);main.setAttribute('data-slot',o.slot);main.setAttribute('data-v',o.v);main.setAttribute('data-fmt',o.fmt||'');main.setAttribute('data-cr',o.eff);}
    else if(o.pm){main.setAttribute('data-qf-pm',o.pm);}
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
  if(a.closest('.qf-ic')||a.closest('.qf-seo-offer')||a.getAttribute('data-qf-pm')!==null)return;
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
    if(active(a)){
      /* don't replace a home_inline bar that's already showing on the home view */
      var hbar=document.getElementById(BAR_ID);
      if(hbar&&/^home\|/.test(hbar.__key||'')&&homeActive()){return;}
      collapse(wrap);var rep=wrap&&wrap.querySelector('a[href*="/report"]');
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
  if(SLUG==='ex112cd111')return; /* Preserve optional bundle-owned FP route. */
  /* 20261217a: ex112cd111 restored as pinned review_bottom bar on app screens (home/practice/review/stats), hidden on the result screen where result_top shows. */
  /* Keep reviewed exam pages on their selected/optional/suppressed route until offer-specific review. */
  if(/^(zeirishi|boki1|ex634dee0f|ex9d2b89fc|toeic|eiken|eiken2|eiken3|ex95bb0408|nikkei|boki2)$/.test(SLUG))return;
  var cfg=INJ[SLUG];if(!cfg||IS_GUIDE)return;
  var bar=document.getElementById(BAR_ID);
  var slotActive=false,as=document.querySelectorAll('a[href*="'+RURL+'"]');
  for(var i=0;i<as.length;i++){var _a=as[i];if(!_a.closest('#'+BAR_ID)&&!_a.closest('.qf-bn')&&!_a.closest('.qf-ic')&&!_a.closest('.qf-seo-offer')&&_a.getAttribute('data-qf-pm')===null&&active(_a))slotActive=true;}
  var want=homeActive()&&!slotActive&&!closed();
  if(SLUG==='ex112cd111'){var onRes=score()!==null&&rootText().indexOf('メニューへ')>=0;want=!!document.querySelector('a[href="/ex112cd111/practice"]')&&!onRes&&!closed();}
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

/* ---------- placement cache (sessionStorage, one entry per appKey+slot per session) ---------- */
var plcQ={}; /* {key: 'pending'|placement|null} */
function getPlacement(app,slot,cb){
  var key=app+'\0'+slot;
  if(key in plcQ){if(plcQ[key]!=='pending')cb(plcQ[key]);else(plcQ[key+'_q']=plcQ[key+'_q']||[]).push(cb);return;}
  var sk='qf_wp:'+key;
  try{var sc=sessionStorage.getItem(sk);if(sc!==null){plcQ[key]=JSON.parse(sc);cb(plcQ[key]);return;}}catch(e){}
  plcQ[key]='pending';plcQ[key+'_q']=[cb];
  fetch('https://'+EP+'/v1/placements/'+encodeURIComponent(app)+'?slot='+encodeURIComponent(slot)+'&noAdmob=1')
    .then(function(r){return r.ok?r.json():null})
    .then(function(dd){
      var p=dd&&dd.placement||null;plcQ[key]=p;
      try{sessionStorage.setItem(sk,JSON.stringify(p));}catch(e){}
      var q=plcQ[key+'_q']||[];for(var i=0;i<q.length;i++)q[i](p);
    }).catch(function(){
      plcQ[key]=null;var q=plcQ[key+'_q']||[];for(var i=0;i<q.length;i++)q[i](null);
    });
}

/* ---------- inline card builder (home_inline and practice_inline) ---------- */
function buildInlineCard(o){
  /* o: {layout, offer, slot, v, eff, title, cta, href, own, b300, b320, repHref, px} */
  var card=el('div','qf-ic');card.setAttribute('data-affiliate-layout',o.layout);card.setAttribute('data-qf-cr',o.eff);
  var top=el('div','qic-top');top.appendChild(el('span','qic-pr','広告 / PR'));
  if(o.repHref){var rp=el('a','qic-rp','この広告を報告');rp.href=o.repHref;rp.target='_blank';rp.rel='noopener noreferrer';top.appendChild(rp);}
  card.appendChild(top);
  if(o.eff==='banner'&&o.b300){
    var bw=el('div','qic-bn');
    var bl=ownLink(o.b300,o.offer,o.slot,o.v,ab.fmt,'banner');bl.appendChild(bannerImg(o.b300));bw.appendChild(bl);bw.appendChild(pixel(o.b300.p));card.appendChild(bw);
  }else{
    var lk=el('a','qic-main');lk.href=o.href;lk.target='_blank';lk.rel=REL;
    if(o.own){lk.setAttribute('data-qf-own','1');lk.setAttribute('data-offer',o.offer);lk.setAttribute('data-slot',o.slot);lk.setAttribute('data-v',o.v);lk.setAttribute('data-fmt',ab.fmt);lk.setAttribute('data-cr',o.eff);}
    else{lk.setAttribute('data-qf-pm',o.pm||'');}
    lk.appendChild(el('span','qic-t',o.title));lk.appendChild(el('span','qic-c',o.cta+' →'));card.appendChild(lk);
    if(o.px)card.appendChild(pixel(o.px));
  }
  return card;
}

/* ---------- 20261217a: exam-context copy for scoped offers + home duplicate removal ---------- */
var SCOPED_COPY={
 nikkei:{m:'関連学習：ビジネス教養',t:'日経TESTで問われる財務・経済の基礎固めに。オンスク.JPの動画講座（日経TEST専用ではありません）',c:'講座一覧・料金を確認'},
 exfb579fb0:{m:'関連学習：保険・お金',t:'保険・年金などお金の基礎を動画で学ぶ。オンスク.JPのFP3級講座（生保専門課程とは別の資格）',c:'FP3級の講座・料金を確認'},
 ex3b6a89b6:{m:'関連学習：保険・お金',t:'保険・年金などお金の基礎を動画で学ぶ。オンスク.JPのFP3級講座（生保一般課程とは別の資格）',c:'FP3級の講座・料金を確認'},
 ex112cd111:{m:'次の資格にFPを',t:'次の資格にFPを。クレアールのFP講座を無料資料で確認（FPは損保一般とは別の資格）',c:'FPの無料資料を取り寄せる'}
};
function scopedCopy(offer,title){var c=SCOPED_COPY[SLUG];if(!c)return null;var t=String(title||'');
  if(t.indexOf(c.m)===0)return c;
  if(SLUG==='ex112cd111'){if(/^(独学に不安なら、)?.*講座を、?無料の資料で比べ/.test(t)||/^独学に不安なら、講座を無料資料で比較/.test(t))return c;return null;}
  if(/^関連学習：動画で基礎知識を広げる/.test(t))return c;
  return null;}
function applyScopedDom(){
  var c=SCOPED_COPY[SLUG];if(!c||IS_GUIDE)return;
  var as=document.querySelectorAll('a[href*="'+RURL+'"]');
  for(var i=0;i<as.length;i++){var a=as[i];
    if(a.closest('#'+BAR_ID)||a.closest('.qf-seo-offer'))continue;
    var info=a.__qfInfo;if(!info||!info.titleEl)continue;
    var ah=a.getAttribute('href')||'';if(ah.indexOf(SLUG==='ex112cd111'?AFB_CREAL:ONSC)<0)continue;
    if(!scopedCopy(null,info.title))continue;
    if((info.titleEl.textContent||'')!==c.t)setText(info.titleEl,c.t);
    info.nTitle=c.t;
  }
  var els=document.querySelectorAll('#'+BAR_ID+' .qb-t, .qf-ic .qic-t, .qf-seo-offer a.qso-main');
  for(var j=0;j<els.length;j++){var e=els[j],tx=e.textContent||'';
    if(scopedCopy(null,tx))e.textContent=c.t;
  }
  var seo=document.querySelectorAll('.qf-seo-offer a.qso-main');
  for(var k=0;k<seo.length;k++){var se=seo[k],st=se.textContent||'';if(scopedCopy(null,st)){var ix=st.lastIndexOf('（');se.textContent=c.t+(ix>0?st.slice(ix):'');}}
}
function dedupeHome(){
  if(!SCOPED_COPY[SLUG]&&SLUG!=='exfb579fb0')return;
  var hi=document.querySelector('.qf-ic[data-affiliate-layout="'+LAYOUT_HOME+'"]');
  var bar=document.getElementById(BAR_ID);
  var barOn=!!(bar&&/^home\|/.test(bar.__key||'')&&active(bar));
  var on=homeActive()&&((hi&&hi.getClientRects().length>0)||barOn);
  var cards=document.querySelectorAll('[data-affiliate-layout="home_compact_20261011b"]');
  for(var i=0;i<cards.length;i++){var w=cards[i];
    if(on){if(!w.__qfd){w.__qfd=1;w.__qfds=w.getAttribute('style')||'';w.style.cssText+=';display:none';}}
    else if(w.__qfd){w.__qfd=0;w.setAttribute('style',w.__qfds||'');}
  }
}

/* ---------- home_inline slot ---------- */
var homeInlineDone=false;
function checkHomeInline(){
  if(REVIEWED_INLINE.test(SLUG))return;
  if(homeInlineDone||IS_GUIDE)return;
  if(GUARD9.test(SLUG)||SLUG==='ex112cd111')return;
  if(INJ[SLUG]&&SLUG!=='nikkei'&&SLUG!=='boki2')return; /* INJ-managed pages have their own bar; don't double-up */
  if(!homeActive())return;
  var needsHomeFix=!!(INJ[SLUG]); /* nikkei/boki2: home_inline replaces INJ; pre-claim worker links */
  if(needsHomeFix){
    /* mark all un-pm'd worker links so process() won't re-create scan bars after home_inline takes over */
    var allWl=document.querySelectorAll('a[href*="'+RURL+'"]');
    for(var j=0;j<allWl.length;j++){var aw=allWl[j];if(!aw.closest('#'+BAR_ID)&&!aw.closest('.qf-bn')&&!aw.closest('.qf-ic')&&!aw.closest('.qf-seo-offer')&&aw.getAttribute('data-qf-pm')===null)aw.setAttribute('data-qf-pm','_hi');}
    var bar=document.getElementById(BAR_ID);if(bar&&active(bar)&&!bar.__src)return;if(bar)removeBar();
  }else{
    /* skip only when an ad "owns" the home context; scan()-sourced bars yield to home_inline */
    var bar=document.getElementById(BAR_ID);
    if(bar&&active(bar)){
      if(!bar.__src)return; /* INJ bar or home_inline bar: don't double-up */
      bar.__src.setAttribute('data-qf-pm','_hi');removeBar();
    }
    var wl=document.querySelectorAll('a[href*="'+RURL+'"]');
    for(var i=0;i<wl.length;i++){var _w=wl[i];if(!_w.closest('#'+BAR_ID)&&!_w.closest('.qf-bn')&&!_w.closest('.qf-ic')&&!_w.closest('.qf-seo-offer')&&_w.getAttribute('data-qf-pm')===null&&active(_w)){if(_w.getBoundingClientRect().top<innerHeight)return;_w.setAttribute('data-qf-pm','_hi');}}
  }
  if(closed())return;
  /* kick off fetch; will re-call via sched once placement arrives */
  var app=appKey(SLUG);
  getPlacement(app,'review_bottom',function(p){
    if(homeInlineDone||!homeActive()||closed())return;
    if(GUARD9.test(SLUG)||SLUG==='ex112cd111')return;
    var offer,title,cta,href,repHref='',own,px=null;
    if(p&&p.clickUrl&&!blockedInline(p.offerId)){
      offer=p.offerId;title=p.title||'';cta=p.cta||'詳しく見る';
      if(ab.copy==='B'){var nb=copyB(offer,'home_inline',{title:title,desc:p.description||''},null);if(nb.title)title=nb.title;if(nb.cta)cta=nb.cta;}
      repHref='https://'+EP+'/report?app='+encodeURIComponent(app)+'&offer='+encodeURIComponent(offer)+'&slot=review_bottom';
      var Pp=parse({href:p.clickUrl});href=p.clickUrl;own=false;
      var vBase=Pp?baseV(Pp.v):'A';
      var v=vBase+'.pH'+suffix();
      /* update href v param before inserting */
      try{var uu=new URL(href);uu.searchParams.set('v',v);href=uu.toString();}catch(e){}
      var b320h=bn(offer,'b320');
      var eff=b320h?(ab.cr==='B'?'banner':'text'):'na';
      homeInlineDone=true;
      if(ab.fmt==='B'){
        showBar({key:'home|'+offer,inj:false,offer:offer,slot:'home_inline',v:v,fmt:ab.fmt,layout:(eff==='banner'?LAYOUT_BNBAR:LAYOUT_BAR),eff:eff,title:title,cta:cta+' →',href:href,own:false,pm:'H',banner:eff==='banner'?b320h:null,repHref:repHref,px:''});
        return;
      }
      var card=buildInlineCard({layout:LAYOUT_HOME,offer:offer,slot:'home_inline',v:v,eff:eff,title:title,cta:cta,href:href,own:false,pm:'H',b300:bn(offer,'b300'),b320:b320h,repHref:repHref,px:''});
      _insertAfterHomeBtn(card,offer,'home_inline',v,eff);
    }else{
      /* fallback: オンスク.JP own link */
      if(LANG_SLUGS.test(SLUG))return;
      offer=ONSC;
      title='関連学習：オンスク.JP（月額1,078円〜・税込）で資格・ビジネス講座を学ぶ／この試験専用の講座ではありません';
      cta='講座一覧・料金をチェック';var c=CR[ONSC];href=c.t.h;px=c.t.p;own=true;
      var vFb='fallback20261207'+'.pH'+suffix();
      var effFb=bn(offer,'b320')?(ab.cr==='B'?'banner':'text'):'na';
      homeInlineDone=true;
      if(ab.fmt==='B'){
        showBar({key:'home|'+offer+'|fb',inj:false,offer:offer,slot:'home_inline',v:vFb,fmt:ab.fmt,layout:LAYOUT_BAR,eff:effFb,title:title,cta:cta+' →',href:href,own:true,banner:null,repHref:'',px:px});
        return;
      }
      var cardFb=buildInlineCard({layout:LAYOUT_HOME,offer:offer,slot:'home_inline',v:vFb,eff:effFb,title:title,cta:cta,href:href,own:true,pm:'',b300:bn(offer,'b300'),b320:bn(offer,'b320'),repHref:'',px:px});
      _insertAfterHomeBtn(cardFb,offer,'home_inline',vFb,effFb);
    }
  });
}
function _insertAfterHomeBtn(card,offer,slot,v,eff){
  var btn=document.querySelector('[data-testid="home-practice"]');if(!btn)return;
  var anchor=btn.closest('[class]')||btn.parentElement;if(!anchor||!anchor.parentNode)return;
  /* don't insert if already there */
  var nx=anchor.nextSibling;if(nx&&nx.classList&&nx.classList.contains('qf-ic'))return;
  anchor.parentNode.insertBefore(card,anchor.nextSibling);
  observeView(card,'home|'+offer,function(){return{offer_id:offer,slot:slot,variant:baseV(v)+suffix(),layout:LAYOUT_HOME,link_domain:v.indexOf(RURL)>=0?EP:'ASP',ab_fmt:ab.fmt,ab_creative:eff};});
}

/* ---------- result_top slot ---------- */
/* ENABLED 20261208a: verified by real play-through (daily challenge -> score screen) on nikkei, boki2, exfb579fb0, ex107b4f14 (mobile+desktop); REVIEWED_INLINE pages (qc3, zeirishi, ex112cd111, ...) stay excluded. */
var RESULT_TOP_ENABLED=true;
var resultTopCard=null,resultHiddenBottom=[],lastResultOn=false;
function checkResultTop(){
  if(REVIEWED_INLINE.test(SLUG))return;
  if(!RESULT_TOP_ENABLED)return;
  var sc=score();
  var rt=rootText();
  var on=sc!==null&&rt.indexOf('メニューへ')>=0;
  if(!on){
    if(lastResultOn){
      /* restore hidden result_bottom cards */
      for(var i=0;i<resultHiddenBottom.length;i++)resultHiddenBottom[i].classList.remove('qf-result-hidden');
      resultHiddenBottom=[];
      if(resultTopCard&&resultTopCard.parentNode){resultTopCard.parentNode.removeChild(resultTopCard);resultTopCard=null;}
      if(lifeResultBox&&lifeResultBox.parentNode){lifeResultBox.parentNode.removeChild(lifeResultBox);}lifeResultBox=null;
      lastResultOn=false;
    }
    return;
  }
  lastResultOn=true;
  if(resultTopCard&&resultTopCard.parentNode)return;

  var app=appKey(SLUG);
  /* try result_bottom first, then review_bottom */
  getPlacement(app,'result_bottom',function(pr){
    var slotUsed='result_bottom';
    if(!pr||!pr.clickUrl){getPlacement(app,'review_bottom',function(p2){_showResultTop(p2,'review_bottom',sc);});return;}
    _showResultTop(pr,slotUsed,sc);
  });
}
function _showResultTop(p,workerSlot,sc){
  if(resultTopCard&&resultTopCard.parentNode)return;
  if(!lastResultOn)return;
  var offer,title,cta,href,repHref='',own,px=null;
  var app=appKey(SLUG);
  var isGuard=GUARD9.test(SLUG);
  if(p&&p.clickUrl&&!blockedInline(p.offerId)){
    offer=p.offerId;title=p.title||'';cta=p.cta||'詳しく見る';
    if(ab.copy==='B'){var nb=copyB(offer,'result_bottom',{title:title,desc:p.description||''},sc);if(nb.title)title=nb.title;if(nb.cta)cta=nb.cta;}
    repHref='https://'+EP+'/report?app='+encodeURIComponent(app)+'&offer='+encodeURIComponent(offer)+'&slot='+encodeURIComponent(workerSlot);
    var Pp=parse({href:p.clickUrl});href=p.clickUrl;own=false;
    try{var uu=new URL(href);uu.searchParams.set('v',(Pp?baseV(Pp.v):'A')+'.pR'+suffix());href=uu.toString();}catch(e){}
  }else{
    if(isGuard)return;
    offer=ONSC;
    title='関連学習：オンスク.JP（月額1,078円〜・税込）で資格・ビジネス講座を学ぶ／この試験専用の講座ではありません';
    cta='講座一覧・料金をチェック';var c=CR[ONSC];href=c.t.h;px=c.t.p;own=true;
  }
  var v=own?'fallback20261207.pR'+suffix():(new URL(href).searchParams.get('v')||'A');
  var b300r=bn(offer,'b300'),b320r=bn(offer,'b320');
  var eff=b300r?(ab.cr==='B'&&!own?'banner':'text'):'na';
  /* score-aware headline */
  var scLine=(sc>=70?'正答率'+sc+'%。本番に向けて仕上げるなら':'正答率'+sc+'%。苦手分野を体系的に学ぶなら');

  var card=el('div','qf-ic');card.setAttribute('data-affiliate-layout',LAYOUT_RESULT);card.setAttribute('data-qf-cr',eff);
  var top=el('div','qic-top');top.appendChild(el('span','qic-pr','広告 / PR'));
  if(repHref){var rp2=el('a','qic-rp','この広告を報告');rp2.href=repHref;rp2.target='_blank';rp2.rel='noopener noreferrer';top.appendChild(rp2);}
  card.appendChild(top);
  card.appendChild(el('div','qrc-sc',scLine));
  if(eff==='banner'&&b300r&&!own){
    var bw2=el('div','qic-bn');
    var bl2=ownLink(b300r,offer,'result_top',v,ab.fmt,'banner');bl2.appendChild(bannerImg(b300r));bw2.appendChild(bl2);bw2.appendChild(pixel(b300r.p));card.appendChild(bw2);
  }else{
    var lk2=el('a','qic-main');lk2.href=href;lk2.target='_blank';lk2.rel=REL;
    if(own){lk2.setAttribute('data-qf-own','1');lk2.setAttribute('data-offer',offer);lk2.setAttribute('data-slot','result_top');lk2.setAttribute('data-v',v);lk2.setAttribute('data-fmt',ab.fmt);lk2.setAttribute('data-cr',eff);}
    else{lk2.setAttribute('data-qf-pm','R');}
    lk2.appendChild(el('span','qic-t',title));lk2.appendChild(el('span','qic-c',cta+' →'));card.appendChild(lk2);
    if(px)card.appendChild(pixel(px));
  }

  /* find score element: element containing "問正解" text */
  var scoreEl=null;
  var root=document.getElementById('root');
  if(root){var all=root.querySelectorAll('*');
    for(var ii=0;ii<all.length;ii++){
      var ee=all[ii];if(ee.children.length===0&&/\d+\s*\/\s*\d+\s*問正解/.test(ee.textContent||'')){scoreEl=ee;break;}
    }
  }
  var anchor2=scoreEl?scoreEl.closest('[class]')||scoreEl.parentElement:null;
  if(!anchor2){
    /* fallback: before "もう一度" if present */
    var retry=root&&root.querySelector('[data-testid="result-retry"]');
    anchor2=retry?(retry.closest('[class]')||retry.parentElement):null;
  }
  if(!anchor2)return;

  /* hide existing result_bottom cards */
  var existingBtm=document.querySelectorAll('[data-affiliate-layout]');
  var replacedLayouts=[];
  for(var jj=0;jj<existingBtm.length;jj++){
    var eb=existingBtm[jj];if(eb===card)continue;
    var lay=eb.getAttribute('data-affiliate-layout')||'';
    if(lay.indexOf('result')>=0||lay.indexOf('review')>=0||lay.indexOf('bar')>=0||/^(existing_card|course_card|core_context|home_compact|qf_home_card|qf_banner_card|qf_practice_card)/.test(lay)){
      eb.classList.add('qf-result-hidden');resultHiddenBottom.push(eb);replacedLayouts.push(lay);
    }
  }

  resultTopCard=card;
  anchor2.parentNode.insertBefore(card,anchor2.nextSibling);
  observeView(card,'result_top|'+offer,function(){return{offer_id:offer,slot:'result_top',variant:baseV(v)+suffix(),layout:LAYOUT_RESULT,link_domain:own?'ASP':EP,ab_creative:eff,score_pct:sc,replaced_layout:replacedLayouts.join(',')};});
  try{lifeResult(card);}catch(e){}
}

/* ---------- practice_inline slot ---------- */
var practiceAnswers=0,lastPracticeNextPresent=false,practiceCard=null;
function checkPracticeInline(){
  if(REVIEWED_INLINE.test(SLUG))return;
  var hp=location.pathname+location.hash;
  var isPractice=hp.indexOf('/practice')>=0;
  if(!isPractice){
    if(practiceAnswers>0){practiceAnswers=0;lastPracticeNextPresent=false;}
    if(practiceCard&&practiceCard.parentNode){practiceCard.parentNode.removeChild(practiceCard);practiceCard=null;}
    return;
  }
  if(GUARD9.test(SLUG)||SLUG==='ex112cd111')return;
  var root=document.getElementById('root');if(!root)return;
  var nextBtn=root.querySelector('[data-testid="quiz-next"]');
  var nextVisible=!!(nextBtn&&nextBtn.getClientRects().length>0&&!nextBtn.closest('[aria-hidden="true"]'));
  if(nextVisible&&!lastPracticeNextPresent)practiceAnswers++;
  lastPracticeNextPresent=nextVisible;

  if(!nextVisible){
    if(practiceCard&&practiceCard.parentNode){practiceCard.parentNode.removeChild(practiceCard);practiceCard=null;}
    return;
  }
  if(practiceAnswers<3)return;
  if(practiceCard&&practiceCard.parentNode)return;

  /* skip if another ad is visible */
  var bar=document.getElementById(BAR_ID);if(bar&&active(bar))return;
  var qaEl=document.querySelector('.qf-question-ad');if(qaEl&&qaEl.getClientRects().length>0)return;

  var app=appKey(SLUG);
  getPlacement(app,'review_bottom',function(p){
    if(!lastPracticeNextPresent||practiceAnswers<3)return;
    if(practiceCard&&practiceCard.parentNode)return;
    var offer,title,cta,href,repHref='',own,px=null;
    if(p&&p.clickUrl&&!blockedInline(p.offerId)){
      offer=p.offerId;title=p.title||'';cta=p.cta||'詳しく見る';
      if(ab.copy==='B'){var nb=copyB(offer,'practice_inline',{title:title,desc:p.description||''},null);if(nb.title)title=nb.title;if(nb.cta)cta=nb.cta;}
      repHref='https://'+EP+'/report?app='+encodeURIComponent(app)+'&offer='+encodeURIComponent(offer)+'&slot=review_bottom';
      var Pp=parse({href:p.clickUrl});href=p.clickUrl;own=false;
      try{var uu=new URL(href);uu.searchParams.set('v',(Pp?baseV(Pp.v):'A')+'.pP'+suffix());href=uu.toString();}catch(e){}
    }else{
      if(LANG_SLUGS.test(SLUG))return;
      offer=ONSC;
      title='関連学習：オンスク.JP（月額1,078円〜・税込）で資格・ビジネス講座を学ぶ／この試験専用の講座ではありません';
      cta='講座一覧・料金をチェック';var c=CR[ONSC];href=c.t.h;px=c.t.p;own=true;
    }
    var v=own?'fallback20261207.pP'+suffix():(new URL(href).searchParams.get('v')||'A');
    var effP=bn(offer,'b320')?(ab.cr==='B'&&!own?'banner':'text'):'na';
    var card=buildInlineCard({layout:LAYOUT_PRACTICE,offer:offer,slot:'practice_inline',v:v,eff:effP,title:title,cta:cta,href:href,own:own,pm:'P',b300:bn(offer,'b300'),b320:bn(offer,'b320'),repHref:repHref,px:px});
    /* insert before quiz-next button */
    var root2=document.getElementById('root');if(!root2)return;
    var nb2=root2.querySelector('[data-testid="quiz-next"]');if(!nb2)return;
    var anchor3=nb2.closest('[class]')||nb2.parentElement;if(!anchor3||!anchor3.parentNode)return;
    practiceCard=card;
    anchor3.parentNode.insertBefore(card,anchor3);
    observeView(card,'practice|'+offer,function(){return{offer_id:offer,slot:'practice_inline',variant:baseV(v)+suffix(),layout:LAYOUT_PRACTICE,link_domain:own?'ASP':EP,ab_creative:effP};});
  });
}

/* ---------- seo_inline slot ---------- */
var seoInlineDone=false;
function checkSeoInline(){
  if(REVIEWED_INLINE.test(SLUG))return;
  if(seoInlineDone||IS_GUIDE)return;
  if(GUARD9.test(SLUG)||SLUG==='ex112cd111')return;
  var seo=document.getElementById('qf-seo');if(!seo)return;
  /* find FAQ h2 */
  var h2s=seo.querySelectorAll('h2');var faqH2=null;
  for(var i=0;i<h2s.length;i++){if(h2s[i].textContent&&h2s[i].textContent.indexOf('よくある質問')>=0){faqH2=h2s[i];break;}}
  if(!faqH2)return;
  seoInlineDone=true; /* mark before async so we don't duplicate the fetch */
  var app=appKey(SLUG);
  getPlacement(app,'review_bottom',function(p){
    if(!p||!p.clickUrl||blockedInline(p.offerId)){seoInlineDone=false;return;} /* no offer / blocked → allow retry */
    var offer=p.offerId;var title=p.title||'';var cta=p.cta||'詳しく見る';
    if(ab.copy==='B'){var nb=copyB(offer,'seo_inline',{title:title,desc:p.description||''},null);if(nb.title)title=nb.title;if(nb.cta)cta=nb.cta;}
    var repHref='https://'+EP+'/report?app='+encodeURIComponent(app)+'&offer='+encodeURIComponent(offer)+'&slot=review_bottom';
    var Pp=parse({href:p.clickUrl});var href=p.clickUrl;
    try{var uu=new URL(href);uu.searchParams.set('v',(Pp?baseV(Pp.v):'A')+'.pS'+suffix());href=uu.toString();}catch(e){}
    var v=new URL(href).searchParams.get('v')||'A';
    var box=el('div','qf-seo-offer');box.setAttribute('data-affiliate-layout',LAYOUT_SEO);box.setAttribute('data-qf-cr','text');
    var hd=el('div','qso-top');hd.appendChild(el('span','qso-pr','広告 / PR'));hd.appendChild(el('span','qso-h','この試験の学習に'));box.appendChild(hd);
    var la=el('a','qso-main',title+'（'+cta+'）');la.href=href;la.target='_blank';la.rel=REL;la.setAttribute('data-qf-pm','S');box.appendChild(la);
    if(repHref){var rs=el('a','qso-r','この広告を報告');rs.href=repHref;rs.target='_blank';rs.rel='noopener noreferrer';box.appendChild(rs);}
    faqH2.parentNode.insertBefore(box,faqH2);
    observeView(box,'seo|'+offer,function(){return{offer_id:offer,slot:'seo_inline',variant:baseV(v)+suffix(),layout:LAYOUT_SEO,link_domain:EP,ab_creative:'text'};});
  });
}

/* ---------- afb.1794 みんなの生命保険アドバイザー on FP pages (20261208b) ---------- */
var LIFE='afb.1794',FP_LIFE=/^(fp2|fp3)$/;
var LIFE_INTRO='FPに生命保険の加入・見直しを無料で相談できるサービス（みんなの生命保険アドバイザー）';
var LIFE_TEXT='生命保険の加入や見直し相談をファイナンシャルプランナーが全国無料で診断！'; /* official text of link 58274 */
var lifeSeoDone=false;
function lifeEff(){var c=CR[LIFE];return (c&&c.b468&&innerWidth>=520&&ab.cr==='B')?'banner':'text';}
function lifeBody(box,slot,v){
  var c=CR[LIFE],eff=lifeEff();box.setAttribute('data-qf-cr',eff);
  box.appendChild(el('div','qfl-intro',LIFE_INTRO));
  if(eff==='banner'){
    var bw=el('div','qfl-bn');var bl=ownLink(c.b468,LIFE,slot,v,ab.fmt,'banner');var bi=bannerImg(c.b468);
    bi.addEventListener('error',function(){ /* banner failed: fall back to the official text link */
      if(!bw.parentNode)return;var fb=ownLink(c.t,LIFE,slot,v,ab.fmt,'text');fb.className='qfl-t';fb.textContent=LIFE_TEXT;
      bw.parentNode.replaceChild(fb,bw);box.setAttribute('data-qf-cr','text');});
    bl.appendChild(bi);bw.appendChild(bl);bw.appendChild(pixel(c.b468.p));box.appendChild(bw);
  }else{
    var a=ownLink(c.t,LIFE,slot,v,ab.fmt,'text','');a.className='qfl-t';a.textContent=LIFE_TEXT;box.appendChild(a);box.appendChild(pixel(c.t.p));
  }
  return eff;
}
function checkLifeSeo(){
  if(lifeSeoDone||IS_GUIDE||!FP_LIFE.test(SLUG))return;
  var seo=document.getElementById('qf-seo');if(!seo)return;
  var h2s=seo.querySelectorAll('h2'),anchor=null;
  for(var i=0;i<h2s.length;i++){if((h2s[i].textContent||'').indexOf('出題分野')>=0){anchor=h2s[i];break;}}
  if(!anchor||!anchor.parentNode)return;
  if(seo.querySelector('.qf-life')){lifeSeoDone=true;return;}
  lifeSeoDone=true;
  var v='life20261208';
  var box=el('div','qf-seo-offer qf-life');box.setAttribute('data-affiliate-layout',LAYOUT_LIFE_SEO);
  var hd=el('div','qso-top');hd.appendChild(el('span','qso-pr','広告 / PR'));box.appendChild(hd);
  var eff=lifeBody(box,SEO_MID,v);
  anchor.parentNode.insertBefore(box,anchor);
  observeView(box,'life|seo_mid|'+LIFE,function(){return{offer_id:LIFE,slot:SEO_MID,variant:v+suffix(),layout:LAYOUT_LIFE_SEO,link_domain:'t.afi-b.com',ab_creative:box.getAttribute('data-qf-cr')||eff};});
}
var SEO_MID='seo_mid',lifeResultBox=null;
function lifeResult(card){
  if(IS_GUIDE||!FP_LIFE.test(SLUG)||ab.of!=='B')return;
  if(!card||!card.parentNode||card.__qflife)return;
  if(lifeResultBox&&lifeResultBox.parentNode)return;
  card.__qflife=1;
  var v='life20261208';
  var box=el('div','qf-ic qf-life');box.setAttribute('data-affiliate-layout',LAYOUT_LIFE_RESULT);
  var top=el('div','qic-top');top.appendChild(el('span','qic-pr','広告 / PR'));box.appendChild(top);
  var eff=lifeBody(box,'result_top',v);
  card.parentNode.insertBefore(box,card.nextSibling);lifeResultBox=box;
  card.classList.add('qf-result-hidden');resultHiddenBottom.push(card);
  observeView(box,'life|result_top|'+LIFE,function(){return{offer_id:LIFE,slot:'result_top',variant:v+suffix(),layout:LAYOUT_LIFE_RESULT,link_domain:'t.afi-b.com',ab_creative:box.getAttribute('data-qf-cr')||eff,score_pct:score()};});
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
  /* new 20261207b slots */
  try{checkHomeInline();}catch(e){}
  try{checkResultTop();}catch(e){}
  try{checkPracticeInline();}catch(e){}
  try{checkSeoInline();}catch(e){}
  try{checkLifeSeo();}catch(e){}
  try{checkAgaroot();}catch(e){}
  try{dedupeHome();}catch(e){}
  try{applyScopedDom();}catch(e){}
  try{books();}catch(e){}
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
    /* preserve placement marker (data-qf-pm) in v parameter */
    var pm=a.getAttribute('data-qf-pm')||'';
    var u=new URL(a.href);u.searchParams.set('v',baseV(P.v)+(pm?'.p'+pm:'')+suffix());a.href=u.toString();
    var cr=a.closest('[data-qf-cr]');api.cr=cr?cr.getAttribute('data-qf-cr'):'na';
    /* data-qf-pm: new inline slots (H=home_inline P=practice_inline R=result_top S=seo_inline) */
    if(pm){
      var PM_SLOT={H:'home_inline',P:'practice_inline',R:'result_top',S:'seo_inline'};
      var pmSlot=PM_SLOT[pm]||('pm_'+pm);
      var wr3=a.closest('[data-affiliate-layout]');
      var pmP={offer_id:P.offer,slot:pmSlot,variant:baseV(P.v)+suffix(),layout:wr3?wr3.getAttribute('data-affiliate-layout'):'',link_domain:EP,ab_creative:api.cr};
      if(pm==='R'){pmP.score_pct=score();}
      ev('affiliate_click',pmP);
      e.stopPropagation();return;}
    if(a.closest('[data-qf-offer]')&&!document.getElementById('qf-ga-events')){
      var wr2=a.closest('[data-affiliate-layout]');
      ev('affiliate_click',{offer_id:P.offer,slot:'guide_inline',variant:baseV(P.v)+suffix(),layout:wr2?wr2.getAttribute('data-affiliate-layout'):'',link_domain:EP,ab_creative:api.cr});}
  }catch(x){}
},true);

/* ---------- 20261226a: a8.s00000019260001 アガルートアカデミー (course purchase 6%) as 2nd offer on 6 exam pages ----------
   gyosei / takken / sharoshi / shihoshoshi / takken2 / sokuryou: official exam-specific text link + 1x1 pixel, unchanged.
   Placed in #qf-seo before the FAQ h2 (after the existing seo_inline offer of the 1st program, so max 2 offers per page).
   Always shows PR label + the unified introduction "アガルートアカデミーは、難関資格試験のオンライン予備校・通信講座です。" + a short
   neutral description (denial rule: listing without a product introduction). No pass-rate figures, no friend-referral mention,
   no material-request wording, none of the regulation NG expressions. Same card for every A/B arm (copy/fmt/creative recorded as assigned).
   Independent of REVIEWED_INLINE / GUARD9 (those only gate the generic inline slots). */
var AGAROOT='a8.s00000019260001',LAYOUT_AG='qf_agaroot_seo_20261226';
var AG_PAGES={
 gyosei:{n:'行政書士',h:A8+'4BIXKP+6RIB76+44M0+609HU',p:'https://www12.a8.net/0.gif?a8mat=4BIXKP+6RIB76+44M0+609HU',t:'フルカラーテキストの行政書士講座'},
 takken:{n:'宅建士',h:A8+'4BIXKP+6RIB76+44M0+61Z82',p:'https://www10.a8.net/0.gif?a8mat=4BIXKP+6RIB76+44M0+61Z82',t:'宅建士講座・ゼロから始めて1年合格！'},
 sharoshi:{n:'社労士',h:A8+'4BIXKP+6RIB76+44M0+60H7M',p:'https://www19.a8.net/0.gif?a8mat=4BIXKP+6RIB76+44M0+60H7M',t:'フルカラーテキストの社労士講座'},
 shihoshoshi:{n:'司法書士',h:A8+'4BIXKP+6RIB76+44M0+61RIA',p:'https://www11.a8.net/0.gif?a8mat=4BIXKP+6RIB76+44M0+61RIA',t:'フルカラーテキストの司法書士講座'},
 takken2:{n:'土地家屋調査士',h:A8+'4BIXKP+6RIB76+44M0+60OXE',p:'https://www16.a8.net/0.gif?a8mat=4BIXKP+6RIB76+44M0+60OXE',t:'フルカラーテキストの調査士講座'},
 sokuryou:{n:'測量士補',h:A8+'4BIXKP+6RIB76+44M0+60WN6',p:'https://www19.a8.net/0.gif?a8mat=4BIXKP+6RIB76+44M0+60WN6',t:'フルカラーテキストの測量士補講座'}};
var AG_INTRO='アガルートアカデミーは、難関資格試験のオンライン予備校・通信講座です。';
var agDone=false,agCssDone=false;
function agCss(){if(agCssDone)return;agCssDone=true;var s=document.createElement('style');s.id='qf-agaroot-css';
 s.textContent='.qf-agaroot .qag-intro{font-size:14px;font-weight:700;line-height:1.6;color:#1E293B;margin:6px 0 4px}'+
  '.qf-agaroot .qag-desc{font-size:13px;line-height:1.7;color:#475569;margin:0 0 8px}'+
  '.qf-agaroot a.qag-t{display:inline-block;color:#2563EB;font-weight:600;line-height:1.6;text-decoration:underline;padding:4px 0}';
 (document.head||document.documentElement).appendChild(s);}
function checkAgaroot(){
 if(agDone||IS_GUIDE)return;
 var d=AG_PAGES[SLUG];if(!d)return;
 var seo=document.getElementById('qf-seo');if(!seo)return;
 if(seo.querySelector('.qf-agaroot')){agDone=true;return;}
 var h2s=seo.querySelectorAll('h2'),faq=null;
 for(var i=0;i<h2s.length;i++){if((h2s[i].textContent||'').indexOf('よくある質問')>=0){faq=h2s[i];break;}}
 if(!faq||!faq.parentNode)return;
 agDone=true;agCss();
 var v='agaroot20261226';
 var box=el('div','qf-seo-offer qf-agaroot');box.setAttribute('data-affiliate-layout',LAYOUT_AG);box.setAttribute('data-qf-cr','text');
 var hd=el('div','qso-top');hd.appendChild(el('span','qso-pr','広告 / PR'));hd.appendChild(el('span','qso-h','外部サイトへ移動します'));box.appendChild(hd);
 box.appendChild(el('p','qag-intro',AG_INTRO));
 var desc=ab.copy==='B'
  ? d.n+'の対策として講座を検討している方は、'+d.n+'向け講座のカリキュラムや受講料を公式サイトで確認できます。スマートフォンやPCから受講できるオンライン講義です。'
  : d.n+'向けの講座もあり、カリキュラムや受講料は公式サイトで確認できます。';
 box.appendChild(el('p','qag-desc',desc));
 var a=ownLink({h:d.h},AGAROOT,'seo_mid',v,ab.fmt,'text');a.className='qag-t';a.textContent=d.t;
 box.appendChild(a);box.appendChild(pixel(d.p));
 faq.parentNode.insertBefore(box,faq);
 observeView(box,'agaroot|seo_mid|'+AGAROOT,function(){return{offer_id:AGAROOT,slot:'seo_mid',variant:v+suffix(),layout:LAYOUT_AG,link_domain:'px.a8.net',ab_creative:'text'};});
}

/* ---------- 20261219b book_link: A8 楽天アフィリエイト (楽天ブックス) textbook links, labelled 広告 / PR ---------- */
var BOOK_TPL='https://rpx.a8.net/svt/ejp?a8mat=4B4178+77L0J6+2HOM+BWGDT&rakuten=y&a8ejpredirect=https%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2Fg00q0724.2bo11c45.g00q0724.2bo12179%2Fa26052818695_4B4178_77L0J6_2HOM_BWGDT%3Fpc%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Fbook%252F{ID}%252F%26m%3Dhttp%253A%252F%252Fm.rakuten.co.jp%252Fbook%252Fi%252F{MID}%252F%26rafcid%3Dwsc_i_is_a9f492a7-8ef9-40e2-ab89-4bc43a1ee283';
function bookHref(b){return BOOK_TPL.replace('{ID}',b.id).replace('{MID}',b.mid);}
var BK_NIKKEI={id:'18514750',mid:'21858410',name:'日経経済知力テスト公式テキスト＆問題集 2026-27年版'},
    BK_SEKAI={id:'18502216',mid:'21846905',name:'世界遺産検定公式過去問題集3・4級【2026年度版】'},
    BK_QC3={id:'18180692',mid:'21563980',name:'CBT対応版 模擬問題で学ぶQC検定3級'},
    BK_COLOR3={id:'16384191',mid:'20066016',name:'色彩検定公式テキスト3級編（2020年改訂版）'},
    BK_COLOR2={id:'16384192',mid:'20066017',name:'色彩検定公式テキスト2級編'},
    BK_SERVICE={id:'15801442',mid:'19501827',name:'サービス接遇検定3級 公式テキスト'};
var BOOKS_APP={nikkei:[BK_NIKKEI],ex8c25abbb:[BK_SEKAI],qc3:[BK_QC3],color:[BK_COLOR3],color3:[BK_COLOR3],color2:[BK_COLOR2],ex107b4f14:[BK_SERVICE]};
var BOOKS_GUIDE={'nikkei-test':[BK_NIKKEI],'qc-kentei':[BK_QC3],'color-kentei':[BK_COLOR3,BK_COLOR2],'sekai-isan-kentei':[BK_SEKAI],'service-sekkyo':[BK_SERVICE]};
var LAYOUT_BOOK='qf_book_link_20261219';
function bookCss(){if(document.getElementById('qf-book-css'))return;var s=document.createElement('style');s.id='qf-book-css';
 s.textContent='.qf-book{margin:10px 0 4px;padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;background:#fffbeb;font-size:12px;line-height:1.5;color:#1e293b}'+
 '.qf-book .qfb-pr{display:inline-block;background:#475569;color:#fff;font-size:10px;font-weight:700;padding:1px 5px;border-radius:3px;margin-right:6px;vertical-align:1px}'+
 '.qf-book a.qfb-a{color:#1d4ed8;font-weight:600;text-decoration:underline}'+
 '.qf-book .qfb-note{display:block;color:#64748b;font-size:11px;margin-top:2px}'+
 '.qf-book.qf-book-guide{margin:12px 0 16px;font-size:14px}';
 (document.head||document.documentElement).appendChild(s);}
function bookBox(list,kind){
 var box=el('div','qf-book'+(kind==='guide'?' qf-book-guide':''));box.setAttribute('data-affiliate-layout',LAYOUT_BOOK);box.setAttribute('data-qf-book',kind);
 box.appendChild(el('span','qfb-pr','広告 / PR'));
 for(var i=0;i<list.length;i++){var b=list[i];if(i)box.appendChild(document.createTextNode(' ／ '));
  var a=el('a','qfb-a',(kind==='guide'?'':'参考書：')+'『'+b.name+'』を楽天ブックスで見る');
  a.href=bookHref(b);a.target='_blank';a.rel='nofollow sponsored noopener noreferrer';
  a.setAttribute('data-qf-own','1');a.setAttribute('data-offer','rakuten_book.'+b.id);a.setAttribute('data-slot','book_link');a.setAttribute('data-v','book20261219');a.setAttribute('data-fmt','X');a.setAttribute('data-cr','text');
  box.appendChild(a);}
 box.appendChild(el('span','qfb-note','楽天ブックスへのリンクです（アフィリエイトリンク）'));
 var ids=list.map(function(b){return 'rakuten_book.'+b.id}).join('+');
 observeView(box,'book|'+kind+'|'+ids+'|'+location.pathname,function(){return{offer_id:ids,slot:'book_link',variant:'book20261219'+suffix(),layout:LAYOUT_BOOK,link_domain:'rpx.a8.net',ab_creative:'text'};});
 return box;}
function bookShown(e){return e.getClientRects().length>0&&!e.closest('[aria-hidden="true"]');}
function bookExplCards(){
 var root=document.getElementById('root');if(!root)return [];
 var nx=root.querySelectorAll('[data-testid="quiz-next"]'),out=[];
 for(var i=0;i<nx.length;i++){var card=nx[i].parentElement;if(!card||!bookShown(nx[i]))continue;
  var kids=card.children,has=false;for(var j=0;j<kids.length;j++){var f=kids[j].firstElementChild;if(f&&(f.textContent||'').trim()==='解説'){has=true;break;}}
  if(has)out.push({card:card,next:nx[i]});}
 return out;}
function books(){
 var list,kind;
 if(IS_GUIDE){list=BOOKS_GUIDE[location.pathname.split('/')[2]||''];kind='guide';}else{list=BOOKS_APP[SLUG];kind='expl';}
 if(!list)return;
 bookCss();
 if(kind==='guide'){
  var slot=document.querySelector('.qf-books-slot');
  if(slot&&!slot.querySelector('.qf-book'))slot.appendChild(bookBox(list,'guide'));
  return;}
 var cards=bookExplCards();
 var all=document.querySelectorAll('.qf-book[data-qf-book="expl"]');
 for(var k=0;k<all.length;k++){var keep=false;for(var c=0;c<cards.length;c++){if(all[k].parentNode===cards[c].card)keep=true;}if(!keep&&all[k].parentNode)all[k].parentNode.removeChild(all[k]);}
 if(!cards.length)return;
 var t=cards[0];
 if(!t.card.querySelector('.qf-book[data-qf-book="expl"]'))t.card.insertBefore(bookBox(list,'expl'),t.next);
}

/* ---------- boot ---------- */

function boot(){css();wrapGtag();if(!window.MutationObserver)return;
  new MutationObserver(function(){sched(false)}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-hidden']});
  window.addEventListener('resize',function(){sched(false)});sched(true);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
}catch(e){}
})();

/* ---- 20261225: restore quiz_start / quiz_progress (lost on 187 exam pages when seo regen b56a5f3a, 12/15, replaced the inline #qf-ga-events tracker) ----
   Same detection, event names and parameters as the pre-12/15 inline tracker.
   Never sends quiz_complete / result_view (the inline tracker still sends those).
   Does nothing when the page's inline tracker already sends quiz_start (old tracker present or restored by a regeneration).
   Independent of the affiliate logic above (runs even with ?qf_ab=off). */
(function(){
try{
if(window.__qfQuizSP)return;window.__qfQuizSP=1;
var slug=(location.pathname.split("/")[1]||"");
function ev(n,p){try{if(typeof gtag==="function"){p=p||{};p.exam_slug=slug;gtag("event",n,p);}}catch(e){}}
function oldTrackerPresent(){
  var ss=document.getElementsByTagName("script");
  for(var i=0;i<ss.length;i++){var s=ss[i];if(s.src)continue;var t=s.textContent||"";
    if(t.indexOf("quiz_start")>=0&&(s.id==="qf-ga-events"||t.indexOf("quiz-next")>=0))return true;}
  return false;
}
var quizStarted=false,answerCount=0,progressFired={},MILESTONES=[5,10,20,50],resultShown=false,lastNextBtnPresent=false;
function getMode(){var h=location.hash||"";
  if(h.indexOf("/practice")>=0)return"practice";
  if(h.indexOf("/exam")>=0)return"exam";
  if(h.indexOf("/review")>=0)return"review";
  return"practice";}
function checkAnswered(){
  var r=document.getElementById("root");if(!r)return;
  var nextBtnPresent=!!r.querySelector("[data-testid='quiz-next']");
  if(nextBtnPresent&&!lastNextBtnPresent){
    answerCount++;
    if(!quizStarted){quizStarted=true;ev("quiz_start",{mode:getMode()});}
    MILESTONES.forEach(function(m){if(answerCount>=m&&!progressFired[m]){progressFired[m]=true;ev("quiz_progress",{answers:m,mode:getMode()});}});
  }
  lastNextBtnPresent=nextBtnPresent;
}
/* Only tracks the result screen to reset the counters for the next round, exactly as the old tracker did. Sends nothing here. */
function checkResult(){
  var r=document.getElementById("root");if(!r)return;
  var t=r.innerText||"";
  var on=t.indexOf("問正解")>=0&&t.indexOf("正答率")>=0&&t.indexOf("メニューへ")>=0;
  if(on&&!resultShown){resultShown=true;}
  else if(!on&&resultShown){resultShown=false;quizStarted=false;answerCount=0;progressFired={};lastNextBtnPresent=false;}
}
var tm=null;
function sch(){if(tm)return;tm=setTimeout(function(){tm=null;checkAnswered();checkResult();},250);}
function start(){
  if(oldTrackerPresent())return;
  var r=document.getElementById("root");
  if(!r||!window.MutationObserver)return;
  new MutationObserver(sch).observe(r,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
}catch(e){}
})();
