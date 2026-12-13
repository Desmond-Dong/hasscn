---
title: 发送到 KNX 总线
action: knx.send
domain: knx
description: 将任意数据直接发送到 KNX 总线。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - knx.read
  - knx.event_register
  - knx.exposure_register
search: false
---

# 发送到 KNX 总线

**KNX: 发送到 KNX 总线**动作将数据直接写入一个或多个 KNX 组地址。您可以发送原始负载（payload），也可以让 Home Assistant 使用 KNX 数据点类型（DPT）对值进行编码。

当您想从自动化或脚本中控制 KNX 设备或更新总线上的值，而无需将该设备建模为 Home Assistant 中的单独实体时，此操作非常有用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本向 KNX 总线发送数据：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **KNX: 发送到 KNX 总线**。
6. 输入要发送的**组地址**和**负载**。可选地，设置**值类型**以将负载编码为 DPT。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Group address`**（必需）：要写入的组地址。提供列表可依次发送到多个组地址。
- **`Payload`**（必需）：要发送到总线的负载。未设置值类型时，负载将作为原始字节发送。此时整数会被视为 DPT 1、2 或 3 的负载。对于大于 6 位的 DPT，请发送一个列表，其中每个值代表一个字节（0-255），并用 `0` 填充列表以匹配 DPT 的字节长度。
- **`Value type`**（可选）：如果设置，负载将编码为给定的 DPT，而不是作为原始字节发送。KNX 传感器类型是有效值。请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分中的类型列表。
- **`Send as response`**（可选）：如果开启，报文将作为 `GroupValueResponse` 而不是 `GroupValueWrite` 发送。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `knx.send`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: knx.send
  data:
    address: "1/1/1"
    type: percent
    payload: 50
```

</details>

这会将值 `50` 发送到组地址 `1/1/1`，并编码为百分比。

### YAML 中的选项

- **`address`**（`[string, list]`，必需）：要写入的组地址。列表会依次发送到多个组地址。
- **`payload`**（`[integer, list]`，必需）：要发送到总线的负载。未设置 `type` 时，将发送原始字节。 此时整数会被视为 DPT 1、2 或 3 的负载。对于大于 6 位的 DPT， 请发送一个列表，其中每个值代表一个字节（0-255）， 并用 `0` 填充列表以匹配 DPT 的字节长度。
- **`type`**（`[string, integer, float]`，可选）：如果设置，负载将编码为给定的 DPT，而不是作为原始字节发送。 KNX 传感器类型是有效值。请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor) 部分中的类型列表。
- **`response`**（`boolean`，可选，默认 `false`）：如果设置为 `true`，报文将作为 `GroupValueResponse` 而不是 `GroupValueWrite` 发送。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 脚本：发送固定值和实体状态

此脚本以三种不同方式向总线发送值：编码为 DPT、作为原始字节值，以及从 Home Assistant 实体状态获取。

<details>
<summary>向 KNX 总线发送值的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  alias: "Send values to KNX"
  sequence:
    - action: knx.send
      data:
        address: "1/1/1"
        type: percent
        payload: 50
    - action: knx.send
      data:
        # 50% as a 1-byte raw value
        address: "1/1/1"
        payload: [128]
    - action: knx.send
      data:
        address: "3/3/3"
        type: temperature
        payload: "{{ states('sensor.dew_point') }}"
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



- [从 KNX 总线读取](/home-assistant/actions/knx.read/)：向 KNX 总线发送 GroupValueRead 请求。




- [注册 knx_event](/home-assistant/actions/knx.event_register/)：在 knx_event 过滤器中添加或移除组地址。




- [暴露到 KNX 总线](/home-assistant/actions/knx.exposure_register/)：添加或删除到 KNX 总线的暴露。
