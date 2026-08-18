# 全国单身人才认证中心 · 七夕整蛊

一个「先骗后整」的闯关式整蛊网站：伪装成官方认证机构，朋友被「免费认证脱单资格，人人有证」骗进来，走完 9 关"正规"审核，最后被认证为「单身保护动物」，领到带自己名字的沙雕证书。

## 9 关主线（姓名贯穿全程）
| 关 | 页面 | Signature 交互 |
|---|---|---|
| 0 | index.html | 官方门面 + 假来访计数器 + 「已受理」盖章入口 |
| 1 | register.html | 建档表单（理想型全沙雕选项） |
| 2 | exam.html | 10 道恋爱学笔试题，交卷盖章出沙雕评语 |
| 3 | interview.html | AI 面试官「小爱」，怎么答都错 + 嫌弃脸 + 屏幕抖动 |
| 4 | scan.html | 单身基因扫描，进度卡 99% 报异常 + 心电监护 |
| 5 | match.html | AI 桃花匹配，灵魂伴侣 = 一条狗 / 自己 / 对方已注销 |
| 6 | gauntlet.html | 三连加试：跑不掉的按钮 + 狗粮暴击 + 桃花转盘 |
| 7 | result.html | 终审公示，按表现动态评段位（国家X级单身保护动物） |
| 8 | certificate.html | 带姓名证书，canvas 保存 PNG + 复制链接裂变 |

## 技术
- 纯静态 HTML/CSS/JS，零构建、零依赖。
- 共享 `css/theme.css`（双面主题：官方正经 → 土味沙雕）、`js/audio.js`（Web Audio 音效）、`js/store.js`（跨页数据 + 段位计算）、`js/theme.js`。
- 证书用 canvas 绘制导出 PNG，无 html2canvas 依赖。

## 本地预览
直接双击 `index.html`，或用 `python -m http.server` 起静态服务后访问。
