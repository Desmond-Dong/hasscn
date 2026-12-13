---
title: 设置预约充电
action: teslemetry.set_scheduled_charging
domain: teslemetry
description: 设置车辆应开始充电的时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.set_scheduled_departure
  - teslemetry.add_charge_schedule
  - teslemetry.navigation_gps_request
search: false
---

# 设置预约充电

**Teslemetry: Set scheduled charging**（Teslemetry：设置预约充电）动作会让你的 Tesla 车辆在一天中的特定时间开始充电。这与你在车辆屏幕上可以设置的预约充电功能相同，由 Home Assistant 进行控制。

可以用它来配合更便宜的电价安排充电，例如在夜间低谷电价开始时启动充电。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置预约充电：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在创建新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Teslemetry: Set scheduled charging**。
6. 选择要预约的 **车辆**。
7. 打开 **启用** 以预约充电，或关闭以清除预约。
8. 设置充电应开始的 **时间**。
9. 选择 **保存**。

### 界面中的选项

- **`Vehicle`**：要预约的车辆。
- **`Enable`**：打开或关闭预约充电。
- **`Time`**（可选）：充电应开始的时间。启用预约充电时必填。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `teslemetry.set_scheduled_charging`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: teslemetry.set_scheduled_charging
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    enable: true
    time: "06:00"
```

</details>

这会让车辆在早上 6:00 开始充电。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要预约的车辆的 ID。
- **`enable`**（`boolean`，必需）：打开或关闭预约充电。
- **`time`**（`string`，可选）：充电应开始的时间，格式为 `HH:MM`。启用预约充电时必填。

## 了解更多

- 启用预约充电时，必须提供时间。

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



- [设置预约出发](/home-assistant/actions/teslemetry.set_scheduled_departure/)：设置出发时间，以便车辆安排充电和预热。




- [添加充电计划](/home-assistant/actions/teslemetry.add_charge_schedule/)：为车辆添加或修改充电计划。




- [导航到坐标](/home-assistant/actions/teslemetry.navigation_gps_request/)：将车辆的导航设置为指定的纬度和经度。
