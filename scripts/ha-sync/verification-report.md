# 同步后质量巡查报告

- 日期：2026-12-13（UTC+8）
- 范围：`docs/home-assistant/`（未触碰 `docs/companion/`）
- 工具：临时扫描脚本（ fences 感知、列表项/引用块内代码块识别、frontmatter 识别）
- 重要背景：巡查进行期间，检测到另一会话正在**并发删除** removedList 对应的页面文件。首轮扫描时 83 个目标页面均存在，末轮扫描（本报告数据）时 72 个已删除、11 个仍在。下文状态均以末轮扫描为准。

---

## 一、渲染破损扫描：5 项检查全部通过，未做任何修改

| # | 检查项 | 结果 | 说明 |
|---|--------|------|------|
| 1 | 空 `<summary></summary>` / 空 details 块 | **0 处** | 含跨行、带属性变体（`<summary\s[^>]*>…</summary>` 内仅空白字符）均无匹配 |
| 2 | 空标题行（`##`/`###` 后无文字） | **0 处** | 1–6 级均查过，仅统计 2–3 级；已排除代码块内 |
| 3 | 代码块外 `{%…%}` 残留 | **0 处** | 初扫曾报 `docs/configuration/templating.md:963-969` 4 处，复核确认位于**列表项内的 ```text 代码块**（`- \`\`\`text` 开栏），属正常 Jinja 教学内容，不动 |
| 4 | 代码块外 `[object Object]` | **1 处（保留不改）** | `blog/2021-09-01-release-20219.md:1106`，为上游 PR 原标题（home-assistant/core#54296，matrix 服务的 bug 就是“UI 显示 [object Object]”），非模板残留 |
| 5 | `<summary>` 标题含 `{%`/`{{` | **0 处** | |

扫描覆盖 `docs/home-assistant` 全部 2,630 个 `.md`（无 `.mdx`）；代码块识别支持列表项/引用块内的围栏。

### 附加发现（超出本次 5 项范围，未修复）

**正文泄漏 `undefined`**：代码块外共 **3,904 处、498 个文件**（integrations 381 文件、blog 75、docs 20、installation 8、dashboards 5 等）。例：

- `docs/home-assistant/common-tasks/container.md:57`：「下面的示例使用版本 undefined。请将其替换为…」
- `docs/home-assistant/blog/2017-02-04-babyphone.md:21`：「…平台名称从 undefined 改为 undefined…」
- `docs/home-assistant/blog/2021-04-07-release-20214.md:130`：`<img src='…/undefined.png'`（图片文件名被替换）

注意：少数为合法文本（如 2021.4 发布说明中关于 Jinja “undefined 变量” 的锚点标题），修复时需逐处判断。该问题在 2016–2017 年的旧博文中同样存在，判断为**同步管线早于本次批量同步的既有问题**（Liquid/模板变量替换失败所留），建议单独立项处理。

---

## 二、死链排查

### 方法

- 数据源：`scripts/ha-sync/sync-report.json` 的 `sections.*.removedList`，剔除值为 `index` 的条目后共 **83 个**已删路径。
- 拼接站内路径 `/home-assistant/<section>/<path>`；对以 `/index` 结尾的条目同时匹配去 `/index` 形式（含尾斜杠）；同时匹配**短链接形式** `/<section>/<path>`（本站两种链接风格并存，如 `](/docs/energy/)` 与 `](/home-assistant/docs/energy/)`）。
- 边界控制：路径后不得再接路径字符（避免 `/docs/configuration/templating` 误判为 `/docs/configuration`）；路径前不得为路径字符（避免短形式误吞长形式）。
- 统计范围：正文 Markdown 链接、frontmatter `description`、frontmatter `related.docs`、blog 用的引用式链接定义 ``[label]: /url``；**代码块内出现不计**（末轮扫描中代码块内命中为 0）。

### 总览

| 组 | 数量 | 说明 |
|----|------|------|
| 已删且被引用（**真实死链**） | **51** | 目标文件已被并发删除，站内残留 **144 处引用**（分布在 77 个文件），明细见 B 组 |
| 仍存在且被引用（**建议保留**） | **11** | 全部是 `docs/*/index` 区块落地页，被引用 774 处，删除会造成大范围死链 |
| 已删且无引用（**删除安全**） | **21** | 无任何残留引用，并发删除操作无副作用 |

### A. 仍存在且被引用的 11 个页面（建议保留，勿删）

| 路径 | 正文 | related.docs | description |
|------|-----:|------:|------:|
| `docs/authentication/index` | 13 | 2 | 1 |
| `docs/automation/index` | 12 | 1 | 0 |
| `docs/blueprint/index` | 8 | 4 | 0 |
| `docs/configuration/index` | 335 | 305 | 0 |
| `docs/energy/index` | 42 | 1 | 0 |
| `docs/frontend/index` | 1 | 0 | 0 |
| `docs/organizing/index` | 10 | 4 | 0 |
| `docs/scene/index` | 8 | 2 | 0 |
| `docs/scripts/index` | 19 | 0 | 0 |
| `docs/tools/index` | 3 | 0 | 0 |
| `docs/z-wave/index` | 3 | 0 | 0 |

### B. 已删且仍被引用的 51 个路径（真实死链，需修复引用）

每条列出引用文件与行号（`文件:行`）。`[R]` = frontmatter `related.docs`，`[D]` = frontmatter `description`，无标记 = 正文链接。

#### `developers/credits` — 1 处引用

- `docs/home-assistant/developers/index.md`: 47

#### `docs/automation/services` — 1 处引用

- `docs/home-assistant/docs/automation/index.md`: 26

#### `docs/automation/templating` — 1 处引用

- `docs/home-assistant/docs/automation/index.md`: 24

#### `docs/backend/index` — 1 处引用

- `docs/home-assistant/docs/index.md`: 25

#### `docs/configuration/customizing-devices` — 1 处引用

- `docs/home-assistant/docs/configuration/index.md`: 17

#### `docs/configuration/templating` — 2 处引用

- `docs/home-assistant/blog/2022-11-02-release-202211.md`: 197
- `docs/home-assistant/docs/configuration/index.md`: 31

#### `docs/scene/editor` — 1 处引用

- `docs/home-assistant/docs/scene/index.md`: 11

#### `docs/scripts` — 1 处引用

- `docs/home-assistant/blog/2023-07-05-release-20237.md`: 83

#### `docs/scripts/conditions` — 5 处引用

- `docs/home-assistant/blog/2022-05-04-release-20225.md`: 200, 301, 321, 459
- `docs/home-assistant/docs/scripts/index.md`: 11

#### `docs/scripts/perform-actions` — 1 处引用

- `docs/home-assistant/docs/scripts/index.md`: 12

#### `faq/libyaml` — 1 处引用

- `docs/home-assistant/faq/index.md`: 36

#### `faq/pip` — 1 处引用

- `docs/home-assistant/faq/index.md`: 35

#### `integrations/acer_projector` — 1 处引用

- `docs/home-assistant/blog/2016-05-07-empowering-scripts-and-alexa.md`: 88

#### `integrations/automation` — 1 处引用

- `docs/home-assistant/integrations/ring.md`: 242

#### `integrations/avion` — 4 处引用

- `docs/home-assistant/blog/2017-01-28-face-coffee-wink.md`: 229
- `docs/home-assistant/blog/2017-05-06-zigbee-opencv-dlib.md`: 435
- `docs/home-assistant/blog/2017-07-16-release-49.md`: 398
- `docs/home-assistant/blog/2018-11-08-release-82.md`: 619

#### `integrations/beewi_smartclim` — 1 处引用

- `docs/home-assistant/blog/2022-07-06-release-20227.md`: 765

#### `integrations/blinksticklight` — 3 处引用

- `docs/home-assistant/blog/2015-10-11-rfxtrx-blinkstick-and-snmp-support.md`: 17
- `docs/home-assistant/blog/2017-05-20-automation-editor-zwave-panel-ocr.md`: 365
- `docs/home-assistant/blog/2024-08-07-release-20248.md`: 841

#### `integrations/bmw_connected_drive` — 30 处引用

- `docs/home-assistant/blog/2018-02-26-release-64.md`: 501, 547
- `docs/home-assistant/blog/2018-03-30-release-66.md`: 446, 490, 513
- `docs/home-assistant/blog/2018-04-14-release-67.md`: 331, 345, 364, 377
- `docs/home-assistant/blog/2018-04-27-release-68.md`: 407, 444, 463
- `docs/home-assistant/blog/2018-05-18-release-70.md`: 347, 402
- `docs/home-assistant/blog/2018-08-29-release-77.md`: 453
- `docs/home-assistant/blog/2018-10-12-release-80.md`: 598
- `docs/home-assistant/blog/2018-10-29-release-81.md`: 690, 785
- `docs/home-assistant/blog/2022-04-06-release-20224.md`: 1004
- `docs/home-assistant/blog/2022-05-04-release-20225.md`: 833, 842
- `docs/home-assistant/blog/2022-06-01-release-20226.md`: 785
- `docs/home-assistant/blog/2022-09-07-release-20229.md`: 741, 750
- `docs/home-assistant/blog/2023-06-07-release-20236.md`: 224
- `docs/home-assistant/blog/2023-09-06-release-20239.md`: 619
- `docs/home-assistant/blog/2024-07-03-release-20247.md`: 766
- `docs/home-assistant/blog/2024-08-07-release-20248.md`: 285, 350, 869

#### `integrations/clementine` — 2 处引用

- `docs/home-assistant/blog/2017-02-25-config-panel-and-state-restoration.md`: 288
- `docs/home-assistant/blog/2018-02-10-release-63.md`: 556

#### `integrations/dovado` — 3 处引用

- `docs/home-assistant/blog/2016-11-05-hacktoberfest-influxdb-weather.md`: 178
- `docs/home-assistant/blog/2019-02-06-release-87.md`: 631
- `docs/home-assistant/blog/2024-08-07-release-20248.md`: 917

#### `integrations/dublin_bus_transport` — 3 处引用

- `docs/home-assistant/blog/2017-06-17-release-47.md`: 515
- `docs/home-assistant/blog/2019-01-09-release-85.md`: 830
- `docs/home-assistant/blog/2019-01-23-release-86.md`: 669

#### `integrations/duke_energy` — 1 处引用

- `docs/home-assistant/blog/2024-10-02-release-202410.md`: 219

#### `integrations/eliqonline` — 6 处引用

- `docs/home-assistant/blog/2015-12-20-amazon-echo-icloud-and-templates.md`: 37
- `docs/home-assistant/blog/2017-06-17-release-47.md`: 519
- `docs/home-assistant/blog/2017-08-26-release-0-52.md`: 349
- `docs/home-assistant/blog/2017-12-17-release-60.md`: 347
- `docs/home-assistant/blog/2018-05-11-release-69.md`: 440
- `docs/home-assistant/blog/2019-01-09-release-85.md`: 831

#### `integrations/etherscan` — 4 处引用

- `docs/home-assistant/blog/2017-06-17-release-47.md`: 520
- `docs/home-assistant/blog/2018-01-14-release-61.md`: 720
- `docs/home-assistant/blog/2018-01-27-release-62.md`: 451
- `docs/home-assistant/blog/2019-03-13-release-89.md`: 677

#### `integrations/fitbit` — 13 处引用

- `docs/home-assistant/blog/2016-05-07-empowering-scripts-and-alexa.md`: 98
- `docs/home-assistant/blog/2016-08-13-foursquare-fast-com-ffmpeg-gpsd.md`: 108
- `docs/home-assistant/blog/2017-07-29-release-50.md`: 376
- `docs/home-assistant/blog/2017-08-26-release-0-52.md`: 350
- `docs/home-assistant/blog/2017-09-09-release-53.md`: 413
- `docs/home-assistant/blog/2017-09-23-release-54.md`: 324
- `docs/home-assistant/blog/2017-10-21-release-56.md`: 487
- `docs/home-assistant/blog/2018-03-09-release-65.md`: 607
- `docs/home-assistant/blog/2018-07-06-release-73.md`: 306
- `docs/home-assistant/blog/2023-01-04-release-20231.md`: 703
- `docs/home-assistant/blog/2023-02-01-release-20232.md`: 744
- `docs/home-assistant/blog/2023-11-01-release-202311.md`: 237, 290

#### `integrations/greenwave` — 3 处引用

- `docs/home-assistant/blog/2018-01-14-release-61.md`: 682
- `docs/home-assistant/blog/2018-01-27-release-62.md`: 428
- `docs/home-assistant/blog/2018-02-10-release-63.md`: 545

#### `integrations/konnected` — 5 处引用

- `docs/home-assistant/blog/2018-05-18-release-70.md`: 350, 423
- `docs/home-assistant/blog/2018-08-29-release-77.md`: 479
- `docs/home-assistant/blog/2018-10-01-release-79.md`: 550
- `docs/home-assistant/blog/2019-09-18-release-99.md`: 104

#### `integrations/lannouncer` — 1 处引用

- `docs/home-assistant/blog/2017-01-14-iss-usps-images-packages.md`: 169

#### `integrations/microsoft_face_detect` — 5 处引用

- `docs/home-assistant/blog/2017-02-11-alert-appletv-mqtt-yeelight.md`: 197
- `docs/home-assistant/blog/2017-05-06-zigbee-opencv-dlib.md`: 431
- `docs/home-assistant/blog/2017-05-20-automation-editor-zwave-panel-ocr.md`: 357
- `docs/home-assistant/blog/2018-05-11-release-69.md`: 397
- `docs/home-assistant/blog/2018-11-08-release-82.md`: 612

#### `integrations/microsoft_face_identify` — 3 处引用

- `docs/home-assistant/blog/2017-05-20-automation-editor-zwave-panel-ocr.md`: 358
- `docs/home-assistant/blog/2018-05-11-release-69.md`: 398
- `docs/home-assistant/blog/2018-11-08-release-82.md`: 613

#### `integrations/mini_connected` — 1 处引用

- `docs/home-assistant/blog/2024-08-07-release-20248.md`: 288

#### `integrations/mycroft` — 1 处引用

- `docs/home-assistant/blog/2017-09-09-release-53.md`: 403

#### `integrations/national_grid_us` — 1 处引用

- `docs/home-assistant/blog/2025-05-07-release-20255.md`: 248

#### `integrations/permobil` — 1 处引用

- `docs/home-assistant/blog/2023-12-06-release-202312.md`: 219

#### `integrations/portlandgeneral` — 1 处引用

- `docs/home-assistant/blog/2023-11-01-release-202311.md`: 278

#### `integrations/raincloud` — 5 处引用

- `docs/home-assistant/blog/2017-10-07-release-55.md`: 308, 362, 370
- `docs/home-assistant/blog/2017-10-21-release-56.md`: 496
- `docs/home-assistant/blog/2018-06-10-release-71.md`: 399

#### `integrations/scsgate` — 1 处引用

- `docs/home-assistant/blog/2018-01-14-release-61.md`: 786

#### `integrations/sigfox` — 2 处引用

- `docs/home-assistant/blog/2018-04-27-release-68.md`: 481
- `docs/home-assistant/blog/2018-05-18-release-70.md`: 411

#### `integrations/telegram` — 8 处引用

- `docs/home-assistant/blog/2015-10-11-rfxtrx-blinkstick-and-snmp-support.md`: 21
- `docs/home-assistant/blog/2016-07-16-sqlalchemy-knx-join-simplisafe.md`: 88
- `docs/home-assistant/blog/2016-07-30-custom-frontend-panels--jupyter-notebooks--directv.md`: 118
- `docs/home-assistant/blog/2017-04-22-ikea-tradfri--spotify.md`: 505
- `docs/home-assistant/blog/2017-05-06-zigbee-opencv-dlib.md`: 457
- `docs/home-assistant/blog/2017-05-20-automation-editor-zwave-panel-ocr.md`: 388
- `docs/home-assistant/blog/2017-06-04-release-46.md`: 351
- `docs/home-assistant/blog/2017-11-18-release-58.md`: 437

#### `integrations/tfiac` — 1 处引用

- `docs/home-assistant/blog/2024-10-02-release-202410.md`: 946

#### `integrations/thermoworks_smoke` — 3 处引用

- `docs/home-assistant/blog/2018-10-29-release-81.md`: 812
- `docs/home-assistant/blog/2019-02-20-release-88.md`: 701
- `docs/home-assistant/blog/2024-10-02-release-202410.md`: 932

#### `integrations/tikteck` — 1 处引用

- `docs/home-assistant/blog/2017-01-14-iss-usps-images-packages.md`: 178

#### `integrations/travisci` — 1 处引用

- `docs/home-assistant/blog/2017-10-21-release-56.md`: 508

#### `integrations/vlc` — 3 处引用

- `docs/home-assistant/blog/2016-12-17-text-to-speech-aquostv-flic-zamg.md`: 137
- `docs/home-assistant/blog/2018-02-10-release-63.md`: 564
- `docs/home-assistant/blog/2022-06-01-release-20226.md`: 204

#### `integrations/watson_tts` — 1 处引用

- `docs/home-assistant/blog/2023-06-07-release-20236.md`: 765

#### `integrations/webhook` — 2 处引用

- `docs/home-assistant/blog/2023-05-03-release-20235.md`: 819
- `docs/home-assistant/blog/2024-02-07-release-20242.md`: 1117

#### `integrations/zestimate` — 1 处引用

- `docs/home-assistant/blog/2018-03-09-release-65.md`: 626

#### `more-info/local-media/index` — 1 处引用

- `docs/home-assistant/more-info/index.md`: 24

#### `more-info/system-health` — 1 处引用

- `docs/home-assistant/more-info/index.md`: 11

#### `more-info/unhealthy/index` — 1 处引用

- `docs/home-assistant/more-info/index.md`: 29

#### `more-info/unsupported/index` — 1 处引用

- `docs/home-assistant/more-info/index.md`: 30

### C. 已删且无引用的 21 个路径（删除安全，无需处理）

（并发删除会话已将其删除；本次全文检索确认无任何残留引用）

- `docs/backend`
- `docs/backend/database`
- `docs/frontend`
- `faq/dependencies`
- `faq/distutils`
- `faq/pip3`
- `faq/rpi4_8gb`
- `integrations/ampio`
- `integrations/aten_pe`
- `integrations/blueprint`
- `integrations/crownstone`
- `integrations/logentries`
- `integrations/microsoft_face`
- `integrations/msteams`
- `integrations/oru`
- `integrations/solaredge_local`
- `integrations/tplink_lte`
- `integrations/unifiled`
- `integrations/voice_assistant`
- `more-info/unsupported/content_trust`
- `more-info/unsupported/source_mods`

### 死链修复建议（供后续会话参考）

1. **量大头**：`integrations/bmw_connected_drive`（30）、`integrations/fitbit`（13）、`integrations/telegram`（8）等多为 blog 发布说明中引用式链接定义，可按「集成下线」惯例将链接改为上游公告或直接移除该行。
2. **导航/索引类**：`faq/index.md:35`（→ /faq/pip）、`developers/index.md:47`（→ /developers/credits）、`more-info/index.md:30`（→ /more-info/unsupported/）等站内导航链接需改为替代页面或移除。
3. `docs/configuration/index` 等 11 个 index 页仍被大量引用且当前仍存在，**不要删除**；如上游结构要求清理，需先完成数百处链接迁移。

*注：删除操作由并行会话执行，本报告仅做只读巡查，未修改/删除任何文件。*