---
title: 更改设置
action: home_connect.change_setting
domain: home_connect
description: 更改 Home Connect 电器上的某项设置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - home_connect.set_program_and_options
  - home_connect.start_selected_program
search: false
---

# 更改设置

使用此动作可更改 Home Connect 电器上的某项设置，例如开启童锁或将电器切换到其他模式。你需要选择电器、要更改的设置以及要设置的值。

设置通过其 Home Connect 键来标识，例如 `BSH.Common.Setting.ChildLock`。该值可以是文本、整数或开关，具体取决于该设置所期望的类型。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中更改设置：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在动作列表中，搜索并选择 **Home Connect: 更改设置**。
6. 选择你要更改的电器。
7. 输入设置的键以及要设置的值。
8. 选择 **保存**。

### 界面中的选项

- **`Device`**：你要更改的 Home Connect 电器。
- **`Key`**：要更改的设置的键，例如 `BSH.Common.Setting.ChildLock`。
- **`Value`**：要为该设置设置的值。可接受的值取决于该设置。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `home_connect.change_setting`。一个开启童锁的基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: home_connect.change_setting
  data:
    device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
    key: "BSH.Common.Setting.ChildLock"
    value: true
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：你要更改的 Home Connect 电器的设备 ID。
- **`key`**（`string`，必需）：要更改的设置的键，例如 `BSH.Common.Setting.ChildLock`。
- **`value`**（`string`，必需）：要为该设置设置的值。可接受的值取决于该设置，可以是文本、数字或开关（`true` 或 `false`）。

## 须知

- 你可以更改哪些设置取决于你的电器。Home Connect API 并不总是与 Home Connect 应用一致，因此应用中可用的某些设置可能无法通过 Home Assistant 生效。
- 该值必须与设置所期望的类型匹配。开关使用 `true` 或 `false`，而其他设置则期望文本或整数。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：离家时锁定电器控制

当所有人都离开时，开启烤箱的童锁，这样在你外出期间就无法更改控制。

- **触发器**：状态改变
  - **实体**：家庭区域
  - **到**：0
- **动作**：Home Connect: 更改设置
  - **键**：`BSH.Common.Setting.ChildLock`
  - **值**：`True`
  - **设备 ID**：`a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "离家时锁定烤箱控制"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  actions:
    - action: home_connect.change_setting
      data:
        device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
        key: "BSH.Common.Setting.ChildLock"
        value: true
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




- [启动已选程序](/home-assistant/actions/home_connect.start_selected_program/)：启动 Home Connect 家电上已选择的程序。
