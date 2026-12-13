---
title: 启动已选程序
action: home_connect.start_selected_program
domain: home_connect
description: 启动 Home Connect 家电上已选择的程序。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - home_connect.set_program_and_options
  - home_connect.change_setting
search: false
---

# 启动已选程序

使用此动作启动 Home Connect 家电上已选择的程序，例如开始您之前在设备本身上设置的洗涤程序。您可以传入仅限启动的选项，以便在程序开始时应用它们。您还可以使用此动作更新已激活但正在等待延迟启动的程序上的这些仅限启动的选项。

如果当前有程序正在运行，该动作会使用您的选项重新启动该程序。如果没有程序在运行，它会启动设备上已选择的程序。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启动已选程序：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 从动作列表中搜索并选择 **Home Connect: 启动已选程序**。
6. 选择您要启动的家电。
7. 可选：设置程序应何时开始或结束。
8. 选择 **保存**。

### 界面中的选项

- **`Device`**：您要启动其已选程序的 Home Connect 家电。
- **`Start in relative`**（可选）：程序应何时开始，以从现在起的秒数表示。例如，9000 表示 2 小时 30 分钟后。
- **`Finish in relative`**（可选）：程序应何时结束，以从现在起的秒数表示。例如，9000 表示 2 小时 30 分钟后。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `home_connect.start_selected_program`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: home_connect.start_selected_program
  data:
    device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：您要启动其已选程序的 Home Connect 家电的设备 ID。
- **`b_s_h_common_option_start_in_relative`**（`integer`，可选）：程序应何时开始，以从现在起的秒数表示。例如，9000 表示 2 小时 30 分钟后。
- **`b_s_h_common_option_finish_in_relative`**（`integer`，可选）：程序应何时结束，以从现在起的秒数表示。例如，9000 表示 2 小时 30 分钟后。

## 了解更多

- 此动作只能启动已选择的程序。要首先选择程序，请使用 [设置程序和选项](/home-assistant/actions/home_connect.set_program_and_options/) 动作。
- 开始和结束时间选项是仅限启动的选项。它们会在程序开始时应用，或者在您更新正在等待延迟启动的程序时应用。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：启动已选程序并设置延迟结束

启动洗衣机上已选择的任何程序，并设置为两小时后结束，这样您到家时衣物就洗好了。

- **触发器**：状态改变
  - **实体**：You person
  - **到**：Away
- **动作**：Home Connect: 启动已选程序
  - **Finish in relative**：`7200` 秒
  - **设备 ID**：`a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start the washer to finish in two hours"
  triggers:
    - trigger: state
      entity_id: person.you
      to: "not_home"
  actions:
    - action: home_connect.start_selected_program
      data:
        device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
        b_s_h_common_option_finish_in_relative: 7200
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



- [设置程序和选项](/home-assistant/actions/home_connect.set_program_and_options/)：在 Home Connect 家电上启动或选择一个程序，或为当前活动或已选程序设置选项。




- [更改设置](/home-assistant/actions/home_connect.change_setting/)：更改 Home Connect 电器上的某项设置。
