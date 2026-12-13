---
title: 激活度假模式
action: homematicip_cloud.activate_vacation
domain: homematicip_cloud
description: 激活度假模式，直到指定时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homematicip_cloud.deactivate_vacation
  - homematicip_cloud.activate_eco_mode_with_period
  - homematicip_cloud.deactivate_eco_mode
search: false
---

# 激活度假模式

**HomematicIP Cloud: 激活度假模式** 动作会在你的 Homematic IP 接入点上开启度假模式，直到你选择的日期和时间，期间保持目标温度。到达该时间后，度假模式会自动关闭。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中激活度假模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **HomematicIP Cloud: 激活度假模式**。
6. 设置 **结束时间** 和要保持的 **温度**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`Endtime`**（必需）：度假模式应自动禁用的时间，格式为 `YYYY-MM-DD HH:MM`。
- **`Temperature`**（必需）：度假模式期间要保持的设定温度。
- **`Access point ID`**（可选）：Homematic IP 接入点的 ID（Serialized Global Trade Item Number，即 SGTIN）。如果你只有一个接入点，可以省略此项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，请将此动作称为 `homematicip_cloud.activate_vacation`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homematicip_cloud.activate_vacation
  data:
    endtime: "2019-09-17 18:00"
    temperature: 18.5
```

</details>

这会将度假模式激活到指定时间，并保持 18.5 度。

### YAML 中的选项

- **`endtime`**（`string`，必需）：度假模式应自动禁用的时间，格式为 `YYYY-MM-DD HH:MM`。
- **`temperature`**（`float`，必需）：度假模式期间要保持的设定温度。
- **`accesspoint_id`**（`string`，可选）：Homematic IP 接入点的 ID（Serialized Global Trade Item Number，即 SGTIN）。如果你只有一个 接入点，可以省略此项。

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



- [停用度假模式](/home-assistant/actions/homematicip_cloud.deactivate_vacation/)：立即停用度假模式。




- [按时间段激活节能模式](/home-assistant/actions/homematicip_cloud.activate_eco_mode_with_period/)：激活节能模式，直到指定的时间。




- [停用节能模式](/home-assistant/actions/homematicip_cloud.deactivate_eco_mode/)：立即停用节能模式。
