---
title: 设备刷新
action: deconz.device_refresh
domain: deconz
description: 从 deCONZ 刷新可用设备列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - deconz.configure
  - deconz.remove_orphaned_entries
search: false
---

# 设备刷新

使用此操作刷新 deCONZ 提供的设备列表。当添加新传感器时，deCONZ 会自动通知 Home Assistant，但某些其他设备类型不会自动发出信号。运行此操作可以在不重启 Home Assistant 的情况下获取这些设备。

:::important
只有拥有管理员权限的用户才能运行此操作。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此操作：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **deCONZ: 设备刷新**。
6. 填写您想要使用的选项。
7. 选择**保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Bridge identifier`**：每个 deCONZ 硬件的唯一字符串。您可以在集成名称中找到它。如果您运行多个 deCONZ 集成，这会很有用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `deconz.device_refresh`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: deconz.device_refresh
```

</details>

这将刷新您主 deCONZ 网关上的可用设备。

### YAML 中的选项

- **`bridgeid`**（`string`，可选）：每个 deCONZ 硬件的唯一字符串。您可以在集成名称中找到它。如果您运行多个 deCONZ 集成，这会很有用。

## 值得了解

- 如果您未提供网桥标识符，并且运行了多个 deCONZ 集成，则此操作将使用您的主 deCONZ 网关。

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



- [配置](/home-assistant/actions/deconz.configure/)：设置 deCONZ 中设备端点的某个属性，或 deCONZ 服务本身的属性。




- [移除孤立条目](/home-assistant/actions/deconz.remove_orphaned_entries/)：清理 deCONZ 不再提供的设备和实体注册表条目。
