# 新精英工业企业全流程管理 · 独立 Web 版

本目录是插件同一套界面核心的静态站点版本，无需构建即可部署。

## 启动（在项目根目录执行）

```sh
node standalone/server.mjs --port 8080
# 局域网：node standalone/server.mjs --port 8080 --host 0.0.0.0
```

没有全局 Node 时，可用 DSH 自带的运行时：

```sh
ELECTRON_RUN_AS_NODE=1 "/Applications/DeepSeek Harness.app/Contents/MacOS/DeepSeek Harness" standalone/server.mjs --port 8080
```

也可以把整个目录交给 Nginx 或任意静态服务器。

## 说明

- 语言：地址后加 `?lang=zh` 或 `?lang=en`，默认跟随浏览器语言。
- 数据：保存在访问者各自浏览器的 localStorage（键 `dsh.industrial-suite.v1`），服务器不保存业务数据，不同浏览器之间不共享。
- 支持 JSON 导入/导出备份；顶部「重置」恢复演示数据。
- 更新核心：回到项目根目录执行 `npm run build && npm run build:standalone`。
- 内置 React 18.3.1 UMD 运行时（MIT，见 `assets/REACT-LICENSE.txt`）。
