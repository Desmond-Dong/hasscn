---
title: 设置警报面板时间
action: risco.set_time
domain: risco
description: 设置 Risco 警报面板的时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置警报面板时间

使用此操作来设置 Risco 警报面板的时钟，例如在断电或时间变更后使其与 Home Assistant 保持同步。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置警报面板时间：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Risco: Set the alarm panel time**。
6. 选择要设置的警报面板对应的 **Config entry**，并可选择设置 **Time**。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Config entry`**（必需）：要设置时间的 Risco 警报面板。
- **`Time`**（可选）：要发送到警报面板的时间。留空则使用 Home Assistant 系统时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `risco.set_time`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: risco.set_time
  data:
    config_entry_id: 1b9a8a9d2c3e4f5061728394a5b6c7d8
```

</details>

这会将警报面板的时钟设置为当前的 Home Assistant 系统时间。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要设置时间的 Risco 警报面板。
- **`time`**（`datetime`，可选）：要发送到警报面板的时间。留空则使用 Home Assistant 系统时间。

## 了解更多

- 仅在本地连接时才能设置面板时间，通过 Risco Cloud 则不可用。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：保持警报面板时钟同步

每晚将警报面板时钟与 Home Assistant 系统时间重新同步，使其在断电或夏令时变更后仍保持准确。

- **触发器**：时间：03:00:00
- **动作**：Risco: Set the alarm panel time
  - **Config entry**：您的 Risco 警报面板

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Sync the Risco alarm panel clock"
    triggers:
      - trigger: time
        at: "03:00:00"
    actions:
      - action: risco.set_time
        data:
          config_entry_id: 1b9a8a9d2c3e4f5061728394a5b6c7d8
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
