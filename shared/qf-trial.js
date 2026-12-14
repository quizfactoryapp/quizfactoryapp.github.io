/* Web お試し版: 練習モードでお試し問題を解き終えたらアプリ版へ案内する。
   各試験の index.html が data-ios / data-android / data-total / data-trial 付きで読み込む。
   練習画面のバンドルが最後の問題の後に window.__qfTrialEnd() を呼ぶ。 */
(function () {
  var me = document.currentScript;
  if (!me) return;
  var ios = me.getAttribute("data-ios") || "";
  var android = me.getAttribute("data-android") || "";
  var total = me.getAttribute("data-total") || "";
  var trial = me.getAttribute("data-trial") || "";
  var isAndroid = /Android/i.test(navigator.userAgent);
  var stores = [];
  if (ios) stores.push({ name: "App Store", url: ios, bg: "#000" });
  if (android) stores.push({ name: "Google Play", url: android, bg: "#01875f" });
  if (isAndroid) stores.reverse();
  if (!stores.length) return;

  function track(name) {
    try { if (window.gtag) window.gtag("event", name, { page_path: location.pathname }); } catch (e) {}
  }
  function open(url) {
    track("qf_store_click");
    window.open(url, "_blank", "noopener");
  }

  window.__qfTrialEnd = function () {
    if (document.getElementById("qf-trial-end")) return;
    track("qf_trial_end");
    var o = document.createElement("div");
    o.id = "qf-trial-end";
    o.setAttribute("role", "dialog");
    o.setAttribute("aria-modal", "true");
    o.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:20px;font-family:-apple-system,BlinkMacSystemFont,'Hiragino Sans','Noto Sans JP',sans-serif";
    var c = document.createElement("div");
    c.style.cssText = "background:#fff;border-radius:18px;max-width:380px;width:100%;padding:28px 22px 18px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.25)";
    c.innerHTML =
      '<div style="font-size:44px;line-height:1">📱</div>' +
      '<div style="font-size:20px;font-weight:800;color:#1E293B;margin-top:10px">お試し問題はここまでです</div>' +
      '<div style="font-size:14px;color:#64748B;margin-top:8px;line-height:1.6">Web版の' + trial + '問をすべて解きました。<br>アプリ版なら全' + total + '問を、オフラインでも学習できます。</div>';
    var row = document.createElement("div");
    row.style.cssText = "display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap";
    stores.forEach(function (s) {
      var b = document.createElement("a");
      b.href = s.url;
      b.target = "_blank";
      b.rel = "noopener";
      b.textContent = s.name;
      b.style.cssText = "background:" + s.bg + ";color:#fff;font-weight:700;font-size:15px;padding:12px 20px;border-radius:12px;text-decoration:none";
      b.addEventListener("click", function () { track("qf_store_click"); });
      row.appendChild(b);
    });
    c.appendChild(row);
    var again = document.createElement("button");
    again.type = "button";
    again.textContent = "お試し問題をもう一度解く";
    again.style.cssText = "margin-top:14px;background:none;border:0;color:#64748B;font-size:14px;text-decoration:underline;cursor:pointer;padding:8px";
    again.addEventListener("click", function () { o.remove(); });
    c.appendChild(again);
    o.appendChild(c);
    document.body.appendChild(o);
  };

  // 模擬試験メニューの「アプリ版で全問題を学習 →」を押せるようにする
  document.addEventListener("click", function (e) {
    var el = e.target;
    for (var i = 0; el && i < 4; i++, el = el.parentElement) {
      if (el.textContent && el.textContent.replace(/\s/g, "") === "📱アプリ版で全問題を学習→") {
        open(stores[0].url);
        return;
      }
    }
  }, true);
})();
