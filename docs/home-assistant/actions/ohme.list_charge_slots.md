---
title: 列出充电时段
action: ohme.list_charge_slots
domain: ohme
response: required
description: 返回充电时段列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ohme.set_price_cap
search: false
---

# 列出充电时段

**Ohme: 列出充电时段**动作会从 Ohme 为您的充电桩生成的充电计划中获取充电时段。只有在充电进行中时才会返回充电时段。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中列出充电时段：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Ohme: List charge slots**。
6. 选择要使用的 **Ohme account**。
7. 在 **Response variable** 字段中，输入一个名称来存储结果，例如 `charge_slots`。
8. 选择 **Save**。

此动作不支持目标。您需要通过 **Ohme account** 字段来选择账户。

### UI 中的选项

- **`Ohme account`**（必需）：要返回其充电时段的 Ohme 账户。
- **`Response variable`**（可选）：用于存储结果的变量名称。如果未提供，结果将不会被存储。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `ohme.list_charge_slots`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ohme.list_charge_slots
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
  response_variable: charge_slots
```

</details>

这会获取该账户当前的充电时段。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要返回其充电时段的 Ohme 账户。
- **`response_variable`**（`string`，可选）：用于存储结果的变量名称。 如果未提供，结果将不会被存储。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `slots` 列表。每个充电时段包含以下字段：

- `start`：时段的开始日期和时间。
- `end`：时段的结束日期和时间。
- `power`：时段内的平均功率，单位为瓦。
- `energy`：时段内输送的电能，单位为瓦时。

响应的简化示例如下：

```yaml
slots:
  - start: "2024-11-10T00:00:00"
    end: "2024-11-10T01:00:00"
    power: 7000
    energy: 7000
  - start: "2024-11-10T02:00:00"
    end: "2024-11-10T03:00:00"
    power: 7000
    energy: 7000
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：汽车插入充电时记录今晚的充电时段

只有在充电进行中时才会返回充电时段。此自动化会在汽车插入充电的那一刻触发，获取计划的充电时段，并将其作为通知发送。通过此自动化，您无需打开应用即可确认充电桩已在最便宜、碳排放最低的时间窗口安排了充电。

- **触发器**：状态改变（传感器 `sensor.ohme_home_pro_status` 从 `unplugged` 变化）
- **动作**：Ohme: List charge slots
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>发送含汽车充电时段的通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify with tonight's charge slots when car plugs in"
  triggers:
    - trigger: state
      entity_id: sensor.ohme_home_pro_status
      from: unplugged
  actions:
    - action: ohme.list_charge_slots
      data:
        config_entry: your_config_entry_id
      response_variable: slots
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Ohme charge slots tonight"
        message: "{{ slots }}"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [设置价格上限](/home-assistant/actions/ohme.set_price_cap/)：当电价超过设定的阈值时，阻止充电。
