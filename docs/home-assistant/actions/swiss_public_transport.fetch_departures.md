---
title: 获取发车信息
action: swiss_public_transport.fetch_departures
domain: swiss_public_transport
response: required
description: 从瑞士公共交通站点信息板获取即将发车的列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取发车信息

使用此操作可以从您的某个瑞士公共交通站点信息板（stationboard）获取即将发车的列表。站点信息板是您通过 **Departures from a station** 设置的条目。此操作会返回其站点的下一班车次，如果您设置了 **Stops at** 站点，则只返回匹配这些站点的车次。

例如，您可以在仪表盘上显示超过下三班的发车信息，或者在通知中发送下一班车次。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取发车信息：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Swiss public transport: Fetch departures**。
6. 选择站点信息板作为要获取发车信息的 **Instance**。可选地，为返回的发车数量设置一个 **Limit**。在 **Response variable** 字段中，输入一个名称来存储发车信息，例如 `departures`。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Instance`**（必需）：要获取发车信息的瑞士公共交通站点信息板。
- **`Limit`**（可选）：要获取的发车数量。默认为 3。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `swiss_public_transport.fetch_departures`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: swiss_public_transport.fetch_departures
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    limit: 3
  response_variable: departures
```

</details>

这会为所选站点信息板获取下三班的发车信息。将 `YOUR_CONFIG_ENTRY_ID` 替换为您的站点信息板的 ID。如果您将示例粘贴到可视化编辑器中，也可以在 **Instance** 下选择站点信息板。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要获取发车信息的瑞士公共交通站点信息板。
- **`limit`**（`integer`，可选）：要获取的发车数量，介于 1 到 15 之间。默认为 3。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此操作返回一个 `departures` 列表。每条发车信息包含以下内容：

- `departure`：发车时间。
- `delay`：发车延误时间，单位为分钟。
- `platform`：发车的站台或站点。
- `line`：发车线路名称。
- `destination`：终点站名称。

## 温馨提示

- 当您不设置数量限制时，此操作会返回三班发车信息。
- 此操作仅适用于站点信息板。如需查询两个站点之间的连接，请改用 [Fetch connections](/home-assistant/actions/swiss_public_transport.fetch_connections/)。
- 如果站点信息板设置了 **Stops at** 站点，且该站点非常繁忙，此操作返回的发车数量可能少于限制值。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：出门前发送下一班车次

每天早上以通知的形式获取您所在站点的下五班车次，以便您知道何时出门。

- **Trigger**：Time：在 07:00
- **Action**：Fetch departures
  - **Instance**：您的站点信息板
  - **Limit**：5
  - **Response variable**：`stationboard`
- **Action**：Send a notification message
  - **Target**：My Device（`notify.my_device`）
  - **Message**：一个列出每班车次的时间、线路和目的地的模板。可从 YAML 示例中复制。

<details>
<summary>早上发送下一班出发信息的 YAML 示例</summary>

粘贴示例后，在 **Instance** 下选择您的站点信息板，以替换 `YOUR_CONFIG_ENTRY_ID`。

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send the next departures in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: swiss_public_transport.fetch_departures
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
        limit: 5
      response_variable: stationboard
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% for departure in stationboard.departures %}
          {{ as_timestamp(departure.departure) | timestamp_custom('%H:%M') }}
          {{ departure.line }} to {{ departure.destination }}.
          {% endfor %}
```

</details>

</details>

### 自动化：下班离开时发送下一班车次

当您离开时，立即获取您工作地点附近站点的下一班车次。此示例使用该站点的站点信息板以及一个名为 **Work** 的地理区域（zone）。

- **Trigger**：Person leaves a zone
  - **Target**：您的 person（`person.me`）
  - **Zone**：Work（`zone.work`）
- **Action**：Fetch departures
  - **Instance**：您的站点信息板
  - **Limit**：3
  - **Response variable**：`stationboard`
- **Action**：Send a notification message
  - **Target**：My Device（`notify.my_device`）
  - **Message**：一个列出每班车次的时间、线路和目的地的模板。可从 YAML 示例中复制。

<details>
<summary>下班时发送下一班出发信息的 YAML 示例</summary>

粘贴示例后，在 **Instance** 下选择您的站点信息板，以替换 `YOUR_CONFIG_ENTRY_ID`。

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send the next departures when leaving work"
  triggers:
    - trigger: zone
      entity_id: person.me
      zone: zone.work
      event: leave
  actions:
    - action: swiss_public_transport.fetch_departures
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
        limit: 3
      response_variable: stationboard
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {% for departure in stationboard.departures %}
          {{ as_timestamp(departure.departure) | timestamp_custom('%H:%M') }}
          {{ departure.line }} to {{ departure.destination }}.
          {% endfor %}
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
