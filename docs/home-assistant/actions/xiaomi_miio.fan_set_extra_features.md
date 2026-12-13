---
title: 风扇设置额外功能
action: xiaomi_miio.fan_set_extra_features
domain: xiaomi_miio
description: 设置一个存储寄存器，以解锁米家应用中的额外功能。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - xiaomi_miio.fan_reset_filter
search: false
---

# 风扇设置额外功能

**Xiaomi Home: 风扇设置额外功能**动作会在小米空气净化器上写入一个存储寄存器，该寄存器用于声明额外功能。米家应用会读取此值。将其设置为 `1` 可以在应用中解锁一项名为涡轮模式的功能。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置额外功能：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Xiaomi Home: 风扇设置额外功能**。
6. 输入**功能**值。
7. 选择**保存**。

此动作不支持目标。在用户界面中，请使用**实体 ID** 字段来选择要对哪台小米空气净化器执行操作。如果留空，该动作将应用于所有设备。

### 用户界面中的选项

- **`Entity ID`**：要对其执行操作的小米空气净化器。如果留空，则会影响所有设备。
- **`Features`**（必需）：要写入的功能值。已知值为 0（默认）和 1（涡轮模式）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `xiaomi_miio.fan_set_extra_features`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: xiaomi_miio.fan_set_extra_features
  data:
    entity_id: fan.air_purifier
    features: 1
```

</details>

这会在米家应用中为 `fan.air_purifier` 解锁涡轮模式。

### YAML 中的选项

- **`entity_id`**（`[string, list]`，可选）：要对其执行操作的小米空气净化器。如果省略此项，则会影响所有设备。
- **`features`**（`integer`，必需）：要写入的功能值。已知值为 0（默认）和 1（涡轮模式）。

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



- [风扇重置滤芯](/home-assistant/actions/xiaomi_miio.fan_reset_filter/)：重置小米空气净化器的滤芯寿命和使用时长。
