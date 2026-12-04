/* 24x7 News Time — "सरकारी योजना अपडेट" box, data from SAKAAR (sakaarindia.org).
   Data: https://sakaarindia.org/data/yojana-updates.json (updated daily by n8n). Shown on home page only. */
(function () {
  var SRC = "https://sakaarindia.org/data/yojana-updates.json";
  var MORE = "https://sakaarindia.org/hi/updates.html?utm_source=24x7newstime&utm_medium=yojana_box";
  var CAMP = "https://sakaarindia.org/hi/contact.html?utm_source=24x7newstime&utm_medium=yojana_box";
  var box = null, data = null;

  var css = [
    ".sy-box{box-sizing:border-box;max-width:100%;margin:18px 0 8px;border:1px solid #e6d3a7;border-top:4px solid #b8862f;border-radius:8px;background:#fffbf2;padding:16px 18px;font-family:var(--body,system-ui,sans-serif);color:#2a1a14}",
    ".sy-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 14px;margin-bottom:10px}",
    ".sy-head h2{font-family:var(--head,inherit);font-size:22px;line-height:1.25;margin:0;color:#6b1724}",
    ".sy-head small{font-size:13px;color:#7a6550}",
    ".sy-head small a{color:#6b1724;font-weight:700}",
    ".sy-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}",
    ".sy-list li{background:#fff;border:1px solid #efe2c4;border-radius:6px;padding:10px 12px}",
    ".sy-list b{display:block;font-size:16px;line-height:1.35;color:#2a1a14}",
    ".sy-list span{display:block;margin-top:4px;font-size:14px;line-height:1.45;color:#5a4a3c}",
    ".sy-list em{display:inline-block;margin-top:6px;font-style:normal;font-size:12px;font-weight:700;color:#6b1724;background:#f6ead0;border-radius:999px;padding:2px 8px}",
    ".sy-list a.sy-src{margin-left:8px;font-size:12px;color:#7a6550}",
    ".sy-foot{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px;font-size:13.5px;color:#5a4a3c}",
    ".sy-foot a.sy-btn{background:linear-gradient(#f3d48a,#c9953f);color:#3b0c13;font-weight:700;text-decoration:none;border-radius:6px;padding:8px 14px}",
    "html.dark .sy-box,body.dark .sy-box{background:#1f1814;border-color:#5a4426;color:#f1e6d6}",
    "html.dark .sy-list li,body.dark .sy-list li{background:#2a211b;border-color:#4a3a28}",
    "html.dark .sy-list b,body.dark .sy-list b{color:#f6ead0}html.dark .sy-list span,body.dark .sy-list span{color:#d9c8b0}",
    "@media (max-width:700px){.sy-list{grid-template-columns:1fr}.sy-head h2{font-size:19px}}"
  ].join("\n");

  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  function isHome() { var h = location.hash || ""; return h === "" || h === "#" || h === "#/"; }

  function build() {
    var items = (data && data.items || []).filter(function (i) { return i && i.hi && i.hi.t; }).slice(0, 4);
    if (!items.length) return null;
    var outer = el("div", "wrap sy-outer"); var b = el("section", "sy-box"); outer.appendChild(b);
    b.setAttribute("aria-label", "सरकारी योजना अपडेट");
    var h = el("div", "sy-head");
    h.appendChild(el("h2", null, "सरकारी योजना अपडेट"));
    var sm = el("small", null, "सौजन्य: ");
    var a = el("a", null, "SAKAAR"); a.href = MORE; a.target = "_blank"; a.rel = "noopener";
    sm.appendChild(a); sm.appendChild(document.createTextNode(" · धारा 8 लाभ-निरपेक्ष संस्था"));
    h.appendChild(sm); b.appendChild(h);
    var ul = el("ul", "sy-list");
    items.forEach(function (i) {
      var li = el("li");
      li.appendChild(el("b", null, i.hi.t));
      if (i.hi.w) li.appendChild(el("span", null, i.hi.w));
      var meta = el("em", null, (i.level || "") + (i.cat ? " · " + i.cat : ""));
      li.appendChild(meta);
      if (i.id && String(i.id).indexOf("https://") === 0) {
        var s = el("a", "sy-src", "स्रोत ↗"); s.href = i.id; s.target = "_blank"; s.rel = "noopener nofollow"; li.appendChild(s);
      }
      ul.appendChild(li);
    });
    b.appendChild(ul);
    var f = el("div", "sy-foot");
    var m = el("a", "sy-btn", "सभी योजना अपडेट"); m.href = MORE; m.target = "_blank"; m.rel = "noopener";
    f.appendChild(m);
    var c = el("a", null, "अपने गाँव में मुफ़्त योजना शिविर लगवाएँ →"); c.href = CAMP; c.target = "_blank"; c.rel = "noopener";
    f.appendChild(c);
    f.appendChild(el("span", null, "WhatsApp: 85100 97300"));
    b.appendChild(f);
    return outer;
  }

  function place() {
    if (!data) return;
    if (!isHome()) { if (box && box.parentNode) box.parentNode.removeChild(box); return; }
    if (!box) box = build();
    if (!box) return;
    var main = document.getElementById("app");
    if (main && box.parentNode !== main.parentNode) main.parentNode.insertBefore(box, main.nextSibling);
  }

  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  fetch(SRC, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) { data = d; place(); }).catch(function () {});
  window.addEventListener("hashchange", place);
})();
