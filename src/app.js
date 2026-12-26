(() => {
  var nt = (t) =>
    `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  function pt(t, e = new Date()) {
    let n = new Date(e);
    return (n.setDate(n.getDate() + t), nt(n));
  }
  function et(t, e, n) {
    let s = t && t[n];
    return !!s && e.every((c) => s[c]);
  }
  function st(t, e, n = new Date()) {
    let s = et(t, e, nt(n)) ? 0 : -1,
      c = 0;
    for (; et(t, e, pt(s, n));) ((c += 1), (s -= 1));
    return c;
  }
  function at(t) {
    try {
      let e = JSON.parse(t);
      return e && typeof e == "object" && !Array.isArray(e) ? e : {};
    } catch {
      return {};
    }
  }
  var jt = [
      {
        id: "stock_review",
        icon: "\u{1F3EB}",
        label: "\u5B66\u4E00\u8282\u80A1\u7968\u8BFE",
        how: "\u95EF\u5173\u5730\u56FE\u5B66\u4E00\u8282\u5E76\u7B54\u9898",
        tab: "stock",
      },
      {
        id: "english_words",
        icon: "\u{1F0CF}",
        label: "\u7FFB\u5B8C\u4ECA\u65E5\u5355\u8BCD\u5361",
        how: "\u6BCF\u5929 5 \u4E2A\u65B0\u8BCD",
        tab: "english",
      },
      {
        id: "english_reading",
        icon: "\u270D\uFE0F",
        label: "\u5199\u4E00\u53E5\u8BDD\u590D\u8FF0",
        how: "\u5199\u4E0B\u4ECA\u5929\u5B66\u5230\u7684\u4E00\u53E5\u8BDD",
        tab: "today",
      },
    ],
    It = "dl.habit.log",
    _ = jt.map((t) => t.id),
    fe = [
      {
        icon: "\u2328\uFE0F",
        title: "\u952E\u76D8\u64CD\u4F5C",
        desc: "\u80CC\u5355\u8BCD\u65F6\uFF1A\u7A7A\u683C\u7FFB\u9762\uFF0C1 \u53C8\u5FD8\u4E86\uFF0C2 \u8BB0\u4F4F\u4E86",
        tone: "tone-blue",
      },
      {
        icon: "\u{1F50A}",
        title: "\u70B9\u5587\u53ED\u542C\u53D1\u97F3",
        desc: "\u5355\u8BCD\u3001\u642D\u914D\u3001\u91D1\u53E5\u548C\u8BCD\u6C47\u8868\u90FD\u652F\u6301\u6717\u8BFB",
        tone: "tone-green",
      },
      {
        icon: "\u{1F4BE}",
        title: "\u6362\u8BBE\u5907\u5148\u5907\u4EFD",
        desc: "\u300C\u4F7F\u7528\u6559\u7A0B\u300D\u2192 \u5BFC\u51FA\u5907\u4EFD\uFF0C\u53EF\u8FC1\u79FB\u5230\u65B0\u8BBE\u5907",
        tone: "tone-amber",
      },
    ],
    Tt = () => nt(new Date()),
    me = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  async function Ct(t, e) {
    let n = at(localStorage.getItem(It)),
      s = null,
      lessonsTotal = 26;
    try {
      let ls = await fetch("/stock/lessons.json").then((x) => x.json());
      Array.isArray(ls.lessons) && ls.lessons.length && (lessonsTotal = ls.lessons.length);
    } catch {}
    try {
      let h = (await fetch("/english/content/quotes.json").then((x) => x.json())).quotes || [];
      h.length && (s = h[me() % h.length]);
    } catch {}
    (c(),
      l(),
      e.addEventListener("dl:task", () => {
        (c(), l(), a());
      }),
      // 回到今日页时重新同步（应用跨天挂着也能刷新任务与连续天数）
      e.addEventListener("dl:show", (ev) => {
        ev.detail && ev.detail.id === "today" && (c(), l(), a());
      }));
    function c() {
      let u = Tt(),
        h = n[u] || (n[u] = {});
      (localStorage.getItem(`dl.english.wordsDone.${u}`) === "1" && (h.english_words = 1),
        (localStorage.getItem(`dl.english.reading.${u}`) || localStorage.getItem(`dl.retell.${u}`)) &&
          (h.english_reading = 1),
        localStorage.getItem(`dl.stock.review.${u}`) === "1" && (h.stock_review = 1));
    }
    function l() {
      let u = Object.keys(n).sort().slice(-60);
      ((n = Object.fromEntries(u.map((h) => [h, n[h]]))),
        localStorage.setItem(It, JSON.stringify(n)));
    }
    function a() {
      let u = Tt(),
        h = _.filter((f) => n[u] && n[u][f]),
        x = st(n, _),
        L = [...Array(7)].map((f, D) => {
          let C = pt(D - 6),
            M = n[C] || {},
            I = _.filter((p) => M[p]).length;
          return { d: C, count: I, done: I === _.length, today: C === u };
        }),
        y = 226,
        q = y * (1 - h.length / _.length);
      let due = 0;
      try {
        let p = at(localStorage.getItem("dl.english.progress"));
        due = Object.values(p).filter(
          (v) => v && typeof v.due == "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.due) && v.due <= u,
        ).length;
      } catch {}
      let wordInfo = "";
      try {
        let tq = JSON.parse(localStorage.getItem("dl.english.today") || "null");
        if (tq && tq.date === u && Array.isArray(tq.queue) && tq.queue.length)
          wordInfo = `今日队列 ${Math.min(tq.idx || 0, tq.queue.length)}/${tq.queue.length}`;
      } catch {}
      if (!wordInfo && due) wordInfo = `待复习 ${due} 词`;
      let retell = "";
      try {
        retell = localStorage.getItem(`dl.retell.${u}`) || "";
      } catch {}
      let lessonsDone = 0;
      try {
        let ld = at(localStorage.getItem("dl.stock.lessonsDone"));
        lessonsDone = Object.keys(ld).filter((k2) => ld[k2]).length;
      } catch {}
      let stampTotal = 0;
      try {
        stampTotal = Object.keys(n).filter((k2) => et(n, _, k2)).length;
      } catch {}
      let d1 = n[u] && n[u].stock_review,
        d2 = n[u] && n[u].english_words,
        d3 = n[u] && n[u].english_reading;
      t.innerHTML = `
      <div class="card streak-card has-tape">
        <div class="streak-row">
          <div class="ring-wrap">
            <svg class="ring" viewBox="0 0 84 84">
              <circle class="ring-bg" cx="42" cy="42" r="36"></circle>
              <circle class="ring-fg" cx="42" cy="42" r="36"
                stroke-dasharray="${y}" stroke-dashoffset="${q}"></circle>
            </svg>
            <div class="ring-label"><b>${h.length}</b>/${_.length}</div>
          </div>
          <div class="streak-info">
            <p class="hint">连续盖章</p>
            <div class="streak-num">${x} <small>天</small></div>
            <p class="hint">${et(n, _, u) ? "今日印章已到手 🎉" : `还差 ${_.length - h.length} 件事集齐今日印章`}</p>
          </div>
        </div>
        <div class="week-strip">
          ${L.map((f) => `<div class="wd ${f.done ? "done" : ""} ${f.today ? "today" : ""}" title="${f.d}">${Number(f.d.slice(8))}<i></i></div>`).join("")}
        </div>
      </div>
      <div class="card tasks-card has-tape">
        <h2 class="card-title">今日三件事</h2>
        <div class="habit-task ${d1 ? "done" : ""}" data-goto="stock" role="button" tabindex="0">
          <span class="dot ${d1 ? "done" : ""}">${d1 ? "✓" : ""}</span>
          <div class="task-text"><b>🏫 学一节股票课</b><span class="hint">${d1 ? "今日课程章已盖" : `闯关地图学一节并答题 · 已学 ${lessonsDone}/${lessonsTotal} 节`}</span></div>
          <span class="tag ${d1 ? "done" : ""}">${d1 ? "已盖章" : "待完成"}</span>
          <span class="task-chevron" aria-hidden="true">›</span>
        </div>
        <div class="habit-task ${d2 ? "done" : ""}" data-goto="english" role="button" tabindex="0">
          <span class="dot ${d2 ? "done" : ""}">${d2 ? "✓" : ""}</span>
          <div class="task-text"><b>🃏 翻完今日单词卡</b><span class="hint">${d2 ? "今日单词已完成" : `每天 5 个新词${wordInfo ? " · " + wordInfo : ""}`}</span></div>
          <span class="tag ${d2 ? "done" : ""}">${d2 ? "已盖章" : "待完成"}</span>
          <span class="task-chevron" aria-hidden="true">›</span>
        </div>
        <div class="habit-task retell-task ${d3 ? "done" : ""}">
          <span class="dot ${d3 ? "done" : ""}">${d3 ? "✓" : ""}</span>
          <div class="task-text">
            <b>✍️ 写一句话复述</b>
            <div class="retell-box">
              <textarea id="retell-input" rows="2" maxlength="200" placeholder="用一句话写下今天学到的东西…">${j(retell)}</textarea>
              <div class="row-gap retell-actions">
                <button type="button" class="btn small primary" id="retell-save" ${d3 ? "disabled" : ""}>${d3 ? "已盖章 ✓" : "保存并盖章"}</button>
              </div>
              ${retell && d3 ? `<p class="hint retell-saved">${j(retell)}</p>` : ""}
            </div>
          </div>
        </div>
      </div>
      <div class="card stamps-mini has-tape">
        <div class="row-between">
          <h2 class="card-title">印章册</h2>
          <button class="btn small ghost week-more" data-stats>全部印章 ›</button>
        </div>
        <p class="hint">已收集 <b>${stampTotal}</b> 枚 · 三件事全做完，当天就能盖上一枚陶土红印章。</p>
      </div>
      <p class="hint footnote">三件事全部完成即盖当日章；「写一句话复述」保存后即盖章，读双语短文标记已读同样计入这一章。</p>
    `;
      let retellInput = t.querySelector("#retell-input"),
        retellSave = t.querySelector("#retell-save");
      retellSave &&
        retellSave.addEventListener("click", () => {
          let val = (retellInput.value || "").trim();
          if (!val) {
            $t("先写一句话再盖章");
            retellInput.focus();
            return;
          }
          localStorage.setItem(`dl.retell.${u}`, val);
          e.dispatchEvent(new CustomEvent("dl:task", { detail: { id: "english_reading" } }));
        });
      retellInput &&
        !d3 &&
        retellInput.addEventListener("input", () => {
          if (retellSave) retellSave.disabled = false;
        });
    }
    function w(u) {
      let h = u.closest(".habit-task[data-goto]");
      h &&
        e.dispatchEvent(
          new CustomEvent("dl:nav", { detail: { tab: h.getAttribute("data-goto") } }),
        );
    }
    (t.addEventListener("click", (u) => {
      if (u.target.closest("[data-stats]")) {
        e.dispatchEvent(new CustomEvent("dl:nav", { detail: { tab: "stats" } }));
        return;
      }
      w(u.target);
    }),
      t.addEventListener("keydown", (u) => {
        (u.key !== "Enter" && u.key !== " ") ||
          !u.target.closest(".habit-task[data-goto]") ||
          (u.preventDefault(), w(u.target));
      }),
      a());
  }
  var ht = /^(sh|sz)\d{6}$/;
  function Mt(t, e) {
    try {
      let n = JSON.parse(t);
      if (Array.isArray(n)) {
        let s = [...new Set(n.filter((c) => typeof c == "string" && ht.test(c)))];
        if (s.length) return s;
      }
    } catch {}
    return [...e];
  }
  var gt = "dl.stock.watchlist",
    Nt = "dl.stock.lessonsDone",
    $e = ["sh600519", "sz300750", "sz002594", "sh601318", "sz000858", "sh600036"],
    be = () => {
      let t = new Date();
      return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    };
  async function Ot(t, e) {
    let { lessons: n } = await fetch("/stock/lessons.json").then((r) => r.json()),
      s = Mt(localStorage.getItem(gt), $e),
      picksCache = null,
      stockMode = "picks",
      stockSeq = 0,
      c = [],
      l = "quotes",
      a = null,
      w = "\u5168\u90E8",
      u = {},
      h = null,
      x = {},
      days = 30,
      idx = [],
      chartCfg = {
        type: "candle",
        ma: { 5: true, 10: true, 20: true },
        vol: true,
        volMa: true,
        days: 30,
        boll: false,
        ind: "none",
      },
      drawMode = "none",
      drawings = {},
      fullCode = null,
      chartCleanup = null,
      chartApi = null,
      rerenderQuotes = null,
      refreshStock = null,
      L = null,
      idxOpen = null,
      idxCache = {},
      idxSeq = 0,
      mineSort = "default",
      idxToggle = null,
      idxReload = null,
      idxSortToggle = null;
    t.innerHTML = `
    <div class="subnav">
      <button data-view="quotes">\u4ECA\u65E5\u63A8\u8350</button>
      <button data-view="lessons">\u5165\u95E8\u6559\u7A0B</button>
    </div>
    <div id="st-body"></div>
  `;
    let g = t.querySelector("#st-body"),
      N = t.querySelector(".subnav");
    function y() {
      localStorage.setItem(gt, JSON.stringify(s));
    }
    localStorage.getItem(gt) === null && y();
    try {
      picksCache = JSON.parse(localStorage.getItem("dl.stock.picks") || "null");
    } catch {}
    try {
      let saved = JSON.parse(localStorage.getItem("dl.stock.chart") || "null");
      if (saved && typeof saved === "object") {
        if (saved.type === "line" || saved.type === "candle") chartCfg.type = saved.type;
        if (saved.ma && typeof saved.ma === "object")
          [5, 10, 20].forEach((m) => (chartCfg.ma[m] = saved.ma[m] !== false));
        if (typeof saved.vol === "boolean") chartCfg.vol = saved.vol;
        if (typeof saved.volMa === "boolean") chartCfg.volMa = saved.volMa;
        if (typeof saved.boll === "boolean") chartCfg.boll = saved.boll;
        if (["none", "macd", "kdj", "rsi"].includes(saved.ind)) chartCfg.ind = saved.ind;
        if ([5, 30, 60, 120, 250].includes(saved.days)) {
          chartCfg.days = saved.days;
          days = saved.days;
        }
      }
    } catch {}
    try {
      let savedLines = JSON.parse(localStorage.getItem("dl.stock.drawings") || "{}");
      if (savedLines && typeof savedLines === "object") drawings = savedLines;
    } catch {}
    function saveChartCfg() {
      localStorage.setItem("dl.stock.chart", JSON.stringify(chartCfg));
    }
    function getLines(code) {
      return Array.isArray(drawings[code]) ? drawings[code].slice() : [];
    }
    function setLines(code, list) {
      drawings[code] = list;
      localStorage.setItem("dl.stock.drawings", JSON.stringify(drawings));
    }
    function shortVol(v) {
      if (v >= 1e8) return (v / 1e8).toFixed(2) + "亿";
      if (v >= 1e4) return (v / 1e4).toFixed(2) + "万";
      return String(Math.round(v));
    }
    function q() {
      try {
        return JSON.parse(localStorage.getItem(Nt) || "{}");
      } catch {
        return {};
      }
    }
    function f(r) {
      localStorage.setItem(Nt, JSON.stringify(r));
    }
    function D() {
      (localStorage.setItem(`dl.stock.review.${be()}`, "1"),
        e.dispatchEvent(new CustomEvent("dl:task", { detail: { id: "stock_review" } })));
    }
    function C() {
      let r = new Date(),
        b = r.getDay();
      if (b === 0 || b === 6) return !1;
      let k = r.getHours() * 60 + r.getMinutes();
      return k >= 9 * 60 + 15 && k <= 15 * 60 + 5;
    }
    setInterval(() => {
      l !== "quotes" ||
        document.hidden ||
        t.classList.contains("hidden") ||
        typeof L != "function" ||
        (C() && L());
    }, 6e4);
    e.addEventListener("dl:show", (ev) => {
      let id = ev.detail && ev.detail.id;
      if (id === "stock" && l === "quotes" && refreshStock) {
        refreshStock();
      } else if (fullCode) {
        fullCode = null;
        document.body.classList.remove("k-full-open");
        rerenderQuotes && rerenderQuotes();
      }
    });
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Escape" || !fullCode) return;
      fullCode = null;
      document.body.classList.remove("k-full-open");
      rerenderQuotes && rerenderQuotes();
    });
    // 指数分时与自选排序：委托在 pane 根节点，只挂一次
    t.addEventListener("click", (ev) => {
      let mr = ev.target.closest("[data-mreload]");
      if (mr) {
        ev.stopPropagation();
        idxReload && idxReload(mr.getAttribute("data-mreload"));
        return;
      }
      let card = ev.target.closest("[data-idx]");
      if (card) {
        idxToggle && idxToggle(card.getAttribute("data-idx"));
        return;
      }
      let sortBtn = ev.target.closest("[data-sort]");
      if (sortBtn) {
        ev.stopPropagation();
        idxSortToggle && idxSortToggle(sortBtn.getAttribute("data-sort"));
      }
    });
    function M() {
      fullCode = null;
      document.body.classList.remove("k-full-open");
      if (chartCleanup) {
        chartCleanup();
        chartCleanup = null;
        chartApi = null;
      }
      (N.querySelectorAll("button").forEach((r) =>
        r.classList.toggle("active", r.getAttribute("data-view") === l),
      ),
        l === "quotes" ? I() : p());
    }
    function I() {
      let isPicks = stockMode === "picks";
      g.innerHTML = `
      <div class="index-strip" id="st-index"></div>
      <div class="card">
        <div class="row-between">
          <h2 class="card-title">${isPicks ? "今日推荐" : "自选行情"} <span class="hint">红涨绿跌</span></h2>
          <button id="st-refresh" class="btn small">刷新</button>
        </div>
        <div class="st-mode" id="st-mode">
          <button data-mode="picks" class="${isPicks ? "active" : ""}">今日推荐</button>
          <button data-mode="mine" class="${isPicks ? "" : "active"}">我的自选</button>
          ${
            isPicks
              ? ""
              : `<span class="st-sort">${[
                  ["default", "默认"],
                  ["pct", "涨幅"],
                  ["amount", "成交额"],
                ]
                  .map(
                    ([id, label]) =>
                      `<button data-sort="${id}" class="${mineSort === id ? "active" : ""}">${label}</button>`,
                  )
                  .join("")}</span>`
          }
        </div>
        <div id="st-meta" class="hint meta-line">加载中…</div>
        <div id="st-summary" class="chip-row"></div>
        <div id="st-list" class="quote-list"></div>
        ${
          isPicks
            ? '<p class="hint pick-note">每天更新：热门按成交额，机会按资金流入与量价筛选；点击一行看 K 线。仅为行情筛选，不构成投资建议。</p>'
            : '<div class="add-row"><input id="st-code" placeholder="加自选：sh600519 / 600519" autocomplete="off" /><button id="st-add" class="btn small">添加</button></div>'
        }
      </div>
      <p class="hint footnote">${
        isPicks
          ? "今日推荐每天更新；今日打卡去「入门教程」闯关地图学一节课并答题盖章。"
          : "点击任意一行展开行情，工具栏可切换周期、均线、指标并画趋势线 / 水平线；今日打卡去「入门教程」闯关地图学一节课并答题盖章。"
      }</p>
    `;
      let r = (o) => g.querySelector(o);
      function b() {
        if (chartCleanup) {
          chartCleanup();
          chartCleanup = null;
          chartApi = null;
        }
        setTimeout(() => h && mountChart(h), 0);
        let isPicks = stockMode === "picks",
          o = c.filter(($) => $.changePct > 0).length,
          v = c.filter(($) => $.changePct < 0).length,
          E = c.length - o - v,
          hot = c.filter(($) => $.group === "hot").length,
          opp = c.filter(($) => $.group === "opp").length;
        r("#st-summary").innerHTML = c.length
          ? isPicks
            ? `<span class="chip">热门 ${hot}</span><span class="chip">机会 ${opp}</span><span class="chip up-chip">涨 ${o}</span><span class="chip flat-chip">平 ${E}</span><span class="chip down-chip">跌 ${v}</span>`
            : `<span class="chip up-chip">涨 ${o}</span><span class="chip flat-chip">平 ${E}</span><span class="chip down-chip">跌 ${v}</span>`
          : "";
        let list;
        if (!c.length) {
          list = `<p class="hint">${isPicks ? "今日推荐加载中…" : "暂无自选股，请在下方添加（如 sh600519）。"}</p>`;
        } else {
          list = '<div class="q-head"><span>股票</span><span>最新价</span><span>涨跌</span><span></span></div>';
          let lastGroup = "",
            rows =
              !isPicks && mineSort !== "default"
                ? [...c].sort((a2, b2) =>
                    mineSort === "pct"
                      ? (b2.changePct == null ? -999 : b2.changePct) -
                        (a2.changePct == null ? -999 : a2.changePct)
                      : (b2.amount || -1) - (a2.amount || -1),
                  )
                : c;
          rows.forEach(($) => {
            if (isPicks && $.group && $.group !== lastGroup) {
              list += `<div class="q-group">${$.group === "hot" ? "热门" : "机会"}<span>${
                $.group === "hot" ? "成交额榜" : "资金流入 + 量价"
              }</span></div>`;
              lastGroup = $.group;
            }
            let A = $.changePct > 0 ? "up" : $.changePct < 0 ? "down" : "flat",
              J =
                $.changePct == null
                  ? "--"
                  : `${$.changePct > 0 ? "+" : ""}${$.changePct.toFixed(2)}%`,
              Z =
                $.change == null ? "--" : `${$.change > 0 ? "+" : ""}${$.change.toFixed(2)}`,
              Y = h === $.code,
              B = x[$.code],
              ut = Y
                ? B && B.loading
                  ? '<p class="hint k-err">K 线加载中…</p>'
                  : B && B.rows && B.rows.length
                    ? k(B.rows, $.code, B.days, $)
                    : '<p class="hint k-err">K线获取失败，稍后点击重试</p>'
                : "";
            list += `
              <div class="quote-row ${Y ? "expanded" : ""}" data-code="${$.code}">
                <div class="q-name"><b>${$.name}</b><span class="hint">${$.code}</span>${
                  isPicks && $.tag ? `<span class="q-badge">${$.tag}</span>` : ""
                }</div>
                <div class="q-price ${A}">${$.price == null ? "停牌" : $.price.toFixed(2)}</div>
                <div class="q-chg"><span class="pill ${A}">${J}</span><span class="hint">${Z}</span></div>
                ${
                  isPicks
                    ? "<span></span>"
                    : `<button class="q-del" title="删除" data-del="${$.code}">×</button>`
                }
                ${isPicks && $.reason ? `<div class="q-reason">${$.reason}</div>` : ""}
              </div>${
                Y
                  ? `<div class="k-card ${fullCode === $.code ? "k-full" : ""}" data-kcode="${$.code}">${ut}</div>`
                  : ""
              }`;
          });
        }
        r("#st-list").innerHTML = list;
        r("#st-meta").textContent = c.length
          ? isPicks
            ? `更新于 ${new Date(c[0].serverTime).toLocaleTimeString("zh-CN")}${
                picksCache && picksCache.date ? ` · ${picksCache.date}` : ""
              }${C() ? " · 交易时段自动刷新" : ""}`
            : `更新于 ${new Date(c[0].serverTime).toLocaleTimeString("zh-CN")}${
                C() ? " · 交易时段自动刷新" : ""
              }`
          : isPicks
            ? "正在获取今日推荐…"
            : "添加自选股后点击刷新";
      }
      rerenderQuotes = () => b();
      function calcInd(rs) {
        let n = rs.length,
          closes = rs.map((r) => r.close),
          boll = { mid: new Array(n).fill(null), up: new Array(n).fill(null), dn: new Array(n).fill(null) },
          i,
          j,
          sum,
          mean;
        for (i = 19; i < n; i++) {
          sum = 0;
          for (j = i - 19; j <= i; j++) sum += closes[j];
          mean = sum / 20;
          let v = 0;
          for (j = i - 19; j <= i; j++) v += Math.pow(closes[j] - mean, 2);
          let sd = Math.sqrt(v / 20);
          boll.mid[i] = mean;
          boll.up[i] = mean + 2 * sd;
          boll.dn[i] = mean - 2 * sd;
        }
        let ema = (arr, period) => {
          let k = 2 / (period + 1),
            out = [],
            p = arr[0] || 0;
          for (let t = 0; t < arr.length; t++) {
            p = t ? arr[t] * k + p * (1 - k) : arr[t];
            out.push(p);
          }
          return out;
        };
        let e12 = ema(closes, 12),
          e26 = ema(closes, 26),
          dif = closes.map((_, t) => e12[t] - e26[t]),
          dea = ema(dif, 9),
          hist = dif.map((v, t) => (v - dea[t]) * 2),
          macd = { dif, dea, hist };
        let kArr = [],
          dArr = [],
          jArr = [],
          kPrev = 50,
          dPrev = 50;
        for (i = 0; i < n; i++) {
          let s = Math.max(0, i - 8),
            hh = -Infinity,
            ll = Infinity;
          for (j = s; j <= i; j++) {
            if (rs[j].high > hh) hh = rs[j].high;
            if (rs[j].low < ll) ll = rs[j].low;
          }
          let rsv = hh === ll ? 50 : ((closes[i] - ll) / (hh - ll)) * 100;
          let kv = (2 * kPrev + rsv) / 3,
            dv = (2 * dPrev + kv) / 3;
          kArr.push(kv);
          dArr.push(dv);
          jArr.push(3 * kv - 2 * dv);
          kPrev = kv;
          dPrev = dv;
        }
        let rsi = new Array(n).fill(null);
        if (n > 14) {
          let gain = 0,
            loss = 0;
          for (i = 1; i <= 14; i++) {
            let ch = closes[i] - closes[i - 1];
            if (ch >= 0) gain += ch;
            else loss -= ch;
          }
          let ag = gain / 14,
            al = loss / 14;
          rsi[14] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
          for (i = 15; i < n; i++) {
            let ch = closes[i] - closes[i - 1];
            ag = (ag * 13 + (ch > 0 ? ch : 0)) / 14;
            al = (al * 13 + (ch < 0 ? -ch : 0)) / 14;
            rsi[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
          }
        }
        return { boll, macd, kdj: { k: kArr, d: dArr, j: jArr }, rsi };
      }
      function k(o, code, d, quote) {
        let n = o.length,
          cfg = chartCfg,
          hasLines = getLines(code).length > 0,
          pct = ((o[n - 1].close - o[0].close) / o[0].close) * 100,
          tone = pct > 0 ? "up" : pct < 0 ? "down" : "flat",
          ind = calcInd(o),
          last = n - 1,
          maLegend = [5, 10, 20]
            .filter((m) => cfg.ma[m] && n >= m)
            .map((m) => {
              let sum = 0;
              for (let i = n - m; i < n; i++) sum += o[i].close;
              return `<span><i class="m${m}"></i>MA${m} ${(sum / m).toFixed(2)}</span>`;
            })
            .join(""),
          volLegend =
            cfg.vol && cfg.volMa
              ? [5, 10]
                  .filter((m) => n >= m)
                  .map((m) => {
                    let sum = 0;
                    for (let i = n - m; i < n; i++) sum += o[i].volume || 0;
                    return `<span><i class="v${m}"></i>量MA${m} ${shortVol(sum / m)}</span>`;
                  })
                  .join("")
              : "",
          bollLegend =
            cfg.boll && ind.boll.mid[last] != null
              ? `<span><i class="boll"></i>BOLL 上 ${ind.boll.up[last].toFixed(2)} 中 ${ind.boll.mid[last].toFixed(2)} 下 ${ind.boll.dn[last].toFixed(2)}</span>`
              : "",
          indLegend =
            cfg.ind === "macd"
              ? `<span><i class="dif"></i>DIF ${ind.macd.dif[last].toFixed(3)}</span><span><i class="dea"></i>DEA ${ind.macd.dea[last].toFixed(3)}</span><span>MACD ${ind.macd.hist[last].toFixed(3)}</span>`
              : cfg.ind === "kdj"
                ? `<span>K ${ind.kdj.k[last].toFixed(1)}</span><span>D ${ind.kdj.d[last].toFixed(1)}</span><span>J ${ind.kdj.j[last].toFixed(1)}</span>`
                : cfg.ind === "rsi" && ind.rsi[last] != null
                  ? `<span>RSI(14) ${ind.rsi[last].toFixed(1)}</span>`
                  : "",
          legend = maLegend + bollLegend + volLegend + indLegend,
          qt = quote || {},
          fnum = (v, digits, suffix) =>
            v == null || !isFinite(v) ? null : Number(v).toFixed(digits == null ? 2 : digits) + (suffix || ""),
          detail = [
            ["今开", fnum(qt.open)],
            ["最高", fnum(qt.high)],
            ["最低", fnum(qt.low)],
            ["昨收", fnum(qt.prev)],
            ["成交额", qt.amount == null || !isFinite(qt.amount) ? null : shortVol(qt.amount)],
            ["换手", fnum(qt.turnover, 2, "%")],
            ["市盈率", fnum(qt.pe, 2)],
            ["市净率", fnum(qt.pb, 2)],
            ["振幅", fnum(qt.amplitude, 2, "%")],
            ["总市值", qt.totalCap == null || !isFinite(qt.totalCap) ? null : shortVol(qt.totalCap)],
          ].filter((r) => r[1] != null);
        return `
        <div class="k-toolbar">
          <div class="k-group">
            ${[5, 30, 60, 120, 250]
              .map(
                (v) =>
                  `<button class="k-btn k-days ${v === d ? "active" : ""}" data-days="${v}">${v}日</button>`,
              )
              .join("")}
          </div>
          <div class="k-group">
            <button class="k-btn k-type ${cfg.type === "candle" ? "active" : ""}" data-type="candle">蜡烛</button>
            <button class="k-btn k-type ${cfg.type === "line" ? "active" : ""}" data-type="line">折线</button>
          </div>
          <div class="k-group">
            ${[5, 10, 20]
              .map(
                (m) =>
                  `<button class="k-btn k-ma ${cfg.ma[m] ? "active" : ""}" data-ma="${m}">MA${m}</button>`,
              )
              .join("")}
          </div>
          <button class="k-btn k-vol ${cfg.vol ? "active" : ""}" data-act="vol">量</button>
          <button class="k-btn k-volma ${cfg.vol && cfg.volMa ? "active" : ""}" data-act="volma" ${
            cfg.vol ? "" : "disabled"
          }>量均</button>
          <div class="k-group">
            <button class="k-btn k-boll ${cfg.boll ? "active" : ""}" data-act="boll">BOLL</button>
            ${["macd", "kdj", "rsi"]
              .map(
                (id) =>
                  `<button class="k-btn k-ind ${cfg.ind === id ? "active" : ""}" data-ind="${id}">${id.toUpperCase()}</button>`,
              )
              .join("")}
          </div>
          <div class="k-group">
            <button class="k-btn k-draw ${drawMode === "trend" ? "active" : ""}" data-draw="trend">趋势</button>
            <button class="k-btn k-draw ${drawMode === "hline" ? "active" : ""}" data-draw="hline">水平</button>
            <button class="k-btn" data-act="clear-lines" ${hasLines ? "" : "disabled"}>清除</button>
          </div>
          <button class="k-icon" data-act="full" title="${fullCode === code ? "退出全屏" : "全屏"}">${
            fullCode === code ? "⤡" : "⤢"
          }</button>
          <button class="k-icon" data-act="reload" title="刷新 K 线">↻</button>
        </div>
        <div class="k-legend">${legend}</div>
        ${
          detail.length
            ? `<div class="k-detail">${detail.map(([name, val]) => `<span>${name}<b>${val}</b></span>`).join("")}</div>`
            : ""
        }
        <div class="k-canvas-wrap ${cfg.ind !== "none" ? "has-ind" : ""}" data-code="${code}">
          <canvas class="k-canvas" aria-label="K 线图"></canvas>
          <div class="k-tip" hidden></div>
        </div>
        <div class="row-between k-meta k-meta-bottom">
          <span class="${tone} k-pct">区间 ${pct > 0 ? "+" : ""}${pct.toFixed(2)}%</span>
          <span class="hint">最低 ${Math.min(...o.map((r) => r.low)).toFixed(2)} · 最高 ${Math.max(...o.map((r) => r.high)).toFixed(2)}</span>
        </div>`;
      }

      function createKChart(wrap, rows, code, mode, initialLines, onChange) {
        let canvas = wrap.querySelector(".k-canvas"),
          tip = wrap.querySelector(".k-tip"),
          ctx = canvas.getContext("2d"),
          W = 0,
          H = 0,
          dpr = 1,
          hover = -1,
          geom = null,
          colors = {},
          hideTimer = null,
          drawMode = mode || "none",
          lines = Array.isArray(initialLines) ? initialLines.slice() : [],
          drawing = null,
          draft = null;

        function css(name, fallback) {
          let v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
          return v || fallback;
        }
        function readColors() {
          colors = {
            up: css("--up", "#c62828"),
            down: css("--down", "#2e7d32"),
            text: css("--text", "#111111"),
            muted: css("--muted", "#737373"),
            line: css("--line", "#e6e6e6"),
            card: css("--card", "#ffffff"),
            ma5: css("--ma5", "#111111"),
            ma10: css("--ma10", "#666666"),
            ma20: css("--ma20", "#9e9e9e"),
          };
        }
        function fmt(v) {
          return v == null || !isFinite(v) ? "--" : Number(v).toFixed(2);
        }
        function fmtVol(v) {
          if (v == null || !isFinite(v)) return "--";
          if (v >= 1e8) return (v / 1e8).toFixed(2) + " 亿";
          if (v >= 1e4) return (v / 1e4).toFixed(2) + " 万";
          return String(Math.round(v));
        }
        function resize() {
          let r = wrap.getBoundingClientRect();
          W = Math.max(260, Math.round(r.width));
          H = Math.max(190, Math.round(r.height));
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          canvas.style.width = W + "px";
          canvas.style.height = H + "px";
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          draw();
        }
        function layout() {
          let padL = 8,
            padR = 56,
            padT = 10,
            padB = 22,
            hasVol = !!chartCfg.vol,
            hasInd = !!chartCfg.ind && chartCfg.ind !== "none",
            volH = hasVol ? Math.min(68, Math.max(38, H * 0.16)) : 0,
            indH = hasInd ? Math.min(86, Math.max(52, H * 0.23)) : 0,
            gap = 12,
            priceH = Math.max(
              56,
              H - padT - padB - volH - indH - (hasVol ? gap : 0) - (hasInd ? gap : 0),
            ),
            plotW = W - padL - padR,
            hi = Math.max(...rows.map((r) => r.high)),
            lo = Math.min(...rows.map((r) => r.low));
          if (chartCfg.boll) {
            let boll = calcInd(rows).boll;
            boll.up.forEach((v) => {
              if (v != null) hi = Math.max(hi, v);
            });
            boll.dn.forEach((v) => {
              if (v != null) lo = Math.min(lo, v);
            });
          }
          if (!isFinite(hi) || !isFinite(lo) || hi === lo) {
            hi = lo + 1;
            lo -= 1;
          }
          let pad = (hi - lo) * 0.06;
          hi += pad;
          lo -= pad;
          let volTop = padT + priceH + (hasVol ? gap : 0),
            indTop = volTop + volH + (hasInd ? gap : 0),
            maxV = Math.max(...rows.map((r) => r.volume || 0), 1),
            slot = plotW / rows.length;
          geom = {
            padL,
            padR,
            padT,
            padB,
            priceH,
            volTop,
            volH,
            indTop,
            indH,
            plotW,
            slot,
            hi,
            lo,
            x: (i) => padL + slot * (i + 0.5),
            y: (p) => padT + ((hi - p) / (hi - lo)) * priceH,
            vy: (v) => volTop + volH - (v / maxV) * volH,
          };
        }
        function draw() {
          readColors();
          layout();
          const g = geom;
          ctx.clearRect(0, 0, W, H);
          ctx.font = "10px -apple-system, 'Segoe UI', sans-serif";
          ctx.textBaseline = "middle";

          for (let i = 0; i <= 4; i++) {
            let yy = g.padT + (g.priceH * i) / 4,
              p = g.hi - ((g.hi - g.lo) * i) / 4;
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(g.padL, Math.round(yy) + 0.5);
            ctx.lineTo(W - g.padR, Math.round(yy) + 0.5);
            ctx.stroke();
            ctx.fillStyle = colors.muted;
            ctx.textAlign = "left";
            ctx.fillText(fmt(p), W - g.padR + 6, yy);
          }

          let ticks = [
            ...new Set([
              0,
              Math.round((rows.length - 1) * 0.25),
              Math.round((rows.length - 1) * 0.5),
              Math.round((rows.length - 1) * 0.75),
              rows.length - 1,
            ]),
          ];
          ctx.fillStyle = colors.muted;
          ticks.forEach((i, pos) => {
            let xx = g.x(i),
              last = pos === ticks.length - 1;
            ctx.textAlign = pos === 0 ? "left" : last ? "right" : "center";
            ctx.fillText(rows[i].date.slice(5), pos === 0 ? g.padL : last ? W - g.padR : xx, H - 8);
          });

          if (chartCfg.vol) {
            ctx.fillStyle = colors.muted;
            ctx.textAlign = "left";
            ctx.textBaseline = "bottom";
            ctx.fillText("成交量", g.padL + 2, g.volTop - 2);
            ctx.textBaseline = "middle";
            let bw = Math.max(1, Math.min(g.slot * 0.62, 10));
            for (let i = 0; i < rows.length; i++) {
              let r = rows[i],
                yy = g.vy(r.volume || 0);
              ctx.globalAlpha = 0.55;
              ctx.fillStyle = r.close >= r.open ? colors.up : colors.down;
              ctx.fillRect(g.x(i) - bw / 2, yy, bw, g.volTop + g.volH - yy);
            }
            ctx.globalAlpha = 1;
            if (chartCfg.volMa) {
              [5, 10].forEach((m) => {
                if (rows.length < m) return;
                ctx.strokeStyle = m === 5 ? colors.ma10 : colors.ma20;
                ctx.lineWidth = 1;
                ctx.setLineDash(m === 10 ? [3, 3] : []);
                ctx.beginPath();
                let started = false;
                for (let i = m - 1; i < rows.length; i++) {
                  let sum = 0;
                  for (let j = i - m + 1; j <= i; j++) sum += rows[j].volume || 0;
                  let yy = g.vy(sum / m),
                    xx = g.x(i);
                  started ? ctx.lineTo(xx, yy) : (ctx.moveTo(xx, yy), (started = true));
                }
                ctx.stroke();
                ctx.setLineDash([]);
              });
            }
          }

          if (chartCfg.ind && chartCfg.ind !== "none") {
            let ind = calcInd(rows),
              top = g.indTop,
              h = g.indH,
              strokePath = (arr, col, dash, lw, sy) => {
                ctx.strokeStyle = col;
                ctx.lineWidth = lw || 1.2;
                ctx.lineJoin = "round";
                ctx.setLineDash(dash || []);
                ctx.beginPath();
                let started = false;
                for (let i = 0; i < arr.length; i++) {
                  if (arr[i] == null || !isFinite(arr[i])) {
                    started = false;
                    continue;
                  }
                  let xx = g.x(i),
                    yy = sy(arr[i]);
                  started ? ctx.lineTo(xx, yy) : (ctx.moveTo(xx, yy), (started = true));
                }
                ctx.stroke();
                ctx.setLineDash([]);
              };
            ctx.save();
            ctx.beginPath();
            ctx.rect(g.padL, top, g.plotW, h);
            ctx.clip();
            if (chartCfg.ind === "macd") {
              let vals = [...ind.macd.dif, ...ind.macd.dea, ...ind.macd.hist],
                mx = Math.max(...vals.map((v) => Math.abs(v)), 1e-6) * 1.12,
                mid = top + h / 2,
                sy = (v) => mid - (v / mx) * (h / 2 - 2);
              ctx.strokeStyle = colors.line;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(g.padL, Math.round(mid) + 0.5);
              ctx.lineTo(W - g.padR, Math.round(mid) + 0.5);
              ctx.stroke();
              let bw = Math.max(1, Math.min(g.slot * 0.5, 6));
              ctx.globalAlpha = 0.6;
              for (let i = 0; i < rows.length; i++) {
                let v = ind.macd.hist[i],
                  yy = sy(v);
                ctx.fillStyle = v >= 0 ? colors.up : colors.down;
                ctx.fillRect(g.x(i) - bw / 2, Math.min(yy, mid), bw, Math.max(1, Math.abs(yy - mid)));
              }
              ctx.globalAlpha = 1;
              strokePath(ind.macd.dif, colors.text, [], 1.2, sy);
              strokePath(ind.macd.dea, colors.muted, [4, 3], 1.2, sy);
              ctx.fillStyle = colors.muted;
              ctx.textAlign = "left";
              ctx.textBaseline = "top";
              ctx.fillText("MACD(12,26,9)", g.padL + 2, top + 2);
              ctx.textBaseline = "middle";
            } else if (chartCfg.ind === "kdj") {
              let all = [...ind.kdj.k, ...ind.kdj.d, ...ind.kdj.j],
                hi = Math.max(100, ...all),
                lo = Math.min(0, ...all),
                sy = (v) => top + ((hi - v) / (hi - lo)) * h;
              ctx.strokeStyle = colors.line;
              ctx.lineWidth = 1;
              ctx.setLineDash([3, 3]);
              [20, 80].forEach((lv) => {
                ctx.beginPath();
                ctx.moveTo(g.padL, Math.round(sy(lv)) + 0.5);
                ctx.lineTo(W - g.padR, Math.round(sy(lv)) + 0.5);
                ctx.stroke();
              });
              ctx.setLineDash([]);
              strokePath(ind.kdj.k, colors.text, [], 1.2, sy);
              strokePath(ind.kdj.d, colors.muted, [4, 3], 1.2, sy);
              strokePath(ind.kdj.j, colors.ma20, [2, 2], 1, sy);
              ctx.fillStyle = colors.muted;
              ctx.textAlign = "left";
              ctx.textBaseline = "top";
              ctx.fillText("KDJ(9,3,3)", g.padL + 2, top + 2);
              ctx.textBaseline = "middle";
            } else if (chartCfg.ind === "rsi") {
              let sy = (v) => top + ((100 - Math.max(0, Math.min(100, v))) / 100) * h;
              ctx.strokeStyle = colors.line;
              ctx.lineWidth = 1;
              ctx.setLineDash([3, 3]);
              [30, 70].forEach((lv) => {
                ctx.beginPath();
                ctx.moveTo(g.padL, Math.round(sy(lv)) + 0.5);
                ctx.lineTo(W - g.padR, Math.round(sy(lv)) + 0.5);
                ctx.stroke();
              });
              ctx.setLineDash([]);
              strokePath(ind.rsi, colors.text, [], 1.4, sy);
              ctx.fillStyle = colors.muted;
              ctx.textAlign = "left";
              ctx.textBaseline = "top";
              ctx.fillText("RSI(14)", g.padL + 2, top + 2);
              ctx.textBaseline = "middle";
            }
            ctx.restore();
          }

          if (chartCfg.type === "candle") {
            let bw = Math.max(1, Math.min(g.slot * 0.66, 10));
            for (let i = 0; i < rows.length; i++) {
              let r = rows[i],
                col = r.close >= r.open ? colors.up : colors.down,
                xx = Math.round(g.x(i)) + 0.5;
              ctx.strokeStyle = col;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(xx, g.y(r.high));
              ctx.lineTo(xx, g.y(r.low));
              ctx.stroke();
              let yo = g.y(r.open),
                yc = g.y(r.close),
                top = Math.min(yo, yc);
              ctx.fillStyle = col;
              ctx.fillRect(g.x(i) - bw / 2, top, bw, Math.max(1, Math.abs(yc - yo)));
            }
          } else {
            ctx.strokeStyle = colors.text;
            ctx.lineWidth = 1.5;
            ctx.lineJoin = "round";
            ctx.lineCap = "round";
            ctx.beginPath();
            rows.forEach((r, i) => {
              let xx = g.x(i),
                yy = g.y(r.close);
              i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy);
            });
            ctx.stroke();
          }

          [5, 10, 20].forEach((m) => {
            if (!chartCfg.ma[m] || rows.length < m) return;
            ctx.strokeStyle = m === 5 ? colors.ma5 : m === 10 ? colors.ma10 : colors.ma20;
            ctx.lineWidth = 1.2;
            ctx.lineJoin = "round";
            ctx.setLineDash(m === 20 ? [4, 3] : []);
            ctx.beginPath();
            let started = false;
            for (let i = m - 1; i < rows.length; i++) {
              let sum = 0;
              for (let j = i - m + 1; j <= i; j++) sum += rows[j].close;
              let xx = g.x(i),
                yy = g.y(sum / m);
              started ? ctx.lineTo(xx, yy) : (ctx.moveTo(xx, yy), (started = true));
            }
            ctx.stroke();
            ctx.setLineDash([]);
          });

          if (chartCfg.boll) {
            let boll = calcInd(rows).boll,
              sy = (v) => g.y(v),
              strokePath = (arr, col, dash) => {
                ctx.strokeStyle = col;
                ctx.lineWidth = 1;
                ctx.setLineDash(dash || []);
                ctx.beginPath();
                let started = false;
                for (let i = 0; i < arr.length; i++) {
                  if (arr[i] == null) {
                    started = false;
                    continue;
                  }
                  let xx = g.x(i),
                    yy = sy(arr[i]);
                  started ? ctx.lineTo(xx, yy) : (ctx.moveTo(xx, yy), (started = true));
                }
                ctx.stroke();
                ctx.setLineDash([]);
              };
            ctx.save();
            ctx.beginPath();
            ctx.rect(g.padL, g.padT, g.plotW, g.priceH);
            ctx.clip();
            strokePath(boll.up, colors.ma10, []);
            strokePath(boll.mid, colors.ma20, [4, 3]);
            strokePath(boll.dn, colors.ma10, []);
            ctx.restore();
          }

          drawUserLines();

          if (drawMode === "none" && hover >= 0 && hover < rows.length) {
            let xx = Math.round(g.x(hover)) + 0.5,
              yy = g.y(rows[hover].close);
            ctx.strokeStyle = colors.muted;
            ctx.globalAlpha = 0.6;
            ctx.lineWidth = 1;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(xx, g.padT);
            ctx.lineTo(xx, g.padT + g.priceH);
            ctx.moveTo(g.padL, Math.round(yy) + 0.5);
            ctx.lineTo(W - g.padR, Math.round(yy) + 0.5);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.globalAlpha = 1;
            let label = fmt(rows[hover].close),
              tw = ctx.measureText(label).width;
            ctx.fillStyle = colors.card;
            ctx.fillRect(W - g.padR + 2, yy - 8, tw + 8, 16);
            ctx.strokeStyle = colors.line;
            ctx.strokeRect(W - g.padR + 2, yy - 8, tw + 8, 16);
            ctx.fillStyle = colors.text;
            ctx.textAlign = "left";
            ctx.fillText(label, W - g.padR + 6, yy);
          }
        }
        function dateIndex(date) {
          return rows.findIndex((r) => r.date === date);
        }
        function toPoint(ev) {
          if (!geom) return null;
          let r = canvas.getBoundingClientRect(),
            mx = ev.clientX - r.left,
            my = ev.clientY - r.top;
          if (mx < geom.padL || mx > W - geom.padR || my < geom.padT || my > geom.padT + geom.priceH)
            return null;
          let i = Math.round((mx - geom.padL) / geom.slot - 0.5);
          i = Math.max(0, Math.min(rows.length - 1, i));
          let price = geom.hi - ((my - geom.padT) / geom.priceH) * (geom.hi - geom.lo);
          return { i, date: rows[i].date, price };
        }
        function drawUserLines() {
          if (!geom) return;
          const g = geom;
          ctx.save();
          ctx.beginPath();
          ctx.rect(g.padL, g.padT, g.plotW, g.priceH);
          ctx.clip();
          const one = (l, isDraft) => {
            if (!l) return;
            ctx.strokeStyle = colors.text;
            ctx.globalAlpha = isDraft ? 0.55 : 0.9;
            if (l.type === "hline") {
              let y = g.y(l.price);
              if (y < g.padT || y > g.padT + g.priceH) return;
              ctx.lineWidth = 1.2;
              ctx.setLineDash([5, 4]);
              ctx.beginPath();
              ctx.moveTo(g.padL, y);
              ctx.lineTo(W - g.padR, y);
              ctx.stroke();
              ctx.setLineDash([]);
            } else if (l.type === "trend") {
              let i1 = dateIndex(l.a.date),
                i2 = dateIndex(l.b.date);
              if (i1 < 0 || i2 < 0) return;
              let x1 = g.x(i1),
                y1 = g.y(l.a.price),
                x2 = g.x(i2),
                y2 = g.y(l.b.price);
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(x2, y2);
              ctx.stroke();
              ctx.fillStyle = colors.text;
              ctx.globalAlpha = 1;
              [
                [x1, y1],
                [x2, y2],
              ].forEach(([x, y]) => {
                ctx.beginPath();
                ctx.arc(x, y, 2.5, 0, Math.PI * 2);
                ctx.fill();
              });
            }
            ctx.globalAlpha = 1;
          };
          lines.forEach((l) => one(l, false));
          if (draft) one(draft, true);
          ctx.restore();
          ctx.font = "10px -apple-system, 'Segoe UI', sans-serif";
          ctx.textBaseline = "middle";
          lines.forEach((l) => {
            if (l.type !== "hline") return;
            let y = g.y(l.price);
            if (y < g.padT || y > g.padT + g.priceH) return;
            let text = fmt(l.price),
              tw = ctx.measureText(text).width;
            ctx.fillStyle = colors.card;
            ctx.fillRect(W - g.padR + 2, y - 8, tw + 8, 16);
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = 1;
            ctx.strokeRect(W - g.padR + 2, y - 8, tw + 8, 16);
            ctx.fillStyle = colors.text;
            ctx.textAlign = "left";
            ctx.fillText(text, W - g.padR + 6, y);
          });
        }
        function showTip(i, clientX, clientY) {
          let r = rows[i];
          if (!r) return;
          let prev = i > 0 ? rows[i - 1].close : r.open,
            chg = prev ? ((r.close - prev) / prev) * 100 : 0,
            cls = chg > 0 ? "up" : chg < 0 ? "down" : "flat";
          tip.innerHTML = `<div class="k-tip-head"><b>${r.date}</b><span class="${cls}">${
            chg > 0 ? "+" : ""
          }${chg.toFixed(2)}%</span></div><div class="k-tip-grid"><span>开</span><b>${fmt(
            r.open,
          )}</b><span>高</span><b>${fmt(r.high)}</b><span>低</span><b>${fmt(
            r.low,
          )}</b><span>收</span><b>${fmt(r.close)}</b><span>量</span><b>${fmtVol(r.volume)}</b></div>`;
          tip.hidden = false;
          let wr = wrap.getBoundingClientRect(),
            tw = tip.offsetWidth,
            th = tip.offsetHeight,
            x = clientX - wr.left + 14,
            y = clientY - wr.top + 14;
          if (x + tw > wr.width - 8) x = clientX - wr.left - tw - 14;
          if (y + th > wr.height - 8) y = clientY - wr.top - th - 14;
          tip.style.left = Math.max(8, x) + "px";
          tip.style.top = Math.max(8, y) + "px";
        }
        function hideTip() {
          if (hideTimer) clearTimeout(hideTimer);
          tip.hidden = true;
          hover = -1;
          draw();
        }
        function onMove(ev) {
          if (drawMode === "trend" && drawing) {
            let p = toPoint(ev);
            if (p) {
              drawing.end = p;
              draft = {
                type: "trend",
                a: { date: drawing.start.date, price: drawing.start.price },
                b: { date: p.date, price: p.price },
              };
              draw();
            }
            return;
          }
          if (drawMode !== "none" || !geom) return;
          let r = canvas.getBoundingClientRect(),
            mx = ev.clientX - r.left,
            my = ev.clientY - r.top;
          if (mx < geom.padL || mx > W - geom.padR || my < geom.padT - 4) return hideTip();
          let i = Math.floor((mx - geom.padL) / geom.slot);
          i = Math.max(0, Math.min(rows.length - 1, i));
          if (i !== hover) {
            hover = i;
            draw();
          }
          showTip(i, ev.clientX, ev.clientY);
        }
        function onDown(ev) {
          if (drawMode === "hline") {
            let p = toPoint(ev);
            if (!p) return;
            lines.push({ type: "hline", price: p.price });
            onChange && onChange(lines.slice());
            draw();
            return;
          }
          if (drawMode === "trend") {
            let p = toPoint(ev);
            if (!p) return;
            drawing = { start: p, end: p };
            draft = {
              type: "trend",
              a: { date: p.date, price: p.price },
              b: { date: p.date, price: p.price },
            };
            if (canvas.setPointerCapture) canvas.setPointerCapture(ev.pointerId);
            draw();
            return;
          }
          if (canvas.setPointerCapture) canvas.setPointerCapture(ev.pointerId);
          onMove(ev);
        }
        function onUp(ev) {
          if (drawMode === "trend" && drawing) {
            let p = toPoint(ev) || drawing.end;
            if (p) drawing.end = p;
            let dx = (drawing.end.i - drawing.start.i) * (geom ? geom.slot : 0),
              dy = geom ? geom.y(drawing.end.price) - geom.y(drawing.start.price) : 0;
            if (Math.hypot(dx, dy) > 8) {
              lines.push({
                type: "trend",
                a: { date: drawing.start.date, price: drawing.start.price },
                b: { date: drawing.end.date, price: drawing.end.price },
              });
              onChange && onChange(lines.slice());
            }
            drawing = null;
            draft = null;
            draw();
            return;
          }
          if (drawMode !== "none") {
            drawing = null;
            draft = null;
            draw();
            return;
          }
          if (ev.pointerType === "mouse") return;
          hideTimer = setTimeout(hideTip, 1500);
        }
        let onTheme = () => {
            readColors();
            draw();
          },
          ro = new ResizeObserver(() => resize());
        ro.observe(wrap);
        document.addEventListener("dl:theme", onTheme);
        canvas.addEventListener("pointermove", onMove);
        canvas.addEventListener("pointerdown", onDown);
        canvas.addEventListener("pointerup", onUp);
        canvas.addEventListener("pointerleave", hideTip);
        function setMode(next) {
          drawMode = next || "none";
          drawing = null;
          draft = null;
          hover = -1;
          tip.hidden = true;
          canvas.classList.toggle("drawing", drawMode !== "none");
          draw();
        }
        function setLines(next) {
          lines = Array.isArray(next) ? next.slice() : [];
          draw();
        }
        canvas.classList.toggle("drawing", drawMode !== "none");
        resize();
        return {
          destroy: () => {
            ro.disconnect();
            document.removeEventListener("dl:theme", onTheme);
            canvas.removeEventListener("pointermove", onMove);
            canvas.removeEventListener("pointerdown", onDown);
            canvas.removeEventListener("pointerup", onUp);
            canvas.removeEventListener("pointerleave", hideTip);
            if (hideTimer) clearTimeout(hideTimer);
          },
          setMode,
          setLines,
        };
      }

      function mountChart(code) {
        if (chartCleanup) {
          chartCleanup();
          chartCleanup = null;
        }
        let card = g.querySelector(`.k-card[data-kcode="${code}"]`),
          wrap = card && card.querySelector(".k-canvas-wrap"),
          data = x[code];
        if (!wrap || !data || !data.rows || !data.rows.length) return;
        chartApi = createKChart(wrap, data.rows, code, drawMode, getLines(code), (list) => {
          setLines(code, list);
          let btn = g.querySelector(`.k-card[data-kcode="${code}"] [data-act="clear-lines"]`);
          if (btn) btn.disabled = !list.length;
        });
        chartCleanup = chartApi.destroy;
        document.body.classList.toggle("k-full-open", fullCode === code);
      }
      function S(o, v = 1e4) {
        let E = new AbortController(),
          $ = setTimeout(() => E.abort(), v);
        return fetch(o, { signal: E.signal }).finally(() => clearTimeout($));
      }
      async function T(o, d = days) {
        let v = s.find((E) => E.endsWith(o)) || o;
        try {
          let E = await S(`/api/kline?code=${encodeURIComponent(v)}&days=${d}`).then(($) => $.json());
          x[o] = { days: d, rows: Array.isArray(E) ? E : [] };
        } catch {
          x[o] = { days: d, rows: [] };
        }
      }
      function flattenPicks(v) {
        if (!v || typeof v !== "object") return [];
        let hot = Array.isArray(v.hot) ? v.hot : [],
          opp = Array.isArray(v.opportunities) ? v.opportunities : [];
        const one = (x, group, tag) =>
          x && x.code
            ? {
                ...x,
                group,
                tag: x.tag || tag,
                reason: x.reason || "",
                serverTime: x.serverTime || Date.now(),
              }
            : null;
        return [
          ...hot.map((x) => one(x, "hot", "热门")),
          ...opp.map((x) => one(x, "opp", "机会")),
        ].filter(Boolean);
      }
      async function refreshPickQuotes(list) {
        if (!list.length) return list;
        try {
          let q = await (
            await S("/api/quotes?codes=" + encodeURIComponent(list.map((x) => x.code).join(",")))
          ).json();
          if (!Array.isArray(q)) return list;
          let map = new Map(list.map((x) => [x.code.replace(/^(sh|sz)/, ""), x]));
          q.forEach((v) => {
            let old = map.get(String(v.code).replace(/^(sh|sz)/, ""));
            if (old) {
              [
                "price",
                "prev",
                "change",
                "changePct",
                "open",
                "high",
                "low",
                "amount",
                "turnover",
                "pe",
                "pb",
                "amplitude",
                "totalCap",
                "floatCap",
              ].forEach((f) => {
                if (v[f] != null) old[f] = v[f];
              });
              old.serverTime = v.serverTime;
            }
          });
          return [...map.values()];
        } catch {
          return list;
        }
      }
      async function m(mark = false, force = false) {
        const seq = ++stockSeq;
        let meta = r("#st-meta");
        if (meta) meta.textContent = "刷新中…";
        if (stockMode === "picks") {
          let today = be();
          if (!force && picksCache && picksCache.date === today) {
            let cached = flattenPicks(picksCache);
            if (cached.length) {
              let merged = await refreshPickQuotes(cached);
              if (seq !== stockSeq) return;
              c = merged;
              b();
              return;
            }
          }
          try {
            let v = await (await S("/api/picks", 15000)).json();
            if (seq !== stockSeq) return;
            let list = flattenPicks(v);
            if (!list.length) throw new Error("今日推荐为空");
            picksCache = v;
            localStorage.setItem("dl.stock.picks", JSON.stringify(v));
            c = list;
            b();
            mark && D();
          } catch (e) {
            if (seq !== stockSeq) return;
            let fallback = picksCache ? flattenPicks(picksCache) : [];
            if (fallback.length) {
              c = fallback;
              b();
              let el = r("#st-meta");
              if (el)
                el.textContent = `推荐更新失败，展示 ${picksCache.date || "上次"} 缓存：${
                  e.name === "AbortError" || e.message === "The user aborted a request."
                    ? "请求超时"
                    : e.message
                }`;
            } else {
              stockMode = "mine";
              I();
            }
          }
          return;
        }
        try {
          let v = await (await S("/api/quotes?codes=" + encodeURIComponent(s.join(",")))).json();
          if (seq !== stockSeq) return;
          if (v.error) throw new Error(v.error);
          ((c = v), b(), mark && D());
        } catch (o) {
          if (seq !== stockSeq) return;
          let el = r("#st-meta");
          if (el)
            el.textContent = `行情获取失败：${
              o.name === "AbortError" || o.message === "The user aborted a request."
                ? "请求超时"
                : o.message
            }（请检查网络）`;
        }
      }
      async function loadIndex() {
        try {
          let v = await (await S("/api/quotes?codes=sh000001,sz399001,sz399006")).json();
          // 行情接口返回裸 6 位代码，这里映射回完整代码，供分时请求使用
          let want = ["sh000001", "sz399001", "sz399006"];
          idx = Array.isArray(v)
            ? v.map((q) => {
                let full = want.find((f2) => f2.slice(2) === String(q.code).replace(/^(sh|sz)/, ""));
                return full ? { ...q, code: full } : q;
              })
            : [];
        } catch {
          idx = [];
        }
        renderIdx();
      }
      refreshStock = () => {
        m(false);
        loadIndex();
      };
      function addCode() {
        let o = r("#st-code");
        if (!o) return;
        let v = o.value.trim().toLowerCase().replace(/[\s.]/g, "");
        let mm = /^(\d{6})(sh|sz)?$/.exec(v);
        // 裸 6 位代码自动补前缀：6/5/9 开头归沪市，其余归深市
        if (mm) v = (mm[2] || (/^[659]/.test(mm[1]) ? "sh" : "sz")) + mm[1];
        if (!ht.test(v)) {
          o.value = "";
          o.placeholder = "格式：sh600519 / 600519 / 000858.sz";
          return;
        }
        if (s.includes(v)) $t("已在自选中：" + v);
        else (s.push(v), y(), m());
        o.value = "";
      }
      function minuteTime(v) {
        v = String(v || "");
        return v.length === 4 ? v.slice(0, 2) + ":" + v.slice(2) : v;
      }
      async function loadMinute(code) {
        let seq = ++idxSeq;
        try {
          let v = await (await S(`/api/minute?code=${encodeURIComponent(code)}`, 10000)).json();
          if (seq !== idxSeq) return;
          idxCache[code] = v && v.points && v.points.length ? v : { points: [] };
        } catch {
          if (seq !== idxSeq) return;
          idxCache[code] = { points: [] };
        }
        renderIdx();
      }
      function minuteChart(d, code) {
        let pts = d.points,
          n = pts.length,
          prices = pts.map((p) => p.price);
        let hi = Math.max(...prices, d.prev == null ? -Infinity : d.prev),
          lo = Math.min(...prices, d.prev == null ? Infinity : d.prev);
        if (!isFinite(hi) || hi === lo) {
          hi = (isFinite(lo) ? lo : 0) + 1;
          lo = hi - 2;
        }
        let pad = (hi - lo) * 0.08;
        hi += pad;
        lo -= pad;
        let W = 320,
          H = 112,
          xf = (i) => (n > 1 ? (i / (n - 1)) * W : 0),
          yf = (v) => H - ((v - lo) / (hi - lo)) * H;
        let sv = 0,
          sa = 0,
          avgPts = [];
        pts.forEach((p, i) => {
          let v = p.volume || 0;
          sv += v;
          sa += v * p.price;
          if (sv > 0) avgPts.push(`${xf(i).toFixed(1)},${yf(sa / sv).toFixed(1)}`);
        });
        let line = pts.map((p, i) => `${xf(i).toFixed(1)},${yf(p.price).toFixed(1)}`).join(" ");
        let baseY = d.prev == null ? null : yf(d.prev).toFixed(1);
        let chg = d.changePct,
          cls = chg > 0 ? "up" : chg < 0 ? "down" : "flat",
          pct = chg == null ? "--" : `${chg > 0 ? "+" : ""}${chg.toFixed(2)}%`,
          val = d.price == null ? "--" : d.price.toFixed(2);
        return `
        <div class="m-head">
          <span class="m-name">${d.name || (idx.find((q) => q.code === code) || {}).name || code} 分时</span>
          <b class="m-val ${cls}">${val}</b>
          <span class="m-pct ${cls}">${pct}</span>
          <button class="k-icon" data-mreload="${code}" title="刷新分时">↻</button>
        </div>
        <svg class="m-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-label="分时图">
          ${baseY ? `<line class="m-base" x1="0" y1="${baseY}" x2="${W}" y2="${baseY}"/>` : ""}
          <polyline class="m-avg" points="${avgPts.join(" ")}"/>
          <polyline class="m-line" points="${line}"/>
        </svg>
        <div class="m-meta">
          <span>均价线（虚线）</span>
          ${d.prev == null ? "" : `<span>昨收 ${d.prev.toFixed(2)}</span>`}
          <span>${minuteTime(pts[0].time)} – ${minuteTime(pts[n - 1].time)}</span>
          ${d.date ? `<span>${d.date.slice(0, 4)}-${d.date.slice(4, 6)}-${d.date.slice(6, 8)}</span>` : ""}
        </div>`;
      }
      function renderIdx() {
        let el = r("#st-index");
        if (!el) return;
        if (!idx.length) {
          el.innerHTML = "";
          return;
        }
        let chart = "";
        if (idxOpen) {
          let d = idxCache[idxOpen];
          chart = `<div class="m-card" data-mcode="${idxOpen}">${
            d && d.loading
              ? '<p class="hint k-err">分时加载中…</p>'
              : d && d.points && d.points.length
                ? minuteChart(d, idxOpen)
                : '<p class="hint k-err">分时获取失败，点击重试</p>'
          }</div>`;
        }
        el.innerHTML =
          idx
            .map(($) => {
              let cls = $.changePct > 0 ? "up" : $.changePct < 0 ? "down" : "flat",
                pct = $.changePct == null ? "--" : `${$.changePct > 0 ? "+" : ""}${$.changePct.toFixed(2)}%`,
                val = $.price == null ? "--" : $.price.toFixed(2);
              return `<div class="idx-card ${idxOpen === $.code ? "open" : ""}" data-idx="${$.code}" role="button" tabindex="0" title="点击查看分时"><span class="idx-name">${$.name}</span><b class="idx-val ${cls}">${val}</b><span class="idx-pct ${cls}">${pct}</span></div>`;
            })
            .join("") + chart;
      }
      idxToggle = (code) => {
        if (idxOpen === code) {
          idxOpen = null;
          renderIdx();
          return;
        }
        idxOpen = code;
        let d = idxCache[code];
        if (!d || d.loading || !d.points || !d.points.length) {
          idxCache[code] = { loading: true };
          renderIdx();
          loadMinute(code);
        } else renderIdx();
      };
      idxReload = (code) => {
        idxCache[code] = { loading: true };
        renderIdx();
        loadMinute(code);
      };
      idxSortToggle = (v) => {
        if (v && mineSort !== v) {
          mineSort = v;
          document.querySelectorAll("#st-mode [data-sort]").forEach((el) =>
            el.classList.toggle("active", el.getAttribute("data-sort") === v),
          );
          b();
        }
      };
      (r("#st-refresh").addEventListener("click", () => m(true, true)),
        r("#st-list").addEventListener("click", async (o) => {
          if (o.target.closest(".q-del")) {
            let $ = o.target.getAttribute("data-del");
            if (!$) return;
            ((s = s.filter((A) => A !== $ && !A.endsWith($))),
              (c = c.filter((A) => A.code !== $)),
              h === $ && (h = null),
              y(),
              b());
            return;
          }
          let kt = o.target.closest(".k-toolbar button");
          if (kt) {
            let card = kt.closest(".k-card"),
              code = card && card.getAttribute("data-kcode");
            if (!code) return;
            if (kt.classList.contains("k-days")) {
              let d = Number(kt.getAttribute("data-days")) || 30;
              days = d;
              chartCfg.days = d;
              saveChartCfg();
              h = code;
              x[code] = { days: d, rows: [], loading: true };
              b();
              await T(code, d);
              b();
            } else if (kt.classList.contains("k-type")) {
              chartCfg.type = kt.getAttribute("data-type") === "line" ? "line" : "candle";
              saveChartCfg();
              b();
            } else if (kt.classList.contains("k-ma")) {
              let m = Number(kt.getAttribute("data-ma"));
              chartCfg.ma[m] = !chartCfg.ma[m];
              saveChartCfg();
              b();
            } else if (kt.getAttribute("data-act") === "vol") {
              chartCfg.vol = !chartCfg.vol;
              saveChartCfg();
              b();
            } else if (kt.getAttribute("data-act") === "volma") {
              chartCfg.volMa = !chartCfg.volMa;
              saveChartCfg();
              b();
            } else if (kt.getAttribute("data-act") === "boll") {
              chartCfg.boll = !chartCfg.boll;
              saveChartCfg();
              b();
            } else if (kt.classList.contains("k-ind")) {
              let ind = kt.getAttribute("data-ind");
              chartCfg.ind = chartCfg.ind === ind ? "none" : ind;
              saveChartCfg();
              b();
            } else if (kt.classList.contains("k-draw")) {
              let m = kt.getAttribute("data-draw");
              drawMode = drawMode === m ? "none" : m;
              document.querySelectorAll(".k-toolbar .k-draw").forEach((el) =>
                el.classList.toggle("active", el.getAttribute("data-draw") === drawMode),
              );
              if (chartApi) chartApi.setMode(drawMode);
            } else if (kt.getAttribute("data-act") === "clear-lines") {
              if (!getLines(code).length) return;
              setLines(code, []);
              if (chartApi) chartApi.setLines([]);
              kt.disabled = true;
            } else if (kt.getAttribute("data-act") === "reload") {
              let d = x[code] ? x[code].days : days;
              x[code] = { days: d, rows: [], loading: true };
              b();
              await T(code, d);
              b();
            } else if (kt.getAttribute("data-act") === "full") {
              fullCode = fullCode === code ? null : code;
              document.body.classList.toggle("k-full-open", !!fullCode);
              b();
            }
            return;
          }
          let v = o.target.closest(".quote-row");
          if (!v) return;
          let E = v.getAttribute("data-code");
          if (E) {
            if (h === E) {
              ((h = null), b());
              return;
            }
            h = E;
            if (!x[E]) {
              x[E] = { days, rows: [], loading: true };
              b();
              await T(E);
            }
            b();
          }
        }),
        r("#st-mode").querySelectorAll("button").forEach((btn) =>
          btn.addEventListener("click", () => {
            let mode = btn.getAttribute("data-mode");
            if (!mode || mode === stockMode) return;
            stockMode = mode;
            if (fullCode) {
              fullCode = null;
              document.body.classList.remove("k-full-open");
            }
            I();
          }),
        ),
        (() => {
          let add = r("#st-add"),
            input = r("#st-code");
          if (!add || !input) return;
          add.addEventListener("click", () => addCode());
          input.addEventListener("keydown", (o) => {
            o.key === "Enter" && (o.preventDefault(), addCode());
          });
        })(),
        (L = () => {
          m(false);
          loadIndex();
        }),
        m(false),
        loadIndex());
    }
    function p() {
      if (a !== null) return i();
      let r = q(),
        b = n.filter((m) => r[m.id]).length,
        k = n.find((m) => !r[m.id]),
        S = ["全部", ...new Set(n.map((m) => m.category).filter(Boolean))],
        T = w === "全部" ? n : n.filter((m) => m.category === w);
      g.innerHTML = `
      <div class="card map-card has-tape">
        <div class="row-between">
          <h2 class="card-title">股票入门 · 闯关地图</h2>
          <span class="tag ${b === n.length ? "done" : ""}">${b}/${n.length} 已盖章</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${(b / n.length) * 100}%"></div></div>
        <p class="hint lesson-intro">沿地图逐关前进：正文 → 要点 → 小测验，答完即盖章。${k ? "标着「当前关」的就是下一站，从它继续。" : "全部通关，毕业！🎓"}</p>
        <div class="lesson-filters">
          ${S.map(
            (m) => `
            <button class="filter-chip ${m === w ? "active" : ""}" data-cat="${m}">
              ${m}<em>${m === "全部" ? n.length : n.filter((o) => o.category === m).length}</em>
            </button>`,
          ).join("")}
        </div>
        <div class="map-path">
          ${T.map(
            (m, i2) => {
              let done = !!r[m.id],
                cur = m === k,
                num = n.indexOf(m) + 1;
              return `
            <button class="map-node ${done ? "stamped" : ""} ${cur ? "current" : ""} ${i2 % 2 ? "alt" : ""}" data-lesson="${m.id}" type="button">
              <span class="map-num">${done ? "✓" : num}</span>
              <span class="map-text"><b>${m.title}</b><span class="hint">${m.category} · 约 ${m.minutes} 分钟 · ${m.quiz.length} 题</span></span>
              <span class="map-state">${done ? '<span class="seal seal-sm"><i>章</i></span>' : cur ? '<em class="map-cur">当前关</em>' : ""}</span>
            </button>`;
            },
          ).join("")}
          ${T.length ? "" : '<p class="hint center-text">该分类暂无关卡</p>'}
        </div>
      </div>
    `;
      g.querySelectorAll(".filter-chip").forEach((m) =>
        m.addEventListener("click", () => {
          ((w = m.getAttribute("data-cat")), p());
        }),
      );
      g.querySelectorAll(".map-node").forEach((m) =>
        m.addEventListener("click", () => {
          ((a = m.getAttribute("data-lesson")), (u = {}), p());
        }),
      );
    }
    function i() {
      let r = n.find((S) => S.id === a),
        k = !!q()[r.id];
      ((g.innerHTML = `
      <div class="card">
        <button class="btn small ghost" id="ls-back">\u2190 \u8FD4\u56DE\u95EF\u5173\u5730\u56FE</button>
        <h2 class="lesson-title">${r.title}</h2>
        <p class="hint">\u7B2C ${n.indexOf(r) + 1} \u8BFE \xB7 \u7EA6 ${r.minutes} \u5206\u949F</p>
        ${r.sections.map((S) => `<div class="lesson-sec"><h4>${S.h}</h4><p>${S.p}</p></div>`).join("")}
        <div class="points-box">
          <h4>\u{1F3AF} \u672C\u8BFE\u8981\u70B9</h4>
          <ul>${r.points.map((S) => `<li>${S}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="card">
        <h3 class="quiz-head">\u270F\uFE0F \u5C0F\u6D4B\u9A8C\uFF08${r.quiz.length} \u9898\uFF09</h3>
        ${r.quiz.map((S, T) => d(S, T)).join("")}
      </div>
      <div class="card center finish-card">
        <button class="btn primary" id="ls-done" ${k ? "disabled" : ""}>${k ? "\u672C\u5173\u5DF2\u76D6\u7AE0 \u2713" : "\u76D6\u7AE0 \u00B7 \u6807\u8BB0\u5B66\u5B8C\u8FD9\u8BFE"}</button>
      </div>
    `),
        g.querySelector("#ls-back").addEventListener("click", () => {
          ((a = null), p());
        }),
        g.querySelector("#ls-done").addEventListener("click", () => {
          let S = q();
          if (!S[r.id]) {
            S[r.id] = 1;
            f(S);
            localStorage.setItem(`dl.stock.review.${be()}`, "1");
            e.dispatchEvent(new CustomEvent("dl:task", { detail: { id: "stock_review" } }));
          }
          ((a = null), p());
        }),
        g.querySelectorAll(".opt").forEach((S) =>
          S.addEventListener("click", () => {
            let T = Number(S.getAttribute("data-q"));
            if (u[T] !== void 0) return;
            let m = r.quiz[T],
              o = Number(S.getAttribute("data-opt"));
            u[T] = o;
            let v = g.querySelector(`.quiz-q[data-qi="${T}"]`);
            (v.querySelectorAll(".opt").forEach((E) => {
              let $ = Number(E.getAttribute("data-opt"));
              ($ === m.a ? E.classList.add("correct") : $ === o && E.classList.add("wrong"),
                E.classList.add("locked"));
            }),
              v.querySelector(".explain").classList.remove("hidden"));
          }),
        ));
    }
    function d(r, b) {
      return `
      <div class="quiz-q" data-qi="${b}">
        <p class="quiz-title">${b + 1}. ${r.q}</p>
        ${r.options.map((k, S) => `<button class="opt" data-q="${b}" data-opt="${S}">${"ABCD"[S]}. ${k}</button>`).join("")}
        <div class="explain hidden">\u{1F4A1} ${r.explain}</div>
      </div>`;
    }
    (N.addEventListener("click", (r) => {
      let b = r.target.getAttribute("data-view");
      b && ((l = b), b === "lessons" && (a = null), M());
    }),
      M());
  }
  var _t = [1, 2, 4, 7, 15],
    vt = _t.length;
  function we(t) {
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  }
  function zt(t, e, n = new Date()) {
    let s = e ? Math.min(t + 1, vt) : 1,
      c = new Date(n);
    return (c.setDate(c.getDate() + _t[s - 1]), { box: s, due: we(c) });
  }
  function Rt(t) {
    try {
      let e = JSON.parse(t);
      return e && typeof e == "object" && !Array.isArray(e) ? e : {};
    } catch {
      return {};
    }
  }
  function Bt(t, e, n, s = 10) {
    let c = e
        .filter((a) => t[a.w] && t[a.w].due <= n)
        .sort((a, w) => (t[a.w].due < t[w.w].due ? -1 : 1))
        .map((a) => a.w),
      l = e
        .filter((a) => !t[a.w])
        .slice(0, s)
        .map((a) => a.w);
    return { date: n, queue: [...c, ...l], idx: 0 };
  }
  function ft(t) {
    let e = /^(.+?)\s+([\u4e00-\u9fff].*)$/.exec(t);
    return e ? { en: e[1], zh: e[2] } : { en: t, zh: "" };
  }
  var Pt = "dl.english.progress",
    Ft = "dl.english.today",
    ye = 5,
    dailyNew = () => {
      let v = Number(localStorage.getItem("dl.english.dailyNew"));
      return v === 5 || v === 10 || v === 15 || v === 20 ? v : ye;
    },
    F = () => {
      let t = new Date();
      return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    },
    mt = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5),
    R = null,
    Ht = null;
  function $t(t) {
    let e = document.getElementById("dl-toast");
    (e ||
      ((e = document.createElement("div")),
      (e.id = "dl-toast"),
      (e.className = "app-toast"),
      document.body.appendChild(e)),
      (e.textContent = t),
      e.classList.add("show"),
      clearTimeout(Ht),
      (Ht = setTimeout(() => e.classList.remove("show"), 2400)));
  }
  function ke() {
    if (!window.speechSynthesis) return null;
    let e = (speechSynthesis.getVoices() || []).filter((n) => /^en([-_]|$)/i.test(n.lang));
    return (
      e.find((n) => /google|samantha|karen|daniel|microsoft.*english/i.test(n.name)) || e[0] || null
    );
  }
  function Ut(t) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance > "u") {
      $t("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6717\u8BFB");
      return;
    }
    try {
      speechSynthesis.cancel();
      let e = new SpeechSynthesisUtterance(t);
      ((e.lang = "en-US"), (e.rate = 0.9), (e.pitch = 1));
      let n = ke();
      (n && (e.voice = n),
        (e.onerror = () =>
          $t(
            "\u6717\u8BFB\u5931\u8D25\uFF1A\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u7CFB\u7EDF\u8BED\u97F3",
          )),
        speechSynthesis.speak(e));
    } catch {
      $t(
        "\u6717\u8BFB\u5931\u8D25\uFF1A\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u7CFB\u7EDF\u8BED\u97F3",
      );
    }
  }
  function z(t) {
    let e = String(t || "").trim();
    if (e) {
      if (navigator.onLine !== !1)
        try {
          R && (R.pause(), (R = null));
          let n = new Audio(
            "https://dict.youdao.com/dictvoice?audio=" + encodeURIComponent(e) + "&type=2",
          );
          R = n;
          let s = !1,
            c = () => {
              s || ((s = !0), Ut(e));
            };
          n.onerror = c;
          let l = n.play();
          l && typeof l.catch == "function" && l.catch(c);
          return;
        } catch {}
      Ut(e);
    }
  }
  async function Se(t) {
    try {
      return (await navigator.clipboard.writeText(t), !0);
    } catch {}
    try {
      let e = document.createElement("textarea");
      ((e.value = t),
        (e.style.position = "fixed"),
        (e.style.opacity = "0"),
        document.body.appendChild(e),
        e.select());
      let n = document.execCommand("copy");
      return (e.remove(), n);
    } catch {
      return !1;
    }
  }
  async function Wt(t, e) {
    let [n, s, c] = await Promise.all([
        fetch("/english/data/wordbank.json").then((i) => i.json()),
        fetch("/english/content/articles.json")
          .then((i) => i.json())
          .then((i) => i.articles),
        fetch("/english/content/quotes.json")
          .then((i) => i.json())
          .then((i) => i.quotes),
      ]),
      l = Rt(localStorage.getItem(Pt)),
      a = JSON.parse(localStorage.getItem(Ft) || "null"),
      w = "words",
      u = -1;
    (!a || a.date !== F()) && ((a = Bt(l, n, F(), dailyNew())), x());
    function h() {
      localStorage.setItem(Pt, JSON.stringify(l));
    }
    function x() {
      localStorage.setItem(Ft, JSON.stringify(a));
    }
    function L() {
      localStorage.getItem(`dl.english.wordsDone.${F()}`) !== "1" &&
        (localStorage.setItem(`dl.english.wordsDone.${F()}`, "1"),
        e.dispatchEvent(new CustomEvent("dl:task", { detail: { id: "english_words" } })));
    }
    t.innerHTML = `
    <div class="subnav">
      <button data-view="words">\u80CC\u5355\u8BCD</button>
      <button data-view="reading">\u53CC\u8BED\u9605\u8BFB</button>
      <button data-view="quote">\u6BCF\u65E5\u4E00\u53E5</button>
      <button data-view="bank">\u8BCD\u5E93</button>
      <button data-view="wrong">\u9519\u8BCD\u672C</button>
      <button data-view="spell">听写</button>
      <button data-view="quiz">测验</button>
    </div>
    <div id="en-body"></div>
  `;
    let g = t.querySelector("#en-body"),
      N = t.querySelector(".subnav");
    function y() {
      (N.querySelectorAll("button").forEach((i) =>
        i.classList.toggle("active", i.getAttribute("data-view") === w),
      ),
        w === "words"
          ? C()
          : w === "reading"
            ? M()
            : w === "bank"
              ? D()
              : w === "wrong"
                ? Wb()
                : w === "spell"
                  ? SpellView()
                  : w === "quiz"
                    ? Quiz()
                    : p());
    }
    let q = "",
      f = null,
      spell = null,
      quiz = null,
      bkTag = "全部",
      bkStatus = "全部",
      qi = mt() % c.length;
    function D() {
      let i = q.trim().toLowerCase(),
        tagList = ["全部", ...new Set(n.map((o) => o.tag))],
        stList = ["全部", "未学", "已学", "错词"],
        d = n.filter((o) => {
          if (bkTag !== "全部" && o.tag !== bkTag) return false;
          if (bkStatus === "未学" && l[o.w]) return false;
          if (bkStatus === "已学" && !l[o.w]) return false;
          if (bkStatus === "错词" && !(l[o.w] && l[o.w].wrong > 0)) return false;
          return !i || o.w.toLowerCase().includes(i) || o.zh.includes(i) || o.tag.includes(i);
        }),
        r = (o) => !!l[o],
        b = (o) => (l[o] ? l[o].box : 0),
        k = f && d.some((o) => o.w === f) ? f : null,
        S = k ? n.find((o) => o.w === k) : null;
      g.innerHTML = `
      <div class="card">
        <div class="row-between">
          <h2 class="card-title">\u8BCD\u5E93 <span class="hint">${n.length} \u8BCD \xB7 \u5DF2\u5B66 ${n.filter((o) => r(o.w)).length}</span></h2>
        </div>
        <div class="search-box">
          <input id="bk-q" placeholder="\u641C\u7D22\u5355\u8BCD / \u4E2D\u6587 / \u5206\u7C7B\uFF08\u5982\uFF1A\u725B\u5E02\u3001\u8D22\u7ECF\uFF09" value="${q.replace(/"/g, "&quot;")}" autocomplete="off" />
          ${q ? '<button id="bk-clear" class="btn small ghost">\u6E05\u7A7A</button>' : ""}
        </div>
        <div class="bank-filters">
          ${tagList.map((t) => `<button class="filter-chip ${bkTag === t ? "active" : ""}" data-bktag="${t}">${t}</button>`).join("")}
        </div>
        <div class="bank-filters">
          ${stList.map((t) => `<button class="filter-chip ${bkStatus === t ? "active" : ""}" data-bkst="${t}">${t}</button>`).join("")}
        </div>
        <p class="hint">${i || bkTag !== "全部" || bkStatus !== "全部" ? `匹配 ${d.length} 个` : `按词库顺序，每天自动学 ${dailyNew()} 个新词；这里可随时查阅任何词。`}</p>
      </div>
      ${
        S
          ? `
        <div class="card word-detail">
          <div class="row-between">
            <span class="tag">${S.tag} \xB7 ${r(S.w) ? `\u5DF2\u5B66\xB7\u7B2C${b(S.w)}\u76D2` : "\u672A\u5B66"}</span>
            <button class="icon-btn" id="bk-tts" title="\u53D1\u97F3">\u{1F50A}</button>
          </div>
          <h2 class="word">${S.w}</h2>
          <p class="hint">${S.pos}</p>
          <p class="word-zh">${S.zh}</p>
          <div class="ex-block">
            <p class="word-ex">${S.ex}</p>
            <p class="word-ex-zh hint">${S.exZh}</p>
          </div>
          <div class="detail-block">
            <h4>\u{1F4CC} \u5E38\u7528\u642D\u914D</h4>
            <div class="chips">${S.phrases
              .map((o) => {
                let v = ft(o);
                return `<span class="chip phrase-chip" data-say="${v.en}">\u{1F50A} ${v.en} <em>${v.zh}</em></span>`;
              })
              .join("")}</div>
          </div>
          <div class="detail-block tip-block">
            <h4>\u{1F4A1} \u8BB0\u5FC6\u70B9</h4>
            <p>${S.tip}</p>
          </div>
          ${
            l[S.w]
              ? ""
              : `<div class="row-gap bk-actions"><button class="btn primary" id="bk-add-today">＋ 加入今日队列</button></div>`
          }
        </div>`
          : ""
      }
      <div class="card bank-list">
        ${
          d.length
            ? d
                .map(
                  (o) => `
          <div class="bank-row ${o.w === k ? "open" : ""}" data-w="${o.w}">
            <span class="dot ${r(o.w) ? "done" : ""}">${r(o.w) ? "\u2713" : ""}</span>
            <div class="bank-text"><b>${o.w}</b><span class="hint">${o.zh}</span></div>
            <span class="tag ${o.w === k ? "done" : ""}">${o.w === k ? "\u6536\u8D77" : "\u8BE6\u89E3"}</span>
          </div>`,
                )
                .join("")
            : '<p class="hint center-text">\u6CA1\u6709\u5339\u914D\u7684\u5355\u8BCD</p>'
        }
      </div>`;
      let T = g.querySelector("#bk-q");
      T.addEventListener("input", () => {
        ((q = T.value), D());
        let o = g.querySelector("#bk-q");
        (o.focus(), o.setSelectionRange(o.value.length, o.value.length));
      });
      g.querySelectorAll("[data-bktag]").forEach((o) =>
        o.addEventListener("click", () => {
          bkTag = o.getAttribute("data-bktag");
          D();
        }),
      );
      g.querySelectorAll("[data-bkst]").forEach((o) =>
        o.addEventListener("click", () => {
          bkStatus = o.getAttribute("data-bkst");
          D();
        }),
      );
      let m = g.querySelector("#bk-clear");
      (m &&
        m.addEventListener("click", () => {
          ((q = ""), D());
        }),
        g.querySelector("#bk-tts") &&
          g.querySelector("#bk-tts").addEventListener("click", () => z(k)),
        g
          .querySelectorAll(".phrase-chip")
          .forEach((o) => o.addEventListener("click", () => z(o.getAttribute("data-say")))),
        g.querySelectorAll(".bank-row").forEach((o) =>
          o.addEventListener("click", () => {
            let v = o.getAttribute("data-w");
            ((f = f === v ? null : v), D());
          }),
        ));
      let addBtn = g.querySelector("#bk-add-today");
      addBtn &&
        addBtn.addEventListener("click", () => {
          if (!S) return;
          if (a.queue.includes(S.w)) {
            $t("已在今日队列中");
            return;
          }
          a.queue.push(S.w);
          x();
          $t(`已加入今日队列：${S.w}`);
          D();
        });
    }
    function wbRows() {
      return Object.keys(l)
        .map((k) => {
          let d = n.find((o) => o.w === k),
            p = l[k] || {};
          return d && p.wrong ? { d, wrong: p.wrong, box: p.box || 0 } : null;
        })
        .filter(Boolean)
        .sort((a, b) => b.wrong - a.wrong || a.d.w.localeCompare(b.d.w));
    }
    function Wb() {
      let rows = wbRows();
      g.innerHTML = `
      <div class="card">
        <div class="row-between">
          <h2 class="card-title">错词本 <span class="hint">${rows.length} 词</span></h2>
          ${rows.length ? '<button class="btn small" id="wb-spell">🎧 开始听写</button>' : ""}
        </div>
        <p class="hint">背单词或听写答错的词会按次数记在这里；听写答对一次抵消一次错误，归零自动移出，也可手动清空。</p>
        ${
          rows.length
            ? `<div class="wb-list">${rows
                .map(
                  (r) => `
              <div class="wb-row">
                <div class="wb-main"><b>${r.d.w}</b><span class="hint">${r.d.zh} · 第 ${r.box} 盒</span></div>
                <span class="wb-count">错 ${r.wrong} 次</span>
                <button class="icon-btn" data-say="${r.d.w}" title="发音">🔊</button>
              </div>`,
                )
                .join("")}</div>
              <button class="btn ghost wb-clear" id="wb-clear">清空错词本</button>`
            : '<div class="center"><div class="big-emoji">✨</div><p class="hint">还没有错词，继续保持！</p></div>'
        }
      </div>`;
      let sp = g.querySelector("#wb-spell");
      sp &&
        sp.addEventListener("click", () => {
          spellStart(rows.map((r) => r.d.w));
        });
      let cl = g.querySelector("#wb-clear");
      cl &&
        cl.addEventListener("click", () => {
          if (!window.confirm("清空错词本记录？（单词复习进度不受影响）")) return;
          Object.keys(l).forEach((k) => {
            l[k].wrong = 0;
          });
          h();
          Wb();
        });
      g.querySelectorAll("[data-say]").forEach((b) =>
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          z(b.getAttribute("data-say"));
        }),
      );
    }
    function spellNorm(v) {
      return String(v || "")
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }
    function spellHint(w) {
      return w
        .split("")
        .map((ch, i) => {
          if (ch === " ") return '<i class="sp-gap">·</i>';
          if (/[A-Za-z]/.test(ch)) return i === 0 ? ch : "_";
          return ch;
        })
        .join(" ");
    }
    function spellShuffle(a) {
      a = a.slice();
      for (let i = a.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
    function spellQueue(custom) {
      let uniq = (a) => [...new Set(a)],
        wrong = n.filter((o) => l[o.w] && l[o.w].wrong > 0).map((o) => o.w),
        learned = n.filter((o) => l[o.w]).map((o) => o.w),
        rest = n.filter((o) => !l[o.w]).map((o) => o.w),
        base =
          custom && custom.length
            ? custom.slice()
            : uniq([...spellShuffle(wrong), ...spellShuffle(learned), ...spellShuffle(rest)]);
      base = base.filter((x) => n.some((o) => o.w === x)).slice(0, 10);
      return base.length ? base : n.slice(0, 10).map((o) => o.w);
    }
    function spellStats() {
      try {
        let s2 = JSON.parse(localStorage.getItem("dl.english.spell.stats") || "{}");
        return s2 && typeof s2 === "object" ? s2 : {};
      } catch {
        return {};
      }
    }
    function saveSpellStats(s2) {
      try {
        localStorage.setItem("dl.english.spell.stats", JSON.stringify(s2));
      } catch {}
    }
    function spellStart(custom) {
      spell = {
        queue: spellQueue(custom),
        idx: 0,
        mode: spell && spell.mode === "audio" ? "audio" : "zh",
        score: 0,
        wrong: [],
        answered: null,
        last: "",
        counted: false,
      };
      w = "spell";
      y();
    }
    function spellNext() {
      if (!spell) return;
      spell.idx += 1;
      spell.answered = null;
      spell.last = "";
      if (spell.idx >= spell.queue.length) spellDone();
      else SpellView();
    }
    function spellDone() {
      let total = spell.queue.length,
        ok = spell.score,
        bad = spell.wrong,
        pct = total ? Math.round((ok / total) * 100) : 0;
      if (!spell.counted) {
        spell.counted = true;
        let st = spellStats();
        st.rounds = (Number(st.rounds) || 0) + 1;
        saveSpellStats(st);
      }
      g.innerHTML = `
      <div class="card center">
        <div class="big-emoji">${pct >= 80 ? "🎉" : pct >= 50 ? "💪" : "📚"}</div>
        <h2>听写完成</h2>
        <div class="stat-row">
          <span class="chip">得分 ${ok}/${total}</span>
          <span class="chip">正确率 ${pct}%</span>
        </div>
        ${
          bad.length
            ? `<p class="hint">需要再练：</p><div class="spell-wrong-list">${bad
                .map((x) => `<button class="chip" data-say="${x}">${x}</button>`)
                .join("")}</div>`
            : '<p class="hint">全部拼对，状态不错！</p>'
        }
        <div class="stack">
          ${
            bad.length
              ? `<button class="btn primary" id="spell-retry">重练错词（${bad.length} 个）</button>`
              : ""
          }
          <div class="row-gap">
            <button class="btn ${bad.length ? "" : "primary"}" id="spell-again">再来一轮</button>
            <button class="btn" id="spell-wrongbook">查看错词本</button>
          </div>
        </div>
      </div>`;
      let retry = g.querySelector("#spell-retry");
      retry && retry.addEventListener("click", () => spellStart(bad.slice()));
      g.querySelector("#spell-again").addEventListener("click", () => spellStart());
      g.querySelector("#spell-wrongbook").addEventListener("click", () => {
        w = "wrong";
        y();
      });
      g.querySelectorAll("[data-say]").forEach((b) =>
        b.addEventListener("click", () => z(b.getAttribute("data-say"))),
      );
    }
    function SpellView() {
      if (!spell) return spellStart();
      if (spell.idx >= spell.queue.length) return spellDone();
      let word = n.find((o) => o.w === spell.queue[spell.idx]),
        total = spell.queue.length,
        noTts = !("speechSynthesis" in window),
        fb = spell.answered,
        audio = spell.mode === "audio" && !noTts,
        last = String(spell.last || "")
          .replace(/&/g, "&amp;")
          .replace(/"/g, "&quot;")
          .replace(/</g, "&lt;");
      g.innerHTML = `
      <div class="card spell-card">
        <div class="spell-head">
          <div class="spell-modes">
            <button data-mode="zh" class="${spell.mode === "zh" ? "active" : ""}">看中文拼写</button>
            <button data-mode="audio" class="${spell.mode === "audio" ? "active" : ""}">听发音拼写</button>
          </div>
          <span class="tag">${spell.idx + 1} / ${total}</span>
        </div>
        <div class="spell-body">
          <p class="hint">${audio ? "点喇叭听发音，拼出英文单词" : "根据中文意思，拼出英文单词"}</p>
          <div class="spell-zh">${audio ? "🔊 听发音" : word.zh}</div>
          <p class="hint">${audio ? "听不清可以点下方「发音」重播" : word.pos}</p>
          <div class="spell-hint">${spellHint(word.w)}</div>
          <input id="spell-input" class="spell-input" autocomplete="off" autocapitalize="off" spellcheck="false" value="${fb ? last : ""}" placeholder="${fb ? "" : "输入英文单词，回车提交"}" ${fb ? "disabled" : ""} />
          <div class="spell-actions">
            <button class="btn small ghost" id="spell-say">🔊 发音</button>
            <button class="btn primary" id="spell-submit">${fb ? "下一题" : "提交"}</button>
          </div>
          ${
            fb
              ? `<div class="spell-fb ${fb === "ok" ? "ok" : "no"}">
                  ${fb === "ok" ? `✓ 拼写正确：<b>${word.w}</b>` : `✗ 正确答案：<b>${word.w}</b>`}
                  <span class="hint"> ${word.zh}</span>
                </div>`
              : ""
          }
        </div>
      </div>
      <p class="hint center-text">答对 ${spell.score} 题 · 答错 ${spell.wrong.length} 题</p>`;
      let input = g.querySelector("#spell-input"),
        submit = g.querySelector("#spell-submit");
      function submitNow() {
        if (spell.answered) return spellNext();
        let val = input.value;
        if (!val.trim()) {
          input.focus();
          return;
        }
        let ok = spellNorm(val) === spellNorm(word.w);
        spell.last = val;
        spell.answered = ok ? "ok" : "no";
        let st = spellStats();
        st.total = (Number(st.total) || 0) + 1;
        if (ok) {
          spell.score += 1;
          st.correct = (Number(st.correct) || 0) + 1;
          if (l[word.w] && l[word.w].wrong > 0) {
            l[word.w].wrong = Math.max(0, l[word.w].wrong - 1);
            if (!l[word.w].wrong) delete l[word.w].wrong;
            h();
          }
        } else {
          spell.wrong.push(word.w);
          let p = l[word.w] || { box: 0, due: "" };
          p.wrong = (p.wrong || 0) + 1;
          l[word.w] = p;
          h();
        }
        saveSpellStats(st);
        SpellView();
      }
      submit.addEventListener("click", submitNow);
      input &&
        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            submitNow();
          }
        });
      g.querySelector("#spell-say").addEventListener("click", () => z(word.w));
      g.querySelectorAll(".spell-modes button").forEach((b) =>
        b.addEventListener("click", () => {
          spell.mode = b.getAttribute("data-mode");
          if (spell.mode === "audio" && noTts) $t("当前浏览器不支持语音朗读，已显示中文提示");
          SpellView();
        }),
      );
      if (audio && !fb) {
        try {
          z(word.w);
        } catch {}
      }
      if (!fb && input) input.focus();
    }
    function quizStats() {
      try {
        let s2 = JSON.parse(localStorage.getItem("dl.english.quiz.stats") || "{}");
        return s2 && typeof s2 === "object" ? s2 : {};
      } catch {
        return {};
      }
    }
    function saveQuizStats(s2) {
      try {
        localStorage.setItem("dl.english.quiz.stats", JSON.stringify(s2));
      } catch {}
    }
    function quizStart() {
      let learned = n.filter((o) => l[o.w]).map((o) => o.w);
      if (learned.length < 4) learned = n.map((o) => o.w);
      let qs = spellShuffle(learned)
        .slice(0, Math.min(10, learned.length))
        .map((w) => {
          let correct = n.find((o) => o.w === w);
          let options = spellShuffle([correct, ...spellShuffle(n.filter((o) => o.w !== w)).slice(0, 3)]);
          return { w, dir: Math.random() < 0.5 ? "en2zh" : "zh2en", options, a: options.indexOf(correct) };
        });
      quiz = { qs, idx: 0, score: 0, wrong: [], answered: null, pick: -1, counted: false };
      w = "quiz";
      y();
    }
    function Quiz() {
      if (!quiz) return quizStart();
      if (quiz.idx >= quiz.qs.length) return quizDone();
      let q = quiz.qs[quiz.idx],
        total = quiz.qs.length,
        fb = quiz.answered,
        correct = q.options[q.a],
        prompt = q.dir === "en2zh" ? correct.w : correct.zh,
        sub = q.dir === "en2zh" ? "选择正确的中文意思" : "选择对应的英文单词";
      g.innerHTML = `
      <div class="card spell-card">
        <div class="spell-head">
          <span class="tag">${q.dir === "en2zh" ? "英文选义" : "看义选词"}</span>
          <span class="tag">${quiz.idx + 1} / ${total}</span>
        </div>
        <div class="spell-body">
          <p class="hint">${sub}</p>
          <div class="quiz-prompt">${prompt}</div>
          <div class="quiz-opts">
            ${q.options
              .map(
                (o, i) =>
                  `<button class="opt ${
                    fb
                      ? i === q.a
                        ? "correct"
                        : i === quiz.pick
                          ? "wrong"
                          : "locked"
                      : quiz.pick === i
                        ? "picked"
                        : ""
                  }" data-qopt="${i}" ${fb ? "disabled" : ""}>${"ABCD"[i]}. ${q.dir === "en2zh" ? o.zh : o.w}</button>`,
              )
              .join("")}
          </div>
          ${
            fb
              ? `<div class="spell-fb ${fb === "ok" ? "ok" : "no"}">
                  ${fb === "ok" ? `✓ 回答正确：<b>${correct.w}</b> ${correct.zh}` : `✗ 正确答案：<b>${correct.w}</b> ${correct.zh}`}
                </div>`
              : ""
          }
          <div class="spell-actions">
            <button class="btn small ghost" id="quiz-say">🔊 发音</button>
            <button class="btn primary" id="quiz-submit">${fb ? (quiz.idx + 1 >= total ? "看结果" : "下一题") : "提交"}</button>
          </div>
        </div>
      </div>
      <p class="hint center-text">答对 ${quiz.score} 题 · 答错 ${quiz.wrong.length} 题</p>`;
      let submit = g.querySelector("#quiz-submit");
      function submitNow() {
        if (quiz.answered) {
          quiz.idx += 1;
          quiz.answered = null;
          quiz.pick = -1;
          Quiz();
          return;
        }
        if (quiz.pick < 0) {
          $t("先选择一个答案");
          return;
        }
        let ok = quiz.pick === q.a;
        quiz.answered = ok ? "ok" : "no";
        let st = quizStats();
        st.total = (Number(st.total) || 0) + 1;
        if (ok) {
          quiz.score += 1;
          st.correct = (Number(st.correct) || 0) + 1;
          if (l[q.w] && l[q.w].wrong > 0) {
            l[q.w].wrong = Math.max(0, l[q.w].wrong - 1);
            if (!l[q.w].wrong) delete l[q.w].wrong;
            h();
          }
        } else {
          quiz.wrong.push(q.w);
          let p = l[q.w] || { box: 0, due: "" };
          p.wrong = (p.wrong || 0) + 1;
          l[q.w] = p;
          h();
        }
        saveQuizStats(st);
        Quiz();
      }
      submit.addEventListener("click", submitNow);
      g.querySelectorAll("[data-qopt]").forEach((b) =>
        b.addEventListener("click", () => {
          if (quiz.answered) return;
          quiz.pick = Number(b.getAttribute("data-qopt"));
          g.querySelectorAll("[data-qopt]").forEach((el) => el.classList.toggle("picked", el === b));
        }),
      );
      g.querySelector("#quiz-say").addEventListener("click", () => z(correct.w));
    }
    function quizDone() {
      let total = quiz.qs.length,
        ok = quiz.score,
        bad = quiz.wrong,
        pct = total ? Math.round((ok / total) * 100) : 0;
      if (!quiz.counted) {
        quiz.counted = true;
        let st = quizStats();
        st.rounds = (Number(st.rounds) || 0) + 1;
        saveQuizStats(st);
      }
      let st = quizStats();
      g.innerHTML = `
      <div class="card center">
        <div class="big-emoji">${pct >= 80 ? "🎉" : pct >= 50 ? "💪" : "📚"}</div>
        <h2>测验完成</h2>
        <div class="stat-row">
          <span class="chip">得分 ${ok}/${total}</span>
          <span class="chip">正确率 ${pct}%</span>
          <span class="chip">累计答对 ${st.correct || 0}/${st.total || 0}</span>
        </div>
        ${
          bad.length
            ? `<p class="hint">答错的词已进错词本：</p><div class="spell-wrong-list">${bad
                .map((x) => `<button class="chip" data-say="${x}">${x}</button>`)
                .join("")}</div>`
            : '<p class="hint">全部答对，状态不错！</p>'
        }
        <div class="row-gap">
          <button class="btn primary" id="quiz-again">再来一轮</button>
          <button class="btn" id="quiz-wrongbook">查看错词本</button>
        </div>
      </div>`;
      g.querySelector("#quiz-again").addEventListener("click", () => quizStart());
      g.querySelector("#quiz-wrongbook").addEventListener("click", () => {
        w = "wrong";
        y();
      });
      g.querySelectorAll("[data-say]").forEach((b) =>
        b.addEventListener("click", () => z(b.getAttribute("data-say"))),
      );
    }
    function limitRow() {
      let cur = dailyNew();
      return `<div class="daily-new">
        <span class="hint">每日新词</span>
        <div class="seg">${[5, 10, 15, 20]
          .map((v) => `<button type="button" data-new="${v}" class="${v === cur ? "active" : ""}">${v}</button>`)
          .join("")}</div>
      </div>`;
    }
    function bindLimitRow(root) {
      root.querySelectorAll("[data-new]").forEach((b) =>
        b.addEventListener("click", () => {
          let v = Number(b.getAttribute("data-new"));
          localStorage.setItem("dl.english.dailyNew", String(v));
          if (a.idx === 0) {
            a = Bt(l, n, F(), v);
            x();
            $t(`每日新词已设为 ${v} 个`);
          } else {
            $t(`每日新词已设为 ${v} 个，明天生效`);
          }
          C();
        }),
      );
    }
    function C() {
      if (a.idx >= a.queue.length) {
        L();
        let o = Object.keys(l).length,
          v = Object.values(l).filter((E) => E.box >= vt).length,
          unlearned = n.filter((E) => !l[E.w]),
          more = Math.min(dailyNew(), unlearned.length);
        g.innerHTML = `
        <div class="card center">
          <div class="big-emoji">\u{1F389}</div>
          <h2>\u4ECA\u65E5\u5355\u8BCD\u5DF2\u5B8C\u6210</h2>
          <div class="stat-row">
            <span class="chip">\u8BCD\u5E93\u8FDB\u5EA6 ${o}/${n.length}</span>
            <span class="chip">\u5DF2\u6BD5\u4E1A ${v} \u8BCD</span>
          </div>
          <p class="hint">\u660E\u5929\u4F1A\u6309\u9057\u5FD8\u66F2\u7EBF\u5B89\u6392\u590D\u4E60\u3002<br/>\u53EF\u4EE5\u5230\u300C\u8BCD\u5E93\u300D\u968F\u65F6\u67E5\u9605\u4EFB\u4F55\u8BCD\u7684\u642D\u914D\u4E0E\u8BB0\u5FC6\u70B9\u3002</p>
          ${
            more
              ? `<div class="stack"><button class="btn primary" id="words-more">再学 ${more} 个新词</button></div>`
              : ""
          }
          ${limitRow()}
        </div>`;
        bindLimitRow(g);
        let moreBtn = g.querySelector("#words-more");
        moreBtn &&
          moreBtn.addEventListener("click", () => {
            let extra = n
              .filter((E) => !l[E.w])
              .slice(0, dailyNew())
              .map((E) => E.w);
            if (!extra.length) return;
            a.queue = a.queue.concat(extra);
            x();
            C();
          });
        return;
      }
      let i = n.find((o) => o.w === a.queue[a.idx]),
        d = !l[i.w],
        r = d ? 0 : l[i.w].box;
      g.innerHTML = `
      ${limitRow()}
      <div class="card flashcard">
        <div class="fc-progress">${a.queue.map((o, v) => `<i class="${v < a.idx ? "done" : v === a.idx ? "cur" : ""}"></i>`).join("")}</div>
        <div class="row-between">
          <span class="tag">${i.tag} \xB7 ${d ? "\u65B0\u8BCD" : `\u590D\u4E60\xB7\u7B2C${r}\u76D2`}</span>
          <button class="icon-btn" id="tts-word" title="\u53D1\u97F3">\u{1F50A}</button>
        </div>
        <div class="fc-body">
          <h2 class="word">${i.w}</h2>
          <p class="hint fc-pos">${i.pos}</p>
          <p class="hint fc-tip">\u5148\u56DE\u60F3\u5B83\u7684\u4E2D\u6587\u610F\u601D\uFF0C\u518D\u663E\u793A\u7B54\u6848</p>
          <div id="fc-back" class="hidden">
            <p class="word-zh">${i.zh}</p>
            <div class="ex-block">
              <p class="word-ex">${i.ex}</p>
              <p class="word-ex-zh hint">${i.exZh}</p>
            </div>
            <div class="detail-block">
              <h4>\u{1F4CC} \u5E38\u7528\u642D\u914D</h4>
              <div class="chips">${i.phrases
                .map((o) => {
                  let { en: v, zh: E } = ft(o);
                  return `<span class="chip phrase-chip" data-say="${v}">\u{1F50A} ${v} <em>${E}</em></span>`;
                })
                .join("")}</div>
            </div>
            <div class="detail-block tip-block">
              <h4>\u{1F4A1} \u8BB0\u5FC6\u70B9</h4>
              <p>${i.tip}</p>
            </div>
          </div>
        </div>
        <div class="stack">
          <button class="btn primary" id="flip">\u663E\u793A\u7B54\u6848</button>
          <div class="row-gap hidden" id="grade">
            <button class="btn danger" id="wrong">\u53C8\u5FD8\u4E86</button>
            <button class="btn ok" id="right">\u8BB0\u4F4F\u4E86</button>
          </div>
        </div>
      </div>
      <p class="hint center-text">\u7B2C ${a.idx + 1} / ${a.queue.length} \u4E2A</p>
      <p class="kbd-hint center-text"><kbd>\u7A7A\u683C</kbd> \u7FFB\u9762 \xB7 <kbd>1</kbd> \u53C8\u5FD8\u4E86 \xB7 <kbd>2</kbd> \u8BB0\u4F4F\u4E86</p>
    `;
      let b = g.querySelector("#fc-back"),
        k = g.querySelector("#flip"),
        S = g.querySelector("#grade"),
        T = g.querySelector(".fc-tip");
      (g.querySelector("#tts-word").addEventListener("click", () => z(i.w)),
        k.addEventListener("click", () => {
          (b.classList.remove("hidden"),
            T && T.classList.add("hidden"),
            k.classList.add("hidden"),
            S.classList.remove("hidden"),
            z(i.w));
        }),
        g
          .querySelectorAll(".phrase-chip")
          .forEach((o) => o.addEventListener("click", () => z(o.getAttribute("data-say")))),
        g.querySelector("#wrong").addEventListener("click", () => m(!1)),
        g.querySelector("#right").addEventListener("click", () => m(!0)));
      bindLimitRow(g);
      function m(o) {
        let v = l[i.w] || { box: 0, due: "" };
        o || (v.wrong = (v.wrong || 0) + 1);
        ((l[i.w] = Object.assign(zt(v.box, o), { wrong: v.wrong || 0 })), h(), (a.idx += 1), x(), C());
      }
    }
    function readDone() {
      try {
        let v = JSON.parse(localStorage.getItem("dl.english.readingDone") || "[]");
        return Array.isArray(v) ? v : [];
      } catch {
        return [];
      }
    }
    function markReadArticle(id) {
      let list = readDone();
      if (!list.includes(id)) {
        list.push(id);
        localStorage.setItem("dl.english.readingDone", JSON.stringify(list));
      }
    }
    function M() {
      if (u >= 0) {
        let d = s[u],
          r = localStorage.getItem(`dl.english.reading.${F()}`),
          wasRead = readDone().includes(d.id);
        ((g.innerHTML = `
        <div class="card">
          <button class="btn small ghost" id="rd-back">\u2190 \u8FD4\u56DE\u5217\u8868</button>
          <h2 class="card-title">${d.title}</h2>
          <p class="hint">约 ${d.minutes} 分钟 · 段落对照 + 讲解 ${wasRead ? '<span class="tag done">已读</span>' : ""}</p>
          ${d.paras.map((b) => `<p class="rd-en">${b.en}</p><p class="rd-zh hint">${b.zh}</p>`).join("")}
          <div class="notes-block">
            <h4>\u{1F4DD} \u8BED\u6CD5\u4E0E\u8868\u8FBE\u8BB2\u89E3</h4>
            <ul>${d.notes.map((b) => `<li>${b}</li>`).join("")}</ul>
          </div>
          <h4 class="vocab-head">\u{1F50A} \u8BCD\u6C47\u8868\uFF08\u70B9\u51FB\u53D1\u97F3\uFF09</h4>
          <div class="vocab">${d.vocab.map((b) => `<span class="chip vocab-chip" data-say="${b.w}">\u{1F50A} ${b.w} ${b.zh}</span>`).join("")}</div>
          <button class="btn primary" id="rd-done" ${r === d.id ? "disabled" : ""}>
            ${r === d.id ? "\u4ECA\u65E5\u5DF2\u8BFB \u2713" : "\u6807\u8BB0\u5DF2\u8BFB\uFF0C\u5B8C\u6210\u6253\u5361"}</button>
        </div>`),
          g.querySelector("#rd-back").addEventListener("click", () => {
            ((u = -1), M());
          }),
          g.querySelector("#rd-done").addEventListener("click", () => {
            (localStorage.setItem(`dl.english.reading.${F()}`, d.id),
              markReadArticle(d.id),
              e.dispatchEvent(new CustomEvent("dl:task", { detail: { id: "english_reading" } })),
              M());
          }),
          g.querySelector(".vocab").addEventListener("click", (b) => {
            let k = b.target.getAttribute("data-say");
            k && z(k);
          }));
        return;
      }
      let i = mt() % s.length,
        doneIds = readDone();
      ((g.innerHTML = `
      <div class="card rd-list">
        <div class="rd-list-head">
          <div>
            <h2 class="card-title">双语阅读</h2>
            <p class="hint">每天一篇财经短文，段落对照 + 讲解 · 已读 ${doneIds.length}/${s.length}</p>
          </div>
          <div class="rd-head-actions">
            <span class="tag">${s.length} 篇</span>
            <button class="btn small" id="rd-random">随机一篇</button>
          </div>
        </div>
        ${s
          .map(
            (d, r) => `
          <button class="rd-row" data-open="${r}">
            <span class="rd-main">
              <span class="rd-top">
                <b class="rd-title">${d.title}</b>
                ${r === i ? '<span class="tag rec">今日推荐</span>' : ""}
                ${doneIds.includes(d.id) ? '<span class="tag done">已读</span>' : ""}
              </span>
              <span class="hint">\u7EA6 ${d.minutes} \u5206\u949F \xB7 ${d.vocab.length} \u4E2A\u8BCD\u6C47</span>
            </span>
            <span class="rd-go">\u9605\u8BFB \u203A</span>
          </button>`,
          )
          .join("")}
      </div>`),
        g.querySelectorAll("[data-open]").forEach((d) =>
          d.addEventListener("click", () => {
            ((u = Number(d.getAttribute("data-open"))), M());
          }),
        ),
        (() => {
          let rb = g.querySelector("#rd-random");
          rb &&
            rb.addEventListener("click", () => {
              let pool = s.map((_, idx) => idx).filter((idx) => idx !== i);
              u = pool.length ? pool[Math.floor(Math.random() * pool.length)] : i;
              M();
            });
        })());
    }
    function I(i) {
      if (i.audio)
        try {
          R && (R.pause(), (R = null));
          let d = new Audio(i.audio);
          R = d;
          let r = !1,
            b = () => {
              r || ((r = !0), z(i.en));
            };
          d.onerror = b;
          let k = d.play();
          k && typeof k.catch == "function" && k.catch(b);
          return;
        } catch {}
      z(i.en);
    }
    function p() {
      qi = ((qi % c.length) + c.length) % c.length;
      let i = c[qi];
      ((g.innerHTML = `
      <div class="card center quote-card">
        <div class="quote-mark" aria-hidden="true">\u201C</div>
        <p class="quote-en">${i.en}</p>
        <p class="word-zh">${i.zh}</p>
        <p class="hint">\u2014\u2014 ${i.who}</p>
        <div class="row-gap quote-actions">
          <button class="btn primary" id="tts-quote">\u{1F50A} \u8DDF\u8BFB</button>
          ${i.audio ? `<a class="btn" id="dl-quote" href="${i.audio}" download="每日一句-${qi + 1}.mp3">\u2B07\uFE0F \u4E0B\u8F7D\u97F3\u9891</a>` : ""}
          <button class="btn" id="copy-quote">\u{1F4CB} \u590D\u5236</button>
        </div>
        <div class="quote-nav">
          <button class="btn small ghost" id="quote-prev">‹ 上一句</button>
          <span class="hint">${qi + 1} / ${c.length}</span>
          <button class="btn small ghost" id="quote-next">下一句 ›</button>
        </div>
      </div>`),
        g.querySelector("#tts-quote").addEventListener("click", () => I(i)),
        g.querySelector("#quote-prev").addEventListener("click", () => {
          qi = (qi - 1 + c.length) % c.length;
          p();
        }),
        g.querySelector("#quote-next").addEventListener("click", () => {
          qi = (qi + 1) % c.length;
          p();
        }),
        g.querySelector("#copy-quote").addEventListener("click", async () => {
          let d = g.querySelector("#copy-quote"),
            r = await Se(`${i.en}
${i.zh}
\u2014\u2014 ${i.who}`);
          ((d.textContent = r ? "\u2705 \u5DF2\u590D\u5236" : "\u274C \u590D\u5236\u5931\u8D25"),
            setTimeout(() => {
              d.textContent = "\u{1F4CB} \u590D\u5236";
            }, 1500));
        }));
    }
    (N.addEventListener("click", (i) => {
      let d = i.target.getAttribute("data-view");
      d && ((w = d), d === "reading" && (u = -1), y());
    }),
      // 跨天后回到英语页：重建当日单词队列
      e.addEventListener("dl:show", (i) => {
        i.detail && i.detail.id === "english" && a.date !== F() && ((a = Bt(l, n, F(), dailyNew())), x(), y());
      }),
      document.addEventListener("keydown", (i) => {
        // 只在英语页可见时响应快捷键，避免在其他 Tab 误触发打分/翻面
        if (t.classList.contains("hidden")) return;
        if (w === "spell" && i.key === "Enter" && spell && spell.answered) {
          let tag = document.activeElement && document.activeElement.tagName;
          if (tag !== "INPUT") {
            i.preventDefault();
            let b = document.getElementById("spell-submit");
            b && b.click();
          }
          return;
        }
        if (w !== "words") return;
        let d = document.activeElement && document.activeElement.tagName;
        d === "INPUT" ||
          d === "TEXTAREA" ||
          (i.code === "Space" && document.getElementById("flip")
            ? (i.preventDefault(), document.getElementById("flip").click())
            : i.key === "1" && document.getElementById("wrong")
              ? (i.preventDefault(), document.getElementById("wrong").click())
              : i.key === "2" &&
                document.getElementById("right") &&
                (i.preventDefault(), document.getElementById("right").click()));
      }),
      y());
  }
  var Jt = (t) => String(t).padStart(2, "0");
  function j(t) {
    return String(t ?? "").replace(
      /[&<>"']/g,
      (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e],
    );
  }
  function bt(t, e = new Date()) {
    let n = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(String(t || ""));
    if (!n) return String(t || "");
    let [, s, c, l, a, w] = n,
      u = `${e.getFullYear()}-${Jt(e.getMonth() + 1)}-${Jt(e.getDate())}`;
    return `${s}-${c}-${l}` === u
      ? `${a}:${w}`
      : Number(s) === e.getFullYear()
        ? `${c}-${l} ${a}:${w}`
        : `${s}-${c}-${l} ${a}:${w}`;
  }
  var xe = [
    [
      "\u5B8F\u89C2",
      /(通胀|CPI|PPI|GDP|央行|利率|降息|加息|降准|财政|政策|汇率|人民币|美联储|非农|就业|国债|收益率|PMI|社融|关税|经济数据)/,
    ],
    [
      "\u516C\u53F8",
      /(公司|集团|股份|财报|业绩|营收|净利|回购|增持|减持|并购|收购|上市|IPO|退市|股东|董事长|中标|订单)/,
    ],
    [
      "\u5168\u7403",
      /(美股|纳斯达克|道指|标普|欧洲|日本|韩国|美元|比特币|币安|乌克兰|俄罗斯|特朗普|海外|全球市场)/,
    ],
    [
      "\u5E02\u573A",
      /(A股|沪指|深成指|创业板|指数|收盘|开盘|涨|跌|板块|资金|成交|北向|港股|恒生|期货|原油|黄金|商品|债市)/,
    ],
  ];
  function Yt(t, e = "") {
    let n = `${t || ""} ${e || ""}`;
    for (let [s, c] of xe) if (c.test(n)) return s;
    return "\u5176\u4ED6";
  }
  function wt(t, e = 30) {
    let n = new Set();
    return (Array.isArray(t) ? t : [])
      .filter((s) => s && s.title && /^https?:\/\//i.test(String(s.url || "")))
      .filter((s) => {
        let c = String(s.id || s.title);
        return n.has(c) ? !1 : (n.add(c), !0);
      })
      .slice(0, e)
      .map((s) => ({
        id: String(s.id || s.title),
        title: String(s.title).trim(),
        digest: String(s.digest || "")
          .replace(/^【[^】]*】\s*/, "")
          .trim(),
        time: String(s.time || "").trim(),
        url: String(s.url),
        content: Array.isArray(s.content)
          ? s.content.filter((c) => typeof c == "string" && c.trim()).slice(0, 40)
          : [],
        category: Yt(s.title, s.digest),
      }));
  }
  function Kt(t) {
    try {
      let e = JSON.parse(t);
      if (e && Array.isArray(e.items))
        return { updatedAt: Number(e.updatedAt) || 0, items: wt(e.items) };
    } catch {}
    return { updatedAt: 0, items: [] };
  }
  var Xt = "dl.news.cache",
    Ee = 5 * 60 * 1e3,
    Gt = [
      "\u5168\u90E8",
      "\u5B8F\u89C2",
      "\u516C\u53F8",
      "\u5168\u7403",
      "\u5E02\u573A",
      "\u5176\u4ED6",
    ];
  function Qt(t, e) {
    let n = Kt(localStorage.getItem(Xt)),
      s = n.items,
      c = n.updatedAt,
      l = !1,
      a = "",
      w = !1,
      u = "\u5168\u90E8",
      h = null,
      x = !1,
      L = "",
      kw = "",
      saved = [],
      rc = null;
    try {
      let sv = JSON.parse(localStorage.getItem("dl.news.saved") || "[]");
      if (Array.isArray(sv)) saved = sv.filter((it) => it && it.id && it.title);
    } catch {}
    function g() {
      try {
        localStorage.setItem(Xt, JSON.stringify({ updatedAt: c, items: s }));
      } catch {}
    }
    function N() {
      if (!c) return "";
      let p = new Date(c),
        i = p.toDateString() === new Date().toDateString(),
        d = `${String(p.getHours()).padStart(2, "0")}:${String(p.getMinutes()).padStart(2, "0")}`;
      return i ? d : `${p.getMonth() + 1}-${p.getDate()} ${d}`;
    }
    function y() {
      return s.find((p) => p.id === h) || saved.find((p) => p.id === h) || null;
    }
    function saveSaved() {
      try {
        localStorage.setItem("dl.news.saved", JSON.stringify(saved.slice(0, 200)));
      } catch {}
    }
    function isSaved(id) {
      return saved.some((p) => p.id === id);
    }
    function starItem(p) {
      let on = isSaved(p.id);
      return `<button type="button" class="news-star ${on ? "on" : ""}" data-star="${j(p.id)}" title="${on ? "取消收藏" : "收藏"}" aria-label="${on ? "取消收藏" : "收藏"}">${on ? "★" : "☆"}</button>`;
    }
    function toggleStar(id) {
      let idx = saved.findIndex((p) => p.id === id);
      if (idx >= 0) saved.splice(idx, 1);
      else {
        let item = s.find((p) => p.id === id);
        if (!item) return;
        saved.unshift({ ...item, content: item.content ? item.content.slice() : [] });
      }
      saveSaved();
      if (h) I();
      else {
        let body = t.querySelector("#news-body");
        if (body) {
          body.innerHTML = gridHtml();
          let filters = t.querySelector(".news-filters");
          if (filters) filters.outerHTML = D();
        } else I();
      }
    }
    async function q(p = !1) {
      if (!l) {
        if (!p && navigator.onLine === !1) {
          I();
          return;
        }
        ((l = !0), (a = ""), I());
        try {
          let d = await (await fetch("/api/news", { cache: "no-store" })).json();
          if (d.error) throw new Error(d.error);
          let r = new Map(s.map((k) => [k.id, k])),
            b = wt(d.items).map((k) => ({
              ...k,
              content: (r.get(k.id) && r.get(k.id).content) || k.content || [],
            }));
          b.length && ((s = b), (c = Number(d.updatedAt) || Date.now()), g());
        } catch {
          a =
            navigator.onLine === !1
              ? "\u5F53\u524D\u65E0\u7F51\u7EDC\uFF0C\u663E\u793A\u4E0A\u6B21\u7F13\u5B58"
              : "\u65B0\u95FB\u52A0\u8F7D\u5931\u8D25\uFF0C\u663E\u793A\u4E0A\u6B21\u7F13\u5B58";
        }
        ((l = !1), h && !y() && (h = null), I());
      }
    }
    async function f(p) {
      ((h = p), (L = ""));
      let i = y();
      rc = i;
      if ((I(), !(!i || i.content.length))) {
        if (navigator.onLine === !1) {
          ((L = "\u79BB\u7EBF\u72B6\u6001\uFF0C\u5148\u770B\u770B\u6458\u8981"), I());
          return;
        }
        ((x = !0), I());
        try {
          let r = await (
            await fetch("/api/news/article?url=" + encodeURIComponent(i.url), { cache: "no-store" })
          ).json();
          if (r.error) throw new Error(r.error);
          if (
            ((i.content = Array.isArray(r.paragraphs) ? r.paragraphs.filter(Boolean) : []),
            !i.content.length)
          )
            throw new Error("empty");
          g();
          let svItem = saved.find((x) => x.id === i.id);
          if (svItem) {
            svItem.content = i.content;
            saveSaved();
          }
        } catch {
          L = "\u5168\u6587\u52A0\u8F7D\u5931\u8D25\uFF0C\u53EF\u67E5\u770B\u539F\u6587";
        }
        ((x = !1), I());
      }
    }
    function D() {
      let p = {};
      Gt.forEach((i) => {
        p[i] = i === "全部" ? s.length : s.filter((d) => d.category === i).length;
      });
      return `<div class="news-filters">
      ${Gt.map((i) => `<button class="filter-chip ${i === u ? "active" : ""}" data-cat="${i}">${i}<em>${p[i]}</em></button>`).join("")}
      <button class="filter-chip ${u === "收藏" ? "active" : ""}" data-cat="收藏">收藏<em>${saved.length}</em></button>
    </div>`;
    }
    function C(p) {
      let i = p.content.length ? p.content : p.digest ? [p.digest] : [];
      t.innerHTML = `
      <div class="card news-reader">
        <div class="row-between news-reader-top">
          <button class="btn small ghost" id="news-back">← 返回资讯</button>
          <div class="news-reader-actions">
            <button type="button" class="btn small ${isSaved(p.id) ? "primary" : ""}" data-star="${j(p.id)}">${isSaved(p.id) ? "★ 已收藏" : "☆ 收藏"}</button>
            <a class="btn small" href="${j(p.url)}" target="_blank" rel="noopener noreferrer">查看原文</a>
          </div>
        </div>
        <div class="news-meta">
          <span class="news-time">${j(bt(p.time))}</span>
          <span class="news-src">${j(p.category)} \xB7 \u4E1C\u65B9\u8D22\u5BCC</span>
        </div>
        <h2 class="news-reader-title">${j(p.title)}</h2>
        <div class="news-reader-body">
          ${x ? '<p class="hint">\u6B63\u5728\u52A0\u8F7D\u5168\u6587\u2026</p>' : ""}
          ${!x && i.length ? i.map((d) => `<p>${j(d)}</p>`).join("") : ""}
          ${!x && !i.length ? '<p class="hint">\u6682\u65E0\u6B63\u6587\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2\u67E5\u770B\u539F\u6587\u3002</p>' : ""}
          ${L ? `<p class="hint news-reader-err">${j(L)}</p>` : ""}
        </div>
        <p class="hint news-reader-foot">\u5185\u5BB9\u6765\u81EA\u4E1C\u65B9\u8D22\u5BCC 7\xD724 \u5FEB\u8BAF\uFF0C\u4EC5\u4F9B\u5B66\u4E60\u53C2\u8003\u3002</p>
      </div>`;
    }
    function listSource() {
      if (u === "收藏") return saved.map((d) => s.find((p) => p.id === d.id) || d);
      return u === "全部" ? s : s.filter((d) => d.category === u);
    }
    function filteredList() {
      let k = kw.trim().toLowerCase(),
        base = listSource();
      if (!k) return base;
      return base.filter((d) => `${d.title} ${d.digest}`.toLowerCase().includes(k));
    }
    function gridHtml() {
      if (!s.length && !saved.length)
        return `<div class="card news-empty">
          <div class="big-emoji">📰</div>
          <p class="hint">${l ? "正在获取最新快讯…" : j(a || "暂无快讯")}</p>
          ${l ? "" : '<button class="btn small" data-retry>重试</button>'}
        </div>`;
      let p = filteredList();
      if (!p.length) {
        let msg = kw.trim()
          ? "没有匹配的快讯"
          : u === "收藏"
            ? "还没有收藏的快讯，点卡片右上角 ☆ 收藏"
            : "该分类暂无快讯";
        return `<div class="card news-empty"><p class="hint">${msg}</p></div>`;
      }
      return `<div class="news-grid">
          ${p
            .map(
              (d) => `
            <div class="card news-item" data-open="${j(d.id)}" role="button" tabindex="0">
              <div class="news-meta">
                <span class="news-time">${j(bt(d.time))}</span>
                <span class="news-meta-right"><span class="news-src">${j(d.category)} · 东方财富</span>${starItem(d)}</span>
              </div>
              <h3 class="news-title">${j(d.title)}</h3>
              ${d.digest ? `<p class="hint news-digest">${j(d.digest)}</p>` : ""}
              <span class="news-more">阅读全文 ›</span>
            </div>`,
            )
            .join("")}
        </div>`;
    }
    function M() {
      let i = [];
      (N() && i.push(`更新于 ${N()}`),
        l && i.push("刷新中…"),
        a && i.push(a),
        !c && !l && i.push("等待加载"),
        (t.innerHTML = `
      <div class="card news-head">
        <div class="row-between">
          <div>
            <h2 class="card-title">财经快讯 <span class="news-live">7×24</span></h2>
            <p class="hint">${j(i.join(" · "))}</p>
          </div>
          <button id="news-refresh" class="btn small" ${l ? "disabled" : ""}>刷新</button>
        </div>
        <div class="search-box news-search">
          <input id="news-q" placeholder="搜索快讯标题 / 摘要" value="${j(kw)}" autocomplete="off" />
          <button id="news-q-clear" class="btn small ghost ${kw ? "" : "hidden"}">清空</button>
        </div>
        ${D()}
      </div>
      <div id="news-body">${gridHtml()}</div>
    `));
    }
    function I() {
      let p = y() || rc;
      h && p ? C(p) : ((h = null), (rc = null), M());
    }
    t.addEventListener("input", (p) => {
      if (p.target && p.target.id === "news-q") {
        kw = p.target.value;
        let body = t.querySelector("#news-body");
        if (body) body.innerHTML = gridHtml();
        let clr = t.querySelector("#news-q-clear");
        if (clr) clr.classList.toggle("hidden", !kw);
      }
    });
    (t.addEventListener("click", (p) => {
      if (p.target.closest("#news-q-clear")) {
        kw = "";
        let inp = t.querySelector("#news-q");
        if (inp) {
          inp.value = "";
          inp.focus();
        }
        let body = t.querySelector("#news-body");
        if (body) body.innerHTML = gridHtml();
        let clr = t.querySelector("#news-q-clear");
        if (clr) clr.classList.add("hidden");
        return;
      }
      let st = p.target.closest("[data-star]");
      if (st) {
        p.stopPropagation();
        toggleStar(st.getAttribute("data-star"));
        return;
      }
      let i = p.target.closest("[data-cat]");
      if (i) {
        ((u = i.getAttribute("data-cat")), (h = null), (rc = null), I());
        return;
      }
      let d = p.target.closest("[data-open]");
      if (d) {
        f(d.getAttribute("data-open"));
        return;
      }
      if (p.target.closest("#news-back")) {
        ((h = null), (rc = null), I());
        return;
      }
      (p.target.closest("#news-refresh") || p.target.closest("[data-retry]")) && q(!0);
    }),
      t.addEventListener("keydown", (p) => {
        if (p.key !== "Enter" && p.key !== " ") return;
        if (p.target && p.target.tagName === "INPUT") return;
        let i = p.target.closest("[data-open]");
        i && (p.preventDefault(), f(i.getAttribute("data-open")));
      }),
      e.addEventListener("dl:show", (p) => {
        ((w = !!(p.detail && p.detail.id === "news")), w && q());
      }),
      setInterval(() => {
        w && !document.hidden && q();
      }, Ee),
      I(),
      q());
  }
  var it = "dl.english.reading.",
    yt = /^(\d{4})-(\d{2})-(\d{2})$/,
    ct = (t = new Date()) =>
      `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  function rt(t) {
    let e = yt.exec(String(t ?? ""));
    if (!e) return null;
    let n = Number(e[1]),
      s = Number(e[2]) - 1,
      c = Number(e[3]),
      l = Date.UTC(n, s, c),
      a = new Date(l);
    return a.getUTCFullYear() !== n || a.getUTCMonth() !== s || a.getUTCDate() !== c
      ? null
      : Math.floor(l / 864e5);
  }
  function ot(t) {
    let e = new Date(Number(t) * 864e5);
    return `${e.getUTCFullYear()}-${String(e.getUTCMonth() + 1).padStart(2, "0")}-${String(e.getUTCDate()).padStart(2, "0")}`;
  }
  function X(t) {
    try {
      let e = JSON.parse(t);
      return e && typeof e == "object" && !Array.isArray(e) ? e : {};
    } catch {
      return {};
    }
  }
  function Vt(t, e) {
    return !t || !e.length ? 0 : e.filter((n) => t[n]).length;
  }
  function K(t, e, n) {
    if (!e.length) return !1;
    let s = t && t[n];
    return !!s && e.every((c) => s[c]);
  }
  function Le(t, e, n = new Date()) {
    let s = rt(ct(n));
    if (s === null) return 0;
    let c = 0,
      l = K(t, e, ot(s)) ? s : s - 1;
    for (; K(t, e, ot(l));) ((c += 1), (l -= 1));
    return c;
  }
  function De(t, e) {
    if (!e.length || !t) return 0;
    let n = Object.keys(t)
        .filter((a) => K(t, e, a))
        .map(rt)
        .filter((a) => a !== null)
        .sort((a, w) => a - w),
      s = 0,
      c = 0,
      l = null;
    for (let a of n) ((c = l !== null && a === l + 1 ? c + 1 : 1), c > s && (s = c), (l = a));
    return s;
  }
  function Zt(t, e, n = new Date(), s = 8) {
    let c = ct(n),
      l = rt(c),
      a = (n.getDay() + 6) % 7,
      w = l - a - (s - 1) * 7,
      u = [];
    for (let h = 0; h < s * 7; h++) {
      let x = ot(w + h),
        L = Vt(t && t[x], e);
      u.push({
        date: x,
        count: L,
        total: e.length,
        complete: K(t, e, x),
        future: x > c,
        today: x === c,
      });
    }
    return { cells: u, weeks: s, start: u[0].date, end: u[u.length - 1].date };
  }
  function qe(t, e, n = new Date()) {
    let s = rt(ct(n)),
      c = 0,
      l = 0;
    for (let a = 6; a >= 0; a--) {
      let w = Vt(t && t[ot(s - a)], e);
      ((c += w), e.length && w === e.length && (l += 1));
    }
    return { done: c, total: 7 * e.length, completeDays: l };
  }
  function Ae(t, e = 0) {
    let n = [0, 0, 0, 0, 0, 0];
    for (let c of Object.values(t || {})) {
      let l = c && Number(c.box),
        a = Number.isInteger(l) && l >= 1 && l <= 5 ? l : 1;
      n[a] += 1;
    }
    let s = n.slice(1).reduce((c, l) => c + l, 0);
    return (
      (n[0] = Math.max(0, (Number(e) || 0) - s)),
      { counts: n, learned: s, mastered: n[5], fresh: n[0] }
    );
  }
  function Ie(t, e = new Date()) {
    let n = ct(e);
    return Object.values(t || {}).filter(
      (s) => s && typeof s.due == "string" && yt.test(s.due) && s.due <= n,
    ).length;
  }
  function te(t) {
    let e = new Set();
    for (let n of t || []) {
      if (typeof n != "string" || !n.startsWith(it)) continue;
      let s = n.slice(it.length);
      yt.test(s) && e.add(s);
    }
    return e.size;
  }
  function ee(t, e = new Date()) {
    let {
        log: n = {},
        taskIds: s = [],
        progress: c = {},
        bankTotal: l = 0,
        lessonsDone: a = 0,
        lessonsTotal: w = 0,
        readingDays: u = 0,
        spellCorrect = 0,
        spellTotal = 0,
        spellRounds = 0,
      } = t || {},
      h = Ae(c, l),
      x = qe(n, s, e);
    return {
      totalDays: Object.keys(n || {}).filter((g) => K(n, s, g)).length,
      currentStreak: Le(n, s, e),
      maxStreak: De(n, s),
      weekDone: x.done,
      weekTotal: x.total,
      weekCompleteDays: x.completeDays,
      weekRate: x.total ? Math.round((x.done / x.total) * 100) : 0,
      learned: h.learned,
      mastered: h.mastered,
      fresh: h.fresh,
      boxes: h.counts,
      dueToday: Ie(c, e),
      readingDays: u,
      lessonsDone: Math.max(0, Number(a) || 0),
      lessonsTotal: Math.max(0, Number(w) || 0),
      bankTotal: Math.max(0, Number(l) || 0),
      spellCorrect: Math.max(0, Number(spellCorrect) || 0),
      spellTotal: Math.max(0, Number(spellTotal) || 0),
      spellRounds: Math.max(0, Number(spellRounds) || 0),
      spellRate:
        Number(spellTotal) > 0 ? Math.round((Number(spellCorrect) / Number(spellTotal)) * 100) : 0,
    };
  }
  var Te = [
    {
      id: "first_day",
      icon: "\u{1F331}",
      title: "\u542F\u7A0B",
      desc: "\u5B8C\u6210\u7B2C 1 \u5929\u5168\u90E8\u4EFB\u52A1",
      metric: "totalDays",
      target: 1,
    },
    {
      id: "streak3",
      icon: "\u{1F525}",
      title: "\u5C0F\u6709\u575A\u6301",
      desc: "\u8FDE\u7EED\u6253\u5361 3 \u5929",
      metric: "maxStreak",
      target: 3,
    },
    {
      id: "streak7",
      icon: "\u26A1",
      title: "\u4E00\u5468\u4E0D\u65AD",
      desc: "\u8FDE\u7EED\u6253\u5361 7 \u5929",
      metric: "maxStreak",
      target: 7,
    },
    {
      id: "streak30",
      icon: "\u{1F3C6}",
      title: "\u4E60\u60EF\u6210\u81EA\u7136",
      desc: "\u8FDE\u7EED\u6253\u5361 30 \u5929",
      metric: "maxStreak",
      target: 30,
    },
    {
      id: "words10",
      icon: "\u{1F4DA}",
      title: "\u8BCD\u6C47\u8D77\u6B65",
      desc: "\u5B66\u8FC7 10 \u4E2A\u5355\u8BCD",
      metric: "learned",
      target: 10,
    },
    {
      id: "words50",
      icon: "\u{1F9E0}",
      title: "\u8BCD\u6C47\u8FDB\u9636",
      desc: "\u5B66\u8FC7 50 \u4E2A\u5355\u8BCD",
      metric: "learned",
      target: 50,
    },
    {
      id: "master20",
      icon: "\u{1F393}",
      title: "\u878D\u4F1A\u8D2F\u901A",
      desc: "20 \u4E2A\u5355\u8BCD\u8FDB\u5165\u7B2C 5 \u76D2",
      metric: "mastered",
      target: 20,
    },
    {
      id: "read5",
      icon: "\u{1F4F0}",
      title: "\u9605\u8BFB\u6210\u4E60",
      desc: "\u8BFB\u5B8C 5 \u7BC7\u53CC\u8BED\u77ED\u6587",
      metric: "readingDays",
      target: 5,
    },
    {
      id: "lessons26",
      icon: "📈",
      title: "投资入门",
      desc: "学完 26 节股票课程",
      metric: "lessonsDone",
      target: 26,
    },
    {
      id: "streak14",
      icon: "🗓️",
      title: "两周连胜",
      desc: "连续打卡 14 天",
      metric: "maxStreak",
      target: 14,
    },
    {
      id: "words100",
      icon: "📚",
      title: "词汇百词斩",
      desc: "学过 100 个单词",
      metric: "learned",
      target: 100,
    },
    {
      id: "master50",
      icon: "🎓",
      title: "词汇大师",
      desc: "50 个单词进入第 5 盒",
      metric: "mastered",
      target: 50,
    },
    {
      id: "read12",
      icon: "📖",
      title: "博览群书",
      desc: "读完 12 篇双语短文",
      metric: "readingDays",
      target: 12,
    },
    {
      id: "spell50",
      icon: "⌨️",
      title: "听写小能手",
      desc: "听写累计答对 50 题",
      metric: "spellCorrect",
      target: 50,
    },
  ];
  function ne(t) {
    return Te.map((e) => {
      let n = Number(t && t[e.metric]) || 0,
        s = Math.min(n, e.target);
      return { ...e, cur: s, unlocked: n >= e.target };
    });
  }
  var se = ["english_words", "english_reading", "stock_review"],
    je = ["\u672A\u5B66", "1 \u5929", "2 \u5929", "4 \u5929", "7 \u5929", "15 \u5929"];
  async function ae(t, e) {
    let [n, s] = await Promise.all([
      fetch("/english/data/wordbank.json").then((a) => a.json()),
      fetch("/stock/lessons.json")
        .then((a) => a.json())
        .then((a) => a.lessons),
    ]);
    function c() {
      let a = X(localStorage.getItem("dl.habit.log")),
        w = X(localStorage.getItem("dl.english.progress")),
        u = X(localStorage.getItem("dl.stock.lessonsDone")),
        h = s.filter((L) => u[L.id]).length,
        st = X(localStorage.getItem("dl.english.spell.stats")),
        // 注意：Object.keys(localStorage) 拿到的是账号隔离前的原始键，
        // 必须走被拦截的 key()/length 才能看到当前账号的 dl.* 键名。
        x = te(
          (() => {
            let ks = [];
            for (let i = 0; i < localStorage.length; i++) {
              let k = localStorage.key(i);
              k && k.startsWith(it) && localStorage.getItem(k) && ks.push(k);
            }
            return ks;
          })(),
        );
      return ee(
        {
          log: a,
          taskIds: se,
          progress: w,
          bankTotal: n.length,
          lessonsDone: h,
          lessonsTotal: s.length,
          readingDays: x,
          spellCorrect: st.correct || 0,
          spellTotal: st.total || 0,
          spellRounds: st.rounds || 0,
        },
        new Date(),
      );
    }
    function l() {
      let a = c(),
        w = Zt(X(localStorage.getItem("dl.habit.log")), se, new Date(), 8),
        u = ne(a),
        h = u.filter((y) => y.unlocked).length,
        x = a.bankTotal ? Math.round((a.learned / a.bankTotal) * 100) : 0,
        L = a.boxes.slice(1),
        g = Math.max(...L, 1),
        N = a.totalDays === 0 && a.learned === 0,
        logObj = X(localStorage.getItem("dl.habit.log")),
        stampDays = Object.keys(logObj)
          .filter((d2) => K(logObj, se, d2))
          .sort(),
        stampRecent = stampDays.slice(-24).reverse();
      t.innerHTML = `
      <div class="card stats-hero">
        <div class="row-between">
          <h2 class="card-title">\u5B66\u4E60\u7EDF\u8BA1</h2>
          <span class="tag">\u6700\u8FD1 60 \u5929</span>
        </div>
        ${N ? '<p class="hint stats-empty">\u8FD8\u6CA1\u6709\u5B66\u4E60\u8BB0\u5F55\u3002\u53BB\u300C\u4ECA\u65E5\u300D\u5B8C\u6210\u4E00\u9879\u4EFB\u52A1\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u957F\u51FA\u4F60\u7684\u5B66\u4E60\u66F2\u7EBF\u3002</p>' : ""}
        <div class="stat-grid">
          <div class="stat-tile"><b>${a.currentStreak}</b><span>\u5F53\u524D\u8FDE\u51FB</span></div>
          <div class="stat-tile"><b>${a.maxStreak}</b><span>\u6700\u957F\u8FDE\u51FB</span></div>
          <div class="stat-tile"><b>${a.totalDays}</b><span>\u7D2F\u8BA1\u6253\u5361</span></div>
          <div class="stat-tile"><b>${a.weekRate}%</b><span>\u672C\u5468\u5B8C\u6210\u7387</span></div>
        </div>
        <div class="week-line">
          <span class="hint">\u672C\u5468\u5B8C\u6210 ${a.weekDone}/${a.weekTotal} \u9879</span>
          <span class="hint">${a.weekCompleteDays}/7 \u5929\u5168\u52E4</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${a.weekRate}%"></div></div>
      </div>

      <div class="card cal-card">
        <div class="row-between">
          <h2 class="card-title">\u6253\u5361\u65E5\u5386</h2>
          <span class="hint">${w.start.slice(5)} ~ ${w.end.slice(5)}</span>
        </div>
        <div class="heat-wrap">
          <div class="heat-grid" role="img" aria-label="\u6700\u8FD1 8 \u5468\u6253\u5361\u65E5\u5386">
            ${["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u65E5"].map((y, q) => `<span class="hw" style="grid-column:1;grid-row:${q + 1}">${y}</span>`).join("")}
            ${w.cells
              .map((y, q) => {
                let f = Math.floor(q / 7),
                  D = q % 7,
                  C = y.future ? "future" : "lv-" + y.count,
                  M = y.future
                    ? "\u672A\u5230"
                    : y.complete
                      ? "\u5DF2\u5B8C\u6210"
                      : `\u5B8C\u6210 ${y.count}/${y.total}`;
                return `<i class="heat-cell ${C} ${y.today ? "today" : ""}"
                style="grid-column:${f + 2};grid-row:${D + 1}" title="${y.date} \xB7 ${M}"></i>`;
              })
              .join("")}
          </div>
        </div>
        <div class="heat-legend">
          <span class="hint">\u5C11</span>
          <i class="heat-cell lv-0"></i><i class="heat-cell lv-1"></i>
          <i class="heat-cell lv-2"></i><i class="heat-cell lv-3"></i>
          <span class="hint">\u591A</span>
          <span class="hint legend-note">\u6BCF\u683C\u4E00\u5929\uFF0C\u989C\u8272\u8D8A\u6DF1\u5B8C\u6210\u4EFB\u52A1\u8D8A\u591A</span>
        </div>
      </div>

      <div class="card stamp-card has-tape">
        <div class="row-between">
          <h2 class="card-title">印章册</h2>
          <span class="hint">连续 ${a.currentStreak} 天</span>
        </div>
        <p class="hint stamp-total">已收集 <b>${stampDays.length}</b> 枚日期印章 · 三件事全部完成的那天，就会在这里盖上一枚。</p>
        ${
          stampDays.length
            ? `<div class="seal-grid">${stampRecent
                .map(
                  (d2) =>
                    `<span class="seal" title="${d2}"><i>${Number(d2.slice(8))}</i><em>${Number(d2.slice(5, 7))} 月</em></span>`,
                )
                .join("")}</div>`
            : '<p class="hint">还没有印章，去「今日」完成三件事，收集第一枚。</p>'
        }
      </div>

      <div class="card vocab-card">
        <div class="row-between">
          <h2 class="card-title">\u8BCD\u6C47\u8FDB\u5EA6</h2>
          <span class="tag ${a.dueToday ? "rec" : "done"}">${a.dueToday ? `\u5F85\u590D\u4E60 ${a.dueToday}` : "\u590D\u4E60\u5DF2\u6E05\u7A7A"}</span>
        </div>
        <p class="hint vocab-total"><b>${a.learned}</b> / ${a.bankTotal} \u8BCD\u5DF2\u5B66 \xB7 \u6BD5\u4E1A ${a.mastered} \u4E2A</p>
        <div class="progress-track"><div class="progress-fill" style="width:${x}%"></div></div>
        <p class="hint box-cap">\u6309\u590D\u4E60\u95F4\u9694\uFF08\u76D2\uFF09\u5206\u5E03</p>
        <div class="box-bars">
          ${L.map((y, q) => {
            let f = q + 1;
            return `
            <div class="box-row">
              <span class="box-name">${je[f]}</span>
              <div class="box-track"><i class="box-fill b${f}" style="width:${(y / g) * 100}%"></i></div>
              <b>${y}</b>
            </div>`;
          }).join("")}
        </div>
        <p class="hint box-note">\u672A\u5B66 ${a.fresh} \u4E2A\uFF0C\u4F1A\u6309\u8BCD\u5E93\u987A\u5E8F\u8FDB\u5165\u6BCF\u65E5\u65B0\u8BCD\u961F\u5217\u3002</p>
      </div>

      <div class="card foot-card">
        <h2 class="card-title">\u5B66\u4E60\u8DB3\u8FF9</h2>
        <div class="stat-grid">
          <div class="stat-tile"><b>${a.readingDays}</b><span>读完文章</span></div>
          <div class="stat-tile"><b>${a.lessonsDone}/${a.lessonsTotal}</b><span>股票课程</span></div>
          <div class="stat-tile"><b>${a.mastered}</b><span>毕业单词</span></div>
          <div class="stat-tile"><b>${a.spellTotal ? a.spellRate + "%" : "--"}</b><span>听写正确率</span></div>
        </div>
      </div>

      <div class="card ach-card">
        <div class="row-between">
          <h2 class="card-title">\u6210\u5C31</h2>
          <span class="hint">${h}/${u.length} \u5DF2\u89E3\u9501</span>
        </div>
        <div class="ach-grid">
          ${u
            .map(
              (y) => `
            <div class="ach ${y.unlocked ? "unlocked" : ""}">
              <div class="ach-top">
                <span class="ach-icon">${y.icon}</span>
                <span class="ach-state">${y.unlocked ? "\u2713" : `${y.cur}/${y.target}`}</span>
              </div>
              <b>${y.title}</b>
              <span class="hint">${y.desc}</span>
              <div class="progress-track sm">
                <div class="progress-fill" style="width:${Math.round((y.cur / y.target) * 100)}%"></div>
              </div>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    `;
    }
    (e.addEventListener("dl:task", l),
      e.addEventListener("dl:show", (a) => {
        a.detail && a.detail.id === "stats" && l();
      }),
      l());
  }
  var ie = "dl.";
  function oe(t) {
    let e = {};
    for (let n = 0; n < t.length; n++) {
      let s = t.key(n);
      s && s.startsWith(ie) && (e[s] = t.getItem(s));
    }
    return { app: "daily-learn", version: 1, exportedAt: new Date().toISOString(), data: e };
  }
  function ce(t, e) {
    if (!t || t.app !== "daily-learn" || typeof t.data != "object" || t.data === null)
      throw new Error(
        "\u4E0D\u662F\u6709\u6548\u7684\u6BCF\u65E5\u8FDB\u5316\u5907\u4EFD\u6587\u4EF6",
      );
    let n = Object.keys(t.data).filter((s) => s.startsWith(ie) && typeof t.data[s] == "string");
    return (n.forEach((s) => e.setItem(s, t.data[s])), n.length);
  }
  var re = "4.2.0";
  var dt = new EventTarget(),
    St = [
      { id: "today", init: Ct },
      { id: "stock", init: Ot },
      { id: "english", init: Wt },
      { id: "news", init: Qt },
      { id: "stats", init: ae },
    ],
    le = document.getElementById("view"),
    V = {};
  St.forEach((t) => {
    let e = document.createElement("div");
    ((e.className = "pane hidden"), (e.id = `pane-${t.id}`), le.appendChild(e), (V[t.id] = e));
  });
  var xt = document.createElement("footer");
  xt.className = "app-footer";
  xt.innerHTML = `
  <span>\u6BCF\u65E5\u8FDB\u5316 \xB7 \u82F1\u8BED \xD7 \u80A1\u7968</span>
  <span class="footer-tag">\u6BCF\u5929\u4E00\u70B9\u70B9\uFF0C\u957F\u671F\u4E3B\u4E49</span>
  <span class="footer-version">v${re}</span>`;
  le.appendChild(xt);
  var curTab = null;
  function Et(t) {
    curTab = t;
    (St.forEach((e) => V[e.id].classList.toggle("hidden", e.id !== t)),
      document
        .querySelectorAll(".tabbar button[data-tab]")
        .forEach((e) => e.classList.toggle("active", e.getAttribute("data-tab") === t)),
      dt.dispatchEvent(new CustomEvent("dl:show", { detail: { id: t } })));
    // 记住当前 Tab：刷新 / 重新打开后回到上次的页面
    try {
      history.replaceState(null, "", "#" + t);
    } catch {}
  }
  window.addEventListener("hashchange", () => {
    let id = location.hash.slice(1);
    V[id] && id !== curTab && Et(id);
  });
  document
    .querySelectorAll(".tabbar button[data-tab]")
    .forEach((t) => t.addEventListener("click", () => Et(t.getAttribute("data-tab"))));
  dt.addEventListener("dl:nav", (t) => {
    let e = t.detail && t.detail.tab;
    e && V[e] && Et(e);
  });
  var Ce = (t) => (e) => {
    V[t.id].innerHTML =
      `<div class="card"><p class="hint">\u6A21\u5757\u52A0\u8F7D\u5931\u8D25\uFF1A${(e && e.message) || e}</p></div>`;
  };
  St.forEach((t) => {
    Promise.resolve()
      .then(() => t.init(V[t.id], dt))
      .catch(Ce(t));
  });
  Et(V[location.hash.slice(1)] ? location.hash.slice(1) : "today");
  var lt = new Date(),
    Me = `${lt.getMonth() + 1}\u6708${lt.getDate()}\u65E5 \u5468${"\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[lt.getDay()]}`;
  document.querySelectorAll(".js-date").forEach((t) => {
    t.textContent = Me;
  });
  var G = lt.getHours(),
    Ne =
      G < 5
        ? "\u591C\u6DF1\u4E86\uFF0C"
        : G < 9
          ? "\u65E9\u4E0A\u597D\uFF0C"
          : G < 12
            ? "\u4E0A\u5348\u597D\uFF0C"
            : G < 14
              ? "\u4E2D\u5348\u597D\uFF0C"
              : G < 18
                ? "\u4E0B\u5348\u597D\uFF0C"
                : "\u665A\u4E0A\u597D\uFF0C";
  document.querySelectorAll(".js-greet").forEach((t) => {
    t.textContent = Ne;
  });
  var Oe = ["english_words", "english_reading", "stock_review"];
  function de() {
    let t = st(at(localStorage.getItem("dl.habit.log")), Oe);
    document.querySelectorAll(".js-streak").forEach((e) => {
      ((e.textContent = `\u{1F525} ${t} \u5929`), e.classList.toggle("lit", t > 0));
    });
  }
  de();
  dt.addEventListener("dl:task", de);
  var Q = document.getElementById("guide-dialog");
  document
    .querySelectorAll(".js-guide-btn")
    .forEach((t) => t.addEventListener("click", () => Q.showModal()));
  document.getElementById("guide-close").addEventListener("click", () => Q.close());
  Q.addEventListener("click", (t) => {
    t.target === Q && Q.close();
  });
  var U = document.getElementById("install-dialog"),
    ue = document.getElementById("install-url"),
    W = document.getElementById("install-msg"),
    pe = location.origin + location.pathname.replace(/index\.html$/i, ""),
    H = null;
  window.addEventListener("beforeinstallprompt", (t) => {
    (t.preventDefault(), (H = t));
  });
  window.addEventListener("appinstalled", () => {
    ((H = null), W && (W.textContent = "\u2705 \u5DF2\u5B89\u88C5\u5230\u4E3B\u5C4F\u5E55"));
  });
  function _e() {
    return (
      window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === !0
    );
  }
  async function ze() {
    if (((ue.value = pe), (W.textContent = ""), _e())) {
      ((W.textContent =
        "\u5DF2\u7ECF\u5728 App \u6A21\u5F0F\u4E0B\u8FD0\u884C\uFF0C\u65E0\u9700\u91CD\u590D\u5B89\u88C5\u3002"),
        U.showModal());
      return;
    }
    if (H) {
      H.prompt();
      try {
        let { outcome: t } = await H.userChoice;
        if (t === "accepted") return;
      } catch {}
      H = null;
    }
    U.showModal();
  }
  document.querySelectorAll(".js-install-btn").forEach((t) => t.addEventListener("click", ze));
  document.getElementById("install-close").addEventListener("click", () => U.close());
  U.addEventListener("click", (t) => {
    t.target === U && U.close();
  });
  document.getElementById("install-copy").addEventListener("click", async () => {
    try {
      (await navigator.clipboard.writeText(pe),
        (W.textContent =
          "\u2705 \u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u5230\u624B\u673A\u6D4F\u89C8\u5668\u6253\u5F00"));
    } catch {
      (ue.select(),
        document.execCommand("copy"),
        (W.textContent = "\u2705 \u94FE\u63A5\u5DF2\u590D\u5236"));
    }
  });
  var kt = document.getElementById("data-msg");
  document.getElementById("data-export").addEventListener("click", () => {
    let t = oe(localStorage),
      e = Object.keys(t.data).length,
      n = new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }),
      s = document.createElement("a");
    ((s.href = URL.createObjectURL(n)),
      (s.download = `daily-learn-backup-${new Date().toISOString().slice(0, 10)}.json`),
      s.click(),
      URL.revokeObjectURL(s.href),
      (kt.textContent = `\u2705 \u5DF2\u5BFC\u51FA ${e} \u9879\u8BB0\u5F55`));
  });
  document.getElementById("data-import-btn").addEventListener("click", () => {
    document.getElementById("data-import-file").click();
  });
  document.getElementById("data-import-file").addEventListener("change", async (t) => {
    let e = t.target.files[0];
    if (((t.target.value = ""), !!e))
      try {
        let n = JSON.parse(await e.text()),
          s = ce(n, localStorage);
        ((kt.textContent = `\u2705 \u5DF2\u5BFC\u5165 ${s} \u9879\u8BB0\u5F55\uFF0C\u6B63\u5728\u5237\u65B0\u9875\u9762\u2026`),
          setTimeout(() => location.reload(), 800));
      } catch (n) {
        kt.textContent = `\u274C \u5BFC\u5165\u5931\u8D25\uFF1A${(n && n.message) || n}`;
      }
  });
})();
