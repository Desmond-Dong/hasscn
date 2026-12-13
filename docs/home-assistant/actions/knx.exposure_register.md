---
title: 暴露到 KNX 总线
action: knx.exposure_register
domain: knx
description: 添加或删除到 KNX 总线的暴露。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - knx.send
  - knx.read
  - knx.event_register
search: false
---

# 暴露到 KNX 总线

**KNX: 暴露到 KNX 总线**动作会添加或删除一个暴露（exposure），用于将 Home Assistant 实体的状态或属性发送到 KNX 组地址。注册后，状态和属性的更新会被写入总线，并且针对该地址的 GroupValueRead 请求会得到应答。

当您希望其他 KNX 设备对 Home Assistant 的值做出反应或读取这些值，并且希望动态管理这些暴露而不是预先全部定义时，此动作非常有用。

通过 configuration.yaml 定义的暴露无法使用此动作删除。每个地址只能注册一个暴露。更多详情以及其他暴露选项（如 `value_template`、`cooldown`、`periodic_send` 和 `respond_to_read`），请参阅[将实体状态、实体属性或时间暴露到 KNX 总线](/home-assistant/integrations/knx/#exposing-entity-states-entity-attributes-or-time-to-knx-bus)部分。

:::tip
此动作主要面向蓝图创建者，用于动态注册暴露。对于需要持续运行的暴露，请改为通过 UI 或 YAML 的暴露配置进行设置。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中注册一个暴露：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **KNX: 暴露到 KNX 总线**。
6. 输入**组地址**、**值类型**和要暴露的**实体**。可选地，设置**实体属性**和**默认值**，或开启**移除暴露**以删除该暴露。
7. 选择**保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### UI 中的选项

- **`Group address`**（必需）：状态或属性更新发送到的组地址，同时也是应答 GroupValueRead 请求的地址。
- **`Value type`**（必需）：报文编码所使用的 DPT。`binary` 和所有 KNX 传感器类型都是有效值。类型列表请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分。
- **`Entity`**（必需）：要暴露其状态或属性的实体。
- **`Entity attribute`**（可选）：要发送到 KNX 总线的实体属性。如果未设置，则发送状态。例如，对于灯，状态是开或关，而 `brightness` 属性则暴露其亮度。
- **`Default value`**（可选）：当状态或属性值不可用时发送到总线的值。例如，状态为关的灯没有亮度属性，因此可以使用默认值 `0`。如果未设置，则不发送任何值，GroupValueRead 请求将返回最后已知的值。
- **`Remove exposure`**（可选）：如果开启，则移除该暴露。移除时只需要组地址。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `knx.exposure_register`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: knx.exposure_register
  data:
    address: "1/1/0"
    type: percentU8
    entity_id: light.living_room
    attribute: brightness
    default: 0
```

</details>

这会将 `light.living_room` 的亮度暴露到组地址 `1/1/0`。

### YAML 中的选项

- **`address`**（`string`，必需）：状态或属性更新发送到的组地址，同时也是应答 GroupValueRead 请求的地址。
- **`type`**（`string`，必需）：报文编码所使用的 DPT。`binary` 和所有 KNX 传感器类型都是有效值。 类型列表请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分。
- **`entity_id`**（`string`，必需）：要暴露其状态或属性的实体。
- **`attribute`**（`string`，可选）：要发送到 KNX 总线的实体属性。如果未设置，则发送状态。
- **`default`**（`[string, integer, float]`，可选）：当状态或属性值不可用时发送到总线的值。如果未设置，则不发送任何值， GroupValueRead 请求将返回最后已知的值。
- **`remove`**（`boolean`，可选，默认 `false`）：如果设置为 `true`，则移除该暴露。移除时只需要 `address`。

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



- [发送到 KNX 总线](/home-assistant/actions/knx.send/)：将任意数据直接发送到 KNX 总线。




- [从 KNX 总线读取](/home-assistant/actions/knx.read/)：向 KNX 总线发送 GroupValueRead 请求。




- [注册 knx_event](/home-assistant/actions/knx.event_register/)：在 knx_event 过滤器中添加或移除组地址。
