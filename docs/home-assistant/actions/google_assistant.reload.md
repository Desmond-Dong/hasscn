---
title: 重新加载 Google Home
action: google_assistant.reload
domain: google_assistant
description: 从 YAML 重新加载手动配置的 Google Home 配置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 重新加载 Google Home

**重新加载 Google Home** 动作会从 YAML 重新加载手动配置的 [Google Home](/home-assistant/integrations/google_assistant/) 配置。当你修改了 `configuration.yaml` 中的 `google_assistant` 部分（例如暴露了哪些实体（entity）、它们的名称和别名）之后，可以使用它来应用更改，而无需重启 Home Assistant。

如果你配置了 `service_account`，Home Assistant 随后会请求 Google [同步你的设备](/home-assistant/integrations/google_assistant/#utilize-device-sync)，这样 Google Home 应用就能立即显示更改。

只有拥有管理员权限的用户才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化（automation）或脚本（script）中使用此动作：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Reload**。
6. 选择 **Save**。

你也可以从 [![Open **Settings** > **Tools** > **YAML** in your Home Assistant instance.](https://my.home-assistant.io/badges/server_controls.svg)](https://my.home-assistant.io/redirect/server_controls/) 重新加载 Google Home 配置。

此动作不支持目标（target）。在用户界面中，系统不会提示你选择区域（area）、设备（device）、实体或标签（label）。

### 用户界面中的选项

此动作在用户界面中没有额外选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `google_assistant.reload`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_assistant.reload
```

</details>

### YAML 中的选项

此动作在 YAML 中没有额外选项。

## 了解更多

- 更改 `project_id` 或 `service_account` 需要重启。此动作会报告错误并保留当前配置。
- Google 仅在首次添加设备时使用 `room` 提示，因此更改它不会移动已经位于 Google Home 中的设备。
- 如果你的 YAML 配置无效，Home Assistant 会显示错误并保留当前的 Google Home 配置。
- 要从 YAML 配置中移除 `google_assistant`，请重启 Home Assistant。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：从仪表盘按钮重新加载

如果你经常编辑 Google Home 配置，可以在仪表盘（dashboard）上添加一个按钮来应用更改。此示例使用一个需要单独创建的 **Button** 辅助元素。

- **触发器**：State
  - **实体**：Reload Google Home（`input_button.reload_google_home`）
- **动作**：Reload

<details>
<summary>通过仪表盘按钮重新加载的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Reload Google Home from a button"
  triggers:
    - trigger: state
      entity_id: input_button.reload_google_home
  actions:
    - action: google_assistant.reload
```

</details>

</details>

### 自动化：每晚应用配置更改

如果你在文件编辑器中编辑 YAML 配置，又不想手动重新加载，可以每晚重新加载一次 Google Home。你的更改会在第二天早上之前显示在 Google Home 应用中。

- **触发器**：Time
  - **At**：03:00
- **动作**：Reload

<details>
<summary>每晚重新加载的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Reload Google Home every night"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: google_assistant.reload
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
