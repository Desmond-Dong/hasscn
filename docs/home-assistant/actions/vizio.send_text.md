---
title: 发送文本
action: vizio.send_text
domain: vizio
description: 在 VIZIO SmartCast 设备上当前获得焦点的屏幕字段中输入文本。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 发送文本

**VIZIO SmartCast: 发送文本**动作会在您的 VIZIO SmartCast 设备上当前获得焦点的屏幕字段中输入文本——例如，应用中的搜索框或登录表单。字符使用与官方 SmartCast 应用相同的键盘编码发送，因此它们会像常规按键一样按顺序到达。

仅支持 ASCII 字符。这也是输入数字（例如 PIN 码或频道号）最可靠的方式，因为在 SmartCast 设备上，遥控器的数字键码并不是数字键。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送文本：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **VIZIO SmartCast: Send text**。
6. 选择您设备的媒体播放器实体作为目标，并输入要键入的 **Text**。
7. 选择 **Save**。

此动作以您的 VIZIO SmartCast 设备的媒体播放器实体为目标。

### UI 中的选项

- **`Text`**（必需）：要键入的文本。仅支持 ASCII 字符。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `vizio.send_text`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: vizio.send_text
  target:
    entity_id: media_player.vizio_smartcast
  data:
    text: "stranger things"
```

</details>

这会在电视上打开的搜索字段中键入 "stranger things"。

### YAML 中的选项

- **`text`**（`string`，必需）：要键入的文本。仅支持 ASCII 字符。
