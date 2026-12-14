/* AI検索・AIチャットからの流入を GA4 の ai_referral イベントとして記録する(セッションごとに1回)。
   参照元(document.referrer)と utm_source の両方を見る。ChatGPT はリンクに utm_source=chatgpt.com を付ける。 */
(function () {
  var AI = [
    ["chatgpt.com", "chatgpt"], ["chat.openai.com", "chatgpt"], ["openai.com", "chatgpt"],
    ["perplexity.ai", "perplexity"], ["gemini.google.com", "gemini"], ["bard.google.com", "gemini"],
    ["copilot.microsoft.com", "copilot"], ["copilot.cloud.microsoft", "copilot"], ["claude.ai", "claude"],
    ["chat.deepseek.com", "deepseek"], ["grok.com", "grok"], ["you.com", "you"], ["phind.com", "phind"],
    ["poe.com", "poe"], ["felo.ai", "felo"], ["genspark.ai", "genspark"], ["meta.ai", "meta_ai"]
  ];
  function match(v) {
    v = (v || "").toLowerCase();
    for (var i = 0; i < AI.length; i++) {
      var d = AI[i][0];
      if (v === d || v.slice(-(d.length + 1)) === "." + d || v.indexOf(d) === 0) return AI[i][1];
    }
    return "";
  }
  try {
    if (sessionStorage.getItem("qf_ai_ref")) return;
    var host = "";
    try { host = document.referrer ? new URL(document.referrer).hostname : ""; } catch (e) {}
    var utm = new URLSearchParams(location.search).get("utm_source") || "";
    var src = match(host) || match(utm);
    if (!src) return;
    sessionStorage.setItem("qf_ai_ref", src);
    var send = function () {
      if (typeof gtag === "function") {
        gtag("event", "ai_referral", { ai_source: src, ai_referrer: host || utm, landing_page: location.pathname });
      }
    };
    if (document.readyState === "complete") send(); else window.addEventListener("load", send);
  } catch (e) {}
})();
