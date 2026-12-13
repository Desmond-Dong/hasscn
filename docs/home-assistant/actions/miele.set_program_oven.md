---
title: 在烤箱上设置程序
action: miele.set_program_oven
domain: miele
description: 在 Miele 烤箱上设置并启动一个程序。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - miele.set_program
  - miele.get_programs
search: false
---

# 在烤箱上设置程序

使用此动作在 Miele 烤箱上设置并启动一个程序，可选设置目标温度和持续时间。

烤箱必须处于可接受新程序的状态。大多数烤箱必须已开机，并且许多设备需要先设置为移动启动或远程控制模式。如果烤箱不接受该程序，将显示错误。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置烤箱程序：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索动作 **Miele: Set program on oven** 并选择它。
6. 在 **Device** 字段中选择烤箱，并输入 **Program ID**。可选设置 **Temperature** 和 **Duration**。
7. 选择 **Save**。

### 用户界面中的选项

- **`Device`**：要设置程序的 Miele 烤箱。
- **`Program ID`**：要设置的程序的 ID。要查找该 ID，请使用 [Get programs](/home-assistant/actions/miele.get_programs/) 动作，或在程序运行时获取诊断下载并读取 `state.programId.value_raw` 的值。
- **`Temperature`**（可选）：烤箱程序的目标温度，单位为摄氏度。
- **`Duration`**（可选）：烤箱程序的持续时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `miele.set_program_oven`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: miele.set_program_oven
  data:
    device_id: abcde1234567890abcde1234567890ab
    program_id: 1
    temperature: 180
    duration: "01:15:00"
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要设置程序的 Miele 烤箱的 ID。
- **`program_id`**（`integer`，必需）：要设置的程序的 ID。要查找该 ID，请使用 `miele.get_programs` 动作，或在程序运行时获取诊断下载并读取 `state.programId.value_raw` 的值。
- **`temperature`**（`integer`，可选）：烤箱程序的目标温度，单位为摄氏度。介于 30 到 300 之间。
- **`duration`**（`string`，可选）：烤箱程序的持续时间，格式为 `HH:MM:SS`。介于 1 分钟到 12 小时之间。

此动作不支持目标。请通过 **Device** 字段选择烤箱。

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



- [设置程序](/home-assistant/actions/miele.set_program/)：在 Miele 电器上设置并启动程序。




- [获取程序](/home-assistant/actions/miele.get_programs/)：返回 Miele 设备可用的程序。
