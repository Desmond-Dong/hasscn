---
title: 调用方法
action: squeezebox.call_method
domain: squeezebox
description: 在 Lyrion Music Server 上调用自定义的 Squeezebox JSON-RPC API 命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - squeezebox.call_query
search: false
---

# 调用方法

使用此动作在 Squeezebox JSON-RPC API 上调用自定义命令。这使您能够使用 Home Assistant 中没有专属动作的 Squeezebox 功能，从而将几乎任何 Squeezebox 命令接入自动化或脚本。

您可以在 API 文档中找到可用命令，地址为 `http://HOST:PORT/html/docs/cli-api.html?player=`，其中 `HOST` 和 `PORT` 是您的 Lyrion Music Server 的主机名和端口。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中调用方法：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要在其上运行命令的 Squeezebox 播放器。
6. 在该目标显示的动作中，在 **Squeezebox (Lyrion Music Server)** 下，选择 **Call method**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### 用户界面中的选项

- **`Command`**：要传递给 Lyrion Music Server 的命令（CLI 文档中的 `p0`）。
- **`Parameters`**：要传递给 Lyrion Music Server 的附加参数列表（CLI 文档中的 `p1` 到 `pN`）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `squeezebox.call_method`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: squeezebox.call_method
  target:
    entity_id: media_player.squeezebox_radio
  data:
    command: mixer
    parameters:
      - muting
```

</details>

这会通过调用带有 `muting` 参数的 `mixer` 命令来切换播放器的静音状态。

### YAML 中的选项

- **`command`**（`string`，必需）：要传递给 Lyrion Music Server 的命令（CLI 文档中的 `p0`）。
- **`parameters`**（`list`，可选）：要传递给 Lyrion Music Server 的附加参数列表（CLI 文档中的 `p1` 到 `pN`）。

## 了解更多

- 在可视化编辑器中，每个参数前必须加上一个连字符和一个空格，以便正确填充列表。
- 当参数是增量或减量时，请将值放在引号中。例如，要将音量提高百分之五，请使用带有 `volume` 和 `"+5"` 参数的 `mixer` 命令。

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



- [调用查询](/home-assistant/actions/squeezebox.call_query/)：调用自定义的 Squeezebox JSON-RPC API 查询，并将结果存储在播放器上。
