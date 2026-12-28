# 新精英工业企业全流程管理 · NewTalentX Industrial Enterprise Suite

由新精英（NewTalentX）打造的、面向通用工业企业的全链路管理工作台：**销售订单 → 生产计划/BOM → 采购到货 → 仓储库存 → 报工 → 质量检验 → 设备维保 → 成本核算**，在 DSH 原生左侧栏入口与主面板中运行。同一份界面核心也提供可独立部署的 Web 版（`standalone/`）。

![经营总览](docs/screenshots/overview.webp)

<p>
  <img src="docs/screenshots/cost.webp" width="49%" alt="成本核算" />
  <img src="docs/screenshots/predictive.webp" width="49%" alt="预测性维护" />
</p>

## 安装（DSH 插件）

- **插件市场**：收录后可在 **插件市场** 搜索「新精英工业企业全流程管理」（英文界面：NewTalentX Industrial Enterprise Suite）安装。
- **本地目录**：在 **设置 → 插件 → 添加本地插件** 选择本目录（`dsh-plugin-industrial-suite`），无需联网。
- **GitHub**：`dsh plugin --profile desktop add github:kim891888/dsh-plugin-industrial-suite`（仓库已公开：<https://github.com/kim891888/dsh-plugin-industrial-suite>）。
- 安装完成后在左侧栏点击 **新精英工业企业全流程管理**；首次打开自动载入完整演示数据。
- 打开英文界面可在 DSH 语言设置切换为 English。

## 功能

| 模块 | 说明 |
| --- | --- |
| 经营总览 | 本月销售额/毛利、在手订单额、库存资金、在制成本、一次合格率、设备健康；待办预警、6 个月趋势、生产执行与最近动态 |
| 销售管理 | 订单草稿 → 确认 → 生产中 → 完成/取消；按行生成生产订单；部分/整单发货并结转成本 |
| 生产管理 | 生产订单下达 → 开工领料 → 报工 → 完工报检；BOM 领料需求、缺料提示、成本实时归集 |
| 采购管理 | 采购订单草稿 → 下单 → 部分/全部到货；到货自动加权入库并生成来料检验；不合格自动退货 |
| 仓储管理 | 库存台账、安全库存预警、平均成本与库存金额、出入库流水、库存调整 |
| 质量管理 | 来料检验（IQC）、过程检验（IPQC）、成品检验（FQC）；合格/部分合格/不合格判定与库存联动 |
| 设备管理 | 设备台账与健康分（温度/振动/电流/油液）、预测性风险与剩余天数、维保工单、点检读数 |
| 成本核算 | 生产订单成本（材料/人工/制造费用/单位成本）、销售订单毛利、成本参数 |
| 基础资料 | 物料、BOM（组成、损耗率、工艺路线、工作中心）、客户、供应商、工作中心 |

### 典型流程

1. **基础资料** 建立物料与 BOM。
2. **销售** 新建订单并确认 → 自制产品「生成生产订单」，或直接从库存「发货」。
3. **生产** 下达 → 开工领料（按 BOM 扣减物料、归集材料成本）→ 报工（合格/报废/工时/工序）→ 完工报检。
4. **质量** 成品检验：合格数量入库、不合格计报废；来料检验：不合格数量退回供应商并冲减到货；过程检验只记录。
5. **采购** 待到货订单登记到货 → 自动入库 + 来料检验。
6. **设备** 录入点检读数 → 重新评估健康/风险/剩余天数 → 一键生成预测性检修工单 → 处理并完成。
7. **成本** 查看订单成本、销售毛利，调整制造费用率与默认人工费率。

### 成本口径

- 材料：移动加权平均成本；采购到货按采购价加权，完工入库按实际成本加权。
- 人工：报工工时 × 工序所在工作中心费率（未指定工序用默认人工费率）。
- 制造费用：`(材料 + 人工) × 制造费用率`。
- 完工单位成本 = 订单总成本 ÷ 成品检验合格数量；报废由合格数量承担成本。
- 销售成本在发货时按当前平均成本结转。
- 调整成本参数只重算在制订单，已完成订单成本不变。

## 数据与边界

- 数据保存在当前 Profile 的 WebView `localStorage`（键 `dsh.industrial-suite.v1`），修改后自动保存；不上传至模型、DeepSeek 或任何第三方。
- 顶部 **导入 / 导出** 备份或恢复全部业务数据；导入前展示摘要并确认覆盖；**重置** 恢复演示数据。
- 本版本为**单机单用户**：无账号权限、多人协同、审批流、财务凭证；不连接真实 PLC、传感器、MES 或 ERP。
- 设备健康与预计剩余天数由阈值与近期退化斜率驱动的可解释规则模型得出，仅供参考，不替代现场点检。
- 浏览器存储随 Profile 变化；清理 WebView 数据或更换 Profile 前请先导出备份。

## 独立 Web 版（可部署到局域网）

`standalone/` 是无需构建的静态站点，复用与插件完全相同的 `client.js` 核心，已内置 React 18.3.1 UMD 运行时（MIT，见 `standalone/assets/REACT-LICENSE.txt`）。

```sh
# 任选其一
node standalone/server.mjs --port 8080            # 仅本机 http://127.0.0.1:8080/
node standalone/server.mjs --port 8080 --host 0.0.0.0   # 局域网访问
# 或把 standalone/ 目录交给 Nginx / 任意静态服务器
```

- 语言：`?lang=zh` 或 `?lang=en`，默认跟随浏览器语言。
- 数据保存在**访问者各自的浏览器** `localStorage`，服务器不存业务数据：适合先验证流程、单机演示或各地保存自己的数据；多人共享同一份数据需要后续接入后端与账号权限（本期未含）。
- 静态服务器脚本仅使用 Node.js 内置模块，无第三方依赖。本机若没有全局 `node`，可用 DSH 自带的运行时启动：

  `ELECTRON_RUN_AS_NODE=1 "/Applications/DeepSeek Harness.app/Contents/MacOS/DeepSeek Harness" standalone/server.mjs --port 8080`
- 修改源码后重新生成：`npm run build && npm run build:standalone`。

## 开发

源码在 `src/`，`client.js` 为构建产物，`standalone/assets/suite.client.js` 是同一产物的副本。

```sh
npm run build              # 合并 src/、嵌入 CSS 与双语词典，生成 client.js
npm run build:standalone   # 同步 standalone/assets/suite.client.js
npm test                   # 领域模型、全链路状态流转与双语词典测试
```

构建与测试需要 Node.js 22+。无全局 Node 时，在安装 DSH 的机器上可用 Electron 以 Node 模式执行：`ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" scripts/build.mjs`。

目录：

```
src/               业务源码（数据内核、UI 组件、九个模块页面、表单、抽屉、应用外壳）
scripts/           构建与 standalone 同步脚本
standalone/        独立 Web 版（index.html、boot.js、静态服务器、React 运行时）
test/              领域测试（含完整流程：销售→生产→质检→发货→采购→退货→成本→设备）
docs/DETAIL.md     使用指南（插件详情页）
locale/            插件管理器展示信息（中/英）
```

## 发布到插件市场

DSH 内置插件市场只收录 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 精选列表中的条目。

- 插件仓库：<https://github.com/kim891888/dsh-plugin-industrial-suite>（公开，已添加 `dsh-plugin` topic）
- 收录 PR：[awesome-dsh-plugin#27474](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/27474)
- 条目数据：[publish/awesome-dsh-plugin.yml](publish/awesome-dsh-plugin.yml)

新仓库需要满 1 天后 CI 才会通过（CI 会自动重跑，无需重复提交）；PR 合并后即可在插件市场搜索「新精英工业企业全流程管理」安装。

DSH 兼容范围：`^0.4.0-rc.1`。
