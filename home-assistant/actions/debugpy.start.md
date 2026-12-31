> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 启动

**远程 Python 调试器：启动**动作会在 Home Assistant 运行时注入并启动远程 Python 调试器。

它适用于您在加载[远程 Python 调试器](/home-assistant/integrations/debugpy/index.md)集成时将 `start` 选项设置为 `false` 的情况。此时调试器不会干扰系统运行，直到您需要它时，通过此动作即可启用它而无需重启。这样，在您想要连接调试器之前，系统的性能和内存开销都不会受到调试器的影响。

:::important
只有拥有管理员权限的用户才能运行此动作。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **远程 Python 调试器：启动**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作写作 `debugpy.start`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: debugpy.start
```

</details>

这将使用您集成配置中的主机和端口来注入并启动调试器。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 相关信息

- 调试器一旦启动，就没有可以再次停止它的动作。要停止它，请重启 Home Assistant。
- 调试器监听的主机和端口来自[集成配置](/home-assistant/integrations/debugpy/index.md)，而不是来自此动作。
- 任何能够访问调试器端口的人都可以在您的 Home Assistant 实例上运行代码，因此请只在您信任的网络上启动它。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
