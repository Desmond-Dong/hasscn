---
title: 添加 URL
action: adguard.add_url
domain: adguard
description: 向 AdGuard Home 添加新的过滤器订阅。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - adguard.remove_url
  - adguard.enable_url
  - adguard.disable_url
  - adguard.refresh
  - adguard.pause_protection
search: false
---

# 添加 URL

**AdGuard Home: 添加 URL** 动作会让 AdGuard Home 订阅新的过滤器列表。AdGuard Home 会从你提供的 URL 下载规则，并开始屏蔽该列表中的域名。

当你只想在需要时才启用额外的屏蔽列表时，这会很方便。例如，在考试周使用更严格的列表，或在节假日前后使用季节性列表，而不必在 AdGuard Home 界面中手动添加。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本添加过滤器订阅：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开已有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **AdGuard Home: 添加 URL**。
6. 输入订阅的 **名称** 和过滤器列表的 **URL**。
7. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

### 界面中的选项

- **`Name`**（必需）：过滤器订阅的名称。
- **`URL`**（必需）：要订阅的过滤器 URL，其中包含过滤规则。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `adguard.add_url`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: adguard.add_url
  data:
    name: "Example blocklist"
    url: "https://www.example.com/filter/1.txt"
```

</details>

这会让 AdGuard Home 订阅给定 URL 处的过滤器列表。

### YAML 中的选项

- **`name`**（`string`，必需）：过滤器订阅的名称。
- **`url`**（`string`，必需）：要订阅的过滤器 URL，其中包含过滤规则。

## 了解事项

- 新添加的订阅会立即启用。
- AdGuard Home 在下载完列表之前不会按新规则进行屏蔽。要立即应用这些规则，请在此动作之后执行 [刷新](/home-assistant/actions/adguard.refresh/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在学习时间添加更严格的屏蔽列表

当学习时间开始时，订阅额外的屏蔽列表，并刷新 AdGuard Home，使规则立即生效。

- **触发器**：状态改变
  - **实体**：学习时间辅助元素
  - **变为**：开启
- **动作**：AdGuard Home: 添加 URL，随后是 AdGuard Home: 刷新

<details>
<summary>在学习时间添加屏蔽列表的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Add study-time blocklist"
  triggers:
    - trigger: state
      entity_id: input_boolean.study_time
      to: "on"
  actions:
    - action: adguard.add_url
      data:
        name: "Study-time blocklist"
        url: "https://www.example.com/study-blocklist.txt"
    - action: adguard.refresh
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



- [移除 URL](/home-assistant/actions/adguard.remove_url/)：从 AdGuard Home 中移除一个过滤器订阅。




- [启用 URL](/home-assistant/actions/adguard.enable_url/)：启用 AdGuard Home 中的过滤订阅。




- [禁用 URL](/home-assistant/actions/adguard.disable_url/)：禁用 AdGuard Home 中的过滤器订阅。




- [刷新](/home-assistant/actions/adguard.refresh/)：刷新 AdGuard Home 中的所有过滤订阅。




- [暂停保护](/home-assistant/actions/adguard.pause_protection/)：在 AdGuard Home 中暂停保护一段指定的时间，之后 AdGuard Home 会重新启用保护。
