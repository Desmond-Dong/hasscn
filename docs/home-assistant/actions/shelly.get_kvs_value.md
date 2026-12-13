---
title: 获取 Shelly KVS 值
action: shelly.get_kvs_value
domain: shelly
response: required
description: 从 Shelly 设备的键值存储（Key-Value Storage）中读取一个值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - shelly.set_kvs_value
search: false
---

使用此动作从 Shelly 设备的键值存储（KVS）中读取一个值。KVS 是设备上的一个小型存储空间，Shelly 脚本在其中保存值。一个常见用途是将设备脚本计算出的值（例如某个测量值）提取到 Home Assistant 中。该值可以是文本、数字、布尔值、空值、映射或列表。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取 KVS 值：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Shelly: Get Shelly KVS value**。
6. 将 **Device** 设置为 Shelly 设备，将 **Key** 设置为要读取的值的名称。
7. 选择 **Save**。

### UI 中的选项

- **`Device`**：要从中读取值的 Shelly 设备。
- **`Key`**：要读取的键的名称。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `shelly.get_kvs_value`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: shelly.get_kvs_value
  data:
    device_id: e4c0e031f68a8fbe08c50eda5e189a70
    key: "my_temperature_value"
  response_variable: kvs
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要从中读取值的 Shelly 设备。
- **`key`**（`string`，必需）：要读取的键的名称。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作在 `value` 字段中返回存储的值。该值可以是文本、数字、布尔值、空值、映射或列表，具体取决于设备脚本存储的内容。

## 示例：从 KVS 值创建传感器

此示例创建一个模板传感器，每 10 分钟从 KVS 键 `my_temperature_value` 读取一次温度值。

```yaml
# Example configuration.yaml entry
template:
  - triggers:
      - trigger: time_pattern
        minutes: "/10"
    actions:
      - action: shelly.get_kvs_value
        data:
          device_id: e4c0e031f68a8fbe08c50eda5e189a70
          key: "my_temperature_value"
        response_variable: temperature_variable
    sensor:
      - name: "My temperature"
        state: "{{ temperature_variable.value }}"
        unit_of_measurement: "°C"
        device_class: temperature
```

## 小贴士

- KVS 动作仅适用于非休眠的 Shelly 第 2 代及更新设备。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [设置 Shelly KVS 值](/home-assistant/actions/shelly.set_kvs_value/)：将一个值存储到 Shelly 设备的键值存储（Key-Value Storage）中。
