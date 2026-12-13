---
title: 重新连接无线客户端
action: tplink_omada.reconnect_client
domain: tplink_omada
description: 强制无线客户端重新连接到 Omada 网络。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 重新连接无线客户端

**TP-Link Omada: 重新连接无线客户端** 动作会强制 Wi-Fi 客户端重新连接到您的 Omada 网络。当客户端的连接出现问题需要重置时，此操作非常有用。

此动作不针对实体（entity）。相反，您需要选择要使用的 Omada 控制器，并提供要重新连接的客户端的 MAC 地址。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中重新连接无线客户端：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **TP-Link Omada: 重新连接无线客户端**。
6. 输入要重新连接的客户端的 **MAC 地址**。如果您有多个 Omada 控制器，还需选择要使用的 **Omada 控制器**。
7. 选择 **保存**。

### UI 中的选项

- **`Omada controller`**（可选）：无线客户端所连接的 Omada 集成（integration）。如果您只有一个控制器，可以将此项留空。
- **`MAC address`**（必需）：要重新连接的无线客户端的 MAC 地址。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `tplink_omada.reconnect_client`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tplink_omada.reconnect_client
  data:
    mac: "01:23:45:67:89:AB"
```

</details>

这会强制具有给定 MAC 地址的客户端重新连接到网络。

### YAML 中的选项

- **`config_entry_id`**（`string`，可选）：无线客户端所连接的 Omada 集成。如果您 只有一个控制器，可以省略此项。
- **`mac`**（`string`，必需）：要重新连接的无线客户端的 MAC 地址。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：设备不可用时重新连接

此自动化会在依赖某无线客户端的设备不可用几分钟后，强制该无线客户端重新连接到您的 Omada 网络，从而恢复卡住的 Wi-Fi 连接。

- **触发器**：状态改变
  - **实体**：车库传感器信号传感器
  - **到**：不可用
  - **至少持续**：`00:05:00`
- **动作**：TP-Link Omada: 重新连接无线客户端
  - **MAC 地址**：客户端的 MAC 地址

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Reconnect stuck Wi-Fi device"
  triggers:
    - trigger: state
      entity_id: sensor.garage_sensor_signal
      to: "unavailable"
      for:
        minutes: 5
  actions:
    - action: tplink_omada.reconnect_client
      data:
        mac: "01:23:45:67:89:AB"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
