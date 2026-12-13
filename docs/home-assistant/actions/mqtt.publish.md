---
title: 发布
action: mqtt.publish
domain: mqtt
description: 向 MQTT 主题发布一条消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mqtt.dump
  - mqtt.reload
search: false
---

# 发布

使用此操作向 MQTT 主题发布一条消息。常见用途是向监听 MQTT 的设备发送命令，例如开关灯或继电器，或者发布一个其他系统可以订阅的值。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发布一条消息：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 搜索并选择 **MQTT: Publish**。
6. 输入要发布到的**主题**。
7. 可选：输入要发送的**载荷**。在**发布选项**下，您还可以设置服务质量、保留标志以及其他选项。
8. 选择**保存**。

### 用户界面中的选项

- **`Topic`**：要发布消息到的主题。
- **`Payload`**（可选）：要发布的消息。留空时，将发布一条空消息。
- **`Evaluate payload`**（可选）：当载荷是 Python bytes 字面量时，对其进行求值并发布原始数据。默认关闭。
- **`QoS`**（可选）：要使用的服务质量：0（至多一次）、1（至少一次）或 2（恰好一次）。默认为 0。
- **`Retain`**（可选）：开启后，代理（broker）会在该主题上存储最近一条消息，并将其发送给新的订阅者。默认关闭。
- **`Message Expiry Interval`**（可选）：代理在消息过期前保留该消息的时长，单位为秒。仅支持 MQTT 协议版本 5.0。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `mqtt.publish`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mqtt.publish
  data:
    topic: "homeassistant/light/1/command"
    payload: "ON"
```

</details>

### YAML 中的选项

- **`topic`**（`string`，必需）：要发布消息到的主题。
- **`payload`**（`string`，可选）：要发布的消息。省略时，将发布一条空消息。
- **`evaluate_payload`**（`boolean`，可选，默认 `false`）：当载荷是 Python bytes 字面量时，对其进行求值并发布原始数据。
- **`qos`**（`integer`，可选，默认 `0`）：要使用的服务质量：0（至多一次）、1（至少一次）或 2（恰好一次）。
- **`retain`**（`boolean`，可选，默认 `false`）：设置后，代理会在该主题上存储最近一条消息，并将其发送给新的订阅者。
- **`message_expiry_interval`**（`integer`，可选）：代理在消息过期前保留该消息的时长，单位为秒。仅支持 MQTT 协议版本 5.0。

## 值得了解

- 载荷必须是字符串。MQTT 集成支持[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，因此您可以根据实体的状态构建载荷。
- 要发布 JSON，请将其格式化为字符串并进行转义。使用折叠块可以保持其可读性：

  ```yaml
  topic: "homeassistant/light/1/state"
  payload: >-
    {"Status": "off", "Data": "something"}
  ```

- 当载荷是 Python bytes 字面量，而您想发布原始数据而非文本时，请开启 **Evaluate payload**。
- 在开启 **Retain** 的情况下发布一条空消息，会清除该主题上先前保留的消息。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：到家时打开设备

一到家，就通过 MQTT 向设备发送一条命令。

- **触发器**：状态改变
  - **实体**：Me person
  - **到**：Home
- **动作**：MQTT: Publish
  - **主题**：`homeassistant/light/porch/command`
  - **载荷**：`ON`
  - **Retain**：开启

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on the porch light when I get home"
  triggers:
    - trigger: state
      entity_id: person.me
      to: "home"
  actions:
    - action: mqtt.publish
      data:
        topic: "homeassistant/light/porch/command"
        payload: "ON"
        retain: true
```

</details>

</details>

### 发布 MQTT 发现配置

您可以通过发布一条配置消息，使用此操作来设置设备，即 [MQTT 发现](/home-assistant/integrations/mqtt/#mqtt-discovery)。下面的示例设置了一个温度传感器。

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mqtt.publish
  data:
    topic: "homeassistant/sensor/bathroom_temperature/config"
    payload: >-
      {"device_class": "temperature",
      "unit_of_measurement": "\u00b0C",
      "value_template": "{{ value | float }}",
      "state_topic": "sensors/bathroom/temperature",
      "unique_id": "bathroom_temperature",
      "device": {
      "identifiers": "bathroom_sensor",
      "name": "Bathroom",
      "manufacturer": "rtl_433" }
      }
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



- [导出](/home-assistant/actions/mqtt.dump/)：将某个主题上的所有消息写入文件以进行调试。




- [重新加载](/home-assistant/actions/mqtt.reload/)：从您的 YAML 配置中重新加载 MQTT 实体。
