---
title: 添加 All-Link
action: insteon.add_all_link
domain: insteon
description: 将 Insteon 调制解调器置于 All-Linking 模式以链接设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - insteon.delete_all_link
  - insteon.add_default_links
search: false
---

# 添加 All-Link

**Insteon: Add All-Link** 动作会将 Insteon 调制解调器（IM）置于 All-Linking 模式，以便您将设备链接到它。调制解调器可以作为控制器（controller）或响应器（responder）进行链接。

当您想要在调制解调器和设备之间手动建立 All-Link 时，此功能非常有用，例如用于扩展或修复让您的 Insteon 设备相互通信的链接。

启动此动作后，请在设备上完成链接：如果调制解调器是控制器，请将其置于链接模式，然后按下设备上的 SET 按钮。如果调制解调器是响应器，请先按下设备上的 SET 按钮，然后将调制解调器置于链接模式。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动 All-Linking 模式：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Insteon: Add All-Link**。
6. 输入 **Group** 编号并选择 **Mode**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### 用户界面中的选项

- **`Group`**（必需）：All-Link 组编号。
- **`Mode`**（必需）：Insteon 调制解调器的链接模式，为 `controller` 或 `responder`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `insteon.add_all_link`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: insteon.add_all_link
  data:
    group: 1
    mode: controller
```

</details>

这会将调制解调器置于组 1 的控制器 All-Linking 模式。

### YAML 中的选项

- **`group`**（`integer`，必需）：All-Link 组编号。
- **`mode`**（`string`，必需）：Insteon 调制解调器的链接模式。设置为 `controller` 或 `responder`。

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



- [删除 All-Link](/home-assistant/actions/insteon.delete_all_link/)：从 Insteon 调制解调器和设备中删除一条 All-Link 记录。




- [添加默认链接](/home-assistant/actions/insteon.add_default_links/)：在设备与 Insteon 调制解调器之间添加默认链接。
