# 新物公园 · 公园特选预览
这是独立的中期愿景演示，发布于 https://zachsaws.github.io/xinwu-park/planet/。选品、主题互动和发行场景仅供说明，不代表现有库存、门店、签约或经营结果。

## 预览和构建
在本目录运行 `python3 -m http.server 8194 --bind 127.0.0.1`，访问 http://127.0.0.1:8194/ 。三维互动需要支持 WebGL 2 的现代浏览器。初次预览无需安装依赖，所有必需资源均在本地。

JS 或渠道数据更新后运行 `ESBUILD=./node_modules/.bin/esbuild sh build.sh`，可用 `npm install --no-save esbuild` 安装构建工具。页面使用 MiSans Heavy 字体子集，更换标题后需检查字形或更新字体。

## 内容与交互
- index.html、screen.css 与 media/ 提供文案、响应式布局、已有新物公园 VI 与字体。首页使用项目自绘 SVG 字形。
- app.js 调度自然滚动和场景渲染。stage.js 为首屏，park.js 为门店，sculpture.js 为观察仪，globe.js 为发行星球。
- picks.js 与 objects.js 包含三期原创互动装置和 Web Audio 合成音色。左右滑动封面或点选主题换刊。声音由用户主动触发。无需麦克风。每期一件产品，附品牌公开资料链接，封面装置是原创插画式三维模型，非实物复刻。
- directory.js 负责发行渠道与合作意向。品牌邮箱 zachsaws@gmail.com。内容只在当前页面处理，可复制或交给本机邮件客户端，不自动发送。
- channels.json 沿用项目 2026 年 12 月 3 日留存的渠道公开资料，274 条分类记录合并成 237 个主条目。部分为历史资料和 PDF，未逐项复核有效性。
- Three.js 和 DM Sans 许可见 vendor/、media/。无外部 CDN，无新增生成式图片或第三方摄影。

## 本版对齐
三件产品分别对应店内体验、单品介绍、上市场景提问、发行渠道示例，均为独立编辑选题。观察仪展示待验证的问题，不代表品牌曾委托测试。无实际测试数字或销售数据。软件界面、包装和转写均为玩法示意。
- Ableton Note 采样 https://help.ableton.com/hc/en-us/articles/5573865783452-Working-with-Samples-in-Note
- Birdfy 来访录像与通知 https://support.birdfy.com/birdfy-app/introduction-birdfyapp/
- Plaud NotePin https://global.plaud.ai/products/plaud-notepin
