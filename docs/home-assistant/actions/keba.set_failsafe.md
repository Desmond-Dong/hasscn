---
title: 设置失效保护
action: keba.set_failsafe
domain: keba
description: 配置 Keba 充电桩的失效保护模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - keba.set_current
search: false
---

# 设置失效保护

使用此动作配置 Keba 充电桩的失效保护（failsafe）模式。失效保护模式在 Home Assistant 停止发送更新时保护充电过程。启用后，充电桩会在超时后回退到定义的电流，从而在没有监控的情况下安全地继续充电。

如果启用失效保护模式，请确保在配置的超时时间内定期调用[设置电流](/home-assistant/actions/keba.set_current/)。否则，充电桩将应用回退电流。

:::caution
使用此动作会改变充电桩的状态。请谨慎使用。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中配置失效保护模式：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Keba Charging Station: Set failsafe**。
6. 输入 **Failsafe timeout**、**Failsafe fallback** 和 **Failsafe persist** 的值。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Failsafe timeout`**（必需）：超时时间（秒），如果在此时间内没有设置新电流，则应用回退电流。允许的值介于 1 秒和 3600 秒之间。值为 0 时禁用失效保护模式。
- **`Failsafe fallback`**（必需）：达到超时后应用的回退电流（安培）。允许的值介于 6 A 和 63 A 之间。值为 0 时停止正在进行的充电过程。
- **`Failsafe persist`**（必需）：是否将失效保护配置保存到充电桩。使用 0 使其保留到充电桩下次重启，或使用 1 将其永久存储。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `keba.set_failsafe`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: keba.set_failsafe
  data:
    failsafe_timeout: 30
    failsafe_fallback: 6
    failsafe_persist: 0
```

</details>

### YAML 中的选项

- **`failsafe_timeout`**（`integer`，必需）：超时时间（秒），如果在此时间内没有设置新电流，则应用回退电流。 允许的值介于 1 秒和 3600 秒之间。值为 0 时禁用失效保护模式。
- **`failsafe_fallback`**（`float`，必需）：达到超时后应用的回退电流（安培）。允许的值介于 6 A 和 63 A 之间。 值为 0 时停止正在进行的充电过程。
- **`failsafe_persist`**（`integer`，必需）：是否将失效保护配置保存到充电桩。使用 0 使其保留到充电桩下次重启， 或使用 1 将其永久存储。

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



- [设置电流](/home-assistant/actions/keba.set_current/)：设置 Keba 充电桩的最大充电电流。
