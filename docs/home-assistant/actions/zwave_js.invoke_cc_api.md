---
title: 在节点上调用命令类（Command Class）API
action: zwave_js.invoke_cc_api
domain: zwave_js
description: 直接在 Z-Wave 节点上调用命令类 API。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zwave_js.set_value
search: false
---

# 在节点上调用命令类（Command Class）API

使用此动作可以直接在 Z-Wave 节点上调用命令类 API。在大多数情况下，[设置值](/home-assistant/actions/zwave_js.set_value/)动作就能满足需求，但某些命令类包含无法通过该方式访问的 API 方法。

正确使用此动作需要具备 Z-Wave 方面的专业知识，例如 Z-Wave 命令类编号和 Z-Wave JS CC API 方法名称。请参阅 [Z-Wave JS 命令类文档](https://zwave-js.github.io/node-zwave-js/#/api/CCs/index)了解可用的 API 及其参数。

您可以将此动作指向一个或多个实体、设备或区域。至少需要提供其中一项。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中调用命令类 API：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当...时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在动作列表中，搜索并选择 **Z-Wave: 在节点上调用命令类 API**。
6. 选择要作为目标的 Z-Wave 实体、设备或区域，然后设置 **命令类**、**方法名称** 和 **参数**。
7. 选择 **保存**。

### UI 中的选项

- **`Area ID(s)`**（可选）：要作为目标的区域。该区域内的所有 Z-Wave 设备和实体都会成为目标。
- **`Device ID(s)`**（可选）：要作为目标的设备。
- **`Entity ID(s)`**（可选）：要作为目标的实体。
- **`Command class`**（必需）：您要向其发出命令的命令类的 ID。
- **`Endpoint`**（可选）：调用 API 的端点。设置后，将用于所有目标节点。未设置时，设备和区域使用根端点（0），每个实体使用主值端点。
- **`Method name`**（必需）：要调用的 API 方法的名称。
- **`Parameters`**（必需）：传递给 API 方法的参数列表。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `zwave_js.invoke_cc_api`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.invoke_cc_api
  target:
    entity_id: climate.thermostat
  data:
    command_class: 132
    method_name: setInterval
    parameters: [1, 1]
```

</details>

### YAML 中的选项

- **`area_id`**（`[string, list]`，可选）：要作为目标的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会成为目标。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`device_id`**（`[string, list]`，可选）：要作为目标的设备 ID 或设备 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`entity_id`**（`[string, list]`，可选）：要作为目标的实体 ID 或实体 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`command_class`**（`integer`，必需）：您要向其发出命令的命令类的 ID。
- **`endpoint`**（`integer`，可选）：调用 API 的端点。设置后，将用于所有目标节点。未设置时，设备和区域使用根端点（0），每个实体使用主值端点。
- **`method_name`**（`string`，必需）：要调用的 API 方法的名称。
- **`parameters`**（`list`，必需）：传递给 API 方法的参数列表。

## 温馨提示

- 您必须至少指定一个实体、设备或区域作为目标。
- 请参阅 [Z-Wave JS 命令类文档](https://zwave-js.github.io/node-zwave-js/#/api/CCs/index)了解可用的方法和参数。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [设置值](/home-assistant/actions/zwave_js.set_value/)：更改 Z-Wave 设备上 Z-Wave 识别的任意值。
