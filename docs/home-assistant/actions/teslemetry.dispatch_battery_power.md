---
title: 调度电池功率
action: teslemetry.dispatch_battery_power
domain: teslemetry
description: 以设定的功率在设定的时间内对 Powerwall 进行充电或放电。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.resume_battery_operation
  - teslemetry.time_of_use
search: false
---

# 调度电池功率

**Teslemetry: Dispatch battery power**（调度电池功率）动作以设定的功率在设定的时间内对 Tesla 能源站点的 Powerwall 进行充电或放电。如果该能源站点已[配对为本地控制](/home-assistant/integrations/teslemetry/#local-powerwall-control)，则会首先通过本地网络直接发送到您的 Powerwall，当无法连接到您的 Powerwall 时再通过 Teslemetry 发送。否则，将通过 Teslemetry 发送。

您可以用它来在一段时间内直接控制电池，例如在需求响应事件期间向电网放电，或在电价为负时从电网充电。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中调度电池功率：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Dispatch battery power**。
6. 选择要控制的 **Energy site**。
7. 输入以瓦为单位的 **Power**。正值放电，负值充电。
8. 输入以秒为单位的 **Duration**。
9. 选择 **Save**。

### 用户界面中的选项

- **`Energy site`**：要控制的能源站点。
- **`Power`**：要保持的电池功率，单位为瓦。正值放电，负值充电。
- **`Duration`**：保持该功率的时长，单位为秒。结束后，Powerwall 会自行恢复正常运行。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `teslemetry.dispatch_battery_power`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: teslemetry.dispatch_battery_power
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    power: -5000
    duration: 1800
```

</details>

这会以 5 kW 的功率为电池充电 30 分钟，然后 Powerwall 会恢复正常运行。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要控制的能源站点的 ID。
- **`power`**（`integer`，必需）：要保持的电池功率，单位为瓦。正值放电，负值充电。
- **`duration`**（`integer`，必需）：保持该功率的时长，单位为秒（1 到 86400）。结束后，Powerwall 会自行恢复正常运行。

## 了解更多

- 新的调用会替换上一次调用的功率和时长。
- 要在时长结束前结束调度，请使用 [Resume battery operation](/home-assistant/actions/teslemetry.resume_battery_operation/) 动作。
- 您的 Powerwall 仍会应用其自身的备用储备和电网限制，因此电池实际达到的功率可能低于请求的功率。
- 该动作需要支持电池调度的 Powerwall 固件。在较旧的固件上，该动作会失败并显示相应错误。
- 如果您的 Powerwall 在本地网络上拒绝了请求，Home Assistant 会显示该错误，并且不会再次通过 Teslemetry 发送请求。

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



- [恢复电池运行](/home-assistant/actions/teslemetry.resume_battery_operation/)：提前结束电池电力调度，并让 Powerwall 恢复正常运行。




- [分时设置](/home-assistant/actions/teslemetry.time_of_use/)：更新 Tesla 能源站点的分时设置。
