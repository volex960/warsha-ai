/* ورشة AI — شريط آخر الأخبار: عدّل هذه القائمة فقط ويتحدث الشريط في كل الصفحات */
(function () {
  var items = [
    { text: "يوتيوب يختبر «Ask YouTube» المدعومة بـGemini — ماذا تعني لصانع المحتوى العربي؟", url: "articles/youtube-ask-youtube-gemini.html", tag: "خبر" },
    { text: "دليل عملي: كيف تبني قناة يوتيوب كاملة بالذكاء الاصطناعي من الفكرة إلى أول ١٠٠٠ مشترك", url: "articles/youtube-channel-ai-playbook.html", tag: "شرح" },
    { text: "الربح من الذكاء الاصطناعي في مصر بدون بطاقة ائتمانية: ٦ مسارات حقيقية", url: "articles/ai-income-egypt-no-credit-card.html", tag: "دخل" },
    { text: "توليد فيديو عربي بالذكاء الاصطناعي: ما الذي يعمل فعلًا من مصر", url: "articles/arabic-ai-video-tools-tested.html", tag: "أدوات" },
    { text: "لماذا تفشل البرومبتات المترجمة؟ وكيف تكتب برومبت بالعربية يعطي نتائج احترافية", url: "articles/arabic-prompts-that-work.html", tag: "شرح" }
  ];

  // روابط نسبية لجذر الموقع حسب عمق الصفحة
  var depth = (location.pathname.match(/\//g) || []).length;
  var prefix = depth >= 3 ? "../".repeat(depth - 2) : "";
  if (location.pathname.indexOf("/warsha-ai/") === 0) {
    var sub = location.pathname.replace("/warsha-ai/", "");
    var slashes = (sub.match(/\//g) || []).length;
    prefix = slashes >= 1 ? "../".repeat(slashes) : "";
  }

  var host = document.getElementById("newsTicker");
  if (!host) return;

  var track = document.createElement("div");
  track.className = "ticker-track";
  var build = function () {
    var html = "";
    items.forEach(function (it) {
      html += '<a class="ticker-item" href="' + prefix + it.url + '"><span class="ticker-tag">' + it.tag + '</span>' + it.text + "</a>";
    });
    return html;
  };
  var content = build();
  track.innerHTML = '<div class="ticker-half">' + content + '</div><div class="ticker-half" aria-hidden="true">' + content + "</div>";
  host.innerHTML = '<span class="ticker-label">آخر الأخبار</span>';
  host.appendChild(track);

  // إيقاف عند التمرير فوقه
  host.addEventListener("mouseenter", function () { track.style.animationPlayState = "paused"; });
  host.addEventListener("mouseleave", function () { track.style.animationPlayState = "running"; });
})();
