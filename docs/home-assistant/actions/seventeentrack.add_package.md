---
title: 添加包裹
action: seventeentrack.add_package
domain: seventeentrack
description: 通过跟踪号将包裹添加到 17Track。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - seventeentrack.get_packages
  - seventeentrack.archive_package
search: false
---

# 添加包裹

**17TRACK: Add a package** 动作会通过跟踪号将包裹添加到您的 17Track 账户，让 17Track 开始为您跟踪该包裹。

当您想直接从 Home Assistant 开始跟踪某个货运包裹时，这个功能非常实用，例如通过一个从订单确认邮件中读取跟踪号的自动化。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中添加包裹：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **17TRACK: Add a package**。
6. 选择 **17Track 服务**，然后输入 **Package tracking number to add** 和 **Package friendly name**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，您通过 **17Track 服务** 字段来选择 17Track 服务，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

- **`17Track service`**（必需）：要将包裹添加到的 17Track 服务。
- **`Package tracking number to add`**（必需）：要添加的包裹的跟踪号。
- **`Package friendly name`**（必需）：要为包裹设置的友好名称。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `seventeentrack.add_package`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: seventeentrack.add_package
  data:
    config_entry_id: 2b4be47a1fa7c3764f14cf756dc98991
    package_tracking_number: RU0103445624A
    package_friendly_name: "Example package"
```

</details>

这会以给定的友好名称将包裹添加到 17Track。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要将包裹添加到的 17Track 服务配置条目的 ID。
- **`package_tracking_number`**（`string`，必需）：要添加的包裹的跟踪号。
- **`package_friendly_name`**（`string`，必需）：要为包裹设置的友好名称。

## 背景知识

- 将此动作与仪表盘 辅助元素 结合使用，可以创建一个自动化，当您在仪表盘中输入新包裹数据时，自动将包裹添加到 17Track：
  - 为以下每个必填字段创建一个 [input text](/home-assistant/integrations/input_text/) 辅助元素：**Package tracking number to add**、**Package friendly name** 和 **17Track 服务**，然后将它们添加到仪表盘的新卡片中。
  - 由于 **17Track 服务**（`config_entry_id`）的值一旦设置就不会改变，您可以在辅助元素中预先填写并保持固定。每次添加包裹时，只需填写前两个辅助元素。
  - 您还可以创建一个 [input button](/home-assistant/integrations/input_button/) 辅助元素，并将其添加为自动化的触发器，具体请参阅[通过在仪表盘辅助元素中输入所有包裹数据来跟踪包裹的自动化示例](/home-assistant/actions/seventeentrack.add_package/#automation-track-a-package-by-entering-all-package-data-in-dashboard-helpers)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：通过在仪表盘辅助元素中输入跟踪号来跟踪包裹

当保存新跟踪号的辅助元素发生变化时，将该包裹添加到 17Track。

- **触发器**：状态改变
  - **实体**：Tracking number（`input_text.tracking_number`）
- **动作**：17TRACK: Add a package

<details>
<summary>使用文本辅助元素添加包裹的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Track new package"
  triggers:
    - trigger: state
      entity_id: input_text.tracking_number
  actions:
    - action: seventeentrack.add_package
      data:
        config_entry_id: 2b4be47a1fa7c3764f14cf756dc98991
        package_tracking_number: "{{ states('input_text.tracking_number') }}"
        package_friendly_name: "New order"
```

</details>

</details>

### 自动化：通过在仪表盘辅助元素中输入所有包裹数据来跟踪包裹

在仪表盘的专用卡片中输入新包裹的跟踪号和友好名称，然后按下按钮启动此自动化。自动化会读取已添加的两个文本辅助元素，如果跟踪号不为空，则将这些值作为数据传递给 **17TRACK: Add a package** 动作。之后，它会清空输入字段以备下次使用。

- **触发器**：状态改变
  - **实体**：Add package to 17Track（`input_button.add_package_to_17track`）
- **条件**：Template
- **动作**：17TRACK: Add a package
- **动作**：Input text: Set input text value
  - **目标**：Package tracking number
- **动作**：Input text: Set input text value
  - **目标**：Package friendly name

<details>
<summary>使用仪表盘辅助元素添加包裹的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Add package to 17Track from dashboard helpers"
  triggers:
    - trigger: state
      entity_id: input_button.add_package_to_17track
  conditions:
    - condition: template
      value_template: >
        {{ states('input_text.package_tracking_number') | length > 0 }}
  actions:
    - action: seventeentrack.add_package
      data:
        config_entry_id: >
          {{ states('input_text.seventeentrack_config_entry_id') }}
        package_tracking_number: >
          {{ states('input_text.package_tracking_number') }}
        package_friendly_name: >
          {{ states('input_text.package_friendly_name') }}
    - action: input_text.set_value
      target:
        entity_id: input_text.package_tracking_number
      data:
        value: ""
    - action: input_text.set_value
      target:
        entity_id: input_text.package_friendly_name
      data:
        value: ""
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



- [获取包裹](/home-assistant/actions/seventeentrack.get_packages/)：查询 17Track API 以获取最新的包裹数据。




- [归档包裹](/home-assistant/actions/seventeentrack.archive_package/)：按跟踪号在 17Track 中归档包裹。
