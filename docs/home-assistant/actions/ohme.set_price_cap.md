---
title: 设置价格上限
action: ohme.set_price_cap
domain: ohme
description: 当电价超过设定的阈值时，阻止充电。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ohme.list_charge_slots
search: false
---

# 设置价格上限

**Ohme: Set price cap** 动作会设置一个价格阈值，当电价超过该阈值时，您的 Ohme 充电桩将停止充电。您可以通过**价格上限**开关实体来开启或关闭价格上限功能。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置价格上限：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Ohme: Set price cap**。
6. 选择 **Ohme 账户**并输入**价格上限**。
7. 选择**保存**。

此动作不支持目标。您需要通过 **Ohme 账户**字段来选择账户。

### 用户界面中的选项

- **`Ohme account`**（必需）：要应用价格上限的 Ohme 账户。
- **`Price cap`**（必需）：以您当地货币的 1/100 为单位的阈值。例如，5 表示您当地货币的 0.05。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `ohme.set_price_cap`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ohme.set_price_cap
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
    price_cap: 15
```

</details>

这会将价格上限设置为您当地货币的 0.15。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要应用价格上限的 Ohme 账户。
- **`price_cap`**（`integer`，必需）：以您当地货币的 1/100 为单位的阈值。例如，5 表示您当地货币的 0.05。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每天早上设置价格上限

此自动化每天早上将价格上限设置为 20 便士/千瓦时（即 1/100 单位下的 2000），这样充电桩在白天就不会以高于该阈值的电网电价充电。

- **触发器**：时间：07:00
- **动作**：Ohme: Set price cap（设为 2000，即 20 便士/千瓦时）

<details>
<summary>07:00 设置每日价格上限的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Set daily price cap at 07:00"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: ohme.set_price_cap
      data:
        config_entry: your_config_entry_id
        price_cap: 2000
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



- [列出充电时段](/home-assistant/actions/ohme.list_charge_slots/)：返回充电时段列表。
