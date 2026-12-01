# 霓虹配对 · NEON PAIR

街机霓虹风的翻牌记忆小游戏。React + Vite + TypeScript，纯前端、无后端，成绩存在浏览器 localStorage 里。

## 玩

- 12 关，牌面从 3×4 到 4×5 / 5×4 逐关变多，三星用时要求逐关变紧。
- 翻开两张相同符号即消除，连着配对累积连击；配对数 × 200 + 最高连击 × 60 + 速度奖励 = 得分。
- 每关 3 次提示，可重开、暂停、退出。
- 过关按用时评 1–3 星，解锁下一关；最高分、最快、每关星级都存本地。

## 本地运行

```bash
pnpm install
pnpm dev        # http://127.0.0.1:5178
```

## 打包 / 局域网给手机玩

```bash
pnpm build      # 输出 dist/，资源全部用相对路径
pnpm serve      # 极简静态服务器，默认 5180，打印局域网地址
```

手机和电脑连同一 Wi-Fi，打开打印出来的 `http://192.168.x.x:5180`，用浏览器「添加到主屏幕」。

## 发布到 GitHub Pages

仓库推上 `main` 后，在 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**，
仓库自带的 `.github/workflows/deploy.yml` 会自动构建并发布，地址是 `https://<用户名>.github.io/<仓库名>/`。
线上是 https，装到主屏幕后 Service Worker（`public/sw.js`）会让它断网也能玩。

## 目录

```
src/pages/      首页 / 牌桌 / 结算 三屏
src/components/ 共用部件（状态栏、灯箱标题、按钮、图标 sprite）
src/game/       关卡表、发牌、计分、音效、进度存取
src/styles/     tokens.css（设计变量）+ app.css（共用）+ 每屏自己的样式
public/         图标、manifest、sw.js
```

设计稿（三屏 HTML 与交接说明）在 `neon-pair` 设计目录里，配色与字号全部来自 `tokens.css`。

字体 JetBrains Mono，SIL OFL 1.1，可商用。
