# LeetCode 200+ 必刷题单

站点地址: https://firewolf2019.github.io/

Hot100 全量 + CodeTop 高频去重合并的 220 题刷题站, 纯静态、零依赖, 为算法岗面试定制(Python 题解)。

## 在线编程与判题

每题详情页内嵌 Python 代码编辑器, 基于 Pyodide(CPython on WebAssembly) 在浏览器本地运行, 不经过任何服务器:

- 「运行」: 执行你写的代码, 显示 print 输出
- 「测用例」: 39 道高频题内置官方风格测试用例(共 95 个), 自动判定通过/失败并显示期望值
- 「重置」: 恢复为参考代码
- 代码自动保存在浏览器本地, 换题不丢

首次点击运行会从 CDN 加载约 10MB 的 Python 运行时(约 5-15 秒), 之后有浏览器缓存。无测试用例的题目仍可自由编写并运行。

## 本地使用

直接用浏览器打开 `index.html` 即可。打卡记录保存在当前浏览器的 localStorage 中。

## 跨设备同步

页面右上角「备份」导出 JSON 进度文件; 在另一台电脑上点「恢复」选择该文件, 即可合并进度(掌握状态优先保留, 打卡日期按天合并去重)。

## 部署方式

### 方式一: GitHub Pages(推荐, 免费长期托管)

1. 在 GitHub 新建一个公开仓库, 例如 `leetcode-200`
2. 把本目录全部文件上传到仓库根目录(网页上直接 Add file → Upload files 拖拽即可)
3. 仓库 Settings → Pages → Source 选 `main` 分支 / `(root)` 目录 → Save
4. 约 1 分钟后访问 `https://<你的用户名>.github.io/leetcode-200/`

之后更新题库: 改完 `data.js` / `solutions.js` 重新上传同名文件即可。

### 方式二: Gitee Pages(国内访问更快)

1. Gitee 新建仓库并上传文件(需完成实名认证)
2. 仓库「服务」→「Gitee Pages」→ 启动
3. 访问生成的 `https://<用户名>.gitee.io/<仓库名>/`

### 方式三: Cloudflare Pages(免命令行)

登录 Cloudflare → Pages → Direct Upload, 把整个文件夹拖进去, 得到 `https://<项目名>.pages.dev/`。

### 方式四: 局域网共享(无需任何账号)

在本目录运行:

```
node server.js
```

然后同一网络下的其他电脑/手机访问 `http://<本机局域网IP>:8080`。
注意: 首次运行若 Windows 弹出防火墙提示, 请允许 Node.js 在专用/公用网络通信。

## 持续完善题库

- 加题: `data.js` 的 `PROBLEMS` 数组末尾追加一行 `[题号,"题名",难度,分类索引,频率,来源,"要点;要点"]`
  - 难度 1易/2中/3难; 频率 3-5; 来源 1=Hot100 2=CodeTop 3=双榜
- 加详细题解: `solutions.js` 中 `window.SOLUTIONS[题号] = { idea: [...], code: "..." }`

## 文件说明

- `index.html` 页面结构与样式
- `data.js` 题库数据
- `solutions.js` 精选题解(54 道含 Python 代码)
- `app.js` 渲染/筛选/打卡/备份逻辑
- `server.js` 可选的局域网静态服务器