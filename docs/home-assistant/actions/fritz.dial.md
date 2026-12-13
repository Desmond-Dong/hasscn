---
title: 拨打电话号码
action: fritz.dial
domain: fritz
description: 让 FRITZ!Box 拨打一个电话号码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - fritz.set_guest_wifi_password
search: false
---

# 拨打电话号码

使用此动作让您的 FRITZ!Box 拨打一个电话号码。当您希望连接的电话作为通知响起时，这非常实用，例如在前门检测到移动时让家里的电话响铃。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中拨打电话号码：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在动作列表中，搜索并选择 **FRITZ!Box Tools: Dial a phone number**。
6. 选择用于拨号的 **FRITZ!Box device**，并设置 **Phone number** 和 **Maximum ring duration**。
7. 选择 **Save**。

### 界面中的选项

- **`FRITZ!Box device`**：用于拨号的 FRITZ!Box。
- **`Phone number`**：要拨打的电话号码。
- **`Maximum ring duration`**：拨号后响铃的最大秒数。实际响铃时间可能会更短，取决于被呼叫电话的设置。默认为 15 秒。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `fritz.dial`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: fritz.dial
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    number: "**9"
    max_ring_seconds: 15
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：用于拨号的 FRITZ!Box。
- **`number`**（`string`，必需）：要拨打的电话号码。
- **`max_ring_seconds`**（`integer`，必需）：拨号后响铃的最大秒数。实际响铃时间可能会更短，取决于被呼叫电话的设置。默认为 15 秒。

## 了解更多

- 拨打 `**9` 会让连接到 FRITZ!Box 的所有内部电话响铃，可用作门铃或警报信号。
- 最大响铃时长可在 1 到 300 秒之间。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [设置访客 Wi-Fi 密码](/home-assistant/actions/fritz.set_guest_wifi_password/)：为 FRITZ!Box 上的访客 Wi-Fi 设置新密码。
