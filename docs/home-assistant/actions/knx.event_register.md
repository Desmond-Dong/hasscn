---
title: 注册 knx_event
action: knx.event_register
domain: knx
description: 在 knx_event 过滤器中添加或移除组地址。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - knx.send
  - knx.read
  - knx.exposure_register
search: false
---

# 注册 knx_event

**KNX: Register knx_event** 动作会在 `knx_event` 过滤器中添加或移除组地址。当一个组地址被注册后，发送到该地址的电报会在 Home Assistant 事件总线上触发一个 `knx_event`，你可以将其用作自动化触发器。

当你想要对未建模为实体的 KNX 地址做出反应，并且只在特定时间通过动态注册和注销它们来实现时，这个功能非常有用。

通过 configuration.yaml 中的 `event` 键配置的组地址始终处于活动状态，无法通过此动作移除。更多详情，请参阅[事件](/home-assistant/integrations/knx/#events)部分。

:::tip
此动作主要面向蓝图创建者，以及用于动态注册组地址。要在自动化中对电报做出反应，请改用 [KNX 电报](/home-assistant/integrations/knx/#telegram-trigger)触发器。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中注册组地址：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **KNX: Register knx_event**。
6. 输入要注册的 **Group address**。可选地，设置一个 **Value type** 来解码有效载荷，或者打开 **Remove event registration** 来移除该地址。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### 用户界面中的选项

- **`Group address`**（必需）：要添加或移除的组地址。提供列表可注册多个组地址。
- **`Value type`**（可选）：如果设置，有效载荷将按给定的 DPT 解码，并写入事件数据的 `value` 键。KNX 传感器类型是有效值。请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分中的类型列表。
- **`Remove event registration`**（可选）：如果打开，组地址将从过滤器中移除。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `knx.event_register`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: knx.event_register
  data:
    address: "0/4/20"
```

</details>

这会注册组地址 `0/4/20`，使发送到该地址的电报触发一个 `knx_event`。

### YAML 中的选项

- **`address`**（`[string, list]`，必需）：要添加或移除的组地址。列表可注册多个组地址。
- **`type`**（`[string, integer]`，可选）：如果设置，有效载荷将按给定的 DPT 解码，并写入事件数据的 `value` 键。KNX 传感器类型是有效值。请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分中的类型列表。
- **`remove`**（`boolean`，可选，默认 `false`）：如果设置为 `true`，组地址将从过滤器中移除。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在启动时注册组地址

此自动化在 Home Assistant 启动时注册一个窗帘移动组地址，使其电报触发一个你可以据此采取行动的 `knx_event`。

<details>
<summary>启动时注册组地址的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Register KNX event on startup"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: knx.event_register
      data:
        # Cover move trigger
        address: "0/4/20"
```

</details>

</details>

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




- [暴露到 KNX 总线](/home-assistant/actions/knx.exposure_register/)：添加或删除到 KNX 总线的暴露。
