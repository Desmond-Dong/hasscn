---
title: 获取玩家使用报告
action: nintendo_parental_controls.player_usage_report
domain: nintendo_parental_controls
description: 获取设备上某位玩家当天的应用程序使用详情。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - nintendo_parental_controls.device_usage_report
  - nintendo_parental_controls.player_usage_report
search: false
---

# 获取玩家使用报告

**Nintendo Switch 家长控制：获取玩家使用报告**动作会检索某位玩家当天在指定的 Nintendo Switch 设备上使用了哪些 Nintendo 应用程序，以及使用了多长时间。

此动作会返回包含该玩家应用程序使用情况的响应数据。要一次性获取设备上所有玩家的使用情况，请使用[获取设备使用报告](/home-assistant/actions/nintendo_parental_controls.device_usage_report/)。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。而是通过**设备**选项选择 Nintendo Switch，并通过**玩家**选项选择玩家。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中检索玩家使用报告：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch 家长控制：获取玩家使用报告**。
6. 选择**设备**。
7. 在**玩家**下，选择该玩家的屏幕使用时间传感器，例如 **Alex used screen time**。
8. 在**响应变量**字段中，输入一个名称来存储结果，例如 `player_report`。
9. 选择**保存**。

### 用户界面中的选项

- **`Device`**：要获取玩家使用详情的设备 ID。
- **`Player`**：要获取使用情况的玩家实体。这是该玩家在此设备上的屏幕使用时间传感器。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `nintendo_parental_controls.player_usage_report`。由于此动作会返回数据，因此需要提供 `response_variable` 来捕获输出：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: nintendo_parental_controls.player_usage_report
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
    entity_id: sensor.example_player_used_screen_time
  response_variable: player_report
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要获取玩家使用详情的设备 ID。
- **`entity_id`**（`string`，必需）：要获取使用情况的玩家实体。这是该玩家在此设备上的屏幕使用时间传感器。任何其他实体或其他设备上的玩家都会返回错误。

### 响应数据

此动作返回该玩家当天玩过的应用程序。`playing_time` 以分钟为单位，当应用程序在家长控制的允许列表中时，`whitelisted` 为 `true`：

```json
{
  "apps": [
    {
      "name": "Super Mario Odyssey",
      "playing_time": 45,
      "image": "https://example.com/image.png",
      "whitelisted": true
    }
  ]
}
```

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



- [获取设备使用报告](/home-assistant/actions/nintendo_parental_controls.device_usage_report/)：获取设备今日的应用使用详情。




- [获取玩家使用报告](/home-assistant/actions/nintendo_parental_controls.player_usage_report/)：获取设备上某位玩家当天的应用程序使用详情。
