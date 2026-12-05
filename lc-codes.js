window.SOLUTIONS = window.SOLUTIONS || {};
window.SOLUTIONS[136] = { idea: ["异或消去成对元素", "O(n) 时间 O(1) 空间"], code: [
"def singleNumber(self, nums):",
"    x = 0",
"    for v in nums:",
"        x ^= v",
"    return x"
].join("\n") };
window.SOLUTIONS[137] = { idea: ["按位统计每一位 1 的个数, mod 3 即为答案该位", "对负数结果做 32 位还原"], code: [
"def singleNumber(self, nums):",
"    res = 0",
"    for i in range(32):",
"        cnt = sum((v >> i) & 1 for v in nums)",
"        if cnt % 3:",
"            res |= 1 << i",
"    return res - (1 << 32) if res >= (1 << 31) else res"
].join("\n") };
window.SOLUTIONS[169] = { idea: ["摩尔投票: 不同则抵消, 相同则累加", "最后剩下的一定是多数元素"], code: [
"def majorityElement(self, nums):",
"    cnt, cand = 0, None",
"    for v in nums:",
"        if cnt == 0:",
"            cand, cnt = v, 1",
"        elif v == cand:",
"            cnt += 1",
"        else:",
"            cnt -= 1",
"    return cand"
].join("\n") };
window.SOLUTIONS[268] = { idea: ["0..n 的和减去数组和即为缺失数"], code: [
"def missingNumber(self, nums):",
"    n = len(nums)",
"    return n * (n + 1) // 2 - sum(nums)"
].join("\n") };
window.SOLUTIONS[287] = { idea: ["把数组当作链表 next 指针, 找环入口", "快慢指针相遇后从头同步走, 再次相遇即重复数"], code: [
"def findDuplicate(self, nums):",
"    slow = fast = 0",
"    while True:",
"        slow = nums[slow]",
"        fast = nums[nums[fast]]",
"        if slow == fast:",
"            break",
"    p = 0",
"    while p != slow:",
"        p = nums[p]",
"        slow = nums[slow]",
"    return p"
].join("\n") };
window.SOLUTIONS[448] = { idea: ["把出现的数对应下标位置标记为负", "仍为正的位置下标 + 1 即未出现的数"], code: [
"def findDisappearedNumbers(self, nums):",
"    n = len(nums)",
"    for v in nums:",
"        i = abs(v) - 1",
"        nums[i] = -abs(nums[i])",
"    return [i + 1 for i in range(n) if nums[i] > 0]"
].join("\n") };
window.SOLUTIONS[344] = { idea: ["首尾双指针交换, 原地完成"], code: [
"def reverseString(self, s):",
"    l, r = 0, len(s) - 1",
"    while l < r:",
"        s[l], s[r] = s[r], s[l]",
"        l += 1",
"        r -= 1"
].join("\n") };
window.SOLUTIONS[18] = { idea: ["排序后两层循环固定两个数, 双指针找另外两个", "同层跳过重复值避免重复四元组"], code: [
"def fourSum(self, nums, target):",
"    nums.sort()",
"    n = len(nums)",
"    res = []",
"    for i in range(n - 3):",
"        if i > 0 and nums[i] == nums[i - 1]:",
"            continue",
"        for j in range(i + 1, n - 2):",
"            if j > i + 1 and nums[j] == nums[j - 1]:",
"                continue",
"            l, r = j + 1, n - 1",
"            while l < r:",
"                s = nums[i] + nums[j] + nums[l] + nums[r]",
"                if s < target:",
"                    l += 1",
"                elif s > target:",
"                    r -= 1",
"                else:",
"                    res.append([nums[i], nums[j], nums[l], nums[r]])",
"                    while l < r and nums[l] == nums[l + 1]: l += 1",
"                    while l < r and nums[r] == nums[r - 1]: r -= 1",
"                    l += 1",
"                    r -= 1",
"    return res"
].join("\n") };
window.SOLUTIONS[31] = { idea: ["从右向左找第一个下降点 i", "在右侧找刚大于 nums[i] 的数交换, 再反转后缀"], code: [
"def nextPermutation(self, nums):",
"    i = len(nums) - 2",
"    while i >= 0 and nums[i] >= nums[i + 1]:",
"        i -= 1",
"    if i >= 0:",
"        j = len(nums) - 1",
"        while nums[j] <= nums[i]:",
"            j -= 1",
"        nums[i], nums[j] = nums[j], nums[i]",
"    l, r = i + 1, len(nums) - 1",
"    while l < r:",
"        nums[l], nums[r] = nums[r], nums[l]",
"        l += 1",
"        r -= 1"
].join("\n") };
window.SOLUTIONS[57] = { idea: ["左侧完全在新区间左边直接收", "与新区间重叠的合并, 右侧直接收"], code: [
"def insert(self, intervals, newInterval):",
"    res = []",
"    i, n = 0, len(intervals)",
"    while i < n and intervals[i][1] < newInterval[0]:",
"        res.append(intervals[i])",
"        i += 1",
"    while i < n and intervals[i][0] <= newInterval[1]:",
"        newInterval[0] = min(newInterval[0], intervals[i][0])",
"        newInterval[1] = max(newInterval[1], intervals[i][1])",
"        i += 1",
"    res.append(newInterval)",
"    while i < n:",
"        res.append(intervals[i])",
"        i += 1",
"    return res"
].join("\n") };
window.SOLUTIONS[189] = { idea: ["整体反转", "前 k 个反转", "后 n-k 个反转"], code: [
"def rotate(self, nums, k):",
"    n = len(nums)",
"    k %= n",
"    def rev(l, r):",
"        while l < r:",
"            nums[l], nums[r] = nums[r], nums[l]",
"            l += 1",
"            r -= 1",
"    rev(0, n - 1)",
"    rev(0, k - 1)",
"    rev(k, n - 1)"
].join("\n") };
window.SOLUTIONS[26] = { idea: ["快慢指针, 慢指针指向下一个不重复元素位置"], code: [
"def removeDuplicates(self, nums):",
"    if not nums:",
"        return 0",
"    slow = 0",
"    for fast in range(1, len(nums)):",
"        if nums[fast] != nums[slow]:",
"            slow += 1",
"            nums[slow] = nums[fast]",
"    return slow + 1"
].join("\n") };
window.SOLUTIONS[80] = { idea: ["慢指针与慢指针前两位比较, 最多保留两次"], code: [
"def removeDuplicates(self, nums):",
"    slow = 0",
"    for fast in range(len(nums)):",
"        if slow < 2 or nums[fast] != nums[slow - 2]:",
"            nums[slow] = nums[fast]",
"            slow += 1",
"    return slow"
].join("\n") };
window.SOLUTIONS[238] = { idea: ["先算前缀积, 再乘后缀积", "不使用除法, O(n) 时间 O(1) 额外空间(输出除外)"], code: [
"def productExceptSelf(self, nums):",
"    n = len(nums)",
"    res = [1] * n",
"    for i in range(1, n):",
"        res[i] = res[i - 1] * nums[i - 1]",
"    suffix = 1",
"    for i in range(n - 1, -1, -1):",
"        res[i] *= suffix",
"        suffix *= nums[i]",
"    return res"
].join("\n") };
window.SOLUTIONS[41] = { idea: ["原地哈希: 把 1..n 放到 nums[v-1]", "第一个位置不匹配的下标 + 1 即答案"], code: [
"def firstMissingPositive(self, nums):",
"    n = len(nums)",
"    for i in range(n):",
"        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:",
"            nums[nums[i] - 1], nums[i] = nums[i], nums[nums[i] - 1]",
"    for i in range(n):",
"        if nums[i] != i + 1:",
"            return i + 1",
"    return n + 1"
].join("\n") };
window.SOLUTIONS[48] = { idea: ["先转置, 再逐行反转"], code: [
"def rotate(self, matrix):",
"    n = len(matrix)",
"    for i in range(n):",
"        for j in range(i, n):",
"            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]",
"    for row in matrix:",
"        row.reverse()"
].join("\n") };
window.SOLUTIONS[54] = { idea: ["四边界收缩按顺时针顺序输出"], code: [
"def spiralOrder(self, matrix):",
"    res = []",
"    if not matrix:",
"        return res",
"    top, bottom = 0, len(matrix) - 1",
"    left, right = 0, len(matrix[0]) - 1",
"    while top <= bottom and left <= right:",
"        for j in range(left, right + 1):",
"            res.append(matrix[top][j])",
"        top += 1",
"        for i in range(top, bottom + 1):",
"            res.append(matrix[i][right])",
"        right -= 1",
"        if top <= bottom:",
"            for j in range(right, left - 1, -1):",
"                res.append(matrix[bottom][j])",
"            bottom -= 1",
"        if left <= right:",
"            for i in range(bottom, top - 1, -1):",
"                res.append(matrix[i][left])",
"            left += 1",
"    return res"
].join("\n") };
window.SOLUTIONS[73] = { idea: ["用首行首列做标记, O(1) 额外空间", "单独记录首行首列本身是否需要置零"], code: [
"def setZeroes(self, matrix):",
"    m, n = len(matrix), len(matrix[0])",
"    first_row = any(matrix[0][j] == 0 for j in range(n))",
"    first_col = any(matrix[i][0] == 0 for i in range(m))",
"    for i in range(1, m):",
"        for j in range(1, n):",
"            if matrix[i][j] == 0:",
"                matrix[i][0] = 0",
"                matrix[0][j] = 0",
"    for i in range(1, m):",
"        for j in range(1, n):",
"            if matrix[i][0] == 0 or matrix[0][j] == 0:",
"                matrix[i][j] = 0",
"    if first_row:",
"        for j in range(n):",
"            matrix[0][j] = 0",
"    if first_col:",
"        for i in range(m):",
"            matrix[i][0] = 0"
].join("\n") };
window.SOLUTIONS[289] = { idea: ["用高位保存新状态, 低位保留旧状态", "先统计邻居旧状态, 再统一更新"], code: [
"def gameOfLife(self, board):",
"    m, n = len(board), len(board[0])",
"    def live(i, j):",
"        cnt = 0",
"        for x in range(max(0, i - 1), min(m, i + 2)):",
"            for y in range(max(0, j - 1), min(n, j + 2)):",
"                if (x, y) != (i, j) and board[x][y] % 2 == 1:",
"                    cnt += 1",
"        return cnt",
"    for i in range(m):",
"        for j in range(n):",
"            c = live(i, j)",
"            if (board[i][j] == 1 and (c == 2 or c == 3)) or (board[i][j] == 0 and c == 3):",
"                board[i][j] += 2",
"    for i in range(m):",
"        for j in range(n):",
"            board[i][j] //= 2"
].join("\n") };
window.SOLUTIONS[912] = { idea: ["三路划分快速排序, 避免大量重复元素退化"], code: [
"def sortArray(self, nums):",
"    def qs(l, r):",
"        if l >= r:",
"            return",
"        pivot = nums[(l + r) // 2]",
"        i, j = l, r",
"        while i <= j:",
"            while nums[i] < pivot: i += 1",
"            while nums[j] > pivot: j -= 1",
"            if i <= j:",
"                nums[i], nums[j] = nums[j], nums[i]",
"                i += 1",
"                j -= 1",
"        qs(l, j)",
"        qs(i, r)",
"    qs(0, len(nums) - 1)",
"    return nums"
].join("\n") };
window.SOLUTIONS[493] = { idea: ["归并排序过程中统计 nums[i] > 2*nums[j]", "利用两个子数组各自有序, 用指针单调移动统计"], code: [
"def reversePairs(self, nums):",
"    nums = nums[:]",
"    def merge_sort(l, r):",
"        if l >= r:",
"            return 0",
"        m = (l + r) // 2",
"        cnt = merge_sort(l, m) + merge_sort(m + 1, r)",
"        j = m + 1",
"        for i in range(l, m + 1):",
"            while j <= r and nums[i] > 2 * nums[j]:",
"                j += 1",
"            cnt += j - (m + 1)",
"        nums[l:r + 1] = sorted(nums[l:r + 1])",
"        return cnt",
"    return merge_sort(0, len(nums) - 1)"
].join("\n") };
window.SOLUTIONS[438] = { idea: ["固定长度窗口滑动, 维护字符计数", "窗口计数等于 p 的计数即命中"], code: [
"def findAnagrams(self, s, p):",
"    from collections import Counter",
"    need = Counter(p)",
"    k = len(p)",
"    res = []",
"    cnt = Counter()",
"    for i, c in enumerate(s):",
"        cnt[c] += 1",
"        if i >= k:",
"            cnt[s[i - k]] -= 1",
"            if cnt[s[i - k]] == 0:",
"                del cnt[s[i - k]]",
"        if cnt == need:",
"            res.append(i - k + 1)",
"    return res"
].join("\n") };
window.SOLUTIONS[567] = { idea: ["与 438 同型, 固定窗口计数", "命中即返回 True"], code: [
"def checkInclusion(self, s1, s2):",
"    from collections import Counter",
"    need = Counter(s1)",
"    k = len(s1)",
"    cnt = Counter()",
"    for i, c in enumerate(s2):",
"        cnt[c] += 1",
"        if i >= k:",
"            cnt[s2[i - k]] -= 1",
"            if cnt[s2[i - k]] == 0:",
"                del cnt[s2[i - k]]",
"        if cnt == need:",
"            return True",
"    return False"
].join("\n") };
window.SOLUTIONS[43] = { idea: ["按位相乘结果累加到 i+j 位置", "最后统一处理进位与去前导零"], code: [
"def multiply(self, num1, num2):",
"    if num1 == '0' or num2 == '0':",
"        return '0'",
"    m, n = len(num1), len(num2)",
"    res = [0] * (m + n)",
"    for i in range(m - 1, -1, -1):",
"        for j in range(n - 1, -1, -1):",
"            p = int(num1[i]) * int(num2[j]) + res[i + j + 1]",
"            res[i + j + 1] = p % 10",
"            res[i + j] += p // 10",
"    start = 0",
"    while start < len(res) and res[start] == 0:",
"        start += 1",
"    return ''.join(map(str, res[start:]))"
].join("\n") };
window.SOLUTIONS[165] = { idea: ["按点切分, 缺省位置补 0", "逐段转整数比较"], code: [
"def compareVersion(self, version1, version2):",
"    a = version1.split('.')",
"    b = version2.split('.')",
"    for i in range(max(len(a), len(b))):",
"        x = int(a[i]) if i < len(a) else 0",
"        y = int(b[i]) if i < len(b) else 0",
"        if x < y:",
"            return -1",
"        if x > y:",
"            return 1",
"    return 0"
].join("\n") };
window.SOLUTIONS[14] = { idea: ["以第一个字符串为基准纵向比较"], code: [
"def longestCommonPrefix(self, strs):",
"    if not strs:",
"        return ''",
"    for i, c in enumerate(strs[0]):",
"        for s in strs[1:]:",
"            if i >= len(s) or s[i] != c:",
"                return strs[0][:i]",
"    return strs[0]"
].join("\n") };
window.SOLUTIONS[28] = { idea: ["逐位置比较子串; 面试也可延伸到 KMP"], code: [
"def strStr(self, haystack, needle):",
"    if not needle:",
"        return 0",
"    n, m = len(haystack), len(needle)",
"    for i in range(n - m + 1):",
"        if haystack[i:i + m] == needle:",
"            return i",
"    return -1"
].join("\n") };
window.SOLUTIONS[71] = { idea: ["按斜杠切分, 栈处理 . 与 ..", "最后用 / 重新拼接"], code: [
"def simplifyPath(self, path):",
"    stack = []",
"    for part in path.split('/'):",
"        if part == '' or part == '.':",
"            continue",
"        if part == '..':",
"            if stack:",
"                stack.pop()",
"        else:",
"            stack.append(part)",
"    return '/' + '/'.join(stack)"
].join("\n") };
window.SOLUTIONS[151] = { idea: ["split 自动处理多余空格, 反转后 join"], code: [
"def reverseWords(self, s):",
"    return ' '.join(reversed(s.split()))"
].join("\n") };
window.SOLUTIONS[557] = { idea: ["按空格切分, 每个单词内反转"], code: [
"def reverseWords(self, s):",
"    return ' '.join(w[::-1] for w in s.split(' '))"
].join("\n") };
window.SOLUTIONS[179] = { idea: ["自定义比较: a+b 与 b+a 谁更大", "排序后拼接, 注意全零情况"], code: [
"def largestNumber(self, nums):",
"    from functools import cmp_to_key",
"    strs = [str(v) for v in nums]",
"    strs.sort(key=cmp_to_key(lambda a, b: -1 if a + b > b + a else (1 if a + b < b + a else 0)))",
"    res = ''.join(strs)",
"    return '0' if res[0] == '0' else res"
].join("\n") };
window.SOLUTIONS[7] = { idea: ["转字符串反转后转回整数", "判断 32 位范围"], code: [
"def reverse(self, x):",
"    sign = -1 if x < 0 else 1",
"    r = int(str(abs(x))[::-1]) * sign",
"    return r if -2**31 <= r <= 2**31 - 1 else 0"
].join("\n") };
window.SOLUTIONS[67] = { idea: ["从末位双指针模拟加法, 维护进位"], code: [
"def addBinary(self, a, b):",
"    res = []",
"    i, j, carry = len(a) - 1, len(b) - 1, 0",
"    while i >= 0 or j >= 0 or carry:",
"        s = carry",
"        if i >= 0:",
"            s += int(a[i]); i -= 1",
"        if j >= 0:",
"            s += int(b[j]); j -= 1",
"        res.append(str(s % 2))",
"        carry = s // 2",
"    return ''.join(reversed(res))"
].join("\n") };
window.SOLUTIONS[50] = { idea: ["快速幂: 每次把指数减半, 结果平方", "负数指数先取倒数"], code: [
"def myPow(self, x, n):",
"    if n < 0:",
"        x = 1 / x",
"        n = -n",
"    res = 1.0",
"    while n:",
"        if n & 1:",
"            res *= x",
"        x *= x",
"        n >>= 1",
"    return res"
].join("\n") };
window.SOLUTIONS[69] = { idea: ["二分找最后一个 mid*mid <= x 的值"], code: [
"def mySqrt(self, x):",
"    lo, hi = 0, x",
"    while lo <= hi:",
"        mid = (lo + hi) // 2",
"        if mid * mid <= x:",
"            lo = mid + 1",
"        else:",
"            hi = mid - 1",
"    return hi"
].join("\n") };
window.SOLUTIONS[204] = { idea: ["埃氏筛: 从 2 开始把倍数标记为合数"], code: [
"def countPrimes(self, n):",
"    if n < 3:",
"        return 0",
"    sieve = [True] * n",
"    sieve[0] = sieve[1] = False",
"    i = 2",
"    while i * i < n:",
"        if sieve[i]:",
"            for j in range(i * i, n, i):",
"                sieve[j] = False",
"        i += 1",
"    return sum(sieve)"
].join("\n") };
window.SOLUTIONS[190] = { idea: ["逐位取出并左移拼接, 共 32 次"], code: [
"def reverseBits(self, n):",
"    res = 0",
"    for _ in range(32):",
"        res = (res << 1) | (n & 1)",
"        n >>= 1",
"    return res"
].join("\n") };
window.SOLUTIONS[231] = { idea: ["2 的幂二进制只有一个 1", "n & (n-1) == 0"], code: [
"def isPowerOfTwo(self, n):",
"    return n > 0 and (n & (n - 1)) == 0"
].join("\n") };
window.SOLUTIONS[264] = { idea: ["三指针归并: 每个丑数由前面某数乘 2/3/5 得到", "取三者最小值推进"], code: [
"def nthUglyNumber(self, n):",
"    dp = [1]",
"    i2 = i3 = i5 = 0",
"    for _ in range(n - 1):",
"        nxt = min(dp[i2] * 2, dp[i3] * 3, dp[i5] * 5)",
"        dp.append(nxt)",
"        if nxt == dp[i2] * 2: i2 += 1",
"        if nxt == dp[i3] * 3: i3 += 1",
"        if nxt == dp[i5] * 5: i5 += 1",
"    return dp[-1]"
].join("\n") };
window.SOLUTIONS[392] = { idea: ["双指针在 t 中顺序匹配 s 的字符"], code: [
"def isSubsequence(self, s, t):",
"    i = 0",
"    for c in t:",
"        if i < len(s) and c == s[i]:",
"            i += 1",
"    return i == len(s)"
].join("\n") };
window.SOLUTIONS[160] = { idea: ["两指针走完各自链表后跳到另一条链表", "路径长度相同, 相遇即交点"], code: [
"def getIntersectionNode(self, headA, headB):",
"    a, b = headA, headB",
"    while a is not b:",
"        a = a.next if a else headB",
"        b = b.next if b else headA",
"    return a"
].join("\n") };
window.SOLUTIONS[234] = { idea: ["快慢指针找中点, 反转后半段再逐一比较"], code: [
"def isPalindrome(self, head):",
"    slow = fast = head",
"    while fast and fast.next:",
"        slow = slow.next",
"        fast = fast.next.next",
"    prev = None",
"    while slow:",
"        slow.next, prev, slow = prev, slow, slow.next",
"    left, right = head, prev",
"    while right:",
"        if left.val != right.val:",
"            return False",
"        left = left.next",
"        right = right.next",
"    return True"
].join("\n") };
window.SOLUTIONS[2] = { idea: ["哑结点 + 进位模拟加法"], code: [
"def addTwoNumbers(self, l1, l2):",
"    dummy = cur = ListNode(0)",
"    carry = 0",
"    while l1 or l2 or carry:",
"        s = carry",
"        if l1:",
"            s += l1.val; l1 = l1.next",
"        if l2:",
"            s += l2.val; l2 = l2.next",
"        cur.next = ListNode(s % 10)",
"        cur = cur.next",
"        carry = s // 10",
"    return dummy.next"
].join("\n") };
window.SOLUTIONS[19] = { idea: ["快指针先走 n 步, 再与慢指针同步", "慢指针停在待删节点前驱"], code: [
"def removeNthFromEnd(self, head, n):",
"    dummy = ListNode(0)",
"    dummy.next = head",
"    fast = slow = dummy",
"    for _ in range(n):",
"        fast = fast.next",
"    while fast.next:",
"        fast = fast.next",
"        slow = slow.next",
"    slow.next = slow.next.next",
"    return dummy.next"
].join("\n") };
window.SOLUTIONS[24] = { idea: ["哑结点逐对摘链重连"], code: [
"def swapPairs(self, head):",
"    dummy = prev = ListNode(0)",
"    dummy.next = head",
"    while prev.next and prev.next.next:",
"        a, b = prev.next, prev.next.next",
"        prev.next = b",
"        a.next = b.next",
"        b.next = a",
"        prev = a",
"    return dummy.next"
].join("\n") };
window.SOLUTIONS[92] = { idea: ["定位 left 前驱, 头插法反转区间"], code: [
"def reverseBetween(self, head, left, right):",
"    dummy = ListNode(0)",
"    dummy.next = head",
"    pre = dummy",
"    for _ in range(left - 1):",
"        pre = pre.next",
"    cur = pre.next",
"    for _ in range(right - left):",
"        nxt = cur.next",
"        cur.next = nxt.next",
"        nxt.next = pre.next",
"        pre.next = nxt",
"    return dummy.next"
].join("\n") };
window.SOLUTIONS[82] = { idea: ["遇到重复值整段跳过, 哑结点方便删头"], code: [
"def deleteDuplicates(self, head):",
"    dummy = ListNode(0)",
"    dummy.next = head",
"    pre, cur = dummy, head",
"    while cur:",
"        if cur.next and cur.next.val == cur.val:",
"            v = cur.val",
"            while cur and cur.val == v:",
"                cur = cur.next",
"            pre.next = cur",
"        else:",
"            pre = cur",
"            cur = cur.next",
"    return dummy.next"
].join("\n") };
window.SOLUTIONS[61] = { idea: ["成环后找断点, k 对长度取模"], code: [
"def rotateRight(self, head, k):",
"    if not head or not head.next:",
"        return head",
"    n = 1",
"    tail = head",
"    while tail.next:",
"        tail = tail.next",
"        n += 1",
"    k %= n",
"    if k == 0:",
"        return head",
"    tail.next = head",
"    new_tail = head",
"    for _ in range(n - k - 1):",
"        new_tail = new_tail.next",
"    new_head = new_tail.next",
"    new_tail.next = None",
"    return new_head"
].join("\n") };
window.SOLUTIONS[143] = { idea: ["中点断开 + 后半反转 + 交替穿插"], code: [
"def reorderList(self, head):",
"    if not head or not head.next:",
"        return",
"    slow = fast = head",
"    while fast.next and fast.next.next:",
"        slow = slow.next",
"        fast = fast.next.next",
"    second = slow.next",
"    slow.next = None",
"    prev = None",
"    while second:",
"        second.next, prev, second = prev, second, second.next",
"    a, b = head, prev",
"    while b:",
"        a.next, a = b, a.next",
"        b.next, b = a, b.next"
].join("\n") };
window.SOLUTIONS[445] = { idea: ["反转两链表后按 2 相加再反转"], code: [
"def addTwoNumbers(self, l1, l2):",
"    def rev(h):",
"        prev = None",
"        while h:",
"            h.next, prev, h = prev, h, h.next",
"        return prev",
"    a, b = rev(l1), rev(l2)",
"    carry = 0",
"    dummy = cur = ListNode(0)",
"    while a or b or carry:",
"        s = carry",
"        if a:",
"            s += a.val; a = a.next",
"        if b:",
"            s += b.val; b = b.next",
"        cur.next = ListNode(s % 10)",
"        cur = cur.next",
"        carry = s // 10",
"    return rev(dummy.next)"
].join("\n") };
window.SOLUTIONS[86] = { idea: ["两条链分别收集小于与大于等于 x 的节点, 再拼接"], code: [
"def partition(self, head, x):",
"    less = l1 = ListNode(0)",
"    ge = l2 = ListNode(0)",
"    while head:",
"        if head.val < x:",
"            l1.next = head",
"            l1 = l1.next",
"        else:",
"            l2.next = head",
"            l2 = l2.next",
"        head = head.next",
"    l2.next = None",
"    l1.next = ge.next",
"    return less.next"
].join("\n") };
window.SOLUTIONS[328] = { idea: ["奇偶两条链分别串接, 最后偶数链接上奇数链尾"], code: [
"def oddEvenList(self, head):",
"    if not head:",
"        return None",
"    odd, even = head, head.next",
"    even_head = even",
"    while even and even.next:",
"        odd.next = even.next",
"        odd = odd.next",
"        even.next = odd.next",
"        even = even.next",
"    odd.next = even_head",
"    return head"
].join("\n") };
window.SOLUTIONS[138] = { idea: ["原节点后插入副本, 再拆分成两条链", "random 指向原节点.random 的下一个"], code: [
"def copyRandomList(self, head):",
"    if not head:",
"        return None",
"    cur = head",
"    while cur:",
"        node = Node(cur.val)",
"        node.next = cur.next",
"        cur.next = node",
"        cur = node.next",
"    cur = head",
"    while cur:",
"        if cur.random:",
"            cur.next.random = cur.random.next",
"        cur = cur.next.next",
"    cur = head",
"    res = head.next",
"    while cur:",
"        node = cur.next",
"        cur.next = node.next",
"        node.next = node.next.next if node.next else None",
"        cur = cur.next",
"    return res"
].join("\n") };
window.SOLUTIONS[148] = { idea: ["归并排序: 快慢指针找中点, 递归排序后合并"], code: [
"def sortList(self, head):",
"    if not head or not head.next:",
"        return head",
"    slow, fast = head, head.next",
"    while fast and fast.next:",
"        slow = slow.next",
"        fast = fast.next.next",
"    mid = slow.next",
"    slow.next = None",
"    left = self.sortList(head)",
"    right = self.sortList(mid)",
"    dummy = cur = ListNode(0)",
"    while left and right:",
"        if left.val <= right.val:",
"            cur.next, left = left, left.next",
"        else:",
"            cur.next, right = right, right.next",
"        cur = cur.next",
"    cur.next = left or right",
"    return dummy.next"
].join("\n") };
window.SOLUTIONS[23] = { idea: ["小顶堆保存每个链表当前头节点"], code: [
"def mergeKLists(self, lists):",
"    import heapq",
"    h = []",
"    for i, node in enumerate(lists):",
"        if node:",
"            heapq.heappush(h, (node.val, i, node))",
"    dummy = cur = ListNode(0)",
"    while h:",
"        v, i, node = heapq.heappop(h)",
"        cur.next = node",
"        cur = cur.next",
"        if node.next:",
"            heapq.heappush(h, (node.next.val, i, node.next))",
"    return dummy.next"
].join("\n") };
window.SOLUTIONS[20] = { idea: ["栈匹配右括号, 结束判栈空"], code: [
"def isValid(self, s):",
"    pairs = {')': '(', ']': '[', '}': '{'}",
"    stack = []",
"    for c in s:",
"        if c in pairs:",
"            if not stack or stack.pop() != pairs[c]:",
"                return False",
"        else:",
"            stack.append(c)",
"    return not stack"
].join("\n") };
window.SOLUTIONS[946] = { idea: ["按 pushed 顺序压栈, 栈顶匹配 popped 就弹出"], code: [
"def validateStackSequences(self, pushed, popped):",
"    stack = []",
"    j = 0",
"    for v in pushed:",
"        stack.append(v)",
"        while stack and stack[-1] == popped[j]:",
"            stack.pop()",
"            j += 1",
"    return not stack"
].join("\n") };
window.SOLUTIONS[844] = { idea: ["栈重建两个字符串后比较"], code: [
"def backspaceCompare(self, s, t):",
"    def build(x):",
"        st = []",
"        for c in x:",
"            if c == '#':",
"                if st:",
"                    st.pop()",
"            else:",
"                st.append(c)",
"        return st",
"    return build(s) == build(t)"
].join("\n") };
window.SOLUTIONS[394] = { idea: ["栈保存进入括号前的字符串和重复次数", "遇到 ] 弹出并拼接"], code: [
"def decodeString(self, s):",
"    stack = []",
"    cur = ''",
"    num = 0",
"    for c in s:",
"        if c.isdigit():",
"            num = num * 10 + int(c)",
"        elif c == '[':",
"            stack.append((cur, num))",
"            cur, num = '', 0",
"        elif c == ']':",
"            prev, k = stack.pop()",
"            cur = prev + cur * k",
"        else:",
"            cur += c",
"    return cur"
].join("\n") };
window.SOLUTIONS[150] = { idea: ["操作数入栈, 遇运算符弹出两个数计算后压回"], code: [
"def evalRPN(self, tokens):",
"    stack = []",
"    ops = {",
"        '+': lambda a, b: a + b,",
"        '-': lambda a, b: a - b,",
"        '*': lambda a, b: a * b,",
"        '/': lambda a, b: int(a / b),",
"    }",
"    for t in tokens:",
"        if t in ops:",
"            b = stack.pop()",
"            a = stack.pop()",
"            stack.append(ops[t](a, b))",
"        else:",
"            stack.append(int(t))",
"    return stack[0]"
].join("\n") };
window.SOLUTIONS[85] = { idea: ["逐行累积柱状图高度, 复用 84 题单调栈"], code: [
"def maximalRectangle(self, matrix):",
"    if not matrix:",
"        return 0",
"    n = len(matrix[0])",
"    heights = [0] * n",
"    best = 0",
"    for row in matrix:",
"        for j in range(n):",
"            heights[j] = heights[j] + 1 if row[j] == '1' else 0",
"        stack = []",
"        for j in range(n + 1):",
"            h = heights[j] if j < n else 0",
"            while stack and heights[stack[-1]] > h:",
"                top = stack.pop()",
"                left = stack[-1] if stack else -1",
"                best = max(best, heights[top] * (j - left - 1))",
"            stack.append(j)",
"    return best"
].join("\n") };
window.SOLUTIONS[224] = { idea: ["栈保存括号前的累计结果与符号", "括号结束把当前结果乘符号加回"], code: [
"def calculate(self, s):",
"    stack = []",
"    res = 0",
"    num = 0",
"    sign = 1",
"    for c in s:",
"        if c.isdigit():",
"            num = num * 10 + int(c)",
"        elif c in '+-':",
"            res += sign * num",
"            num = 0",
"            sign = 1 if c == '+' else -1",
"        elif c == '(':",
"            stack.append(res)",
"            stack.append(sign)",
"            res = 0",
"            sign = 1",
"        elif c == ')':",
"            res += sign * num",
"            num = 0",
"            res *= stack.pop()",
"            res += stack.pop()",
"    res += sign * num",
"    return res"
].join("\n") };
window.SOLUTIONS[227] = { idea: ["加减直接入栈, 乘除与栈顶先计算", "最后求和"], code: [
"def calculate(self, s):",
"    stack = []",
"    num = 0",
"    op = '+'",
"    s += '+'",
"    for c in s:",
"        if c.isdigit():",
"            num = num * 10 + int(c)",
"        elif c in '+-*/':",
"            if op == '+':",
"                stack.append(num)",
"            elif op == '-':",
"                stack.append(-num)",
"            elif op == '*':",
"                stack.append(stack.pop() * num)",
"            else:",
"                stack.append(int(stack.pop() / num))",
"            num = 0",
"            op = c",
"    return sum(stack)"
].join("\n") };
window.SOLUTIONS[503] = { idea: ["遍历两倍长度, 单调栈找下一个更大值"], code: [
"def nextGreaterElements(self, nums):",
"    n = len(nums)",
"    res = [-1] * n",
"    stack = []",
"    for i in range(2 * n):",
"        v = nums[i % n]",
"        while stack and nums[stack[-1]] < v:",
"            res[stack.pop()] = v",
"        if i < n:",
"            stack.append(i)",
"    return res"
].join("\n") };
window.SOLUTIONS[347] = { idea: ["计数后用桶排序按频率归桶", "从高频桶往前收集 k 个"], code: [
"def topKFrequent(self, nums, k):",
"    from collections import Counter",
"    cnt = Counter(nums)",
"    buckets = [[] for _ in range(len(nums) + 1)]",
"    for v, c in cnt.items():",
"        buckets[c].append(v)",
"    res = []",
"    for c in range(len(buckets) - 1, 0, -1):",
"        for v in buckets[c]:",
"            res.append(v)",
"            if len(res) == k:",
"                return res",
"    return res"
].join("\n") };
window.SOLUTIONS[295] = { idea: ["大顶堆存较小一半, 小顶堆存较大一半", "保持两堆大小差不超过 1"], code: [
"import heapq",
"",
"class MedianFinder:",
"",
"    def __init__(self):",
"        self.small = []",
"        self.large = []",
"",
"    def addNum(self, num):",
"        heapq.heappush(self.small, -num)",
"        heapq.heappush(self.large, -heapq.heappop(self.small))",
"        if len(self.large) > len(self.small):",
"            heapq.heappush(self.small, -heapq.heappop(self.large))",
"",
"    def findMedian(self):",
"        if len(self.small) > len(self.large):",
"            return -self.small[0]",
"        return (-self.small[0] + self.large[0]) / 2"
].join("\n") };
window.SOLUTIONS[973] = { idea: ["维护容量 k 的最大堆(用负距离), 保证堆中是最近的点"], code: [
"def kClosest(self, points, k):",
"    import heapq",
"    h = []",
"    for x, y in points:",
"        d = x * x + y * y",
"        if len(h) < k:",
"            heapq.heappush(h, (-d, x, y))",
"        elif -d > h[0][0]:",
"            heapq.heapreplace(h, (-d, x, y))",
"    return [[x, y] for _, x, y in h]"
].join("\n") };
window.SOLUTIONS[35] = { idea: ["标准 lower_bound 二分"], code: [
"def searchInsert(self, nums, target):",
"    lo, hi = 0, len(nums)",
"    while lo < hi:",
"        mid = (lo + hi) // 2",
"        if nums[mid] < target:",
"            lo = mid + 1",
"        else:",
"            hi = mid",
"    return lo"
].join("\n") };
window.SOLUTIONS[74] = { idea: ["矩阵折叠成一维二分"], code: [
"def searchMatrix(self, matrix, target):",
"    m, n = len(matrix), len(matrix[0])",
"    lo, hi = 0, m * n - 1",
"    while lo <= hi:",
"        mid = (lo + hi) // 2",
"        v = matrix[mid // n][mid % n]",
"        if v == target:",
"            return True",
"        if v < target:",
"            lo = mid + 1",
"        else:",
"            hi = mid - 1",
"    return False"
].join("\n") };
window.SOLUTIONS[154] = { idea: ["与右端比较, 相等时右端收缩一位"], code: [
"def findMin(self, nums):",
"    lo, hi = 0, len(nums) - 1",
"    while lo < hi:",
"        mid = (lo + hi) // 2",
"        if nums[mid] > nums[hi]:",
"            lo = mid + 1",
"        elif nums[mid] < nums[hi]:",
"            hi = mid",
"        else:",
"            hi -= 1",
"    return nums[lo]"
].join("\n") };
window.SOLUTIONS[94] = { idea: ["迭代中序: 一路压左, 弹出访问后转右子树"], code: [
"def inorderTraversal(self, root):",
"    res = []",
"    stack = []",
"    cur = root",
"    while cur or stack:",
"        while cur:",
"            stack.append(cur)",
"            cur = cur.left",
"        cur = stack.pop()",
"        res.append(cur.val)",
"        cur = cur.right",
"    return res"
].join("\n") };
window.SOLUTIONS[144] = { idea: ["栈先压右再压左, 保证左先出"], code: [
"def preorderTraversal(self, root):",
"    res = []",
"    stack = [root] if root else []",
"    while stack:",
"        node = stack.pop()",
"        res.append(node.val)",
"        if node.right: stack.append(node.right)",
"        if node.left: stack.append(node.left)",
"    return res"
].join("\n") };
window.SOLUTIONS[145] = { idea: ["按根右左遍历后整体反转即左右根"], code: [
"def postorderTraversal(self, root):",
"    res = []",
"    stack = [root] if root else []",
"    while stack:",
"        node = stack.pop()",
"        res.append(node.val)",
"        if node.left: stack.append(node.left)",
"        if node.right: stack.append(node.right)",
"    return res[::-1]"
].join("\n") };
window.SOLUTIONS[102] = { idea: ["BFS 每次记录当前层长度"], code: [
"def levelOrder(self, root):",
"    from collections import deque",
"    if not root:",
"        return []",
"    res = []",
"    q = deque([root])",
"    while q:",
"        level = []",
"        for _ in range(len(q)):",
"            node = q.popleft()",
"            level.append(node.val)",
"            if node.left: q.append(node.left)",
"            if node.right: q.append(node.right)",
"        res.append(level)",
"    return res"
].join("\n") };
window.SOLUTIONS[103] = { idea: ["层序 + 奇偶层反转"], code: [
"def zigzagLevelOrder(self, root):",
"    from collections import deque",
"    if not root:",
"        return []",
"    res = []",
"    q = deque([root])",
"    left = True",
"    while q:",
"        level = []",
"        for _ in range(len(q)):",
"            node = q.popleft()",
"            level.append(node.val)",
"            if node.left: q.append(node.left)",
"            if node.right: q.append(node.right)",
"        res.append(level if left else level[::-1])",
"        left = not left",
"    return res"
].join("\n") };
window.SOLUTIONS[104] = { idea: ["递归左右子树深度取较大者 + 1"], code: [
"def maxDepth(self, root):",
"    if not root:",
"        return 0",
"    return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))"
].join("\n") };
window.SOLUTIONS[110] = { idea: ["自底向上返回高度, 失衡返回 -1 短路"], code: [
"def isBalanced(self, root):",
"    def height(node):",
"        if not node:",
"            return 0",
"        l = height(node.left)",
"        r = height(node.right)",
"        if l < 0 or r < 0 or abs(l - r) > 1:",
"            return -1",
"        return max(l, r) + 1",
"    return height(root) >= 0"
].join("\n") };
window.SOLUTIONS[111] = { idea: ["单侧为空时最小深度走另一侧", "两侧都有则取较小者"], code: [
"def minDepth(self, root):",
"    if not root:",
"        return 0",
"    if not root.left:",
"        return 1 + self.minDepth(root.right)",
"    if not root.right:",
"        return 1 + self.minDepth(root.left)",
"    return 1 + min(self.minDepth(root.left), self.minDepth(root.right))"
].join("\n") };
window.SOLUTIONS[226] = { idea: ["递归交换左右子树"], code: [
"def invertTree(self, root):",
"    if not root:",
"        return None",
"    root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)",
"    return root"
].join("\n") };
window.SOLUTIONS[101] = { idea: ["对称位置双递归比较"], code: [
"def isSymmetric(self, root):",
"    def mirror(a, b):",
"        if not a and not b:",
"            return True",
"        if not a or not b or a.val != b.val:",
"            return False",
"        return mirror(a.left, b.right) and mirror(a.right, b.left)",
"    return mirror(root, root)"
].join("\n") };
window.SOLUTIONS[116] = { idea: ["完全二叉树可直接用已建 next 链遍历下一层"], code: [
"def connect(self, root):",
"    if not root:",
"        return None",
"    leftmost = root",
"    while leftmost.left:",
"        head = leftmost",
"        while head:",
"            head.left.next = head.right",
"            if head.next:",
"                head.right.next = head.next.left",
"            head = head.next",
"        leftmost = leftmost.left",
"    return root"
].join("\n") };
window.SOLUTIONS[117] = { idea: ["每层用哑结点收集下一层, 再切到下一层"], code: [
"def connect(self, root):",
"    cur = root",
"    while cur:",
"        dummy = tail = Node(0)",
"        while cur:",
"            if cur.left:",
"                tail.next = cur.left",
"                tail = tail.next",
"            if cur.right:",
"                tail.next = cur.right",
"                tail = tail.next",
"            cur = cur.next",
"        cur = dummy.next",
"    return root"
].join("\n") };
window.SOLUTIONS[543] = { idea: ["DFS 返回高度, 同时更新左右高度和作为直径"], code: [
"def diameterOfBinaryTree(self, root):",
"    self.best = 0",
"    def depth(node):",
"        if not node:",
"            return 0",
"        l = depth(node.left)",
"        r = depth(node.right)",
"        self.best = max(self.best, l + r)",
"        return 1 + max(l, r)",
"    depth(root)",
"    return self.best"
].join("\n") };
window.SOLUTIONS[124] = { idea: ["单边贡献取 max(0, 子树收益)", "路径和 = 左贡献 + 右贡献 + 当前值"], code: [
"def maxPathSum(self, root):",
"    self.best = float('-inf')",
"    def gain(node):",
"        if not node:",
"            return 0",
"        l = max(gain(node.left), 0)",
"        r = max(gain(node.right), 0)",
"        self.best = max(self.best, node.val + l + r)",
"        return node.val + max(l, r)",
"    gain(root)",
"    return self.best"
].join("\n") };
window.SOLUTIONS[538] = { idea: ["反中序遍历(右根左), 累计和覆盖节点值"], code: [
"def convertBST(self, root):",
"    self.total = 0",
"    def dfs(node):",
"        if not node:",
"            return",
"        dfs(node.right)",
"        self.total += node.val",
"        node.val = self.total",
"        dfs(node.left)",
"    dfs(root)",
"    return root"
].join("\n") };
window.SOLUTIONS[230] = { idea: ["迭代中序, 数到第 k 个返回"], code: [
"def kthSmallest(self, root, k):",
"    stack = []",
"    cur = root",
"    while cur or stack:",
"        while cur:",
"            stack.append(cur)",
"            cur = cur.left",
"        cur = stack.pop()",
"        k -= 1",
"        if k == 0:",
"            return cur.val",
"        cur = cur.right"
].join("\n") };
window.SOLUTIONS[235] = { idea: ["利用 BST 有序性: 两值都小走左, 都大走右, 否则当前即 LCA"], code: [
"def lowestCommonAncestor(self, root, p, q):",
"    node = root",
"    while node:",
"        if p.val < node.val and q.val < node.val:",
"            node = node.left",
"        elif p.val > node.val and q.val > node.val:",
"            node = node.right",
"        else:",
"            return node"
].join("\n") };
window.SOLUTIONS[108] = { idea: ["中点做根, 递归构造左右子树"], code: [
"def sortedArrayToBST(self, nums):",
"    def build(lo, hi):",
"        if lo > hi:",
"            return None",
"        mid = (lo + hi) // 2",
"        node = TreeNode(nums[mid])",
"        node.left = build(lo, mid - 1)",
"        node.right = build(mid + 1, hi)",
"        return node",
"    return build(0, len(nums) - 1)"
].join("\n") };
window.SOLUTIONS[106] = { idea: ["后序末位为根, 中序定位切分", "先建右子树再建左子树(后序从后往前取)"], code: [
"def buildTree(self, inorder, postorder):",
"    idx = {v: i for i, v in enumerate(inorder)}",
"    def helper(l, r):",
"        if l > r:",
"            return None",
"        root = TreeNode(postorder.pop())",
"        mid = idx[root.val]",
"        root.right = helper(mid + 1, r)",
"        root.left = helper(l, mid - 1)",
"        return root",
"    return helper(0, len(inorder) - 1)"
].join("\n") };
window.SOLUTIONS[96] = { idea: ["dp[i]: i 个节点能构成的 BST 数", "枚举根节点, 左右子树数量相乘求和"], code: [
"def numTrees(self, n):",
"    dp = [0] * (n + 1)",
"    dp[0] = dp[1] = 1",
"    for i in range(2, n + 1):",
"        for j in range(1, i + 1):",
"            dp[i] += dp[j - 1] * dp[i - j]",
"    return dp[n]"
].join("\n") };
window.SOLUTIONS[112] = { idea: ["递归向下, 叶子节点判断剩余目标是否为 0"], code: [
"def hasPathSum(self, root, targetSum):",
"    if not root:",
"        return False",
"    if not root.left and not root.right:",
"        return root.val == targetSum",
"    rest = targetSum - root.val",
"    return self.hasPathSum(root.left, rest) or self.hasPathSum(root.right, rest)"
].join("\n") };
window.SOLUTIONS[113] = { idea: ["回溯收集路径, 叶子且剩余为 0 时记录"], code: [
"def pathSum(self, root, targetSum):",
"    res = []",
"    path = []",
"    def dfs(node, rest):",
"        if not node:",
"            return",
"        path.append(node.val)",
"        rest -= node.val",
"        if not node.left and not node.right and rest == 0:",
"            res.append(path[:])",
"        dfs(node.left, rest)",
"        dfs(node.right, rest)",
"        path.pop()",
"    dfs(root, targetSum)",
"    return res"
].join("\n") };
window.SOLUTIONS[437] = { idea: ["前缀和 + 哈希: 路径和 = 当前前缀 - 之前某前缀", "DFS 回溯维护前缀计数"], code: [
"def pathSum(self, root, targetSum):",
"    from collections import defaultdict",
"    cnt = defaultdict(int)",
"    cnt[0] = 1",
"    self.res = 0",
"    def dfs(node, pre):",
"        if not node:",
"            return",
"        pre += node.val",
"        self.res += cnt[pre - targetSum]",
"        cnt[pre] += 1",
"        dfs(node.left, pre)",
"        dfs(node.right, pre)",
"        cnt[pre] -= 1",
"    dfs(root, 0)",
"    return self.res"
].join("\n") };
window.SOLUTIONS[129] = { idea: ["递归传递当前数字, 到叶子累加"], code: [
"def sumNumbers(self, root):",
"    def dfs(node, cur):",
"        if not node:",
"            return 0",
"        cur = cur * 10 + node.val",
"        if not node.left and not node.right:",
"            return cur",
"        return dfs(node.left, cur) + dfs(node.right, cur)",
"    return dfs(root, 0)"
].join("\n") };
window.SOLUTIONS[257] = { idea: ["DFS 拼接路径, 叶子时记录字符串"], code: [
"def binaryTreePaths(self, root):",
"    res = []",
"    def dfs(node, path):",
"        if not node:",
"            return",
"        path = path + [str(node.val)]",
"        if not node.left and not node.right:",
"            res.append('->'.join(path))",
"            return",
"        dfs(node.left, path)",
"        dfs(node.right, path)",
"    dfs(root, [])",
"    return res"
].join("\n") };
window.SOLUTIONS[114] = { idea: ["原地展开: 左子树的最右节点接上当前右子树, 左子树移到右边"], code: [
"def flatten(self, root):",
"    cur = root",
"    while cur:",
"        if cur.left:",
"            pre = cur.left",
"            while pre.right:",
"                pre = pre.right",
"            pre.right = cur.right",
"            cur.right = cur.left",
"            cur.left = None",
"        cur = cur.right"
].join("\n") };
window.SOLUTIONS[617] = { idea: ["递归合并: 两棵树重叠节点值相加"], code: [
"def mergeTrees(self, root1, root2):",
"    if not root1:",
"        return root2",
"    if not root2:",
"        return root1",
"    root1.val += root2.val",
"    root1.left = self.mergeTrees(root1.left, root2.left)",
"    root1.right = self.mergeTrees(root1.right, root2.right)",
"    return root1"
].join("\n") };
window.SOLUTIONS[695] = { idea: ["DFS 淹没并统计连通块面积"], code: [
"def maxAreaOfIsland(self, grid):",
"    m, n = len(grid), len(grid[0])",
"    def dfs(i, j):",
"        if not (0 <= i < m and 0 <= j < n) or grid[i][j] != 1:",
"            return 0",
"        grid[i][j] = 0",
"        return 1 + dfs(i+1,j) + dfs(i-1,j) + dfs(i,j+1) + dfs(i,j-1)",
"    best = 0",
"    for i in range(m):",
"        for j in range(n):",
"            if grid[i][j] == 1:",
"                best = max(best, dfs(i, j))",
"    return best"
].join("\n") };
window.SOLUTIONS[994] = { idea: ["多源 BFS 按层扩散, 层数即分钟数", "最后还有新鲜橘子返回 -1"], code: [
"def orangesRotting(self, grid):",
"    from collections import deque",
"    m, n = len(grid), len(grid[0])",
"    q = deque()",
"    fresh = 0",
"    for i in range(m):",
"        for j in range(n):",
"            if grid[i][j] == 2:",
"                q.append((i, j))",
"            elif grid[i][j] == 1:",
"                fresh += 1",
"    if fresh == 0:",
"        return 0",
"    minutes = 0",
"    while q and fresh:",
"        for _ in range(len(q)):",
"            i, j = q.popleft()",
"            for x, y in ((i+1,j),(i-1,j),(i,j+1),(i,j-1)):",
"                if 0 <= x < m and 0 <= y < n and grid[x][y] == 1:",
"                    grid[x][y] = 2",
"                    fresh -= 1",
"                    q.append((x, y))",
"        minutes += 1",
"    return minutes if fresh == 0 else -1"
].join("\n") };
window.SOLUTIONS[210] = { idea: ["拓扑排序记录出队顺序"], code: [
"def findOrder(self, numCourses, prerequisites):",
"    from collections import deque",
"    graph = [[] for _ in range(numCourses)]",
"    indeg = [0] * numCourses",
"    for a, b in prerequisites:",
"        graph[b].append(a)",
"        indeg[a] += 1",
"    q = deque(i for i in range(numCourses) if indeg[i] == 0)",
"    order = []",
"    while q:",
"        cur = q.popleft()",
"        order.append(cur)",
"        for nxt in graph[cur]:",
"            indeg[nxt] -= 1",
"            if indeg[nxt] == 0:",
"                q.append(nxt)",
"    return order if len(order) == numCourses else []"
].join("\n") };
window.SOLUTIONS[208] = { idea: ["字典树: 每个节点是字符 -> 子节点的映射", "末尾用特殊标记表示单词结束"], code: [
"class Trie:",
"",
"    def __init__(self):",
"        self.root = {}",
"",
"    def insert(self, word):",
"        node = self.root",
"        for c in word:",
"            node = node.setdefault(c, {})",
"        node['#'] = True",
"",
"    def search(self, word):",
"        node = self.root",
"        for c in word:",
"            if c not in node:",
"                return False",
"            node = node[c]",
"        return '#' in node",
"",
"    def startsWith(self, prefix):",
"        node = self.root",
"        for c in prefix:",
"            if c not in node:",
"                return False",
"            node = node[c]",
"        return True"
].join("\n") };
window.SOLUTIONS[133] = { idea: ["DFS 克隆, 哈希表缓存原节点到副本映射"], code: [
"def cloneGraph(self, node):",
"    if not node:",
"        return None",
"    mp = {}",
"    def dfs(n):",
"        if n in mp:",
"            return mp[n]",
"        copy = Node(n.val)",
"        mp[n] = copy",
"        for nb in n.neighbors:",
"            copy.neighbors.append(dfs(nb))",
"        return copy",
"    return dfs(node)"
].join("\n") };
window.SOLUTIONS[547] = { idea: ["并查集合并相邻学生, 统计连通分量"], code: [
"def findCircleNum(self, isConnected):",
"    n = len(isConnected)",
"    parent = list(range(n))",
"    def find(x):",
"        while parent[x] != x:",
"            parent[x] = parent[parent[x]]",
"            x = parent[x]",
"        return x",
"    count = n",
"    for i in range(n):",
"        for j in range(i + 1, n):",
"            if isConnected[i][j] == 1:",
"                a, b = find(i), find(j)",
"                if a != b:",
"                    parent[a] = b",
"                    count -= 1",
"    return count"
].join("\n") };
window.SOLUTIONS[269] = { idea: ["相邻单词提取第一个不同字符作为有向边", "拓扑排序输出字母顺序, 有环则返回空串"], code: [
"def alienOrder(self, words):",
"    from collections import deque",
"    graph = {}",
"    indeg = {}",
"    for w in words:",
"        for c in w:",
"            graph.setdefault(c, set())",
"            indeg.setdefault(c, 0)",
"    for i in range(len(words) - 1):",
"        a, b = words[i], words[i + 1]",
"        if a.startswith(b) and len(a) > len(b):",
"            return ''",
"        for x, y in zip(a, b):",
"            if x != y:",
"                if y not in graph[x]:",
"                    graph[x].add(y)",
"                    indeg[y] += 1",
"                break",
"    q = deque(c for c in indeg if indeg[c] == 0)",
"    res = []",
"    while q:",
"        c = q.popleft()",
"        res.append(c)",
"        for nxt in graph[c]:",
"            indeg[nxt] -= 1",
"            if indeg[nxt] == 0:",
"                q.append(nxt)",
"    return ''.join(res) if len(res) == len(indeg) else ''"
].join("\n") };
window.SOLUTIONS[684] = { idea: ["并查集: 第一条连接已在同一集合的边就是多余边"], code: [
"def findRedundantConnection(self, edges):",
"    parent = list(range(len(edges) + 1))",
"    def find(x):",
"        while parent[x] != x:",
"            parent[x] = parent[parent[x]]",
"            x = parent[x]",
"        return x",
"    for a, b in edges:",
"        ra, rb = find(a), find(b)",
"        if ra == rb:",
"            return [a, b]",
"        parent[ra] = rb"
].join("\n") };
window.SOLUTIONS[47] = { idea: ["排序后回溯, 同层重复值跳过", "used 数组记录路径已用元素"], code: [
"def permuteUnique(self, nums):",
"    nums.sort()",
"    res = []",
"    used = [False] * len(nums)",
"    path = []",
"    def dfs():",
"        if len(path) == len(nums):",
"            res.append(path[:])",
"            return",
"        for i in range(len(nums)):",
"            if used[i]:",
"                continue",
"            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:",
"                continue",
"            used[i] = True",
"            path.append(nums[i])",
"            dfs()",
"            path.pop()",
"            used[i] = False",
"    dfs()",
"    return res"
].join("\n") };
window.SOLUTIONS[90] = { idea: ["排序后按递增索引枚举, 同层重复值跳过"], code: [
"def subsetsWithDup(self, nums):",
"    nums.sort()",
"    res = []",
"    path = []",
"    def dfs(start):",
"        res.append(path[:])",
"        for i in range(start, len(nums)):",
"            if i > start and nums[i] == nums[i - 1]:",
"                continue",
"            path.append(nums[i])",
"            dfs(i + 1)",
"            path.pop()",
"    dfs(0)",
"    return res"
].join("\n") };
window.SOLUTIONS[40] = { idea: ["排序剪枝: 超过剩余目标直接 break", "同层重复值跳过避免重复组合"], code: [
"def combinationSum2(self, candidates, target):",
"    candidates.sort()",
"    res = []",
"    path = []",
"    def dfs(start, rest):",
"        if rest == 0:",
"            res.append(path[:])",
"            return",
"        for i in range(start, len(candidates)):",
"            if candidates[i] > rest:",
"                break",
"            if i > start and candidates[i] == candidates[i - 1]:",
"                continue",
"            path.append(candidates[i])",
"            dfs(i + 1, rest - candidates[i])",
"            path.pop()",
"    dfs(0, target)",
"    return res"
].join("\n") };
window.SOLUTIONS[39] = { idea: ["回溯枚举, 元素可重复使用所以下一层从 i 开始"], code: [
"def combinationSum(self, candidates, target):",
"    res = []",
"    path = []",
"    def dfs(start, rest):",
"        if rest == 0:",
"            res.append(path[:])",
"            return",
"        for i in range(start, len(candidates)):",
"            if candidates[i] > rest:",
"                continue",
"            path.append(candidates[i])",
"            dfs(i, rest - candidates[i])",
"            path.pop()",
"    dfs(0, target)",
"    return res"
].join("\n") };
window.SOLUTIONS[17] = { idea: ["每位数字映射字符, DFS 逐位拼接"], code: [
"def letterCombinations(self, digits):",
"    if not digits:",
"        return []",
"    mp = {'2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl', '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'}",
"    res = []",
"    def dfs(i, prefix):",
"        if i == len(digits):",
"            res.append(prefix)",
"            return",
"        for c in mp[digits[i]]:",
"            dfs(i + 1, prefix + c)",
"    dfs(0, '')",
"    return res"
].join("\n") };
window.SOLUTIONS[79] = { idea: ["网格 DFS 四向搜索, 访问时临时标记再还原"], code: [
"def exist(self, board, word):",
"    m, n = len(board), len(board[0])",
"    def dfs(i, j, k):",
"        if k == len(word):",
"            return True",
"        if not (0 <= i < m and 0 <= j < n) or board[i][j] != word[k]:",
"            return False",
"        tmp = board[i][j]",
"        board[i][j] = '#'",
"        found = dfs(i+1,j,k+1) or dfs(i-1,j,k+1) or dfs(i,j+1,k+1) or dfs(i,j-1,k+1)",
"        board[i][j] = tmp",
"        return found",
"    for i in range(m):",
"        for j in range(n):",
"            if dfs(i, j, 0):",
"                return True",
"    return False"
].join("\n") };
window.SOLUTIONS[131] = { idea: ["按起点枚举回文前缀, 递归切分剩余部分"], code: [
"def partition(self, s):",
"    res = []",
"    path = []",
"    def is_pal(a, b):",
"        while a < b:",
"            if s[a] != s[b]:",
"                return False",
"            a += 1",
"            b -= 1",
"        return True",
"    def dfs(start):",
"        if start == len(s):",
"            res.append(path[:])",
"            return",
"        for end in range(start, len(s)):",
"            if is_pal(start, end):",
"                path.append(s[start:end + 1])",
"                dfs(end + 1)",
"                path.pop()",
"    dfs(0)",
"    return res"
].join("\n") };
window.SOLUTIONS[51] = { idea: ["按行放皇后, 列与两条对角线用集合判冲突", "位运算版本可进一步优化"], code: [
"def solveNQueens(self, n):",
"    res = []",
"    cols, d1, d2 = set(), set(), set()",
"    board = [['.'] * n for _ in range(n)]",
"    def dfs(r):",
"        if r == n:",
"            res.append([''.join(row) for row in board])",
"            return",
"        for c in range(n):",
"            if c in cols or r - c in d1 or r + c in d2:",
"                continue",
"            cols.add(c); d1.add(r - c); d2.add(r + c)",
"            board[r][c] = 'Q'",
"            dfs(r + 1)",
"            board[r][c] = '.'",
"            cols.remove(c); d1.remove(r - c); d2.remove(r + c)",
"    dfs(0)",
"    return res"
].join("\n") };
window.SOLUTIONS[70] = { idea: ["斐波那契滚动两变量"], code: [
"def climbStairs(self, n):",
"    a, b = 1, 1",
"    for _ in range(n):",
"        a, b = b, a + b",
"    return a"
].join("\n") };
window.SOLUTIONS[746] = { idea: ["dp[i] = min(dp[i-1], dp[i-2]) + cost[i] 滚动"], code: [
"def minCostClimbingStairs(self, cost):",
"    prev2 = prev1 = 0",
"    for c in cost:",
"        prev2, prev1 = prev1, min(prev2, prev1) + c",
"    return min(prev2, prev1)"
].join("\n") };
window.SOLUTIONS[118] = { idea: ["逐行构造, 两端为 1, 中间由上两数相加"], code: [
"def generate(self, numRows):",
"    res = []",
"    for i in range(numRows):",
"        row = [1] * (i + 1)",
"        for j in range(1, i):",
"            row[j] = res[-1][j - 1] + res[-1][j]",
"        res.append(row)",
"    return res"
].join("\n") };
window.SOLUTIONS[198] = { idea: ["dp[i] = max(dp[i-1], dp[i-2] + nums[i])"], code: [
"def rob(self, nums):",
"    prev2 = prev1 = 0",
"    for v in nums:",
"        prev2, prev1 = prev1, max(prev1, prev2 + v)",
"    return prev1"
].join("\n") };
window.SOLUTIONS[213] = { idea: ["首尾不能同取, 分两次线形 DP 取最大"], code: [
"def rob(self, nums):",
"    if len(nums) == 1:",
"        return nums[0]",
"    def linear(a, b):",
"        prev2 = prev1 = 0",
"        for i in range(a, b):",
"            prev2, prev1 = prev1, max(prev1, prev2 + nums[i])",
"        return prev1",
"    return max(linear(0, len(nums) - 1), linear(1, len(nums)))"
].join("\n") };
window.SOLUTIONS[279] = { idea: ["完全背包最少件数, 枚举平方数"], code: [
"def numSquares(self, n):",
"    dp = [0] * (n + 1)",
"    for i in range(1, n + 1):",
"        dp[i] = i",
"        j = 1",
"        while j * j <= i:",
"            dp[i] = min(dp[i], dp[i - j * j] + 1)",
"            j += 1",
"    return dp[n]"
].join("\n") };
window.SOLUTIONS[152] = { idea: ["同时维护最大/最小乘积, 负数会互换"], code: [
"def maxProduct(self, nums):",
"    best = cur_max = cur_min = nums[0]",
"    for v in nums[1:]:",
"        a, b = cur_max * v, cur_min * v",
"        cur_max = max(v, a, b)",
"        cur_min = min(v, a, b)",
"        best = max(best, cur_max)",
"    return best"
].join("\n") };
window.SOLUTIONS[416] = { idea: ["子集和背包, 目标和为总和一半", "一维倒序滚动"], code: [
"def canPartition(self, nums):",
"    total = sum(nums)",
"    if total % 2:",
"        return False",
"    target = total // 2",
"    dp = [False] * (target + 1)",
"    dp[0] = True",
"    for v in nums:",
"        for s in range(target, v - 1, -1):",
"            dp[s] = dp[s] or dp[s - v]",
"    return dp[target]"
].join("\n") };
window.SOLUTIONS[494] = { idea: ["转成目标和为 (sum+target)/2 的子集背包计数"], code: [
"def findTargetSumWays(self, nums, target):",
"    total = sum(nums)",
"    if abs(target) > total or (total + target) % 2:",
"        return 0",
"    p = (total + target) // 2",
"    dp = [0] * (p + 1)",
"    dp[0] = 1",
"    for v in nums:",
"        for s in range(p, v - 1, -1):",
"            dp[s] += dp[s - v]",
"    return dp[p]"
].join("\n") };
window.SOLUTIONS[516] = { idea: ["区间 DP: 两端相等则加 2, 否则取两侧较大"], code: [
"def longestPalindromeSubseq(self, s):",
"    n = len(s)",
"    dp = [[0] * n for _ in range(n)]",
"    for i in range(n - 1, -1, -1):",
"        dp[i][i] = 1",
"        for j in range(i + 1, n):",
"            if s[i] == s[j]:",
"                dp[i][j] = dp[i + 1][j - 1] + 2",
"            else:",
"                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])",
"    return dp[0][n - 1]"
].join("\n") };
window.SOLUTIONS[91] = { idea: ["dp[i] 由一位和两位数字的合法解码累加"], code: [
"def numDecodings(self, s):",
"    n = len(s)",
"    dp = [0] * (n + 1)",
"    dp[0] = 1",
"    dp[1] = 0 if s[0] == '0' else 1",
"    for i in range(2, n + 1):",
"        if s[i - 1] != '0':",
"            dp[i] += dp[i - 1]",
"        two = int(s[i - 2:i])",
"        if 10 <= two <= 26:",
"            dp[i] += dp[i - 2]",
"    return dp[n]"
].join("\n") };
window.SOLUTIONS[32] = { idea: ["栈存下标, 栈底是最后一个无法匹配的右括号", "弹栈后栈顶即当前合法段起点"], code: [
"def longestValidParentheses(self, s):",
"    stack = [-1]",
"    best = 0",
"    for i, c in enumerate(s):",
"        if c == '(':",
"            stack.append(i)",
"        else:",
"            stack.pop()",
"            if not stack:",
"                stack.append(i)",
"            else:",
"                best = max(best, i - stack[-1])",
"    return best"
].join("\n") };
window.SOLUTIONS[5] = { idea: ["中心扩散: 以每个位置/间隙为中心向两边扩"], code: [
"def longestPalindrome(self, s):",
"    res = ''",
"    def expand(l, r):",
"        while l >= 0 and r < len(s) and s[l] == s[r]:",
"            l -= 1",
"            r += 1",
"        return s[l + 1:r]",
"    for i in range(len(s)):",
"        a = expand(i, i)",
"        b = expand(i, i + 1)",
"        if len(a) > len(res): res = a",
"        if len(b) > len(res): res = b",
"    return res"
].join("\n") };
window.SOLUTIONS[647] = { idea: ["中心扩散并计数"], code: [
"def countSubstrings(self, s):",
"    n = len(s)",
"    count = 0",
"    def expand(l, r):",
"        nonlocal count",
"        while l >= 0 and r < n and s[l] == s[r]:",
"            count += 1",
"            l -= 1",
"            r += 1",
"    for i in range(n):",
"        expand(i, i)",
"        expand(i, i + 1)",
"    return count"
].join("\n") };
window.SOLUTIONS[1143] = { idea: ["LCS: 字符相等取左上+1, 否则取左/上较大", "一维滚动 + prev 保存左上"], code: [
"def longestCommonSubsequence(self, text1, text2):",
"    m, n = len(text1), len(text2)",
"    dp = [0] * (n + 1)",
"    for i in range(1, m + 1):",
"        prev = 0",
"        for j in range(1, n + 1):",
"            tmp = dp[j]",
"            if text1[i - 1] == text2[j - 1]:",
"                dp[j] = prev + 1",
"            else:",
"                dp[j] = max(dp[j], dp[j - 1])",
"            prev = tmp",
"    return dp[n]"
].join("\n") };
window.SOLUTIONS[72] = { idea: ["插入/删除/替换三转移取 min + 1", "一维滚动"], code: [
"def minDistance(self, word1, word2):",
"    m, n = len(word1), len(word2)",
"    dp = list(range(n + 1))",
"    for i in range(1, m + 1):",
"        prev = dp[0]",
"        dp[0] = i",
"        for j in range(1, n + 1):",
"            tmp = dp[j]",
"            if word1[i - 1] == word2[j - 1]:",
"                dp[j] = prev",
"            else:",
"                dp[j] = 1 + min(prev, dp[j], dp[j - 1])",
"            prev = tmp",
"    return dp[n]"
].join("\n") };
window.SOLUTIONS[44] = { idea: ["* 可匹配空串(dp[i][j-1])或吞一个字符(dp[i-1][j])"], code: [
"def isMatch(self, s, p):",
"    m, n = len(s), len(p)",
"    dp = [[False] * (n + 1) for _ in range(m + 1)]",
"    dp[0][0] = True",
"    for j in range(1, n + 1):",
"        if p[j - 1] == '*':",
"            dp[0][j] = dp[0][j - 1]",
"    for i in range(1, m + 1):",
"        for j in range(1, n + 1):",
"            if p[j - 1] == '*':",
"                dp[i][j] = dp[i][j - 1] or dp[i - 1][j]",
"            elif p[j - 1] in (s[i - 1], '?'):",
"                dp[i][j] = dp[i - 1][j - 1]",
"    return dp[m][n]"
].join("\n") };
window.SOLUTIONS[10] = { idea: ["* 匹配零次: dp[i][j-2]", "* 匹配多次: 前一个模式匹配且 dp[i-1][j]"], code: [
"def isMatch(self, s, p):",
"    m, n = len(s), len(p)",
"    dp = [[False] * (n + 1) for _ in range(m + 1)]",
"    dp[0][0] = True",
"    for j in range(2, n + 1):",
"        if p[j - 1] == '*':",
"            dp[0][j] = dp[0][j - 2]",
"    for i in range(1, m + 1):",
"        for j in range(1, n + 1):",
"            if p[j - 1] == '*':",
"                dp[i][j] = dp[i][j - 2]",
"                if p[j - 2] in (s[i - 1], '.'):",
"                    dp[i][j] = dp[i][j] or dp[i - 1][j]",
"            elif p[j - 1] in (s[i - 1], '.'):",
"                dp[i][j] = dp[i - 1][j - 1]",
"    return dp[m][n]"
].join("\n") };
window.SOLUTIONS[718] = { idea: ["dp[j]: 以当前位置结尾的最长公共子数组长度, 倒序滚动"], code: [
"def findLength(self, nums1, nums2):",
"    n = len(nums2)",
"    dp = [0] * (n + 1)",
"    best = 0",
"    for i in range(1, len(nums1) + 1):",
"        for j in range(n, 0, -1):",
"            if nums1[i - 1] == nums2[j - 1]:",
"                dp[j] = dp[j - 1] + 1",
"                best = max(best, dp[j])",
"            else:",
"                dp[j] = 0",
"    return best"
].join("\n") };
window.SOLUTIONS[120] = { idea: ["自底向上滚动数组, dp[j] = min(下, 右下) + 当前值"], code: [
"def minimumTotal(self, triangle):",
"    dp = triangle[-1][:]",
"    for i in range(len(triangle) - 2, -1, -1):",
"        for j in range(i + 1):",
"            dp[j] = min(dp[j], dp[j + 1]) + triangle[i][j]",
"    return dp[0]"
].join("\n") };
window.SOLUTIONS[486] = { idea: ["区间博弈: 当前玩家得分差最大 = 取左或取右后减去对手最优", "一维 dp[i] 滚动"], code: [
"def PredictTheWinner(self, nums):",
"    n = len(nums)",
"    dp = nums[:]",
"    for length in range(2, n + 1):",
"        for i in range(n - length + 1):",
"            j = i + length - 1",
"            dp[i] = max(nums[i] - dp[i + 1], nums[j] - dp[i])",
"    return dp[0] >= 0"
].join("\n") };
window.SOLUTIONS[309] = { idea: ["状态机: 持有 / 已卖出 / 冷冻"], code: [
"def maxProfit(self, prices):",
"    hold = float('-inf')",
"    sold = cooldown = 0",
"    for p in prices:",
"        hold, sold, cooldown = max(hold, cooldown - p), hold + p, max(cooldown, sold)",
"    return max(sold, cooldown)"
].join("\n") };
window.SOLUTIONS[62] = { idea: ["一维滚动: dp[j] += dp[j-1]"], code: [
"def uniquePaths(self, m, n):",
"    dp = [1] * n",
"    for _ in range(1, m):",
"        for j in range(1, n):",
"            dp[j] += dp[j - 1]",
"    return dp[-1]"
].join("\n") };
window.SOLUTIONS[64] = { idea: ["一维滚动, 每格取上和左较小值"], code: [
"def minPathSum(self, grid):",
"    m, n = len(grid), len(grid[0])",
"    dp = grid[0][:]",
"    for j in range(1, n):",
"        dp[j] += dp[j - 1]",
"    for i in range(1, m):",
"        dp[0] += grid[i][0]",
"        for j in range(1, n):",
"            dp[j] = min(dp[j], dp[j - 1]) + grid[i][j]",
"    return dp[-1]"
].join("\n") };
window.SOLUTIONS[122] = { idea: ["只收所有相邻上涨的差值"], code: [
"def maxProfit(self, prices):",
"    return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, len(prices)))"
].join("\n") };
window.SOLUTIONS[55] = { idea: ["维护最远可达距离, 当前位置超过则不可达"], code: [
"def canJump(self, nums):",
"    reach = 0",
"    for i, v in enumerate(nums):",
"        if i > reach:",
"            return False",
"        reach = max(reach, i + v)",
"    return True"
].join("\n") };
window.SOLUTIONS[45] = { idea: ["BFS 层扩散: 当前步可达的最远边界, 到边界步数 +1"], code: [
"def jump(self, nums):",
"    jumps = 0",
"    end = farthest = 0",
"    for i in range(len(nums) - 1):",
"        farthest = max(farthest, i + nums[i])",
"        if i == end:",
"            jumps += 1",
"            end = farthest",
"    return jumps"
].join("\n") };
window.SOLUTIONS[763] = { idea: ["记录每个字母最后位置, 当前段内最远边界即切分点"], code: [
"def partitionLabels(self, s):",
"    last = {c: i for i, c in enumerate(s)}",
"    res = []",
"    start = end = 0",
"    for i, c in enumerate(s):",
"        end = max(end, last[c])",
"        if i == end:",
"            res.append(end - start + 1)",
"            start = i + 1",
"    return res"
].join("\n") };
window.SOLUTIONS[621] = { idea: ["最热任务之间的冷却空档决定了总时间", "max(任务数, (maxF-1)*(n+1)+maxF任务种类数)"], code: [
"def leastInterval(self, tasks, n):",
"    from collections import Counter",
"    cnt = Counter(tasks)",
"    maxf = max(cnt.values())",
"    maxcnt = sum(1 for v in cnt.values() if v == maxf)",
"    return max(len(tasks), (maxf - 1) * (n + 1) + maxcnt)"
].join("\n") };
window.SOLUTIONS[402] = { idea: ["单调递增栈删数字, 前一位更大则弹出", "剩余 k 从尾部删除, 去前导零"], code: [
"def removeKdigits(self, num, k):",
"    stack = []",
"    for c in num:",
"        while k and stack and stack[-1] > c:",
"            stack.pop()",
"            k -= 1",
"        stack.append(c)",
"    if k:",
"        stack = stack[:-k]",
"    res = ''.join(stack).lstrip('0')",
"    return res or '0'"
].join("\n") };
window.SOLUTIONS[435] = { idea: ["按右端点排序, 贪心保留最早结束的区间"], code: [
"def eraseOverlapIntervals(self, intervals):",
"    intervals.sort(key=lambda x: x[1])",
"    count = 0",
"    end = float('-inf')",
"    for a, b in intervals:",
"        if a >= end:",
"            end = b",
"        else:",
"            count += 1",
"    return count"
].join("\n") };
window.SOLUTIONS[252] = { idea: ["按开始时间排序, 相邻检查是否重叠"], code: [
"def canAttendMeetings(self, intervals):",
"    intervals.sort()",
"    for i in range(1, len(intervals)):",
"        if intervals[i][0] < intervals[i - 1][1]:",
"            return False",
"    return True"
].join("\n") };
window.SOLUTIONS[253] = { idea: ["开始/结束时间分别排序, 开始早于当前最早结束则需新房间"], code: [
"def minMeetingRooms(self, intervals):",
"    starts = sorted(a for a, b in intervals)",
"    ends = sorted(b for a, b in intervals)",
"    rooms = 0",
"    j = 0",
"    for s in starts:",
"        if s >= ends[j]:",
"            j += 1",
"        else:",
"            rooms += 1",
"    return rooms"
].join("\n") };
window.SOLUTIONS[460] = { idea: ["哈希表 + 按频率分桶(每桶内按 LRU 顺序)", "维护最小频率 minf"], code: [
"class LFUCache:",
"",
"    def __init__(self, capacity):",
"        self.cap = capacity",
"        self.key_val = {}",
"        self.key_freq = {}",
"        self.freq_map = {}",
"        self.minf = 0",
"",
"    def get(self, key):",
"        if key not in self.key_val:",
"            return -1",
"        f = self.key_freq[key]",
"        self.freq_map[f].remove(key)",
"        if not self.freq_map[f]:",
"            del self.freq_map[f]",
"            if self.minf == f:",
"                self.minf += 1",
"        self.key_freq[key] = f + 1",
"        self.freq_map.setdefault(f + 1, []).append(key)",
"        return self.key_val[key]",
"",
"    def put(self, key, value):",
"        if self.cap == 0:",
"            return",
"        if key in self.key_val:",
"            self.key_val[key] = value",
"            self.get(key)",
"            return",
"        if len(self.key_val) >= self.cap:",
"            old = self.freq_map[self.minf][0]",
"            self.key_val.pop(old)",
"            self.key_freq.pop(old)",
"            self.freq_map[self.minf].pop(0)",
"            if not self.freq_map[self.minf]:",
"                del self.freq_map[self.minf]",
"        self.key_val[key] = value",
"        self.key_freq[key] = 1",
"        self.freq_map.setdefault(1, []).append(key)",
"        self.minf = 1"
].join("\n") };
window.SOLUTIONS[380] = { idea: ["数组 + 值到下标映射, 删除时与末尾交换"], code: [
"class RandomizedSet:",
"",
"    def __init__(self):",
"        self.arr = []",
"        self.pos = {}",
"",
"    def insert(self, val):",
"        if val in self.pos:",
"            return False",
"        self.pos[val] = len(self.arr)",
"        self.arr.append(val)",
"        return True",
"",
"    def remove(self, val):",
"        if val not in self.pos:",
"            return False",
"        i = self.pos[val]",
"        last = self.arr[-1]",
"        self.arr[i] = last",
"        self.pos[last] = i",
"        self.arr.pop()",
"        del self.pos[val]",
"        return True",
"",
"    def getRandom(self):",
"        import random",
"        return random.choice(self.arr)"
].join("\n") };
window.SOLUTIONS[297] = { idea: ["前序遍历序列化, 空节点用 # 标记", "反序列化按序递归重建"], code: [
"class Codec:",
"",
"    def serialize(self, root):",
"        out = []",
"        def dfs(node):",
"            if not node:",
"                out.append('#')",
"                return",
"            out.append(str(node.val))",
"            dfs(node.left)",
"            dfs(node.right)",
"        dfs(root)",
"        return ','.join(out)",
"",
"    def deserialize(self, data):",
"        vals = iter(data.split(','))",
"        def build():",
"            v = next(vals)",
"            if v == '#':",
"                return None",
"            node = TreeNode(int(v))",
"            node.left = build()",
"            node.right = build()",
"            return node",
"        return build()"
].join("\n") };
window.SOLUTIONS[173] = { idea: ["迭代器维护中序栈, next 时弹出并压入右子树最左链"], code: [
"class BSTIterator:",
"",
"    def __init__(self, root):",
"        self.stack = []",
"        while root:",
"            self.stack.append(root)",
"            root = root.left",
"",
"    def next(self):",
"        node = self.stack.pop()",
"        cur = node.right",
"        while cur:",
"            self.stack.append(cur)",
"            cur = cur.left",
"        return node.val",
"",
"    def hasNext(self):",
"        return len(self.stack) > 0"
].join("\n") };
window.SOLUTIONS[692] = { idea: ["计数后按 (次数降序, 字典序升序) 排序取前 k"], code: [
"def topKFrequent(self, words, k):",
"    from collections import Counter",
"    cnt = Counter(words)",
"    items = sorted(cnt.items(), key=lambda x: (-x[1], x[0]))",
"    return [w for w, _ in items[:k]]"
].join("\n") };
window.SOLUTIONS[450] = { idea: ["无子/单子直接接上子树", "双子找右子树最小节点替换"], code: [
"def deleteNode(self, root, key):",
"    if not root:",
"        return None",
"    if key < root.val:",
"        root.left = self.deleteNode(root.left, key)",
"    elif key > root.val:",
"        root.right = self.deleteNode(root.right, key)",
"    else:",
"        if not root.left:",
"            return root.right",
"        if not root.right:",
"            return root.left",
"        succ = root.right",
"        while succ.left:",
"            succ = succ.left",
"        root.val = succ.val",
"        root.right = self.deleteNode(root.right, succ.val)",
"    return root"
].join("\n") };
window.SOLUTIONS[399] = { idea: ["建带权有向图, a/b 权重为 value", "BFS 沿边累乘比值"], code: [
"def calcEquation(self, equations, values, queries):",
"    from collections import defaultdict, deque",
"    graph = defaultdict(dict)",
"    for (a, b), v in zip(equations, values):",
"        graph[a][b] = v",
"        graph[b][a] = 1 / v",
"    def query(a, b):",
"        if a not in graph or b not in graph:",
"            return -1.0",
"        if a == b:",
"            return 1.0",
"        visited = {a}",
"        q = deque([(a, 1.0)])",
"        while q:",
"            node, acc = q.popleft()",
"            if node == b:",
"                return acc",
"            for nxt, w in graph[node].items():",
"                if nxt not in visited:",
"                    visited.add(nxt)",
"                    q.append((nxt, acc * w))",
"        return -1.0",
"    return [query(a, b) for a, b in queries]"
].join("\n") };
window.SOLUTIONS[329] = { idea: ["DFS + 记忆化, 四方向找更大值"], code: [
"def longestIncreasingPath(self, matrix):",
"    m, n = len(matrix), len(matrix[0])",
"    memo = {}",
"    def dfs(i, j):",
"        if (i, j) in memo:",
"            return memo[(i, j)]",
"        best = 1",
"        for x, y in ((i+1,j),(i-1,j),(i,j+1),(i,j-1)):",
"            if 0 <= x < m and 0 <= y < n and matrix[x][y] > matrix[i][j]:",
"                best = max(best, 1 + dfs(x, y))",
"        memo[(i, j)] = best",
"        return best",
"    return max(dfs(i, j) for i in range(m) for j in range(n))"
].join("\n") };
window.SOLUTIONS[337] = { idea: ["树形 DP: 每个节点返回(抢, 不抢)两个值"], code: [
"def rob(self, root):",
"    def dfs(node):",
"        if not node:",
"            return (0, 0)",
"        l_rob, l_skip = dfs(node.left)",
"        r_rob, r_skip = dfs(node.right)",
"        rob_here = node.val + l_skip + r_skip",
"        skip_here = max(l_rob, l_skip) + max(r_rob, r_skip)",
"        return (rob_here, skip_here)",
"    return max(dfs(root))"
].join("\n") };
window.SOLUTIONS[315] = { idea: ["归并排序过程中统计每个元素右侧比它小的个数", "左半元素出列时, 右半已出列数量即为其右侧更小元素个数"], code: [
"def countSmaller(self, nums):",
"    n = len(nums)",
"    idx = list(range(n))",
"    tmp = [0] * n",
"    res = [0] * n",
"    def merge(l, r):",
"        if l >= r:",
"            return",
"        m = (l + r) // 2",
"        merge(l, m)",
"        merge(m + 1, r)",
"        i, j, k = l, m + 1, l",
"        while i <= m and j <= r:",
"            if nums[idx[i]] <= nums[idx[j]]:",
"                res[idx[i]] += j - (m + 1)",
"                tmp[k] = idx[i]",
"                i += 1",
"            else:",
"                tmp[k] = idx[j]",
"                j += 1",
"            k += 1",
"        while i <= m:",
"            res[idx[i]] += r - m",
"            tmp[k] = idx[i]",
"            i += 1",
"            k += 1",
"        while j <= r:",
"            tmp[k] = idx[j]",
"            j += 1",
"            k += 1",
"        idx[l:r + 1] = tmp[l:r + 1]",
"    merge(0, n - 1)",
"    return res"
].join("\n") };