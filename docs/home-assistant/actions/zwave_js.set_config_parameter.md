---
title: 设置设备配置参数
action: zwave_js.set_config_parameter
domain: zwave_js
description: 更改 Z-Wave 设备上的配置参数。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zwave_js.bulk_set_partial_config_parameters
search: false
---

# 设置设备配置参数

使用此动作更改 Z-Wave 设备上的配置参数，例如设置 LED 行为、移动灵敏度或开关的亮度渐变速率。若要在一次调用中更改共享同一参数编号的多个部分参数，请改用[批量设置部分配置参数](/home-assistant/actions/zwave_js.bulk_set_partial_config_parameters/)动作。

您可以将此动作指向一个或多个实体（entity）、设备（device）或区域（area）。至少必须提供其中一项。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中设置配置参数：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 从动作列表中搜索并选择 **Z-Wave: 设置设备配置参数**。
6. 选择要指向的 Z-Wave 实体、设备或区域，然后设置**参数**和**值**。
7. 选择**保存**。

### 界面中的选项

- **`Area ID(s)`**（可选）：要指向的区域。该区域内的所有 Z-Wave 设备和实体都会被指向。
- **`Device ID(s)`**（可选）：要指向的设备。
- **`Entity ID(s)`**（可选）：要指向的实体。
- **`Endpoint`**（可选）：配置参数的端点。默认为 0。
- **`Parameter`**（必需）：要更改的配置参数的名称或 ID。名称区分大小写。
- **`Bitmask`**（可选）：为部分参数指定特定的位掩码，格式为十六进制（0xff）或十进制（255）。提供参数名称时无需此项。不能与值大小或值格式同时使用。
- **`Value`**（必需）：参数的新值，可以是整数或状态标签。状态标签区分大小写。
- **`Value size`**（可选）：值的大小，为 1、2 或 4。当参数未在设备的配置文件中定义时，与值格式一起使用。不能与位掩码同时使用。
- **`Value format`**（可选）：值的格式，0 为有符号整数，1 为无符号整数，2 为枚举，3 为位域。当参数未在设备的配置文件中定义时，与值大小一起使用。不能与位掩码同时使用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `zwave_js.set_config_parameter`。

以下示例使用[此设备](https://devices.zwave-js.io/?jumpTo=0x000c:0x0203:0x0001:0.0)的参数 31，以不同方式设置 `LED 1 Blink Status (bottom)` 部分参数。这些值可以互换使用：您可以在其中任何一个中使用 `1` 或 `Blink` 作为值。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.set_config_parameter
  target:
    entity_id: switch.fan
  data:
    parameter: 31
    bitmask: 0x01
    value: 1
```

</details>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.set_config_parameter
  target:
    entity_id: switch.fan
  data:
    parameter: 31
    bitmask: 1
    value: "Blink"
```

</details>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.set_config_parameter
  target:
    entity_id: switch.fan
  data:
    parameter: "LED 1 Blink Status (bottom)"
    value: "Blink"
```

</details>

### YAML 中的选项

- **`area_id`**（`[string, list]`，可选）：要指向的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会被指向。entity_id、device_id 或 area_id 中至少需要一项。
- **`device_id`**（`[string, list]`，可选）：要指向的设备 ID 或设备 ID 列表。entity_id、device_id 或 area_id 中至少需要一项。
- **`entity_id`**（`[string, list]`，可选）：要指向的实体 ID 或实体 ID 列表。entity_id、device_id 或 area_id 中至少需要一项。
- **`endpoint`**（`integer`，可选，默认 `0`）：配置参数的端点。
- **`parameter`**（`[string, integer]`，必需）：要更改的配置参数的名称或 ID。名称区分大小写。
- **`bitmask`**（`[string, integer]`，可选）：为部分参数指定特定的位掩码，格式为十六进制（0xff）或十进制（255）。提供参数名称时无需此项。不能与 value_size 或 value_format 同时使用。
- **`value`**（`[string, integer]`，必需）：参数的新值，可以是整数或状态标签。状态标签区分大小写。
- **`value_size`**（`integer`，可选）：值的大小，为 1、2 或 4。当参数未在设备的配置文件中定义时，与 value_format 一起使用。不能与位掩码同时使用。
- **`value_format`**（`integer`，可选）：值的格式，0 为有符号整数，1 为无符号整数，2 为枚举，3 为位域。当参数未在设备的配置文件中定义时，与 value_size 一起使用。不能与位掩码同时使用。

## 了解更多

- 您必须至少指向一个实体、设备或区域。
- 要查找您的设备可用的参数和值，请在 [Z-Wave JS 设备数据库](https://devices.zwave-js.io/)中查询。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [批量设置部分配置参数](/home-assistant/actions/zwave_js.bulk_set_partial_config_parameters/)：一次性在 Z-Wave 设备上设置多个部分配置参数。
