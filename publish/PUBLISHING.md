# 发布到插件市场（awesome-dsh-plugin）

DSH 内置插件市场（dshmarket）读取精选列表 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 的数据；收录方式是在该仓库的 `data/plugins/` 下新增一个插件 YAML 并提 PR，通常一天内同步到 awesome-dsh-plugin.com、dshmarket 与官方发现索引。

本目录的 [awesome-dsh-plugin.yml](awesome-dsh-plugin.yml) 已按当前约定写好，目标文件路径为：

```
data/plugins/kim891888__dsh-plugin-industrial-suite.yml
```

## 当前状态

- ✅ 公开仓库已创建并推送：[kim891888/dsh-plugin-industrial-suite](https://github.com/kim891888/dsh-plugin-industrial-suite)
- ✅ 仓库已添加 `dsh-plugin` topic，并声明 `dsh.bundle`、`dsh.client`、双语元数据与图标
- ✅ 收录 PR 已提交：[awesome-dsh-plugin#27474](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27474)
- ⏳ 等待 CI 与维护者合并：新仓库创建于 2026-12-28，需满 1 天后 CI 的仓库年龄检查才会通过；按贡献说明，CI 会在仓库足够旧时自动重跑，无需重复提交
- ⏳ 合并后即可在 DSH 插件市场搜索「新精英工业企业全流程管理」安装

## 后续更新版本

1. 修改代码后执行 `npm run build && npm run build:standalone && npm test`。
2. 更新 `package.json` 的 `version`，提交并推送到 `main`，打新标签（如 `v1.0.1`）。
3. 插件市场按仓库信息自动刷新收录内容，通常无需再次提 PR。
