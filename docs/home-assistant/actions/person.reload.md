---
title: 重新加载人员
action: person.reload
domain: person
description: 从 YAML 配置中重新加载人员。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 重新加载人员

**Person: Reload persons**（人员：重新加载人员）动作会从 YAML 重新加载人员定义。在修改了 YAML 定义的人员并希望 Home Assistant 无需重启即可应用这些更改时，可以使用该动作。

此动作仅重新加载在 YAML 中定义的人员。它不会更改您在 UI 中管理的人员。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）以新建一个。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加触发器。脚本不需要触发器。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **Person: Reload persons**（人员：重新加载人员）。
6. 选择 **Save**（保存）。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

此动作在 UI 中没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `person.reload`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: person.reload
```

</details>

这会重新加载在 YAML 中定义的人员。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 此动作仅重新加载 YAML 定义的人员。
- 您在 UI 中添加或编辑的人员不会被此动作更改。
- 如果您没有修改过 YAML，运行此动作不会产生任何可见的变化。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：从辅助元素重新加载 YAML 定义的人员

如果您想通过仪表盘简单地应用人员更改，可以单独创建一个 辅助元素，并让它触发此动作。

- **触发器**：状态改变
  - **实体**：Reload persons 辅助元素
  - **到**：On
- **动作**：Person: Reload persons

<details>
<summary>从辅助元素重新加载人员的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Reload persons from a helper"
  triggers:
    - trigger: state
      entity_id: input_boolean.reload_persons
      to: "on"
  actions:
    - action: person.reload
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.reload_persons
```

</details>

</details>

### 自动化：在定时同步后重新加载 YAML 定义的人员

如果另一个进程在设定时间之前更新了您的人员 YAML，您可以调度此动作，让 Home Assistant 自动获取这些更改。

- **触发器**：时间
  - **在时间**：`03:05`
- **动作**：Person: Reload persons

<details>
<summary>在定时同步后重新加载人员的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Reload persons after nightly YAML sync"
  triggers:
    - trigger: time
      at: "03:05:00"
  actions:
    - action: person.reload
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
