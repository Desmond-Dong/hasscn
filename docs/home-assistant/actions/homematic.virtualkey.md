---
title: 虚拟按键
action: homematic.virtualkey
domain: homematic
description: 模拟在 Homematic 设备或虚拟遥控器上按键。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homematic.set_device_value
  - homematic.set_variable_value
  - homematic.put_paramset
  - homematic.reconnect
  - homematic.set_install_mode
search: false
---

# 虚拟按键

使用此动作可以在 CCU 或 Homegear 上通过虚拟按键或设备按键模拟按键操作或其他有效动作。它非常适合用于按下设备上的按钮，例如 BidCoS-RF 虚拟遥控器或 KeyMatic 锁。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中模拟按键操作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Homematic: Virtual key**。
6. 输入 **Address**、**Channel** 和 **Param**，以及可选的 **Interface**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Address`**（必需）：Homematic 设备的地址，虚拟遥控器则为 BidCoS-RF。
- **`Channel`**（必需）：要发送按键操作的通道。
- **`Param`**（必需）：要发送的事件，例如 PRESS_LONG 或 PRESS_SHORT。
- **`Interface`**：配置中接口的名称。仅当您有多个接口时才需要。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `homematic.virtualkey`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homematic.virtualkey
  data:
    address: "BidCoS-RF"
    channel: 1
    param: PRESS_LONG
```

</details>

要打开 KeyMatic 锁：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homematic.virtualkey
  data:
    address: "LEQ1234567"
    channel: 1
    param: OPEN
```

</details>

### YAML 中的选项

- **`address`**（`string`，必需）：Homematic 设备的地址，虚拟遥控器则为 BidCoS-RF。
- **`channel`**（`integer`，必需）：要发送按键操作的通道。
- **`param`**（`string`，必需）：要发送的事件，例如 PRESS_LONG 或 PRESS_SHORT。
- **`interface`**（`string`，可选）：配置中接口的名称。仅当您有多个接口时才需要。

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




- [设置变量值](/home-assistant/actions/homematic.set_variable_value/)：设置 Homematic 系统变量的值。




- [设置参数集（Put paramset）](/home-assistant/actions/homematic.put_paramset/)：使用设备的 putParamset 方法手动更改 Homematic 设备的参数集。




- [重新连接](/home-assistant/actions/homematic.reconnect/)：重新连接到所有 Homematic 集线器。




- [设置安装模式](/home-assistant/actions/homematic.set_install_mode/)：将 Homematic XML-RPC 接口设置为安装模式。
