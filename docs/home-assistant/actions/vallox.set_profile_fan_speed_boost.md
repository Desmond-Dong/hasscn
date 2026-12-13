---
title: 设置 Boost 档位风扇转速
action: vallox.set_profile_fan_speed_boost
domain: vallox
description: 设置 Vallox 新风设备上 Boost 档位的风扇转速。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - vallox.set_profile_fan_speed_home
  - vallox.set_profile_fan_speed_away
  - vallox.set_profile
search: false
---

# 设置 Boost 档位风扇转速

使用此动作设置 Vallox 新风设备上 **Boost** 档位的风扇转速。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置 **Boost** 档位的风扇转速：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Vallox: Set profile fan speed boost**。
6. 设置 **风扇转速**。
7. 选择 **保存**。

### 用户界面中的选项

- **`Fan speed`**（必需）：风扇转速，以百分比表示，介于 0 到 100 之间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `vallox.set_profile_fan_speed_boost`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: vallox.set_profile_fan_speed_boost
  data:
    fan_speed: 80
```

</details>

这会将 **Boost** 档位的风扇转速设置为 80%。

### YAML 中的选项

- **`fan_speed`**（`integer`，必需）：风扇转速，以百分比表示，介于 0 到 100 之间。

此动作不支持目标（target）。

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



- [设置居家模式风扇转速](/home-assistant/actions/vallox.set_profile_fan_speed_home/)：设置 Vallox 新风设备上居家（Home）模式的风扇转速。




- [设置离家模式风扇转速](/home-assistant/actions/vallox.set_profile_fan_speed_away/)：设置 Vallox 新风设备的离家（Away）模式风扇转速。




- [在指定时长内激活配置文件](/home-assistant/actions/vallox.set_profile/)：在 Vallox 设备上激活通风配置文件，可选择设置持续时长。
