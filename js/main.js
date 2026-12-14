(function () {
  // 1. Mobile Navigation Strip Toggle
  var toggle = document.getElementById("nav-toggle");
  var strip = document.getElementById("section-strip");
  if (toggle && strip) {
    toggle.addEventListener("click", function () {
      var open = strip.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Scenario Filter Tabs
  var tabs = document.querySelectorAll("[data-filter-tab]");
  var rows = document.querySelectorAll("[data-scenario]");
  if (tabs.length && rows.length) {
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-filter-tab");
        tabs.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        rows.forEach(function (r) {
          var show = target === "all" || r.getAttribute("data-scenario") === target;
          r.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  // 3. Offline Search (file:// & https://)
  var form = document.getElementById("site-search-form");
  var input = document.getElementById("search-input");
  var select = document.getElementById("section-filter");
  var status = document.getElementById("search-status");
  var resultsEl = document.getElementById("search-results");
  if (form && input && select && status && resultsEl && window.JICHANGX_SEARCH_INDEX) {
    var items = window.JICHANGX_SEARCH_INDEX;
    function esc(s) {
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get("q")) input.value = params.get("q");
    if (params.get("section")) select.value = params.get("section");

    function render() {
      var q = input.value.trim().toLowerCase();
      var sec = select.value;
      var filtered = items.filter(function (item) {
        if (sec !== "all" && item.section !== sec) return false;
        if (!q) return true;
        var hay = (item.title + " " + item.description + " " + item.sectionName + " " + (item.tags || []).join(" ")).toLowerCase();
        return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
      });

      status.textContent = q
        ? "关键词「" + input.value.trim() + "」共匹配 " + filtered.length + " 篇内容。"
        : "当前索引共 " + filtered.length + " 篇内容，可输入关键词或按栏目筛选。";

      if (!filtered.length) {
        resultsEl.innerHTML = '<div class="ed-note">未找到完全匹配的内容，建议缩短关键词或切换为「全部栏目」。</div>';
        return;
      }

      resultsEl.innerHTML = filtered
        .map(function (item) {
          return (
            '<a class="ledger-row" href="' + esc(item.url) + '">' +
            '<span class="stamp">' + esc(item.sectionName) + "</span>" +
            '<span><span class="ledger-title">' + esc(item.title) + '</span><span class="ledger-desc">' + esc(item.description) + "</span></span>" +
            '<span class="ledger-date">' + esc(item.updatedAt) + "</span></a>"
          );
        })
        .join("");
    }

    form.addEventListener("submit", function (e) { e.preventDefault(); render(); });
    input.addEventListener("input", render);
    select.addEventListener("change", render);
    render();
  }

  // 4. Floating Back-to-Top + Next Article Quick Bar
  var nextCard = document.querySelector(".pn-next");
  var floatBar = document.createElement("div");
  floatBar.className = "float-browse";
  floatBar.setAttribute("aria-label", "快捷浏览工具");
  var topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "float-btn";
  topBtn.textContent = "↑ 顶部";
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  floatBar.appendChild(topBtn);
  if (nextCard && nextCard.getAttribute("href")) {
    var quickNext = document.createElement("a");
    quickNext.className = "float-btn float-btn-accent";
    quickNext.href = nextCard.getAttribute("href");
    quickNext.textContent = "下一篇 →";
    floatBar.appendChild(quickNext);
  }
  document.body.appendChild(floatBar);

  window.addEventListener(
    "scroll",
    function () {
      floatBar.classList.toggle("is-visible", window.scrollY > 360);
    },
    { passive: true }
  );

  // 5. Professional Contact Us Modal (Gmail + Telegram)
  var contactTriggers = document.querySelectorAll("[data-open-contact]");
  if (contactTriggers.length) {
    var backdrop = document.createElement("div");
    backdrop.className = "contact-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "contact-modal-title");
    backdrop.innerHTML =
      '<div class="contact-modal">' +
      '<div class="contact-modal-head">' +
      '<div><span class="kicker" style="margin-bottom:0;">OFFICIAL CONTACT // 官方联络通道</span>' +
      '<h2 id="contact-modal-title">联络我们 · 机场X指南编辑部</h2></div>' +
      '<button type="button" class="contact-close" aria-label="关闭窗口">×</button>' +
      "</div>" +
      '<div class="contact-modal-body">' +
      '<p class="contact-lead">欢迎就<strong>商务合作、机场品牌收录与实测提交、套餐资费勘误</strong>或<strong>节点选型建议</strong>与我们取得联系，常规工作时段通常在 24 小时内回复。</p>' +
      '<div class="contact-channels">' +
      '<div class="channel-card">' +
      '<div class="channel-top"><span class="channel-name">电子邮箱（Gmail 官方联络）</span><span class="stamp stamp-red">商务 / 勘误</span></div>' +
      '<div class="channel-value">xintangtang888@gmail.com</div>' +
      '<div class="channel-actions">' +
      '<a href="mailto:xintangtang888@gmail.com?subject=%E6%9C%BA%E5%9C%BAX%E6%8C%87%E5%8D%97%20-%20%E5%95%86%E5%8A%A1%E4%B8%8E%E5%92%A8%E8%AF%A2" class="channel-btn">发送 Gmail 邮件 →</a>' +
      '<button type="button" class="channel-btn channel-btn-copy" data-copy-text="xintangtang888@gmail.com">复制邮箱地址</button>' +
      "</div></div>" +
      '<div class="channel-card">' +
      '<div class="channel-top"><span class="channel-name">Telegram 即时联络（TLG）</span><span class="stamp">快速响应</span></div>' +
      '<div class="channel-value">@xintangtang</div>' +
      '<div class="channel-actions">' +
      '<a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer" class="channel-btn channel-btn-tg">打开 Telegram 对话 →</a>' +
      '<button type="button" class="channel-btn channel-btn-copy" data-copy-text="@xintangtang">复制 Telegram 账号</button>' +
      "</div></div>" +
      "</div>" +
      '<p class="contact-footnote">温馨提示：本站仅提供公开信息整理、评测收录与商务合作对接，不代购第三方账号，也不处理具体服务商的个人账单工单。</p>' +
      "</div></div>";
    document.body.appendChild(backdrop);

    function closeContact() {
      backdrop.classList.remove("is-open");
    }

    contactTriggers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        backdrop.classList.add("is-open");
      });
    });

    backdrop.querySelector(".contact-close").addEventListener("click", closeContact);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeContact();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) closeContact();
    });

    backdrop.querySelectorAll("[data-copy-text]").forEach(function (cbtn) {
      cbtn.addEventListener("click", function () {
        var val = cbtn.getAttribute("data-copy-text");
        var orig = cbtn.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(function () {});
        } else {
          var ta = document.createElement("textarea");
          ta.value = val;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (err) {}
          document.body.removeChild(ta);
        }
        cbtn.textContent = "✓ 已复制";
        setTimeout(function () { cbtn.textContent = orig; }, 1800);
      });
    });
  }
})();
