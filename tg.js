// Ссылки на t.me открывают сразу приложение Telegram: сам сайт t.me доступен не у всех.
// Обычный адрес https://t.me/... остаётся в href и в подсказке как запасной вариант.
(function(){
  function parse(href){
    var u; try { u = new URL(href) } catch(e){ return null }
    if (u.hostname !== "t.me") return null;
    var p = u.pathname.split("/").filter(Boolean), tag = "";
    if (p[0] === "s"){ p.shift(); tag = u.searchParams.get("q") || "" }
    if (!/^\w+$/.test(p[0] || "")) return null;
    var app = "tg://resolve?domain=" + p[0];
    if (/^\d+$/.test(p[1] || "")) app += "&post=" + p[1];
    if (/^\d+$/.test(u.searchParams.get("comment") || "")) app += "&comment=" + u.searchParams.get("comment");
    return {app: app, tag: tag};
  }
  var box, timer;
  function close(){ clearTimeout(timer); if (box) box.remove(); box = null }
  function el(tag, text, css){ var x = document.createElement(tag); x.textContent = text; x.style.cssText = css || ""; return x }
  function hint(href, t){
    close();
    var act = "font:inherit;font-weight:700;color:var(--accent);background:none;border:0;padding:6px 0;cursor:pointer;text-decoration:none";
    box = el("div", "", "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:50;box-sizing:border-box;width:min(440px,calc(100vw - 24px));padding:14px 44px 10px 16px;border-radius:14px;background:var(--surface);color:var(--text);border:1px solid var(--line);box-shadow:0 12px 40px rgba(0,0,0,.35);font-size:14px;line-height:1.45");
    box.setAttribute("role", "status");
    box.appendChild(el("b", "Открываю Telegram…"));
    box.appendChild(el("div", t.tag
      ? "Чтобы увидеть все версии, найди в канале " + t.tag + "."
      : "Не открылся? Скопируй ссылку, отправь её себе в Telegram и нажми на неё там."));
    var row = el("div", "", "display:flex;flex-wrap:wrap;gap:0 18px;margin-top:4px");
    var copy = el("button", t.tag ? "Скопировать " + t.tag : "Скопировать ссылку", act); copy.type = "button";
    copy.onclick = function(){
      var s = t.tag || href;
      function manual(){ window.prompt("Скопируй:", s) }
      if (navigator.clipboard) navigator.clipboard.writeText(s).then(function(){ copy.textContent = "Скопировано" }, manual); else manual();
    };
    var web = el("a", "Открыть в браузере", act); web.href = href; web.target = "_blank"; web.rel = "noopener"; web.setAttribute("data-web", "");
    row.appendChild(copy); row.appendChild(web); box.appendChild(row);
    var x = el("button", "×", "position:absolute;top:4px;right:6px;width:36px;height:36px;border:0;background:none;color:var(--muted);font-size:22px;cursor:pointer");
    x.type = "button"; x.setAttribute("aria-label", "Закрыть"); x.onclick = close; box.appendChild(x);
    document.body.appendChild(box);
    timer = setTimeout(close, 30000);
  }
  document.addEventListener("click", function(ev){
    if (ev.defaultPrevented || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    var a = ev.target.closest && ev.target.closest("a[href]");
    if (!a || a.hasAttribute("data-web")) return;
    var t = parse(a.href); if (!t) return;
    ev.preventDefault();
    hint(a.href, t);
    location.href = t.app;
  });
})();
