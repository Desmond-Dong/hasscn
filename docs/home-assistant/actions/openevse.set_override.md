---
title: 设置手动覆盖
action: openevse.set_override
domain: openevse
description: 设置或更新充电桩上的手动覆盖。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置手动覆盖

使用此动作在您的 OpenEVSE 充电桩上设置或更新手动覆盖。您可以指定充电应处于激活还是禁用状态，调整目标充电电流和最大充电电流，为覆盖会话设置能量或时间限制，并选择是否在达到限制或车辆断开连接时自动清除覆盖。

此动作需要 OpenEVSE Wi-Fi 固件版本 4.0.1 或更高版本。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置手动覆盖：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要管理的 OpenEVSE 设备或实体（entity）。
6. 从该目标显示的动作中，选择 **设置手动覆盖**。
7. 填写您希望应用的可选覆盖设置。
8. 选择 **保存**。

### UI 中的选项

- **`State`**（可选）：覆盖充电状态（`active` 或 `disabled`）。
- **`Charge current`**（可选）：目标充电电流，单位为安培（6–80 A）。
- **`Maximum current`**（可选）：允许的最大充电电流，单位为安培（6–80 A）。
- **`Energy limit`**（可选）：覆盖会话的能量限制，单位为瓦时。
- **`Time limit`**（可选）：覆盖会话的时间限制时长。
- **`Auto release`**（可选）：当会话完成或达到限制时自动清除覆盖。如果省略，则保留充电桩上的现有值。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `openevse.set_override`。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: openevse.set_override
  target:
    entity_id: switch.openevse_manual_override
  data:
    state: active
    charge_current: 32
    auto_release: true
```

</details>

### YAML 中的选项

- **`state`**（`string`，可选）：覆盖充电状态（`active` 或 `disabled`）。
- **`charge_current`**（`integer`，可选）：目标充电电流，单位为安培（6–80 A）。
- **`max_current`**（`integer`，可选）：允许的最大充电电流，单位为安培（6–80 A）。
- **`energy_limit`**（`integer`，可选）：覆盖会话的能量限制，单位为瓦时。
- **`time_limit`**（`map`，可选）：覆盖会话的时间限制时长，以映射（mapping）形式指定，例如 `{hours: 1, minutes: 30}`。
- **`auto_release`**（`boolean`，可选，默认 `充电桩上的现有值`）：当会话完成或达到限制时自动清除覆盖。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

以 OpenEVSE 设备或其某个实体（entity）为目标，例如 `switch.openevse_manual_override`。即使多个所选实体属于同一充电桩，该动作也只对每个目标充电桩应用一次。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
