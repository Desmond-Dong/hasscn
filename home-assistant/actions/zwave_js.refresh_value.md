> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 刷新值

使用此动作强制刷新一个或多个 Z-Wave 实体的值。当您怀疑某个实体的状态已过时，并希望 Home Assistant 向设备询问其当前值时，此动作非常实用。

此动作会在您的 Z-Wave 网络上产生额外的通信流量，因此请谨慎使用。电池供电设备的更新可能需要一些时间才能到达，因为设备只会在下次唤醒时才响应。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中刷新值：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在动作列表中，搜索并选择 **Z-Wave: Refresh values**。
6. 选择要刷新的 Z-Wave 实体。
7. 选择 **Save**。

### 用户界面中的选项

- **`Entities`**：要刷新的一个或多个实体。
- **`Refresh all values`**（可选）：开启时，刷新所有被监视的值。关闭时，仅刷新主要值。默认为关闭。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作引用为 `zwave_js.refresh_value`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.refresh_value
  target:
    entity_id: sensor.family_room_motion
```

</details>

### YAML 中的选项

- **`entity_id`**（`[string, list]`，必需）：要刷新的实体 ID 或实体 ID 列表。
- **`refresh_all_values`**（`boolean`，可选，默认 `false`）：为 true 时，刷新所有被监视的值。为 false 时，仅刷新主要值。

## 了解更多

- 此动作会产生额外的 Z-Wave 通信流量。请谨慎使用，而不要在频繁的计划中调用。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
