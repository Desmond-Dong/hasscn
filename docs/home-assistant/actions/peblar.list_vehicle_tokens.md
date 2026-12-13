---
title: 列出自动充电车辆
action: peblar.list_vehicle_tokens
domain: peblar
response: required
description: 返回在 Peblar 充电桩自动充电列表中配置的车辆。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/peblar/
  - title: Peblar
  - action: peblar.add_vehicle_token
  - action: peblar.delete_vehicle_token
search: false
---

# 列出自动充电车辆

**Peblar: List autocharge vehicles** 动作会检索存储在 Peblar 充电桩自动充电列表中的车辆。该动作以响应数据的形式返回列表，您可以在自动化或脚本中使用它来查看哪些车辆被允许充电。

自动充电（Autocharge）允许车辆自行授权。当车辆插入充电枪时，充电桩会识别车辆自身控制器提供的标识符，因此无需刷卡或使用应用程序。

:::note
自动充电仅在配备了电力线通信（power line communication）硬件的 Peblar 充电桩上可用。
:::

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中检索自动充电列表：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 来新建一个。
3. 在 **Then do** 部分，选择 **Add action**。
4. 在搜索框中搜索并选择 **Peblar: List autocharge vehicles**。
5. 在 **Peblar EV charger** 下，选择要从中检索车辆的 Peblar 充电桩。
6. 选择 **Save**。

### 用户界面中的选项

- **`Peblar EV charger`**（必需）：要为其列出自动充电车辆的 Peblar EV 充电桩。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `peblar.list_vehicle_tokens`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: peblar.list_vehicle_tokens
  data:
    config_entry_id: "01234567890abcdef01234567890abcd"
```

</details>

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要为其列出自动充电车辆的 Peblar 充电桩配置条目的 ID。

### 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

该动作返回一个包含单个 `vehicles` 成员的对象。每辆车都有一个 `evcc_id` 和一个 `alias`：

```yaml
vehicles:
  - evcc_id: "NL-ABC-0123456789-1"
    alias: "The blue one"
  - evcc_id: "NL-ABC-9876543210-2"
    alias: "The other one"
```

## 背景知识

- 只有管理员才能运行此动作。
- 标识符属于特定车辆，因此请像对待其他任何凭据一样对待它。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：发送包含当前自动充电列表的通知

检索已配置的车辆，并以通知的形式向您自己发送摘要。

<details>
<summary>用自动充电列表通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: peblar.list_vehicle_tokens
      data:
        config_entry_id: "01234567890abcdef01234567890abcd"
      response_variable: autocharge_list
    - action: notify.mobile_app_your_phone
      data:
        title: "Peblar autocharge vehicles"
        message: >
          Currently allowed to charge:
          {{ autocharge_list.vehicles | map(attribute='alias') | join(', ') }}
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
