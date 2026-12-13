---
title: 设置值
action: zwave_js.set_value
domain: zwave_js
description: 更改 Z-Wave 设备上 Z-Wave 识别的任意值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zwave_js.multicast_set_value
  - zwave_js.invoke_cc_api
search: false
---

# 设置值

使用此动作更改设备上 Z-Wave 识别的任意值。它适用于需要更改节点状态、但无法通过常规 Home Assistant 实体完成的场景。

正确使用此动作需要具备 Z-Wave 的专业知识，例如 Z-Wave 设备的值寻址模型以及相关命令类（Command Class）的 Z-Wave 规范。此动作仅执行最少的验证，并将您的输入直接传递给 Z-Wave JS API，因此出现问题通常意味着某处的值不正确。要更改配置参数，请改用[设置设备配置参数](/home-assistant/actions/zwave_js.set_config_parameter/)或[批量设置部分配置参数](/home-assistant/actions/zwave_js.bulk_set_partial_config_parameters/)动作。

您可以将此动作指向一个或多个实体、设备或区域。至少必须提供其中一项。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置值：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中，搜索并选择 **Z-Wave: Set a value**。
6. 选择要指向的 Z-Wave 实体、设备或区域，然后设置 **Command class**、**Property** 和 **Value**。
7. 选择 **Save**。

### 界面中的选项

- **`Area ID(s)`**（可选）：要指向的区域。该区域内的所有 Z-Wave 设备和实体都会被指向。
- **`Device ID(s)`**（可选）：要指向的设备。
- **`Entity ID(s)`**（可选）：要指向的实体。
- **`Command class`**（必需）：该值所属命令类的 ID。
- **`Endpoint`**（可选）：该值所属的端点。
- **`Property`**（必需）：该值所属属性的 ID。
- **`Property key`**（可选）：该值所属属性键的 ID。
- **`Value`**（必需）：要设置的新值。
- **`Options`**（可选）：设置值选项的映射。可用选项请参阅 Z-Wave JS 文档。
- **`Wait for result`**（可选）：开启时，等待节点的响应。未设置时，由集成决定是否等待。对于处于休眠状态的电池设备，等待可能需要较长时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `zwave_js.set_value`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.set_value
  target:
    entity_id: switch.kitchen
  data:
    command_class: 117
    property: local
    value: 2
```

</details>

### YAML 中的选项

- **`area_id`**（`[string, list]`，可选）：要指向的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会被指向。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`device_id`**（`[string, list]`，可选）：要指向的设备 ID 或设备 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`entity_id`**（`[string, list]`，可选）：要指向的实体 ID 或实体 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`command_class`**（`integer`，必需）：该值所属命令类的 ID。
- **`property`**（`[string, integer]`，必需）：该值所属属性的 ID。
- **`property_key`**（`[string, integer]`，可选）：该值所属属性键的 ID。
- **`endpoint`**（`integer`，可选）：该值所属的端点。
- **`value`**（`any`，必需）：要设置的新值。
- **`options`**（`map`，可选）：设置值选项的映射。可用选项请参阅 Z-Wave JS 文档。
- **`wait_for_result`**（`boolean`，可选，默认 `false`）：为 true 时，等待节点的响应。未设置时，由集成决定是否等待。对于处于休眠状态的电池设备，等待可能需要较长时间。

## 谨记

- 您必须至少指向一个实体、设备或区域。
- 此动作仅执行最少的验证。如果它不起作用，请对照 Z-Wave JS 文档仔细检查命令类、属性和值。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [通过多播在多个设备上设置值](/home-assistant/actions/zwave_js.multicast_set_value/)：使用多播同时更改多个 Z-Wave 设备上的值。




- [在节点上调用命令类（Command Class）API](/home-assistant/actions/zwave_js.invoke_cc_api/)：直接在 Z-Wave 节点上调用命令类 API。
