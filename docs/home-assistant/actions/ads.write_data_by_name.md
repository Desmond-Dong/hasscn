---
title: 按名称写入数据
action: ads.write_data_by_name
domain: ads
description: 将一个值写入已连接的 ADS 设备上的变量。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 按名称写入数据

使用此动作（action）将一个值写入已连接的 ADS 设备上的变量，通过变量名进行标识。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中写入一个值：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **ADS: 按名称写入数据**。
6. 输入 **ADS 变量** 名称，选择 **ADS 类型**，并设置要写入的 **值**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。

### 用户界面中的选项

- **`ADS variable`**（必需）：要写入的变量名称。要访问 TwinCAT2 上的全局变量，请在前面加一个点，例如 `.myvariable`。对于 TwinCAT3，请使用诸如 `GVL.myvariable` 的名称。
- **`ADS type`**（必需）：要写入的变量的数据类型。该值在写入之前会被转换为此类型。
- **`Value`**（必需）：要写入变量的值。对于整数类型请输入整数，对于 `real` 和 `lreal` 请输入带小数的数字（例如 `21.5`），对于 `bool` 请输入 `1` 或 `0`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `ads.write_data_by_name`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ads.write_data_by_name
  data:
    adsvar: ".myvariable"
    adstype: int
    value: 123
```

</details>

这会将值 `123` 作为整数写入变量 `.myvariable`。

### YAML 中的选项

- **`adsvar`**（`string`，必需）：要写入的变量名称。要访问 TwinCAT2 上的全局变量，请在前面加一个点， 例如 `.myvariable`。对于 TwinCAT3，请使用诸如 `GVL.myvariable` 的名称。
- **`adstype`**（`string`，必需）：要写入的变量的数据类型。可以是 `bool`、`byte`、 `dint`、`dword`、`int`、`lreal`、`real`、`sint`、`udint`、`uint`、 `usint` 或 `word` 之一。该值在写入之前会被转换为此类型。
- **`value`**（`[integer, float, boolean]`，必需）：要写入变量的值。对于整数类型请使用整数，对于 `real` 和 `lreal` 请使用带小数的数字，对于 `bool` 请使用 `true` 或 `false`。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当辅助元素（helper）变化时写入设定值

每当输入数字辅助元素发生变化时，就向 PLC 变量写入一个新值，例如将温度设定值从 Home Assistant 推送到您的 ADS 设备。

- **触发器**：状态改变：设定值辅助元素发生变化
- **动作**：ADS: 按名称写入数据
  - **ADS 变量**：`.setpoint`
  - **ADS 类型**：`real`
  - **值**：`21.5`

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Push the setpoint to the PLC"
    triggers:
      - trigger: state
        entity_id: input_number.heating_setpoint
    actions:
      - action: ads.write_data_by_name
        data:
          adsvar: ".setpoint"
          adstype: real
          value: "{{ states('input_number.heating_setpoint') }}"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
