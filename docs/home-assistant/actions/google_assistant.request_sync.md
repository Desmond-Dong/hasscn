---
title: 请求同步
action: google_assistant.request_sync
domain: google_assistant
description: 让 Google 从 Home Assistant 重新同步您的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 请求同步

使用此动作让 Google 再次从 Home Assistant 同步您的设备。同步后，Google Home 应用会显示您当前公开的设备，包括新增或移除的设备。这与说“Hey Google, sync my devices”的效果相同。

此动作适用于手动 [Google Home](/home-assistant/integrations/google_assistant/) 设置。如果您使用 Home Assistant Link，则不需要它：当您更改公开的实体（entity）时，Home Assistant Link 会自动为您与 Google 同步设备。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中请求同步：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Home: Request sync**。
6. 在自动化中，输入 **Agent user ID**。请参阅下方的选项。
7. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

- **`Agent user ID`**（可选）：需要同步其 Google 账户的 Home Assistant 用户的 ID。只有在自动化中才需要此项，因为自动化不会以特定用户身份运行。当您自己运行此动作时，将使用您自己的用户。要查找用户 ID，请前往 **Settings** > **People**，打开 **Users** 标签页，然后选择该用户。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `google_assistant.request_sync`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_assistant.request_sync
  data:
    agent_user_id: "YOUR_USER_ID"
```

</details>

这会让 Google 同步与该 Home Assistant 用户关联的 Google 账户的设备。

### YAML 中的选项

- **`agent_user_id`**（`string`，可选）：需要同步其 Google 账户的 Home Assistant 用户的 ID。仅当动作不以特定用户身份运行时才需要，例如在自动化中。

## 了解更多

- 此动作需要在您的 Google Home YAML 配置中包含 `service_account`。否则同步将失败，并且 Home Assistant 会记录一条错误。请参阅 [Utilize device sync](/home-assistant/integrations/google_assistant/#utilize-device-sync)。
- 如果未提供 agent user ID 且动作不以用户身份运行，则不会同步任何内容，Home Assistant 会记录一条警告。
- 如果同步失败并出现错误，请参阅 Google Home 页面上的 [Troubleshooting](/home-assistant/integrations/google_assistant/#troubleshooting)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：Home Assistant 启动后与 Google 同步

当您在 YAML 配置中添加或移除设备时，可以使用 [`google_assistant.reload`](/home-assistant/actions/google_assistant.reload/) 动作，它会立即让 Google 进行同步。此自动化涵盖重启的情况：它在 Home Assistant 启动后让 Google 同步，以便 Google Home 应用显示您的设备。

- **触发器**：Home Assistant
  - **Event**：Start
- **动作**：Google Home: Request sync
  - **Agent user ID**：您的 Home Assistant 用户 ID

<details>
<summary>重启后与 Google 同步的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Sync devices with Google after a restart"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: google_assistant.request_sync
      data:
        agent_user_id: "YOUR_USER_ID"
```

</details>

</details>

### 自动化：添加新实体时与 Google 同步

当新实体添加到 Home Assistant 时，让 Google 进行同步，这样新设备就会显示在 Google Home 应用中，而无需说“Hey Google, sync my devices”。

- **触发器**：Manual event received
  - **Event type**：`entity_registry_updated`
  - **Event data**：`action: create`
- **动作**：Google Home: Request sync
  - **Agent user ID**：您的 Home Assistant 用户 ID

<details>
<summary>添加实体时与 Google 同步的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Sync devices with Google when an entity is added"
  triggers:
    - trigger: event
      event_type: entity_registry_updated
      event_data:
        action: create
  actions:
    - action: google_assistant.request_sync
      data:
        agent_user_id: "YOUR_USER_ID"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
