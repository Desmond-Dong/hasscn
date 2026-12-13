---
title: 设置房间温度
action: mill.set_room_temperature
domain: mill
description: 为 Mill 房间设置离家、舒适和睡眠温度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置房间温度

使用此动作在 Mill 应用中设置房间的温度。您通过房间名称来标识房间，并为其设置离家、舒适和睡眠温度中的任意一项。

这在自动化中非常实用，例如，在您外出时降低房间的舒适温度，并在您到家之前再将其调高。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置房间温度：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mill: Set room temperature**。
6. 输入 **房间名称**，并设置您想要更改的温度。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Room name`**（必需）：要更改的房间的名称。
- **`Away temperature`**（可选）：离家模式下的房间温度。
- **`Comfort temperature`**（可选）：舒适模式下的房间温度。
- **`Sleep temperature`**（可选）：睡眠模式下的房间温度。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `mill.set_room_temperature`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mill.set_room_temperature
  data:
    room_name: "Kitchen"
    comfort_temp: 21
```

</details>

这会将厨房房间的舒适温度设置为 21 度。

### YAML 中的选项

- **`room_name`**（`string`，必需）：要更改的房间的名称。
- **`away_temp`**（`integer`，可选）：离家模式下的房间温度。
- **`comfort_temp`**（`integer`，可选）：舒适模式下的房间温度。
- **`sleep_temp`**（`integer`，可选）：睡眠模式下的房间温度。

## 了解更多

- 房间名称必须与 Mill 应用中配置的房间相匹配。
- 您只需设置想要更改的温度。留空的温度将保持不变。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：外出时降低舒适温度

当所有人都离开家时，降低客厅的舒适温度以节省能源。

- **触发器**：状态改变
  - **实体**：Home 地理位置区域
  - **到**：0
- **动作**：Mill: Set room temperature

<details>
<summary>外出时降低温度的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lower Mill living room temperature when away"
  triggers:
    - trigger: state
      entity_id: zone.home
      to: "0"
  actions:
    - action: mill.set_room_temperature
      data:
        room_name: "Living room"
        comfort_temp: 17
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
