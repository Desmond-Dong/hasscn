---
title: 更新 PIN 码
action: nintendo_parental_controls.update_pin_code
domain: nintendo_parental_controls
description: 更新 Nintendo Switch 的 PIN 码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 更新 PIN 码

**Nintendo Switch 家长控制：更新 PIN 码**动作会更改 Nintendo Switch 的家长控制覆盖 PIN 码。

当您希望自动化（automation）或脚本（script）在特定时间或在 Home Assistant 中发生其他事情之后更改 PIN 码时，此动作非常有用。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、实体（entity）或标签。相反，您需要通过 **设备** 选项选择要更新的 Nintendo Switch。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更新 PIN 码：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch 家长控制：更新 PIN 码**。
6. 选择 **设备**，然后输入新的 **PIN**。
7. 选择 **保存**。

### UI 中的选项

- **`Device`**（必需）：要更新的 Nintendo Switch。
- **`PIN`**（必需）：新的 PIN 码。输入一个 4 到 8 位、介于 0000 和 99999999 之间的 PIN。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `nintendo_parental_controls.update_pin_code`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: nintendo_parental_controls.update_pin_code
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
    pin: "1234"
```

</details>

这会将所选 Nintendo Switch 的家长控制覆盖 PIN 码更改为 `1234`。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要更新的 Nintendo Switch 设备的 ID。
- **`pin`**（`string`，必需）：新的 PIN 码。输入一个 4 到 8 位、介于 0000 和 99999999 之间的 PIN。

## 了解更多

- **设备** 选项必须是来自 Nintendo Switch Parental Controls 集成（integration）的 Nintendo Switch 设备。
- PIN 码只能包含数字，长度为 4 到 8 位。
- 更改 PIN 码时，Nintendo 会自动向您发送一封电子邮件。Home Assistant 无法禁用此邮件。该邮件不包含 PIN 码。
- 在 Nintendo Switch 上输入此 PIN 码将绕过所有家长控制限制。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：通过开关辅助元素更改 PIN 码

当用户创建的开关型 辅助元素 打开时，此自动化会更改 PIN 码。使用此示例之前，请先单独创建此辅助元素。

- **触发器**：状态改变
  - **目标**：Change switch pin（input boolean）
  - **到**：On
- **动作**：Nintendo Switch 家长控制：更新 PIN 码
  - **设备**：要更新的 Nintendo Switch
  - **PIN**：`5678`

<details>
<summary>通过开关辅助元素更改 PIN 码的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Change Nintendo Switch PIN from helper"
  triggers:
    - trigger: state
      entity_id: input_boolean.change_switch_pin
      to: "on"
  actions:
    - action: nintendo_parental_controls.update_pin_code
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        pin: "5678"
```

</details>

</details>

### 自动化：每晚恢复常用 PIN 码

此自动化会在每天晚上 9:00 恢复常用 PIN 码。

- **触发器**：时间
  - **在时间**：`9:00:00` PM
- **动作**：Nintendo Switch 家长控制：更新 PIN 码
  - **设备**：要更新的 Nintendo Switch
  - **PIN**：`1234`

<details>
<summary>每晚恢复常用 PIN 码的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Restore Nintendo Switch PIN in the evening"
  triggers:
    - trigger: time
      at: "21:00:00"
  actions:
    - action: nintendo_parental_controls.update_pin_code
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        pin: "1234"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
