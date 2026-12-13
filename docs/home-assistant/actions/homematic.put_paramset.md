---
title: 设置参数集（Put paramset）
action: homematic.put_paramset
domain: homematic
description: 使用设备的 putParamset 方法手动更改 Homematic 设备的参数集。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homematic.set_device_value
  - homematic.virtualkey
  - homematic.set_variable_value
  - homematic.reconnect
  - homematic.set_install_mode
search: false
---

# 设置参数集（Put paramset）

使用此动作可手动更改设备的参数集，即使该设备在 Home Assistant 中没有内置支持也可以。它让你可以直接访问连接的 putParamset 方法，这对于更改壁挂式恒温器的周程序等设置非常有用。

对于 BidCoS-RF 设备，**RX 模式**控制配置数据发送到设备的方式：

- `BURST` 是默认值。发送配置数据时会唤醒每台设备，这会消耗所有设备的一些电量，但数据几乎会立即发送。
- `WAKEUP` 仅在设备报告更新值后才发送配置数据，这通常每三分钟发生一次。它不会唤醒每台设备，因此可以节省电量。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本更改参数集：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Homematic: Put paramset**。
6. 输入 **接口**、**地址**、**参数集键** 和 **参数集**，以及可选的 **RX 模式**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`接口`**（必需）：你配置中的接口名称。
- **`地址`**（必需）：Homematic 设备的地址。
- **`参数集键`**（必需）：要更改的参数集键，例如 MASTER。
- **`参数集`**（必需）：要设置的参数集值的映射。
- **`RX 模式`**：用于 BidCoS-RF 设备的接收模式：BURST 或 WAKEUP。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `homematic.put_paramset`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homematic.put_paramset
  data:
    interface: wireless
    address: "LEQ1234567"
    paramset_key: MASTER
    paramset:
      WEEK_PROGRAM_POINTER: 1
```

</details>

要使用显式接收模式设置周程序（仅适用于 BidCoS-RF）：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homematic.put_paramset
  data:
    interface: wireless
    address: "LEQ1234567"
    paramset_key: MASTER
    rx_mode: WAKEUP
    paramset:
      WEEK_PROGRAM_POINTER: 1
```

</details>

### YAML 中的选项

- **`interface`**（`string`，必需）：你配置中的接口名称。
- **`address`**（`string`，必需）：Homematic 设备的地址。
- **`paramset_key`**（`string`，必需）：要更改的参数集键，例如 MASTER。
- **`paramset`**（`map`，必需）：要设置的参数集值的映射。
- **`rx_mode`**（`string`，可选）：用于 BidCoS-RF 设备的接收模式：BURST 或 WAKEUP。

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



- [设置设备值](/home-assistant/actions/homematic.set_device_value/)：使用设备的 setValue 方法手动控制 Homematic 设备。




- [虚拟按键](/home-assistant/actions/homematic.virtualkey/)：模拟在 Homematic 设备或虚拟遥控器上按键。




- [设置变量值](/home-assistant/actions/homematic.set_variable_value/)：设置 Homematic 系统变量的值。




- [重新连接](/home-assistant/actions/homematic.reconnect/)：重新连接到所有 Homematic 集线器。




- [设置安装模式](/home-assistant/actions/homematic.set_install_mode/)：将 Homematic XML-RPC 接口设置为安装模式。
