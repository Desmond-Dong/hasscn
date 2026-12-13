---
title: 暂停浇水
action: rachio.pause_watering
domain: rachio
description: 暂停当前正在运行的分区或计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - rachio.resume_watering
  - rachio.stop_watering
  - rachio.start_watering
search: false
---

# 暂停浇水

使用此动作暂停当前正在运行的分区或计划。如果账户中只有 Generation 1 控制器，则此动作不可用，因为那些控制器不支持暂停或恢复。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中暂停浇水：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Rachio: Pause watering**。
6. 可选：输入要暂停的 **Devices** 和 **Duration**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Devices`**（可选）：要暂停的控制器的名称。留空时默认为账户中的所有控制器。
- **`Duration`**（可选）：暂停时长，以分钟为单位。必须在 1 到 60 之间。默认为 60 分钟。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `rachio.pause_watering`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: rachio.pause_watering
  data:
    devices: "Main House"
    duration: 30
```

</details>

这会将 Main House 控制器暂停 30 分钟。

### YAML 中的选项

- **`devices`**（`string`，可选）：要暂停的控制器的名称。留空时默认为账户中的所有控制器。
- **`duration`**（`integer`，可选，默认 `60`）：暂停时长，以分钟为单位。必须在 1 到 60 之间。默认为 60 分钟。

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



- [恢复浇水](/home-assistant/actions/rachio.resume_watering/)：恢复任何已暂停的区域运行或计划。




- [停止浇水](/home-assistant/actions/rachio.stop_watering/)：停止任何正在运行的分区或计划。




- [开始浇水](/home-assistant/actions/rachio.start_watering/)：启动单个区域、一个日程，或任意数量的智能软管定时器阀门。
