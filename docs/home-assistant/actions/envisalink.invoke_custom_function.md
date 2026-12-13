---
title: 调用自定义函数
action: envisalink.invoke_custom_function
domain: envisalink
description: 在 DSC 报警面板上触发 PGM 输出。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - envisalink.alarm_keypress
search: false
---

# 调用自定义函数

使用此动作在 DSC 报警面板上触发 PGM（可编程）输出，例如激活连接到面板的继电器或辅助输出。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中触发 PGM 输出：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Envisalink: 调用自定义函数**。
6. 输入要触发的 **分区** 和 **PGM** 输出编号。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Partition`**（必需）：要在其上触发 PGM 输出的报警面板分区。通常为 1。
- **`PGM`**（必需）：要在报警面板上触发的 PGM 输出编号（1-4）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `envisalink.invoke_custom_function`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: envisalink.invoke_custom_function
  data:
    partition: "1"
    pgm: 2
```

</details>

这将在分区 1 上触发 PGM 输出 2。

### YAML 中的选项

- **`partition`**（`string`，必需）：要在其上触发 PGM 输出的报警面板分区。通常为 1。
- **`pgm`**（`integer`，必需）：要在报警面板上触发的 PGM 输出编号（1-4）。

## 小贴士

- 此动作仅适用于 DSC 面板。
- 您必须在集成配置中设置报警面板的 `code` 参数，此动作才能正常工作。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：触发辅助输出

当输入布尔辅助元素被打开时，触发 PGM 输出以激活连接到面板的辅助输出，例如打开大门的继电器。

- **触发器**：状态改变：大门按钮打开
- **动作**：Envisalink: 调用自定义函数
  - **Partition**: `1`
  - **PGM**: `2`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
    alias: "Open the gate with a PGM output"
    triggers:
      - trigger: state
        entity_id: input_boolean.gate_button
        to: "on"
    actions:
      - action: envisalink.invoke_custom_function
        data:
          partition: "1"
          pgm: 2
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



- [报警键盘输入](/home-assistant/actions/envisalink.alarm_keypress/)：向 Envisalink 报警面板发送自定义键盘输入。
