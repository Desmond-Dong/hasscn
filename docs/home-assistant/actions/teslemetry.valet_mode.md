---
title: 设置代客泊车模式
action: teslemetry.valet_mode
domain: teslemetry
description: 为车辆开启或关闭代客泊车模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.speed_limit
  - teslemetry.navigation_gps_request
search: false
---

# 设置代客泊车模式

**Teslemetry: Set valet mode**（设置代客泊车模式）动作为您的 Tesla 车辆开启或关闭代客泊车模式。代客泊车模式会限制车辆的速度和功率，锁上手套箱和前备箱，并隐藏个人数据，让您可以放心地把钥匙交给泊车员。

您可以用它在特定情况下自动开启代客泊车模式，例如当车辆到达餐厅或酒店时，并在您返回时将其关闭。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置代客泊车模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Teslemetry: Set valet mode**。
6. 选择要控制的 **车辆**。
7. 打开 **启用** 以激活代客泊车模式，或关闭以停用它。
8. 输入 4 位 **PIN 码**。
9. 选择 **保存**。

### UI 中的选项

- **`Vehicle`**：要控制的车辆。
- **`Enable`**：开启或关闭代客泊车模式。
- **`PIN`**：用于启用或停用代客泊车模式的 4 位代码。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `teslemetry.valet_mode`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: teslemetry.valet_mode
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    enable: true
    pin: 1234
```

</details>

这将激活代客泊车模式，并使用 PIN 码 `1234` 进行保护。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要控制的车辆的 ID。
- **`enable`**（`boolean`，必需）：开启或关闭代客泊车模式。
- **`pin`**（`integer`，必需）：用于启用或停用代客泊车模式的 4 位代码（1000 到 9999）。

## 请注意

- PIN 码必须是介于 1000 和 9999 之间的 4 位数字。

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



- [设置速度限制](/home-assistant/actions/teslemetry.speed_limit/)：开启或关闭车辆的速度限制。




- [导航到坐标](/home-assistant/actions/teslemetry.navigation_gps_request/)：将车辆的导航设置为指定的纬度和经度。
