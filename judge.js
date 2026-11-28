/* 浏览器内 Python 判题: Pyodide(CPython on WebAssembly) 懒加载 + 内置测试用例
   window.TESTS[题号] = { m: 方法名, cases: [ { a: 参数数组, e: 期望值, arg: 检查第几个参数被原地修改, unordered: 结果顺序无关 } ] } */
window.TESTS = {
  1: { m: "twoSum", cases: [
    { a: [[2,7,11,15], 9], e: [0,1] },
    { a: [[3,2,4], 6], e: [1,2] },
    { a: [[3,3], 6], e: [0,1] }
  ]},
  3: { m: "lengthOfLongestSubstring", cases: [
    { a: ["abcabcbb"], e: 3 },
    { a: ["bbbbb"], e: 1 },
    { a: ["pwwkew"], e: 3 },
    { a: [""], e: 0 }
  ]},
  8: { m: "myAtoi", cases: [
    { a: ["42"], e: 42 },
    { a: ["   -42"], e: -42 },
    { a: ["4193 with words"], e: 4193 },
    { a: ["-91283472332"], e: -2147483648 }
  ]},
  11: { m: "maxArea", cases: [
    { a: [[1,8,6,2,5,4,8,3,7]], e: 49 },
    { a: [[1,1]], e: 1 }
  ]},
  15: { m: "threeSum", cases: [
    { a: [[-1,0,1,2,-1,-4]], e: [[-1,-1,2],[-1,0,1]], unordered: true },
    { a: [[0,0,0]], e: [[0,0,0]] },
    { a: [[0,1,1]], e: [] }
  ]},
  16: { m: "threeSumClosest", cases: [
    { a: [[-1,2,1,-4], 1], e: 2 },
    { a: [[0,0,0], 1], e: 0 }
  ]},
  33: { m: "search", cases: [
    { a: [[4,5,6,7,0,1,2], 0], e: 4 },
    { a: [[4,5,6,7,0,1,2], 3], e: -1 },
    { a: [[1], 0], e: -1 }
  ]},
  34: { m: "searchRange", cases: [
    { a: [[5,7,7,8,8,10], 8], e: [3,4] },
    { a: [[5,7,7,8,8,10], 6], e: [-1,-1] },
    { a: [[], 0], e: [-1,-1] }
  ]},
  49: { m: "groupAnagrams", cases: [
    { a: [["eat","tea","tan","ate","nat","bat"]], e: [["bat"],["nat","tan"],["ate","eat","tea"]], unordered: true },
    { a: [[""]], e: [[""]] }
  ]},
  53: { m: "maxSubArray", cases: [
    { a: [[-2,1,-3,4,-1,2,1,-5,4]], e: 6 },
    { a: [[1]], e: 1 },
    { a: [[-1]], e: -1 }
  ]},
  56: { m: "merge", cases: [
    { a: [[[1,3],[2,6],[8,10],[15,18]]], e: [[1,6],[8,10],[15,18]] },
    { a: [[[1,4],[4,5]]], e: [[1,5]] }
  ]},
  59: { m: "generateMatrix", cases: [
    { a: [3], e: [[1,2,3],[8,9,4],[7,6,5]] },
    { a: [1], e: [[1]] }
  ]},
  75: { m: "sortColors", cases: [
    { a: [[2,0,2,1,1,0]], e: [0,0,1,1,2,2], arg: 0 }
  ]},
  76: { m: "minWindow", cases: [
    { a: ["ADOBECODEBANC", "ABC"], e: "BANC" },
    { a: ["a", "a"], e: "a" },
    { a: ["a", "aa"], e: "" }
  ]},
  77: { m: "combine", cases: [
    { a: [4, 2], e: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]] },
    { a: [1, 1], e: [[1]] }
  ]},
  93: { m: "restoreIpAddresses", cases: [
    { a: ["25525511135"], e: ["255.255.11.135","255.255.111.35"], unordered: true },
    { a: ["0000"], e: ["0.0.0.0"] }
  ]},
  121: { m: "maxProfit", cases: [
    { a: [[7,1,5,3,6,4]], e: 5 },
    { a: [[7,6,4,3,1]], e: 0 }
  ]},
  125: { m: "isPalindrome", cases: [
    { a: ["A man, a plan, a canal: Panama"], e: true },
    { a: ["race a car"], e: false },
    { a: [" "], e: true }
  ]},
  128: { m: "longestConsecutive", cases: [
    { a: [[100,4,200,1,3,2]], e: 4 },
    { a: [[0,3,7,2,5,8,4,6,0,1]], e: 9 },
    { a: [[]], e: 0 }
  ]},
  130: { m: "solve", cases: [
    { a: [[["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]], e: [["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]], arg: 0 }
  ]},
  134: { m: "canCompleteCircuit", cases: [
    { a: [[1,2,3,4,5], [3,4,5,1,2]], e: 3 },
    { a: [[2,3,4], [3,4,3]], e: -1 }
  ]},
  139: { m: "wordBreak", cases: [
    { a: ["leetcode", ["leet","code"]], e: true },
    { a: ["applepenapple", ["apple","pen"]], e: true },
    { a: ["catsandog", ["cats","dog","sand","and","cat"]], e: false }
  ]},
  153: { m: "findMin", cases: [
    { a: [[3,4,5,1,2]], e: 1 },
    { a: [[4,5,6,7,0,1,2]], e: 0 },
    { a: [[1]], e: 1 }
  ]},
  209: { m: "minSubArrayLen", cases: [
    { a: [7, [2,3,1,2,4,3]], e: 2 },
    { a: [4, [1,4,4]], e: 1 },
    { a: [11, [1,1,1,1,1,1,1,1]], e: 0 }
  ]},
  215: { m: "findKthLargest", cases: [
    { a: [[3,2,1,5,6,4], 2], e: 5 },
    { a: [[3,2,3,1,2,4,5,5,6], 4], e: 4 }
  ]},
  221: { m: "maximalSquare", cases: [
    { a: [[["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]], e: 4 },
    { a: [[["0","1"],["1","0"]]], e: 1 }
  ]},
  239: { m: "maxSlidingWindow", cases: [
    { a: [[1,3,-1,-3,5,3,6,7], 3], e: [3,3,5,5,6,7] },
    { a: [[1], 1], e: [1] }
  ]},
  240: { m: "searchMatrix", cases: [
    { a: [[[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], 5], e: true },
    { a: [[[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], 20], e: false }
  ]},
  283: { m: "moveZeroes", cases: [
    { a: [[0,1,0,3,12]], e: [1,3,12,0,0], arg: 0 }
  ]},
  300: { m: "lengthOfLIS", cases: [
    { a: [[10,9,2,5,3,7,101,18]], e: 4 },
    { a: [[0,1,0,3,2,3]], e: 4 },
    { a: [[7,7,7,7]], e: 1 }
  ]},
  322: { m: "coinChange", cases: [
    { a: [[1,2,5], 11], e: 3 },
    { a: [[2], 3], e: -1 },
    { a: [[1], 0], e: 0 }
  ]},
  371: { m: "getSum", cases: [
    { a: [1, 2], e: 3 },
    { a: [2, 3], e: 5 },
    { a: [-12, -8], e: -20 }
  ]},
  415: { m: "addStrings", cases: [
    { a: ["11", "123"], e: "134" },
    { a: ["456", "77"], e: "533" },
    { a: ["0", "0"], e: "0" }
  ]},
  424: { m: "characterReplacement", cases: [
    { a: ["ABAB", 2], e: 4 },
    { a: ["AABABBA", 1], e: 4 }
  ]},
  518: { m: "change", cases: [
    { a: [5, [1,2,5]], e: 4 },
    { a: [3, [2]], e: 0 },
    { a: [10, [10]], e: 1 }
  ]},
  560: { m: "subarraySum", cases: [
    { a: [[1,1,1], 2], e: 2 },
    { a: [[1,2,3], 3], e: 2 }
  ]},
  704: { m: "search", cases: [
    { a: [[-1,0,3,5,9,12], 9], e: 4 },
    { a: [[-1,0,3,5,9,12], 2], e: -1 }
  ]},
  875: { m: "minEatingSpeed", cases: [
    { a: [[3,6,7,11], 8], e: 4 },
    { a: [[30,11,23,4,20], 5], e: 30 }
  ]},
  974: { m: "subarraysDivByK", cases: [
    { a: [[4,5,0,-2,-3,1], 5], e: 7 },
    { a: [[5], 9], e: 0 }
  ]}
};

window.JUDGE = (function () {
  "use strict";
  var py = null, loading = null, lastCdn = "";

  var CDNS = [
    { js: "https://fastly.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js", idx: "https://fastly.jsdelivr.net/pyodide/v0.26.4/full/" },
    { js: "https://unpkg.com/pyodide@0.26.4/pyodide.js", idx: "https://unpkg.com/pyodide@0.26.4/" }
  ];

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { s.remove(); reject(new Error("script load failed")); };
      document.head.appendChild(s);
    });
  }

  function ensurePy() {
    if (py) return Promise.resolve(py);
    if (loading) return loading;
    loading = (async function () {
      var lastErr = null;
      for (var i = 0; i < CDNS.length; i++) {
        try {
          if (typeof window.loadPyodide === "undefined") await loadScript(CDNS[i].js);
          var inst = await window.loadPyodide({ indexURL: CDNS[i].idx });
          lastCdn = CDNS[i].idx;
          py = inst;
          return inst;
        } catch (e) { lastErr = e; }
      }
      loading = null;
      throw new Error("Python 运行时加载失败, 请检查网络后重试" + (lastErr ? " (" + lastErr.message + ")" : ""));
    })();
    return loading;
  }

  function indent(code) {
    return code.split("\n").map(function (l) { return l ? "    " + l : ""; }).join("\n");
  }

  function getDefaultCode(num) {
    var sol = (window.SOLUTIONS || {})[num];
    var sig = (window.PY_SIG || {})[num];
    if (sig && (!sol || !sol.code)) return sig;
    if (!sol || !sol.code) {
      return "# 在这里实现你的解法, 然后点击 运行 或 测用例\ndef solve():\n    pass\n";
    }
    var lines = sol.code.split("\n"), head = [];
    while (lines.length && /^\s*(from|import)\s/.test(lines[0])) head.push(lines.shift());
    if (lines.length && /^\s*class\s/.test(lines[0])) {
      return head.concat(lines).join("\n");
    }
    return (head.length ? head.join("\n") + "\n\n" : "") + "class Solution:\n" + indent(lines.join("\n"));
  }

  function hasTests(num) { return !!window.TESTS[num]; }

  function pyStr(s) { return JSON.stringify(String(s)); }

  async function runCode(num, code) {
    var inst = await ensurePy();
    var harness = [
      "import io, contextlib",
      "_user = json.loads(" + pyStr(JSON.stringify(code)) + ")",
      "_buf = io.StringIO()",
      "with contextlib.redirect_stdout(_buf):",
      "    exec(_user, {})",
      "_buf.getvalue()"
    ].join("\n");
    var src = "import json\n" + harness;
    return await inst.runPythonAsync(src);
  }

  async function testCode(num, code) {
    var inst = await ensurePy();
    var cfg = window.TESTS[num];
    if (!cfg) throw new Error("该题暂未配置测试用例");
    var harness = [
      "import json",
      "_user = json.loads(" + pyStr(JSON.stringify(code)) + ")",
      "_cfg = json.loads(" + pyStr(JSON.stringify(cfg)) + ")",
      "_ns = {}",
      "exec(_user, _ns)",
      "_S = _ns.get('Solution')",
      "_out = []",
      "if _S is None:",
      "    _out.append({'ok': False, 'got': '未找到 class Solution 定义', 'want': ''})",
      "else:",
      "    _s = _S()",
      "    for _t in _cfg['cases']:",
      "        try:",
      "            _got = getattr(_s, _cfg['m'])(*_t['a'])",
      "            if 'arg' in _t:",
      "                _got = _t['a'][_t['arg']]",
      "            if _t.get('unordered'):",
      "                _ok = sorted([sorted(x) for x in _got]) == sorted([sorted(x) for x in _t['e']])",
      "            else:",
      "                _ok = _got == _t['e']",
      "            _out.append({'ok': bool(_ok), 'got': repr(_got), 'want': repr(_t['e'])})",
      "        except Exception as _e:",
      "            _out.append({'ok': False, 'got': 'Exception: ' + repr(_e), 'want': repr(_t['e'])})",
      "json.dumps(_out, ensure_ascii=False)"
    ].join("\n");
    var res = await inst.runPythonAsync(harness);
    return JSON.parse(res);
  }

  return { run: runCode, test: testCode, getDefaultCode: getDefaultCode, hasTests: hasTests, ready: ensurePy };
})();