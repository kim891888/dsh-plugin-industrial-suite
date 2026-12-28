# 发布到插件市场（awesome-dsh-plugin）

DSH 内置插件市场（dshmarket）读取精选列表 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 的数据；收录方式是在该仓库的 `data/plugins/` 下新增一个插件 YAML 并提 PR，通常一天内同步到 awesome-dsh-plugin.com、dshmarket 与官方发现索引。

本目录的 [awesome-dsh-plugin.yml](awesome-dsh-plugin.yml) 已按当前约定写好，目标文件路径为：

```
data/plugins/kim891888__dsh-plugin-industrial-suite.yml
```

## 步骤

1. 在 GitHub 创建**公开**仓库 `kim891888/dsh-plugin-industrial-suite`（名称可按需调整，并同步改 YAML 里的 `name` / `url`）。
2. 推送本目录到该仓库的 `main` 分支，并为仓库添加 `dsh-plugin` topic。
3. Fork `awesome-dsh-plugin/awesome-dsh-plugin`，把本目录的 `awesome-dsh-plugin.yml` 放到 `data/plugins/kim891888__dsh-plugin-industrial-suite.yml`，提交 PR。
4. 等待 PR 合并后，在 DSH **插件市场** 搜索「新精英工业企业全流程管理」安装。

## 本机可直接执行的推送命令（需要已登录 GitHub / 有推送凭据）

```sh
git push -u origin main
```

本机当前没有 GitHub 凭据、且访问 github.com 超时，所以这两步（创建仓库与提 PR）尚未执行；其余材料已就绪。
