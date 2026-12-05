/* LeetCode 200 - 渲染 / 筛选 / 打卡逻辑
   数据: localStorage lc200.v1 = { status:{题号:done|review}, log:{日期:[题号]} }
   纯静态可用: 直接打开 index.html。 */
(function () {
  "use strict";
  var CATS = window.CATS, PROBLEMS = window.PROBLEMS, SOLUTIONS = window.SOLUTIONS || {};
  var STORE_KEY = "lc200.v1";
  var FILTER_KEY = "lc200.filters.v1";
  var state = load();
  var filters = loadFilters();
  var dailyNum = null;
  var openNum = null;

  /* ---------- 存储 ---------- */
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { status: {}, log: {} };
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function loadFilters() {
    try {
      var raw = localStorage.getItem(FILTER_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { q: "", cat: -1, diff: 0, src: 0, st: 0, sort: "rank" };
  }
  function saveFilters() {
    try { localStorage.setItem(FILTER_KEY, JSON.stringify(filters)); } catch (e) {}
  }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function daysAgoStr(n) {
    var d = new Date();
    d.setDate(d.getDate() - n);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  /* ---------- 必刷指数(100分制): 频率主导 + 来源加权 + 类目岗位适配 ---------- */
  var CAT_WEIGHT = [2, 1, 3, 2, 1, 1, 0.5, 1, 1, 1, 1, 2, 1, -2];
  PROBLEMS.forEach(function (p) {
    var raw = p[4] * 12 + (p[5] === 3 ? 18 : p[5] === 1 ? 14 : 10) + CAT_WEIGHT[p[3]];
    p.score = Math.round(raw * 1000 / 81) / 10;
  });
  var GLOBAL_RANK = {};
  PROBLEMS.slice().sort(function (a, b) { return b.score - a.score || a[0] - b[0]; })
    .forEach(function (p, i) { GLOBAL_RANK[p[0]] = i + 1; });

  /* ---------- 打卡 ---------- */
  function findDoneDate(num) {
    for (var d in state.log) {
      if (state.log[d].indexOf(num) >= 0) return d;
    }
    return null;
  }
  function setStatus(num, st) {
    var old = findDoneDate(num);
    if (old) {
      var arr = state.log[old];
      arr.splice(arr.indexOf(num), 1);
      if (!arr.length) delete state.log[old];
    }
    if (st) {
      state.status[num] = st;
      if (st === "done") {
        var t = todayStr();
        (state.log[t] = state.log[t] || []).push(num);
      }
    } else {
      delete state.status[num];
    }
    save();
    rerender();
  }
  function doneCount() {
    var n = 0;
    for (var k in state.status) if (state.status[k] === "done") n++;
    return n;
  }
  function todayDone() { return (state.log[todayStr()] || []).length; }
  function streak() {
    var start = (state.log[todayStr()] || []).length ? 0 : 1;
    var acc = 0, d = start;
    while (d <= 400) {
      if ((state.log[daysAgoStr(d)] || []).length) { acc++; d++; } else break;
    }
    return acc;
  }

  /* ---------- 统计 ---------- */
  function renderStats() {
    var total = PROBLEMS.length;
    var done = doneCount();
    var heat = "";
    for (var i = 6; i >= 0; i--) {
      var filled = (state.log[daysAgoStr(i)] || []).length > 0;
      var color = i === 0 ? "var(--accent)" : "var(--done)";
      heat += '<span style="display:inline-block;width:13px;height:13px;border-radius:3px;margin:0 2px;align:middle;background:' + (filled ? color : "var(--border)") + '"></span>';
    }
    var html =
      stat(done, "道已掌握", "done") +
      stat(Math.round(done / total * 100) + '<em>%</em>', "总完成率") +
      stat(streak(), "天连续打卡", "accent") +
      stat(todayDone() + '<em> 道</em>', "今日打卡") +
      '<div class="stat accent"><div class="v" style="font-size:16px;padding-top:8px">' + heat + '</div><div class="k">近 7 天打卡</div></div>' +
      stat(freq5() + '<em> 题</em>', "5星高频") +
      stat(hard() + '<em> 题</em>', "困难题");
    document.getElementById("stats").innerHTML = html;
  }
  function stat(v, k, cls) {
    return '<div class="stat ' + (cls || "") + '"><div class="v">' + v + '</div><div class="k">' + k + "</div></div>";
  }
  function freq5() { return PROBLEMS.filter(function (p) { return p[4] === 5; }).length; }
  function hard() { return PROBLEMS.filter(function (p) { return p[2] === 3; }).length; }

  /* ---------- 侧栏分类 ---------- */
  function renderSidebar() {
    var html = '<div class="side-section"><div class="side-title">分类 · 点击筛选</div><div class="cat-scroll">';
    html += chip("全部", -1, PROBLEMS.length, doneCount());
    CATS.forEach(function (c, i) {
      var list = PROBLEMS.filter(function (p) { return p[3] === i; });
      var dn = list.filter(function (p) { return state.status[p[0]] === "done"; }).length;
      html += chip(c, i, list.length, dn);
    });
    html += "</div></div>";
    document.getElementById("sidebar").innerHTML = html;
  }
  function chip(name, idx, n, done) {
    var act = filters.cat === idx ? " active" : "";
    var pct = Math.round(done / n * 100);
    var bar = '<div class="bar"><i style="width:' + pct + '%"></i></div>';
    return '<button class="chip' + act + '" data-cat="' + idx + '"><span>' + name +
      '</span><span class="n">' + done + "/" + n + "</span></button>" + bar;
  }

  /* ---------- 工具条 ---------- */
  var SEGS = [
    { id: "diffSeg", key: "diff", items: [["全部", 0], ["简单", 1], ["中等", 2], ["困难", 3]] },
    { id: "srcSeg", key: "src", items: [["全部", 0], ["Hot100", 1], ["CodeTop", 2], ["双榜", 3]] },
    { id: "stateSeg", key: "st", items: [["全部", 0], ["未刷", 1], ["已掌握", 2], ["需复习", 3]] },
    { id: "sortSeg", key: "sort", items: [["必刷指数", "rank"], ["频率", "freq"], ["难度", "diff"], ["题号", "num"]] }
  ];
  function renderSegs() {
    SEGS.forEach(function (s) {
      document.getElementById(s.id).innerHTML = s.items.map(function (it) {
        var act = filters[s.key] === it[1] ? " active" : "";
        return '<button class="' + act + '" data-key="' + s.key + '" data-val="' + it[1] + '">' + it[0] + "</button>";
      }).join("");
    });
  }

  /* ---------- 今日必刷 ---------- */
  function pickDaily() {
    if (dailyNum) return dailyNum;
    var pool = PROBLEMS.filter(function (p) { return state.status[p[0]] !== "done"; });
    if (!pool.length) pool = PROBLEMS.slice();
    pool.sort(function (a, b) { return b.score - a.score; });
    var seed = parseInt(todayStr().replace(/-/g, ""), 10);
    return pool[seed % Math.min(3, pool.length)][0];
  }
  function renderDaily() {
    var p = PROBLEMS.find(function (x) { return x[0] === pickDaily(); });
    var dn = state.status[p[0]] === "done";
    document.getElementById("daily").innerHTML =
      '<div class="daily"><div class="d-icon">#' + p[0] + "</div>" +
      '<div class="d-body"><div class="d-k">今日必刷</div><div class="d-t">' + esc(p[1]) + "</div>" +
      '<div class="d-desc">' + CATS[p[3]] + " · " + diffName(p[2]) + " · 必刷指数 " + p.score +
      " · " + srcName(p[5]) + '</div></div>' +
      '<div class="d-action">' +
      '<button class="state-btn' + (dn ? " done" : "") + '" data-num="' + p[0] + '" data-st="' + (dn ? "" : "done") + '">' + (dn ? "今日已打卡" : "完成打卡") + "</button>" +
      '<button class="state-btn" data-num="' + p[0] + '" data-st="review">标记复习</button>' +
      '<button class="state-btn" id="dailySwap">换一题</button>' +
      '<button class="state-btn" data-open="' + p[0] + '">看题解</button></div></div>';
  }

  /* ---------- 列表 ---------- */
  function filtered() {
    return PROBLEMS.filter(function (p) {
      if (filters.cat >= 0 && p[3] !== filters.cat) return false;
      if (filters.diff && p[2] !== filters.diff) return false;
      if (filters.src && p[5] !== filters.src) return false;
      if (filters.st === 1 && state.status[p[0]]) return false;
      if (filters.st === 2 && state.status[p[0]] !== "done") return false;
      if (filters.st === 3 && state.status[p[0]] !== "review") return false;
      if (filters.q) {
        var q = filters.q.toLowerCase();
        var hay = (p[0] + " " + p[1] + " " + CATS[p[3]] + " " + p[6]).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
  }
  function sorted(list) {
    var c = list.slice();
    var cmp = {
      rank: function (a, b) { return b.score - a.score || a[0] - b[0]; },
      freq: function (a, b) { return b[4] - a[4] || b.score - a.score; },
      diff: function (a, b) { return b[2] - a[2] || b.score - a.score; },
      num: function (a, b) { return a[0] - b[0]; }
    }[filters.sort];
    c.sort(cmp);
    return c;
  }
  function diffName(d) { return d === 1 ? "简单" : d === 2 ? "中等" : "困难"; }
  function srcName(s) { return s === 3 ? "双榜" : s === 1 ? "Hot100" : "CodeTop"; }
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function diffCls(d) { return d === 1 ? "e" : d === 2 ? "m" : "h"; }

  function renderList() {
    var list = sorted(filtered());
    document.getElementById("count").textContent = list.length + " / " + PROBLEMS.length + " 题";
    document.getElementById("list").innerHTML = list.map(function (p) { return rowHtml(p, GLOBAL_RANK[p[0]]); }).join("");
  }
  function rowHtml(p, rank) {
    var st = state.status[p[0]];
    var cls = st === "done" ? " done" : st === "review" ? " review" : "";
    var btn = st === "done"
      ? '<button class="state-btn done" data-num="' + p[0] + '" data-st="review" title="已掌握 · 点击改为需复习">已掌握</button>'
      : st === "review"
        ? '<button class="state-btn review" data-num="' + p[0] + '" data-st="" title="需复习 · 点击取消标记">需复习</button>'
        : '<button class="state-btn" data-num="' + p[0] + '" data-st="done" title="点击标记为已掌握">打卡</button>';
    var solHint = SOLUTIONS[p[0]] ? '<span class="tag">题解</span>' : "";
    return '<div class="row' + cls + '"><div class="head" data-toggle="' + p[0] + '">' +
      '<div class="rank"><span class="s">' + rank + '</span><span class="l">排名</span></div>' +
      '<div class="p-main"><div class="p-title"><span class="p-num">#' + p[0] + "</span>" + esc(p[1]) + "</div>" +
      '<div class="p-meta"><span class="diff ' + diffCls(p[2]) + '">' + diffName(p[2]) + "</span>" +
      '<span class="tag">' + CATS[p[3]] + "</span>" +
      '<span class="tag src-' + (p[5] === 3 ? "b" : p[5] === 1 ? "h" : "c") + '">' + srcName(p[5]) + "</span>" +
      '<span class="tag freq">' + "★".repeat(Math.max(0, p[4] - 2)) + "</span>" + solHint + "</div></div>" +
      btn + '</div><div class="detail" id="d' + p[0] + '" style="display:none"></div></div>';
  }

  /* ---------- 详情 ---------- */
  function toggleDetail(num, forceOpen) {
    var el = document.getElementById("d" + num);
    if (!el) return;
    if (openNum !== null && openNum !== num) {
      var prev = document.getElementById("d" + openNum);
      if (prev) { prev.style.display = "none"; prev.innerHTML = ""; }
      openNum = null;
    }
    if (!forceOpen && el.style.display === "block") { el.style.display = "none"; el.innerHTML = ""; return; }
    var p = PROBLEMS.find(function (x) { return x[0] === num; });
    var sol = SOLUTIONS[num];
    var corePts = p[6].split(";").map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    var idea = sol
      ? "<h4>思路拆解</h4><ul>" + sol.idea.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
        "</ul><h4>要点备忘</h4><ul>" + corePts + "</ul>"
      : "<h4>核心要点</h4><ul>" + corePts + "</ul>";
    var savedCode = null;
    try { savedCode = localStorage.getItem("lc200.code." + num); } catch (e) {}
    var editorCode = savedCode !== null ? savedCode : (window.JUDGE ? window.JUDGE.getDefaultCode(num) : (sol && sol.code ? sol.code : ""));
    var testBtn = window.JUDGE && window.JUDGE.hasTests(num)
      ? '<button class="state-btn" data-test="' + num + '">测用例</button>' : "";
    var code = '<h4>Python 练习 <span class="judge-tag">浏览器内运行</span></h4>' +
      '<div class="judge"><div class="judge-bar">' +
      '<button class="state-btn" data-run="' + num + '">运行</button>' + testBtn +
      '<button class="state-btn" data-clear="' + num + '">清空</button>' +
      '<button class="state-btn" data-reset="' + num + '">重置</button>' +
      '<span class="judge-status" data-status="' + num + '"></span></div>' +
      '<textarea class="code-editor" data-code="' + num + '" spellcheck="false">' + esc(editorCode) + "</textarea>" +
      '<div class="judge-out" data-out="' + num + '"></div></div>';
    var st = state.status[num];
    var dn = st === "done";
    var meta = (window.LC_META || {})[num] || {};
    var link = meta.slug
      ? "https://leetcode.cn/problems/" + meta.slug + "/"
      : "https://leetcode.cn/problemset/?search=" + encodeURIComponent(p[0] + " " + p[1]);
    var briefHtml = meta.brief
      ? '<div class="brief"><div class="brief-k">题意</div><p>' + esc(meta.brief) + '</p></div>'
      : "";
    var fullContent = (window.PROBLEM_CONTENT || {})[num] || "";
    var problemHtml = fullContent
      ? '<div class="problem"><div class="problem-head"><span class="problem-k">题目描述</span>' +
        '<a class="problem-link" href="' + link + '" target="_blank" rel="noopener">原题 ↗</a></div>' +
        '<div class="problem-body">' + fullContent + "</div></div>"
      : "";
    el.innerHTML =
      problemHtml +
      '<div class="detail-grid"><div>' + briefHtml + idea +
      '<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="state-btn' + (dn ? " done" : "") + '" data-num="' + num + '" data-st="' + (dn ? "" : "done") + '">' + (dn ? "已掌握 ✓" : "标记掌握") + "</button>" +
      '<button class="state-btn' + (st === "review" ? " review" : "") + '" data-num="' + num + '" data-st="review">需复习</button>' +
      '<a class="state-btn" href="' + link + '" target="_blank" rel="noopener">查看完整题目 ↗</a>' +
      "</div></div><div>" + code + "</div></div>";
    el.style.display = "block";
    openNum = num;
  }

  /* ---------- 事件 ---------- */
  document.getElementById("q").addEventListener("input", function (e) {
    filters.q = e.target.value.trim();
    saveFilters();
    rerender();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== document.getElementById("q") && !/^(INPUT|TEXTAREA)$/.test((document.activeElement && document.activeElement.tagName) || "")) {
      e.preventDefault();
      document.getElementById("q").focus();
    }
    if (e.key === "Escape" && document.activeElement === document.getElementById("q")) {
      document.getElementById("q").value = "";
      filters.q = "";
      saveFilters();
      rerender();
    }
  });
  /* ---------- 深色/浅色主题 ---------- */
  var themeBtn = document.getElementById("themeBtn");
  function themeIsLight() {
    return document.documentElement.getAttribute("data-theme") === "light";
  }
  function syncThemeBtn() {
    if (themeBtn) themeBtn.textContent = themeIsLight() ? "深色" : "浅色";
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = themeIsLight() ? "dark" : "light";
      if (next === "light") document.documentElement.setAttribute("data-theme", "light");
      else document.documentElement.removeAttribute("data-theme");
      try { localStorage.setItem("lc200.theme", next); } catch (e) {}
      syncThemeBtn();
    });
    syncThemeBtn();
  }

  document.getElementById("dailyToggle").addEventListener("click", function () {
    var el = document.getElementById("daily");
    var collapsed = el.dataset.collapsed === "1";
    el.dataset.collapsed = collapsed ? "0" : "1";
    el.style.display = collapsed ? "" : "none";
  });
  document.getElementById("sidebar").addEventListener("click", function (e) {
    var c = e.target.closest("[data-cat]");
    if (c) { filters.cat = parseInt(c.dataset.cat, 10); saveFilters(); rerender(); }
  });
  SEGS.forEach(function (s) {
    document.getElementById(s.id).addEventListener("click", function (e) {
      var b = e.target.closest("[data-val]");
      if (!b) return;
      filters[s.key] = s.key === "sort" ? b.dataset.val : parseInt(b.dataset.val, 10);
      saveFilters();
      rerender();
    });
  });
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.id === "dailySwap") { dailyNum = null; renderDaily(); return; }
    var runBtn = t.closest("[data-run]");
    if (runBtn) { runJudge(parseInt(runBtn.dataset.run, 10), "run"); return; }
    var testBtnEl = t.closest("[data-test]");
    if (testBtnEl) { runJudge(parseInt(testBtnEl.dataset.test, 10), "test"); return; }
    var clearBtn = t.closest("[data-clear]");
    if (clearBtn) {
      var cn = parseInt(clearBtn.dataset.clear, 10);
      var ced = document.querySelector('[data-code="' + cn + '"]');
      if (ced) { ced.value = ""; saveCode(cn, ""); ced.focus(); }
      var cout = document.querySelector('[data-out="' + cn + '"]');
      if (cout) cout.innerHTML = "";
      return;
    }
    var resetBtn = t.closest("[data-reset]");
    if (resetBtn) {
      var rn = parseInt(resetBtn.dataset.reset, 10);
      var ed = document.querySelector('[data-code="' + rn + '"]');
      if (ed && window.JUDGE) { ed.value = window.JUDGE.getDefaultCode(rn); saveCode(rn, ed.value); }
      return;
    }
    var st = t.closest("[data-st]");
    if (st) {
      setStatus(parseInt(st.dataset.num, 10), st.dataset.st === "" ? null : st.dataset.st);
      if (openNum !== null) { var num = openNum; openNum = null; toggleDetail(num, true); }
      return;
    }
    if (t.closest("[data-toggle]")) { toggleDetail(parseInt(t.closest("[data-toggle]").dataset.toggle, 10)); return; }
    var openBtn = t.closest("[data-open]");
    if (openBtn) {
      var onum = parseInt(openBtn.dataset.open, 10);
      if (!document.getElementById("d" + onum)) {
        filters.q = ""; filters.cat = -1; filters.diff = 0; filters.src = 0; filters.st = 0;
        var qEl = document.getElementById("q");
        if (qEl) qEl.value = "";
        saveFilters();
        rerender();
      }
      toggleDetail(onum, true);
      return;
    }
  });

  function saveCode(num, code) {
    try { localStorage.setItem("lc200.code." + num, code); } catch (e) {}
  }
  async function runJudge(num, mode) {
    var ed = document.querySelector('[data-code="' + num + '"]');
    var out = document.querySelector('[data-out="' + num + '"]');
    var status = document.querySelector('[data-status="' + num + '"]');
    if (!ed || !out || !window.JUDGE) return;
    var code = ed.value;
    saveCode(num, code);
    if (status) status.textContent = "加载 Python 运行时…";
    out.innerHTML = "";
    try {
      if (mode === "test") {
        var results = await window.JUDGE.test(num, code);
        var pass = results.filter(function (r) { return r.ok; }).length;
        out.innerHTML = results.map(function (r, i) {
          return '<div class="' + (r.ok ? "pass" : "fail") + '">' + (r.ok ? "✓" : "✗") + " 用例 " + (i + 1) +
            (r.ok ? "" : "  期望 " + esc(r.want) + "  实际 " + esc(r.got)) + "</div>";
        }).join("") + '<div class="judge-sum">' + pass + " / " + results.length + " 通过" +
          (pass === results.length ? "，全部通过" : "") + "</div>";
      } else {
        var stdout = await window.JUDGE.run(num, code);
        out.innerHTML = stdout && stdout.trim()
          ? '<pre class="judge-stdout">' + esc(stdout) + "</pre>"
          : '<div class="judge-empty">运行成功，无输出。可加 print() 查看结果。</div>';
      }
    } catch (e) {
      out.innerHTML = '<div class="fail">' + esc(e.message) + "</div>";
    } finally {
      if (status) status.textContent = "";
    }
  }
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el && el.dataset && el.dataset.code) saveCode(parseInt(el.dataset.code, 10), el.value);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || !e.target || !e.target.dataset || !e.target.dataset.code) return;
    e.preventDefault();
    var ta = e.target, s = ta.selectionStart, en = ta.selectionEnd;
    ta.value = ta.value.substring(0, s) + "    " + ta.value.substring(en);
    ta.selectionStart = ta.selectionEnd = s + 4;
    saveCode(parseInt(ta.dataset.code, 10), ta.value);
  });

  function rerender() {
    renderStats();
    renderSidebar();
    renderSegs();
    renderList();
    var daily = document.getElementById("daily");
    if (daily.innerHTML && daily.dataset.collapsed !== "1") renderDaily();
    if (openNum !== null) { var n = openNum; openNum = null; toggleDetail(n, true); }
  }
  /* ---------- 备份 / 恢复(跨设备迁移打卡记录) ---------- */
  document.getElementById("exportBtn").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "leetcode200-progress-" + todayStr() + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  });
  document.getElementById("importBtn").addEventListener("click", function () {
    document.getElementById("importFile").click();
  });
  document.getElementById("importFile").addEventListener("change", function (e) {
    var f = e.target.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (!data || typeof data !== "object" || !data.status) throw new Error("bad");
        for (var num in data.status) {
          var st = data.status[num];
          if (st !== "done" && st !== "review") continue;
          if (!state.status[num] || st === "done") state.status[num] = st;
        }
        if (data.log) {
          for (var d in data.log) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !Array.isArray(data.log[d])) continue;
            var merged = (state.log[d] = state.log[d] || []);
            data.log[d].forEach(function (n) {
              if (merged.indexOf(n) < 0 && PROBLEMS.some(function (p) { return p[0] === n; })) merged.push(n);
            });
          }
        }
        save();
        dailyNum = null;
        rerender();
        alert("恢复成功! 已合并 " + Object.keys(data.status).length + " 道题的打卡状态。");
      } catch (err) {
        alert("文件格式不正确, 请选择本网站导出的 JSON 备份文件。");
      }
    };
    reader.readAsText(f);
    e.target.value = "";
  });

  renderDaily();
  rerender();
})();