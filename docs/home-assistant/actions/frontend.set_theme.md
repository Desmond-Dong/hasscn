---
title: 设置主题
action: frontend.set_theme
domain: frontend
description: 设置 Home Assistant 默认使用的主题。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - frontend.reload_themes
search: false
---

# 设置主题

使用此动作设置 Home Assistant 默认使用的主题，可用于浅色模式，也可选择性地用于深色模式。一个常见用途是自动切换主题，例如晚上使用较暗的外观，白天使用较亮的外观。

在此处设置的主题会被保存，并在 Home Assistant 重启后恢复。如果有人在他们的[用户资料](/home-assistant/integrations/frontend/#applying-themes)中手动选择了主题，则该选择会覆盖此动作对该用户的效果。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置主题：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant frontend: Set theme**。
6. 选择要使用的 **主题**，以及可选的 **深色主题覆盖**。
7. 选择 **保存**。

### 界面中的选项

- **`Theme`**（可选）：默认使用的主题。选择 **default** 以使用标准的 Home Assistant 主题。
- **`Dark theme override`**（可选）：深色模式下使用的主题。如果未设置深色覆盖，则深色模式也会使用浅色模式的主题。

至少设置 **主题** 或 **深色主题覆盖** 中的一项。省略的任何选项都会保持其之前的值。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `frontend.set_theme`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: frontend.set_theme
  data:
    name: "default"
```

</details>

这会将默认的浅色模式主题恢复为标准的 Home Assistant 主题。

### YAML 中的选项

- **`name`**（`string`，可选）：默认使用的主题。使用 `default` 以使用标准的 Home Assistant 主题。
- **`name_dark`**（`string`，可选）：深色模式下使用的主题。使用 `none` 可移除深色模式覆盖，使深色模式也使用浅色模式的主题。

您必须至少设置 `name` 或 `name_dark` 中的一项。省略的任何选项都会保持其之前的值。

## 了解更多

- 主题必须先安装并启用，然后才能设置。参见[定义主题](/home-assistant/integrations/frontend/#defining-themes)。
- 只有管理员才能运行此动作。
- 某人在自己的[用户资料](/home-assistant/integrations/frontend/#applying-themes)中选择的主题会覆盖此动作对该用户的效果，并应用于其所有设备。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夜间使用深色主题，白天使用浅色主题

在日落时切换到较暗的主题，在日出时切换回较亮的主题。

- **触发器**：日落
- **触发器**：日出
- **动作**：设置主题，为每个触发器选择相应的主题

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Day and night theme"
  triggers:
    - trigger: sun.sunset
      id: "night"
    - trigger: sun.sunrise
      id: "day"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "night"
          sequence:
            - action: frontend.set_theme
              data:
                name: "HA Dark"
        - conditions:
            - condition: trigger
              id: "day"
          sequence:
            - action: frontend.set_theme
              data:
                name: "HA Light"
```

</details>

</details>

### 自动化：在启动时应用您偏好的浅色和深色主题

在 Home Assistant 每次启动时同时设置浅色模式主题和深色模式覆盖，使每个用户和设备都回退到您偏好的外观。

- **触发器**：Home Assistant
  - **事件**：启动
- **动作**：Home Assistant frontend: Set theme
  - **主题**：`HA Light`
  - **深色主题覆盖**：`HA Dark`

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Apply preferred themes on startup"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: frontend.set_theme
      data:
        name: "HA Light"
        name_dark: "HA Dark"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [重新加载主题](/home-assistant/actions/frontend.reload_themes/)：从您的 configuration.yaml 文件中重新加载主题配置。
