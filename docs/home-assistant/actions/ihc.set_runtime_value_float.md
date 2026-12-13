---
title: 设置浮点运行值
action: ihc.set_runtime_value_float
domain: ihc
description: 在 IHC 控制器上设置一个浮点运行值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ihc.set_runtime_value_bool
  - ihc.set_runtime_value_int
  - ihc.pulse
search: false
---

# 设置浮点运行值

**IHC Controller: Set runtime value float**（IHC 控制器：设置浮点运行值）动作会在 IHC 控制器的某个资源上设置一个十进制运行值。这使你可以直接通过 ID 写入 IHC 资源，即使该资源并未在 Home Assistant 中作为实体（entity）暴露出来。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置浮点运行值：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IHC Controller: Set runtime value float**。
6. 输入资源的 **IHC ID** 以及要设置的浮点 **Value**。
7. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Controller ID`**（可选）：如果你有多个控制器，这是你的控制器的索引，从 0 开始。
- **`IHC ID`**（必需）：IHC 资源 ID。
- **`Value`**（必需）：要设置的浮点值。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `ihc.set_runtime_value_float`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ihc.set_runtime_value_float
  data:
    ihc_id: 12345
    value: 21.5
```

</details>

这会将 ID 为 `12345` 的资源设置为 `21.5`。

### YAML 中的选项

- **`controller_id`**（`integer`，可选，默认 `0`）：如果你有多个控制器，这是你的控制器的索引， 从 0 开始。
- **`ihc_id`**（`integer`，必需）：IHC 资源 ID。
- **`value`**（`float`，必需）：要设置的浮点值。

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



- [设置运行时布尔值](/home-assistant/actions/ihc.set_runtime_value_bool/)：在 IHC 控制器上设置布尔运行时值。




- [设置运行时整数值](/home-assistant/actions/ihc.set_runtime_value_int/)：在 IHC 控制器上设置整数运行时值。




- [脉冲](/home-assistant/actions/ihc.pulse/)：在 IHC 控制器上对一个输入发送脉冲。
