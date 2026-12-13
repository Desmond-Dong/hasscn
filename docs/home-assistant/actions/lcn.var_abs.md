---
title: 设置绝对变量
action: lcn.var_abs
domain: lcn
description: 设置变量或设定点的绝对值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lcn.var_rel
  - lcn.var_reset
  - lcn.lock_regulator
search: false
---

# 设置绝对变量

此操作将 LCN 模块上的变量或设定点设置为固定值。使用它可以将已知值（例如目标温度）写入调节器设定点。

:::important
请确保 LCN 模块已正确配置以提供对所定义变量的访问。否则，模块可能会出现意外行为或返回错误消息。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置变量的绝对值：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: 设置绝对变量**。
6. 在 **设备** 字段中选择 LCN 模块或分组，然后选择 **变量**。
7. _可选_：在 **值** 中输入变量或设定点的值。
8. 选择 **保存**。

此操作不支持目标。您需要通过 **设备** 字段选择 LCN 模块或分组。

### 用户界面中的选项

- **`Device`**（必需）：要向其发送命令的 LCN 模块或分组。
- **`Variable`**（必需）：变量或设定点名称。
- **`Value`**（可选）：要设置的值。
- **`Unit of measurement`**（可选）：值的单位。默认为 `native`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `lcn.var_abs`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lcn.var_abs
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    variable: var1
    value: 75
    unit_of_measurement: "%"
```

</details>

这会将所选模块的变量 1 设置为 75%。

### YAML 中的选项

- **`device_id`**（`string`，必需）：LCN 模块或分组的设备 ID。
- **`variable`**（`string`，必需）：变量或设定点名称。请参阅 [变量和单位](/home-assistant/integrations/lcn/#variables-and-units)。
- **`value`**（`integer`，可选，默认 `0`）：要设置的值。如果未提供，则假定为 0。
- **`unit_of_measurement`**（`string`，可选）：值的单位。请参阅 [变量和单位](/home-assistant/integrations/lcn/#variables-and-units)。如果未提供， 则假定为 `native`。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [偏移变量](/home-assistant/actions/lcn.var_rel/)：按相对量偏移变量、设定点或阈值的值。




- [重置变量](/home-assistant/actions/lcn.var_reset/)：重置变量或设定点的值。




- [锁定调节器](/home-assistant/actions/lcn.lock_regulator/)：锁定调节器的设定值。
