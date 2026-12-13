---
title: 导航到坐标
action: teslemetry.navigation_gps_request
domain: teslemetry
description: 将车辆的导航设置为指定的纬度和经度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.set_scheduled_charging
  - teslemetry.set_scheduled_departure
  - teslemetry.valet_mode
search: false
---

# 导航到坐标

**Teslemetry: Navigate to coordinates** 动作会使用纬度和经度坐标向您的 Tesla 车辆导航系统发送目的地。车辆将开始规划前往该位置的路线，就像您在车载屏幕上搜索该地点一样。

您可以通过自动化将目的地推送到车辆，例如在出发前将即将到来的日历预约地址发送到车辆，或者在点击按钮时开始导航回家。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送目的地：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Navigate to coordinates**。
6. 选择要发送目的地的 **Vehicle**。
7. 将 **Location** 设置为您要导航到的坐标。
8. _可选_：如果您要发送多个目的地，请设置 **Order**。
9. 选择 **Save**。

### UI 中的选项

- **`Vehicle`**：要发送目的地的车辆。
- **`Location`**：要导航到的位置，以纬度和经度表示。
- **`Order`**（可选）：发送多个目的地时，此目的地的顺序。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `teslemetry.navigation_gps_request`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: teslemetry.navigation_gps_request
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    gps:
      latitude: -27.9699373
      longitude: 153.4081865
```

</details>

这会将车辆的导航设置为给定的坐标。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要发送目的地的车辆 ID。
- **`gps`**（`map`，必需）：要导航到的位置，以包含 `latitude` 和 `longitude`（单位为度）的映射表示。
- **`order`**（`integer`，可选，默认 `1`）：发送多个目的地时，此目的地的顺序。

## 了解更多

- 车辆必须处于唤醒且在线状态才能接收目的地。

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



- [设置预约充电](/home-assistant/actions/teslemetry.set_scheduled_charging/)：设置车辆应开始充电的时间。




- [设置预约出发](/home-assistant/actions/teslemetry.set_scheduled_departure/)：设置出发时间，以便车辆安排充电和预热。




- [设置代客泊车模式](/home-assistant/actions/teslemetry.valet_mode/)：为车辆开启或关闭代客泊车模式。
