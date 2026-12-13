---
title: 发送命令
action: ps4.send_command
domain: ps4
description: 模拟按下 PlayStation 4 上的按钮。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 发送命令

**Sony PlayStation 4: Send command**（发送命令）动作会模拟按下 PlayStation 4 上的按钮。它模拟了 PS4 Second Screen App 中可用的按钮，因此您可以通过自动化或脚本来操作主机。这些并非 DualShock 4 手柄上的按钮。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送命令：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sony PlayStation 4: Send command**。
6. 选择您的 PlayStation 4 的 **实体** 以及要发送的 **命令**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，请使用 **实体** 字段来选择要向哪台 PlayStation 4 发送命令。

### 用户界面中的选项

- **`Entity`**（必需）：要向其发送命令的 PlayStation 4。
- **`Command`**（必需）：要按下的按钮。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `ps4.send_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ps4.send_command
  data:
    entity_id: media_player.ps4
    command: ps
```

</details>

这会按下 `media_player.ps4` 上的 PS（PlayStation）按钮。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：要向其发送命令的 PlayStation 4 的实体 ID 或实体 ID 列表。
- **`command`**（`string`，必需）：要按下的按钮。

## 了解更多

**命令** 接受以下值之一，每个值模拟一个按钮：

- `up`：向上滑动
- `down`：向下滑动
- `left`：向左滑动
- `right`：向右滑动
- `enter`：确认
- `back`：返回
- `option`：Option
- `ps`：PS（PlayStation）
- `ps_hold`：长按 PS

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
