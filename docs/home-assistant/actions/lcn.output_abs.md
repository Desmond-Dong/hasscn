---
title: 输出绝对亮度
action: lcn.output_abs
domain: lcn
description: 以百分比设置输出端口的绝对亮度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lcn.output_rel
  - lcn.output_toggle
  - lcn.pck
search: false
---

# 输出绝对亮度

此动作将 LCN 模块上某个输出端口的亮度设置为固定百分比。可用它直接驱动可调光输出，例如将灯光精确设置为 60%。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置输出端口的绝对亮度：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LCN: Output absolute brightness**。
6. 在 **Device** 字段中选择 LCN 模块或组，选择 **Output** 端口，并设置 **Brightness**。
7. 选择 **Save**。

此动作不支持目标（target）。你需要通过 **Device** 字段选择 LCN 模块或组。

### 界面中的选项

- **`Device`**（必需）：要发送命令到的 LCN 模块或组。
- **`Output`**（必需）：模块的输出端口。以下之一：`output1`、`output2`、`output3`、`output4`。
- **`Brightness`**（必需）：绝对亮度，以百分比表示，范围为 0 到 100。
- **`Transition`**（可选）：过渡（渐变）时间，以秒为单位，范围为 0 到 486。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，请将此动作称为 `lcn.output_abs`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lcn.output_abs
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    output: output1
    brightness: 100
```

</details>

这会将所选模块的输出端口 1 设置为全亮度。

### YAML 中的选项

- **`device_id`**（`string`，必需）：LCN 模块或组的设备 ID。
- **`output`**（`string`，必需）：模块的输出端口。请参阅 [端口](/home-assistant/integrations/lcn/#ports)。
- **`brightness`**（`integer`，必需）：绝对亮度，以百分比表示，范围为 0 到 100。
- **`transition`**（`float`，可选，默认 `0`）：过渡（渐变）时间，以秒为单位，范围为 0 到 486。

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



- [输出相对亮度](/home-assistant/actions/lcn.output_rel/)：以百分比设置输出端口的相对亮度。




- [切换输出端口](/home-assistant/actions/lcn.output_toggle/)：切换输出端口的状态。




- [PCK](/home-assistant/actions/lcn.pck/)：发送任意 PCK 命令。
