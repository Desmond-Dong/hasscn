---
title: 创建系统性能分析
action: profiler.start
domain: profiler
description: 在设定的秒数内启动性能分析器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - profiler.memory
  - profiler.start_log_objects
  - profiler.dump_log_objects
search: false
---

# 创建系统性能分析

使用此动作可在指定的秒数内启动性能分析器（profiler）。它会收集一组统计数据，显示 Home Assistant 的每个部分各占用多少时间，从而帮助您排查性能问题或行为异常的集成（integration）。

此动作需要管理员账户。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动性能分析器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Profiler: Create system profile**。
6. 可选：设置运行性能分析的 **Seconds** 数量。
7. 选择 **Save**。

### 界面中的选项

- **`Seconds`**（可选）：运行性能分析的秒数。默认为 60。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `profiler.start`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: profiler.start
  data:
    seconds: 120
```

</details>

这会运行性能分析器 120 秒。

### YAML 中的选项

- **`seconds`**（`float`，可选）：运行性能分析的秒数。默认为 60。

此动作不支持目标（target）。

## 了解更多

性能分析完成后，性能分析器会在您的配置目录中生成一个 Python `cprof` 文件和一个 `callgrind.out` 文件。这些文件的确切路径会显示在通知中，方便您查找并复制它们。

要查看 `cprof` 文件，请使用：

- [SnakeViz](https://jiffyclub.github.io/snakeviz/)
- [Gprof2dot](https://github.com/jrfonseca/gprof2dot)

要查看 `callgrind.out` 文件，请使用：

- [KCachegrind 或 QCachegrind](https://kcachegrind.github.io/)
- [Gprof2dot](https://github.com/jrfonseca/gprof2dot)

gprof2dot 工具会生成 [DOT](https://www.graphviz.org/doc/info/lang.html) 文件，您可以使用 [Graphviz](https://www.graphviz.org/) 中的 `dot` 工具将其转换为图片，或使用 [xdot](https://github.com/jrfonseca/xdot.py) 直接查看。`-e` 和 `-n` 参数用于设置将函数包含在输出文件中所需的最低百分比。
例如：

- 要生成 DOT 文件：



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



- [创建内存分析](/home-assistant/actions/profiler.memory/)：在设定的秒数内启动内存分析器。




- [开始记录对象](/home-assistant/actions/profiler.start_log_objects/)：开始记录内存中对象的增长情况。




- [转储日志对象](/home-assistant/actions/profiler.dump_log_objects/)：将内存中给定类型的对象的表示形式记录到日志中。
