---
title: 请求区域预设
action: dynalite.request_area_preset
domain: dynalite
description: 让 Dynalite 区域报告其当前选定的预设。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - dynalite.request_channel_level
search: false
---

# 请求区域预设

使用此动作在 Dynalite 网络上发送命令，要求某个区域报告其当前选定的预设。通常使用通道 1，但某些安装中特定区域需要使用不同的通道。

:::note
此动作不会返回预设。它发送一条网络命令，要求区域报告其预设。当区域报告回来时，系统会捕获并处理该报告。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中请求区域预设：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Philips Dynalite: Request area preset**。
6. 输入 **Area**，以及可选的 **Host** 和 **Channel**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，您需要输入 Dynalite 区域编号（以及可选的通道），而不是选择实体。

### 用户界面中的选项

- **`Host`**（可选）：要向其发送命令的网关的 IP 地址。留空时，命令将发送到所有已配置的网关。
- **`Area`**（必需）：要请求预设的 Dynalite 区域。
- **`Channel`**（可选）：要从中请求预设的通道。留空时，使用通道 1。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `dynalite.request_area_preset`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: dynalite.request_area_preset
  data:
    area: 2
```

</details>

### YAML 中的选项

- **`host`**（`string`，可选）：要向其发送命令的网关的 IP 地址。留空时，命令将发送到所有已配置的网关。
- **`area`**（`integer`，必需）：要请求预设的 Dynalite 区域。
- **`channel`**（`integer`，可选）：要从中请求预设的通道。留空时，使用通道 1。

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



- [请求通道亮度](/home-assistant/actions/dynalite.request_channel_level/)：让 Dynalite 通道报告其当前亮度。
