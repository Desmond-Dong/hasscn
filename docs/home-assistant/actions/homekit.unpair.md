---
title: 取消配对配件或桥接器
action: homekit.unpair
domain: homekit
description: 强制移除配件的所有配对，以便重新配对。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homekit.reload
  - homekit.reset_accessory
search: false
---

# 取消配对配件或桥接器

**HomeKit Bridge: 取消配对配件或桥接器** 动作会强制移除配件的所有配对，以便你能够重新配对。当配件不再响应，且你希望避免删除并重新添加集成条目时，请使用此动作。

有时，由于配对失败，已配对设备的公钥会丢失，这可能导致一个或多个设备将该配件显示为不可用。取消配对并重新配对可确保集成拥有每个已配对客户端的公钥。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中取消配对配件：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建** 以开始一个新的。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **HomeKit Bridge: 取消配对配件或桥接器**。
6. 选择要取消配对的 **设备**。
7. 选择 **保存**。

### UI 中的选项

- **`Device`**（必需）：要取消配对的设备。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `homekit.unpair`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homekit.unpair
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
```

</details>

这会移除所选设备的所有配对，以便你能够重新配对。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要取消配对的配件或桥接器的设备 ID。

## 注意事项

- 取消配对后，配件的行为就像首次设置一样。你需要恢复其名称、分组、房间、场景和自动化设置。
- 当你从 UI 设置 HomeKit 时，此动作可避免有时耗时的删除并重新创建集成条目的过程。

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



- [重新加载](/home-assistant/actions/homekit.reload/)：重新加载 HomeKit 并重新处理 YAML 配置。




- [重置配件](/home-assistant/actions/homekit.reset_accessory/)：重置某个 HomeKit 配件。
