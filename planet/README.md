# 新物公园 · Planet

[预览](https://zachsaws.github.io/xinwu-park/planet/) · [新品发行](https://zachsaws.github.io/xinwu-park/planet/#network)

此目录为中期愿景演示。门店和发行场景为三维演示。选品与渠道参考不代表已入驻、库存、签约或经营业绩。

## 本地预览与发布

在本目录运行 `python3 -m http.server 8190 --bind 127.0.0.1`，访问 `http://127.0.0.1:8190/`。浏览器启用 WebGL 2 时可体验全部三维效果。已提交浏览器用的 park.min.js。

修改 JS 或渠道 JSON 后，用 esbuild 执行 `sh build.sh`。也可通过 ESBUILD 环境变量指定可执行文件路径。发布仅更新本目录。GitHub Pages 从 main 根目录提供静态文件。现有站点根目录与本预览分别维护。

## 目录说明

- index.html、screen.css 与 media/ 提供页面、排版和既有 VI。
- app.js 调度 Three.js 场景。stage.js 是首屏，park.js 是集合店，sculpture.js 是商业洞见，globe.js 是发行星球。
- picks.js 与 objects.js 提供独立选品、链接、原创三维主题装置和 Web Audio 合成声音。主题装置不复刻品牌商品。
- directory.js 负责发行方向、索引及合作意向。页面不自动提交内容，不使用麦克风。
- channels.json 取自 2026 年 12 月 3 日项目留存的公开渠道资料。274 条分类记录按名称合并为 237 个主条目，保留旗下入口。部分链接指向历史资料或 PDF，未逐项核实其现状。
- Three.js 及 DM Sans 许可见 vendor/、media/。标题使用项目既有 MiSans Heavy 字体子集。网页不依赖外部 CDN。
