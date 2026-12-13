---
title: 发送按键
action: lcn.send_keys
domain: lcn
description: 发送按键，以执行绑定的命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lcn.lock_keys
  - lcn.pck
search: false
---

# 发送按键

此动作向 LCN 模块发送一个或多个按键，模块将运行绑定到这些按键的命令。您需要以按键标识符字符串的形式提供按键，例如 `a1a5d8`。

您可以立即发送按键，也可以延迟发送。若要延迟发送，请设置 **时间** 和 **时间单位**，并使用 `hit` 按键状态。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送按键：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: Send keys**。
6. 在 **设备** 字段中选择 LCN 模块或组，并输入要发送的 **按键**。
7. 选择 **保存**。

此动作不支持目标。您需要通过 **设备** 字段选择 LCN 模块或组。

### UI 中的选项

- **`Device`**（必需）：要将命令发送到的 LCN 模块或组。
- **`Keys`**（必需）：要发送的按键，以按键标识符字符串的形式提供，例如 `a1a5d8`。
- **`State`**（可选）：发送时的按键状态。可选值：`hit`、`make`、`break`、`dontsend`。默认为 `hit`。延迟发送时仅允许 `hit`。
- **`Time`**（可选）：发送延迟。设置后，按键将被延迟发送。
- **`Time unit`**（可选）：发送延迟的时间单位。默认为秒。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `lcn.send_keys`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lcn.send_keys
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    keys: a1a5d8
    state: hit
```

</details>

这会立即将按键 `a1`、`a5` 和 `d8` 发送到所选模块。

若要在五秒后发送相同的按键：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lcn.send_keys
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    keys: a1a5d8
    time: 5
    time_unit: s
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：LCN 模块或组的设备 ID。
- **`keys`**（`string`，必需）：要发送的按键，以按键标识符字符串的形式提供，例如 `a1a5d8`。 参见 [按键](/home-assistant/integrations/lcn/#keys)。
- **`state`**（`string`，可选，默认 `hit`）：发送时的按键状态。参见 [状态](/home-assistant/integrations/lcn/#states)。如果 未提供，则假定为 `hit`。延迟发送时仅允许 `hit`。
- **`time`**（`integer`，可选，默认 `0`）：发送延迟。设置后，按键将被延迟发送。如果未提供，则 假定为 0。
- **`time_unit`**（`string`，可选，默认 `s`）：发送延迟的时间单位。参见 [变量与单位](/home-assistant/integrations/lcn/#variables-and-units)。如果未 提供，则假定为秒。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [锁定按键](/home-assistant/actions/lcn.lock_keys/)：设置按键锁定状态。




- [PCK](/home-assistant/actions/lcn.pck/)：发送任意 PCK 命令。
