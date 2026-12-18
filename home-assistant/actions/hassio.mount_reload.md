> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 重新加载网络存储挂载

使用此操作可以重新加载网络存储挂载，例如用于备份或媒体的网络共享。重新加载会重新连接挂载，当连接断开时（例如在您的 <abbr title="network-attached storage">NAS</abbr> 重启后）非常实用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重新加载网络存储挂载：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant Supervisor: Reload network storage mount**。
6. 选择要重新加载的网络存储 **Device**。
7. 选择 **Save**。

### UI 中的选项

- **`Device`**（必需）：要重新加载的网络存储挂载。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此操作引用为 `hassio.mount_reload`。它需要网络存储挂载的设备 ID：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.mount_reload
  data:
    device_id: a1b2c3d4e5f60718293a4b5c6d7e8f90
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要重新加载的网络存储挂载的设备 ID。

## 了解更多

- 只有管理员才能运行此操作。
- 此操作仅在您运行 Home Assistant Operating System 或 Supervised 安装方式时可用。在 Home Assistant Container 或 Home Assistant Core 上不可用。
- 每个网络存储挂载都有一个 **Connected** 二进制传感器。您可以将其用作触发器，在挂载断开连接时自动重新加载。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
