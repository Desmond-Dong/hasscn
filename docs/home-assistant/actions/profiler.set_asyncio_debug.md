---
title: 设置 asyncio 调试
action: profiler.set_asyncio_debug
domain: profiler
description: 启用或禁用 asyncio 调试模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - profiler.log_current_tasks
  - profiler.log_event_loop_scheduled
  - profiler.log_thread_frames
search: false
---

# 设置 asyncio 调试

使用此动作来启用或禁用 asyncio 调试模式。启用后，`asyncio` 将在[调试模式](https://docs.python.org/3/library/asyncio-dev.html#debug-mode)下运行。这可以帮助你找出阻塞事件循环的集成（integration）。

此动作需要管理员账户。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置 asyncio 调试模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Profiler: Set asyncio debug**。
6. 打开或关闭 **已启用**。
7. 选择 **保存**。

### 用户界面中的选项

- **`Enabled`**（可选）：打开以启用 asyncio 调试模式，关闭以禁用它。默认为打开。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `profiler.set_asyncio_debug`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: profiler.set_asyncio_debug
  data:
    enabled: true
```

</details>

这将启用 asyncio 调试模式。

### YAML 中的选项

- **`enabled`**（`boolean`，可选，默认 `true`）：设置为 true 以启用 asyncio 调试模式，设置为 false 以禁用它。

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



- [记录当前 asyncio 任务](/home-assistant/actions/profiler.log_current_tasks/)：记录所有当前正在运行的任务。




- [记录事件循环调度](/home-assistant/actions/profiler.log_event_loop_scheduled/)：记录事件循环中调度的内容。




- [记录线程帧](/home-assistant/actions/profiler.log_thread_frames/)：记录每个正在运行的线程的当前帧。
