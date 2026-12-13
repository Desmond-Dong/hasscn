---
title: 获取命令
action: denonavr.get_command
domain: denonavr
description: 通过网络向 Denon AVR 接收机发送通用 HTTP 命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - denonavr.set_dynamic_eq
  - denonavr.update_audyssey
search: false
---

# 获取命令

使用此动作向您的 Denon AVR 接收机发送通用 HTTP 命令。Denon AVR 接收机支持简单的基于文本的网络接口，因此您可以访问那些在 Home Assistant 中没有专属控制项的功能。您也可以通过同一接口发送红外（IR）遥控码。

各款 Denon AVR 接收机支持的网络命令列表可[在此处找到](https://www.heimkinoraum.de/upload/files/product/IP_Protocol_AVR-Xx100.pdf)。红外码列表可[在此处找到](https://assets.denon.com/DocumentMaster/UK/AVR3313_IR_CODE_V01.pdf)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送命令：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要向其发送命令的 Denon AVR 媒体播放器。
6. 在该目标显示的动作中，在 **Denon AVR Network Receivers** 下，选择 **Get command**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### 界面中的选项

- **`Command`**：要发送的命令端点，包括所有相关参数。例如，`/goform/formiPhoneAppDirect.xml?VSMONI2`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `denonavr.get_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: denonavr.get_command
  target:
    entity_id: media_player.marantz
  data:
    command: "/goform/formiPhoneAppDirect.xml?VSMONI2"
```

</details>

这会将 HDMI 输出切换到输出 2（如果您的接收机支持）。若要发送红外码，请使用类似 `/goform/formiPhoneAppDirect.xml?RCKSK0410370` 的命令，它会切换静音状态。

### YAML 中的选项

- **`command`**（`string`，必需）：要发送的命令端点，包括所有相关参数。

## 须知

- 将具体命令附加到路径 `/goform/formiPhoneAppDirect.xml?` 之后。例如，`/goform/formiPhoneAppDirect.xml?VSMONI2`。
- Denon AVR 接收机也支持标准的媒体播放器控制，例如 `turn_on` 和 `volume_up`。调用 [`media_player.turn_on`](/home-assistant/integrations/media_player/) 动作等同于使用命令 `/goform/formiPhoneAppDirect.xml?PWON` 调用 **Denon AVR Network Receivers: Get command**。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 media_player 实体 运行动作。

- **实体**：一个特定的 media_player 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 media_player 实体。
- **区域**：某个房间或区域中的所有 media_player 实体。
- **楼层**：某个楼层上的所有 media_player 实体。
- **标签**：共享某个标签的所有 media_player 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 media_player 实体。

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



- [设置动态均衡器](/home-assistant/actions/denonavr.set_dynamic_eq/)：在 Denon AVR 接收机上启用或禁用 DynamicEQ 设置。




- [更新 Audyssey](/home-assistant/actions/denonavr.update_audyssey/)：更新 Denon AVR 接收机上的 Audyssey 设置。
