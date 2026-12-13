---
title: 启动空调
action: renault.ac_start
domain: renault
description: 启动 Renault 车辆的空调。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - renault.ac_cancel
  - renault.ac_set_schedules
search: false
---

# 启动空调

使用此动作启动 Renault 车辆的空调，例如在出发前预热或预冷车厢。您可以立即启动，也可以安排在稍后的时间启动。

空调控制可能需要有效的订阅，例如 *Pack EV Remote Control*，且并非所有车辆都支持。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动空调：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索动作 **Renault: Start A/C** 并选择它。
6. 在 **Vehicle** 字段中选择车辆，并输入 **Temperature**。可选地，设置 **When** 来安排启动时间。
7. 选择 **Save**。

### 界面中的选项

- **`Vehicle`**：要向其发送命令的 Renault 车辆。
- **`Temperature`**：目标空调温度，单位为摄氏度。介于 15 到 25 之间。
- **`When`**（可选）：空调启动的时间。默认为现在。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `renault.ac_start`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: renault.ac_start
  data:
    vehicle: abcde1234567890abcde1234567890ab
    temperature: 21
```

</details>

### YAML 中的选项

- **`vehicle`**（`string`，必需）：要向其发送命令的 Renault 车辆的 ID。
- **`temperature`**（`float`，必需）：目标空调温度，单位为摄氏度。介于 15 到 25 之间。
- **`when`**（`datetime`，可选）：空调启动的时间。默认为现在。

此动作不支持目标。请通过 **Vehicle** 字段选择车辆。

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



- [取消空调](/home-assistant/actions/renault.ac_cancel/)：取消 Renault 车辆的空调。




- [更新空调时间表](/home-assistant/actions/renault.ac_set_schedules/)：更新 Renault 车辆的空调时间表。
