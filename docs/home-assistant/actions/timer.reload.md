---
title: 重新加载计时器
action: timer.reload
domain: timer
description: 从 YAML 配置中重新加载计时器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - timer.start
  - timer.pause
  - timer.cancel
  - timer.finish
  - timer.change
search: false
---

# 重新加载计时器

使用此操作从 YAML 配置中重新加载您的计时器。当您修改了以 YAML 定义的计时器，并希望 Home Assistant 在不重启的情况下应用这些更改时，此操作非常方便。

只有拥有管理员权限的用户才能运行此操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重新加载计时器：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从操作列表中，搜索并选择 **Timer: Reload timers**。
6. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `timer.reload`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: timer.reload
```

</details>

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- **Timer: Reload timers** 操作仅适用于在 YAML 中配置的计时器。从界面创建的计时器存储在 Home Assistant 中，因此重新加载不会添加、更新或删除它们。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
















## 相关动作

探索相关动作：



- [启动计时器](/home-assistant/actions/timer.start/)：启动一个计时器，或以新的时长重新启动它。




- [暂停计时器](/home-assistant/actions/timer.pause/)：暂停正在运行的计时器，并保留剩余时间。




- [取消计时器](/home-assistant/actions/timer.cancel/)：取消正在运行或已暂停的计时器，且不触发完成事件。




- [完成计时器](/home-assistant/actions/timer.finish/)：提前结束正在运行或已暂停的计时器。




- [更改计时器](/home-assistant/actions/timer.change/)：在正在运行的计时器上增加或减少时间。
