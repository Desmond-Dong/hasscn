---
title: 连接到打印机
action: octoprint.printer_connect
domain: octoprint
description: 指示 OctoPrint 服务器连接到打印机。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 连接到打印机

使用此动作让您的 OctoPrint 服务器连接到打印机。您可以让 OctoPrint 自动选择连接设置，也可以指定打印机配置文件、串口和波特率。

这在自动化中非常实用，例如在服务器重启后自动重新连接到打印机，使其无需手动操作即可开始打印。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中连接到打印机：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **OctoPrint: 连接到打印机**。
6. 选择应该进行连接的 **服务器**。可选地，设置配置文件名称、串口和波特率。
7. 选择 **保存**。

### UI 中的选项

- **`Server`**（必需）：应连接到打印机的 OctoPrint 服务器。
- **`Profile name`**（可选）：用于连接的打印机配置文件。
- **`Serial port`**（可选）：用于连接的端口名称。
- **`Baudrate`**（可选）：用于连接的波特率。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `octoprint.printer_connect`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: octoprint.printer_connect
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
```

</details>

这会让所选的 OctoPrint 服务器使用自动连接设置连接到其打印机。

### YAML 中的选项

- **`device_id`**（`string`，必需）：应连接到打印机的 OctoPrint 服务器。
- **`profile_name`**（`string`，可选）：用于连接的打印机配置文件。
- **`port`**（`string`，可选）：用于连接的串口名称。
- **`baudrate`**（`string`，可选）：用于连接的波特率。可选值为 9600、19200、38400、57600、 115200、230400 或 250000。

## 了解更多

- 当您将配置文件名称、串口和波特率留空时，OctoPrint 会使用其自动连接设置。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：服务器重启后重新连接打印机

当 OctoPrint 服务器恢复在线时，让它连接到打印机，以便为下一次打印做好准备。

- **触发器**：状态改变
  - **实体**：Octoprint printing 传感器
  - **从**：不可用
- **动作**：OctoPrint: 连接到打印机

<details>
<summary>重启后重新连接的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Reconnect OctoPrint to the printer"
  triggers:
    - trigger: state
      entity_id: binary_sensor.octoprint_printing
      from: "unavailable"
  actions:
    - action: octoprint.printer_connect
      data:
        device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
