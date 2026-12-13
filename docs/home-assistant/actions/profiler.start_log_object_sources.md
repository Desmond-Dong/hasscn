---
title: 开始记录对象来源
action: profiler.start_log_object_sources
domain: profiler
description: 开始记录内存中对象的增长情况，并尝试找到它们的来源。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - profiler.stop_log_object_sources
  - profiler.start_log_objects
  - profiler.dump_log_objects
search: false
---

# 开始记录对象来源

使用此动作开始记录内存中对象的增长情况，并尝试找到新对象的来源。它的主要用途是查找内存泄漏。

此动作类似于[开始记录对象](/home-assistant/actions/profiler.start_log_objects/)。**Profiler: Start logging object sources** 的 CPU 占用要高得多，因为它每次记录时都会尝试定位每个新对象的来源，最多检查 **Max objects** 数量的对象。

此动作需要管理员账户。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中开始记录对象来源：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Start logging object sources**。
6. 可选地，设置 **Scan interval** 和 **Max objects**。
7. 选择 **Save**。

### UI 中的选项

- **`Scan interval`**（可选）：记录对象的频率，单位为秒。默认为 30。
- **`Max objects`**（可选）：要检查来源信息的新对象数量。默认为 5。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `profiler.start_log_object_sources`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: profiler.start_log_object_sources
  data:
    scan_interval: 60
    max_objects: 10
```

</details>

这会每 60 秒记录一次内存中对象的增长情况，并检查最多 10 个新对象的来源。

### YAML 中的选项

- **`scan_interval`**（`float`，可选）：记录对象的频率，单位为秒。默认为 30。
- **`max_objects`**（`integer`，可选）：要检查来源信息的新对象数量，取值范围为 1 到 1024。默认为 5。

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



- [停止记录对象来源](/home-assistant/actions/profiler.stop_log_object_sources/)：停止记录内存中带有来源的对象的增长。




- [开始记录对象](/home-assistant/actions/profiler.start_log_objects/)：开始记录内存中对象的增长情况。




- [转储日志对象](/home-assistant/actions/profiler.dump_log_objects/)：将内存中给定类型的对象的表示形式记录到日志中。
