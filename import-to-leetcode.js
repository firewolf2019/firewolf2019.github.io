/* LeetCode 题单一键导入
   用法: 登录 leetcode.cn 后, 打开任意页面, F12 -> Console, 粘贴本文件全部内容并回车。
   脚本会在你的收藏夹中创建/复用题单, 并逐题加入(约 2-3 分钟)。凭据只在你本机浏览器中使用。 */
(async () => {
  const LIST_NAME = "面试必刷 220";
  const SLUGS = [
  "longest-substring-without-repeating-characters", "sliding-window-maximum", "two-sum", "longest-palindromic-substring", "edit-distance", "longest-increasing-subsequence",
  "coin-change", "subarray-sum-equals-k", "find-smallest-common-element-in-all-rows", "median-of-two-sorted-arrays", "container-with-most-water", "3sum",
  "valid-parentheses", "merge-two-sorted-lists", "reverse-nodes-in-k-group", "search-in-rotated-sorted-array", "trapping-rain-water", "maximum-subarray",
  "largest-rectangle-in-histogram", "best-time-to-buy-and-sell-stock", "binary-tree-maximum-path-sum", "linked-list-cycle-ii", "reverse-linked-list", "lowest-common-ancestor-of-a-binary-tree",
  "kth-largest-element-in-an-array", "lru-cache", "minimum-window-substring", "find-all-anagrams-in-a-string", "group-anagrams", "powx-n",
  "unique-paths", "climbing-stairs", "longest-consecutive-sequence", "majority-element", "house-robber", "add-two-numbers",
  "remove-nth-node-from-end-of-list", "generate-parentheses", "swap-nodes-in-pairs", "find-first-and-last-position-of-element-in-sorted-array", "first-missing-positive", "permutations",
  "rotate-image", "jump-game", "merge-intervals", "sort-colors", "subsets", "merge-sorted-array",
  "reverse-linked-list-ii", "binary-tree-inorder-traversal", "validate-binary-search-tree", "symmetric-tree", "binary-tree-level-order-traversal", "maximum-depth-of-binary-tree",
  "construct-binary-tree-from-preorder-and-inorder-traversal", "flatten-binary-tree-to-linked-list", "best-time-to-buy-and-sell-stock-ii", "copy-list-with-random-pointer", "linked-list-cycle", "reorder-list",
  "sort-list", "find-minimum-in-rotated-sorted-array", "min-stack", "intersection-of-two-linked-lists", "binary-tree-right-side-view", "number-of-islands",
  "course-schedule", "invert-binary-tree", "kth-smallest-element-in-a-bst", "palindrome-linked-list", "product-of-array-except-self", "search-a-2d-matrix-ii",
  "move-zeroes", "decode-string", "path-sum-iii", "diameter-of-binary-tree", "daily-temperatures", "prison-cells-after-n-days",
  "top-k-frequent-elements", "find-the-duplicate-number", "merge-k-sorted-lists", "find-peak-element", "course-schedule-ii", "count-of-smaller-numbers-after-self",
  "max-area-of-island", "find-median-from-data-stream", "minimum-size-subarray-sum", "string-to-integer-atoi", "longest-valid-parentheses", "word-break",
  "maximum-product-subarray", "compare-version-numbers", "maximal-square", "serialize-and-deserialize-binary-tree", "add-strings", "lfu-cache",
  "coin-change-ii", "maximum-length-of-repeated-subarray", "reorder-data-in-log-files", "jump-game-ii", "restore-ip-addresses", "binary-tree-zigzag-level-order-traversal",
  "balanced-binary-tree", "basic-calculator-ii", "implement-queue-using-stacks", "meeting-rooms-ii", "convert-binary-search-tree-to-sorted-doubly-linked-list", "merge-two-binary-trees",
  "binary-search", "minimum-path-sum", "pascals-triangle", "single-number", "perfect-squares", "partition-equal-subset-sum",
  "next-permutation", "search-insert-position", "convert-sorted-array-to-binary-search-tree", "rotate-array", "implement-trie-prefix-tree", "special-binary-string",
  "reverse-integer", "regular-expression-matching", "wildcard-matching", "add-binary", "triangle", "single-number-ii",
  "largest-number", "reverse-bits", "count-primes", "house-robber-ii", "power-of-two", "ugly-number-ii",
  "missing-number", "is-subsequence", "predict-the-winner", "longest-palindromic-subsequence", "reverse-words-in-a-string-iii", "palindromic-substrings",
  "prefix-and-suffix-search", "letter-combinations-of-a-phone-number", "combination-sum", "combination-sum-ii", "permutations-ii", "n-queens",
  "spiral-matrix", "insert-interval", "set-matrix-zeroes", "word-search", "maximal-rectangle", "construct-binary-tree-from-inorder-and-postorder-traversal",
  "minimum-depth-of-binary-tree", "path-sum", "path-sum-ii", "populating-next-right-pointers-in-each-node-ii", "sum-root-to-leaf-numbers", "palindrome-partitioning",
  "clone-graph", "binary-tree-preorder-traversal", "binary-tree-postorder-traversal", "find-minimum-in-rotated-sorted-array-ii", "basic-calculator", "lowest-common-ancestor-of-a-binary-search-tree",
  "meeting-rooms", "binary-tree-paths", "alien-dictionary", "game-of-life", "odd-even-linked-list", "add-two-numbers-ii",
  "reverse-pairs", "convert-bst-to-greater-tree", "number-of-provinces", "task-scheduler", "redundant-connection", "backspace-string-compare",
  "smallest-range-ii", "distinct-subsequences-ii", "stamping-the-sequence", "longest-repeating-character-replacement", "permutation-in-string", "longest-common-prefix",
  "find-the-index-of-the-first-occurrence-in-a-string", "multiply-strings", "sqrtx", "simplify-path", "decode-ways", "reverse-words-in-a-string",
  "binary-search-tree-iterator", "best-time-to-buy-and-sell-stock-with-cooldown", "house-robber-iii", "sum-of-two-integers", "find-all-numbers-disappeared-in-an-array", "target-sum",
  "3sum-closest", "4sum", "remove-duplicates-from-sorted-array", "spiral-matrix-ii", "rotate-list", "search-a-2d-matrix",
  "combinations", "remove-duplicates-from-sorted-array-ii", "remove-duplicates-from-sorted-list-ii", "partition-list", "subsets-ii", "unique-binary-search-trees",
  "populating-next-right-pointers-in-each-node", "valid-palindrome", "surrounded-regions", "gas-station", "evaluate-reverse-polish-notation", "longest-increasing-path-in-a-matrix",
  "reverse-string", "evaluate-division", "remove-k-digits", "non-overlapping-intervals", "delete-node-in-a-bst", "next-greater-element-ii",
  "longest-mountain-in-array", "random-pick-with-weight", "top-k-frequent-words", "insert-delete-getrandom-o1",
  ];
  const csrf = (document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/) || [])[1];
  if (!csrf) { console.error("[导入] 未找到 csrftoken, 请确认已在 leetcode.cn 登录"); return; }
  async function gql(query, variables) {
    const r = await fetch("https://leetcode.cn/graphql/", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-csrf-token": csrf },
      body: JSON.stringify({ query, variables })
    });
    return r.json();
  }
  console.log("[导入] 共 " + SLUGS.length + " 道题, 开始...");
  const LIST_QUERY = "query myCreatedFavoriteList($currentQuestionSlug: String) { myCreatedFavoriteList(currentQuestionSlug: $currentQuestionSlug) { favorites { name slug } } }";
  const listRes = await gql(LIST_QUERY, { currentQuestionSlug: null });
  const lists = (listRes.data && listRes.data.myCreatedFavoriteList && listRes.data.myCreatedFavoriteList.favorites) || [];
  let list = lists.find(x => x.name === LIST_NAME);
  let listSlug, startIdx = 0;
  if (list) {
    listSlug = list.slug;
    console.log("[导入] 复用已有题单:", LIST_NAME);
  } else {
    const CREATE = "mutation AddQuestionToNewFavoriteV2($name: String!, $isPublicFavorite: Boolean!, $questionSlug: String!) { addQuestionToNewFavoriteV2(name: $name, isPublicFavorite: $isPublicFavorite, questionSlug: $questionSlug) { ok error slug } }";
    const created = await gql(CREATE, { name: LIST_NAME, isPublicFavorite: false, questionSlug: SLUGS[0] });
    const p = created.data && created.data.addQuestionToNewFavoriteV2;
    if (!p || !p.ok) { console.error("[导入] 创建题单失败:", JSON.stringify(created)); return; }
    listSlug = p.slug;
    startIdx = 1;
    console.log("[导入] 题单已创建: https://leetcode.cn/list/" + listSlug + "/");
  }
  const ADD = "mutation addQuestionToFavoriteV2($favoriteSlug: String!, $questionSlug: String!) { addQuestionToFavoriteV2(favoriteSlug: $favoriteSlug, questionSlug: $questionSlug) { ok error } }";
  let ok = 0, fail = 0;
  for (let i = startIdx; i < SLUGS.length; i++) {
    let done = false;
    for (let attempt = 0; attempt < 3 && !done; attempt++) {
      try {
        const res = await gql(ADD, { favoriteSlug: listSlug, questionSlug: SLUGS[i] });
        const p = res.data && res.data.addQuestionToFavoriteV2;
        if (p && p.ok) { ok++; done = true; }
        else { if (attempt === 2) console.warn("[导入] 失败:", SLUGS[i], p && p.error); }
      } catch (e) { if (attempt === 2) console.warn("[导入] 异常:", SLUGS[i], e.message); }
      if (!done) await new Promise(r => setTimeout(r, 1500));
    }
    if (!done) fail++;
    if ((i + 1) % 20 === 0) console.log("[导入] 进度 " + (i + 1) + "/" + SLUGS.length + " | 成功 " + ok + " | 失败 " + fail);
    await new Promise(r => setTimeout(r, 450));
  }
  console.log("[导入] 完成! 成功 " + ok + ", 失败 " + fail);
  console.log("[导入] 题单地址: https://leetcode.cn/list/" + listSlug + "/");
})();