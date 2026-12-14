/* ============================================================
   阅读标注页逻辑（reader.html）
   - 从 SHENLUN_ARTICLES 读取正文并渲染
   - 支持选中文字「标黄 / 划线 / 清除」，标注存 localStorage
   ============================================================ */
(function () {
  "use strict";

  function getEl(id) { return document.getElementById(id); }

  // 返回上一页（不刷新）；无历史时回首页兜底
  const backBtn = getEl("back-btn");
  if (backBtn) {
    backBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (window.history.length > 1) window.history.back();
      else location.href = "index.html";
    });
  }

  const params = new URLSearchParams(location.search);
  const articleId = params.get("id") || "";
  const article = (typeof SHENLUN_ARTICLES !== "undefined" ? SHENLUN_ARTICLES : []).find(function (a) {
    return a.id === articleId;
  });

  const articleEl = getEl("article");
  const toolbar = getEl("hl-toolbar");
  const titleEl = getEl("article-title");
  const metaEl = getEl("meta");
  const catEl = getEl("cat");
  const dateEl = getEl("date");
  const originEl = getEl("origin");

  const STORAGE_KEY = "shenlun-hl:" + articleId;

  if (!article) {
    document.title = "未找到文章";
    titleEl.textContent = "未找到该文章";
    articleEl.innerHTML = '<p class="muted">文章不存在或已下线，<a href="index.html">返回首页</a>。</p>';
    return;
  }

  document.title = article.title + " · 阅读标注";
  titleEl.textContent = article.title;
  catEl.textContent = article.category;
  dateEl.textContent = article.date;
  originEl.href = article.url;
  if (metaEl) {
    metaEl.innerHTML = "";
  }

  // 渲染纯文本正文
  function renderPlain() {
    articleEl.innerHTML = "";
    (article.body || []).forEach(function (p) {
      const el = document.createElement("p");
      el.textContent = p;
      articleEl.appendChild(el);
    });
  }

  // 保存 / 恢复标注
  function save() {
    try { localStorage.setItem(STORAGE_KEY, articleEl.innerHTML); } catch (e) { /* ignore */ }
  }
  function load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) articleEl.innerHTML = saved;
      else renderPlain();
    } catch (e) {
      renderPlain();
    }
  }

  // 浮动工具条
  function hideToolbar() { toolbar.style.display = "none"; }
  function showToolbar() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) { hideToolbar(); return; }
    const range = sel.getRangeAt(0);
    if (!articleEl.contains(range.commonAncestorContainer)) { hideToolbar(); return; }
    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) { hideToolbar(); return; }
    toolbar.style.display = "flex";
    const tw = toolbar.offsetWidth || 210;
    const th = toolbar.offsetHeight || 42;
    let x = rect.left + rect.width / 2 - tw / 2;
    let y = rect.top - th - 8;
    x = Math.max(8, Math.min(x, window.innerWidth - tw - 8));
    y = Math.max(8, y);
    toolbar.style.left = x + "px";
    toolbar.style.top = y + "px";
  }

  // 用标签包裹选中内容（标黄：mark；划线：span.hl-line）
  function wrapSelection(tag, className) {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    if (!articleEl.contains(range.commonAncestorContainer)) return;
    const el = document.createElement(tag);
    if (className) el.className = className;
    try {
      range.surroundContents(el);
    } catch (e) {
      const frag = range.extractContents();
      el.appendChild(frag);
      range.insertNode(el);
    }
    sel.removeAllRanges();
    save();
    hideToolbar();
  }

  // 清除当前选区内已有的标注
  function clearSelectionMarks() {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    if (!articleEl.contains(range.commonAncestorContainer)) return;
    const nodes = Array.prototype.slice.call(articleEl.querySelectorAll("mark, .hl-line"));
    nodes.forEach(function (n) {
      if (range.intersectsNode(n)) {
        const parent = n.parentNode;
        while (n.firstChild) parent.insertBefore(n.firstChild, n);
        parent.removeChild(n);
      }
    });
    sel.removeAllRanges();
    save();
    hideToolbar();
  }

  function clearAll() {
    const nodes = Array.prototype.slice.call(articleEl.querySelectorAll("mark, .hl-line"));
    nodes.forEach(function (n) {
      const parent = n.parentNode;
      while (n.firstChild) parent.insertBefore(n.firstChild, n);
      parent.removeChild(n);
    });
    save();
  }

  // 事件
  document.addEventListener("mouseup", function () { setTimeout(showToolbar, 0); });
  document.addEventListener("touchend", function () { setTimeout(showToolbar, 0); });

  toolbar.addEventListener("mousedown", function (e) { e.preventDefault(); });
  toolbar.addEventListener("touchstart", function (e) { e.preventDefault(); });
  toolbar.addEventListener("click", function (e) {
    const btn = e.target.closest("button");
    if (!btn) return;
    const act = btn.getAttribute("data-act");
    if (act === "hl") wrapSelection("mark", "");
    else if (act === "line") wrapSelection("span", "hl-line");
    else if (act === "clear") clearSelectionMarks();
  });

  getEl("clear-all").addEventListener("click", clearAll);

  load();
})();
