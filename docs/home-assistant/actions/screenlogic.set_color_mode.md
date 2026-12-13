---
title: 设置颜色模式
action: screenlogic.set_color_mode
domain: screenlogic
description: 为 ScreenLogic 网关上所有支持颜色的灯光设置颜色模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - screenlogic.start_super_chlorination
  - screenlogic.stop_super_chlorination
search: false
---

# 设置颜色模式

**Pentair ScreenLogic：设置颜色模式**动作会为连接到 ScreenLogic 网关的每一盏支持颜色的灯光（例如 IntelliBrite 灯）更改颜色模式。您可以将灯光切换为固定颜色、动态灯光秀（如派对或浪漫模式），或控制模式（如保存和恢复颜色）。

这非常适合自动营造氛围，例如在傍晚切换到宁静的颜色，或在客人到来时开启节日灯光秀。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置灯光颜色模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Pentair ScreenLogic：设置颜色模式**。
6. 选择您的网关对应的**配置条目**以及要设置的**颜色模式**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Config entry`**（必需）：要设置颜色模式的 ScreenLogic 网关。
- **`Color mode`**（必需）：要设置的颜色模式。请参阅下方的颜色模式列表。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `screenlogic.set_color_mode`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: screenlogic.set_color_mode
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    color_mode: romance
```

</details>

这会将所有支持颜色的灯光设置为 `romance` 颜色模式。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要设置颜色模式的 ScreenLogic 网关。
- **`color_mode`**（`string`，必需）：要设置的颜色模式。请参阅下方的颜色模式列表。

## 颜色模式

`color_mode` 值接受以下选项之一：

- `all_off`：关闭所有灯光回路。
- `all_on`：以各自上次的模式打开所有灯光回路。
- `color_set`：将灯光回路设置为泳池控制器中配置的预设颜色。
- `color_sync`：同步所有 IntelliBrite、SAm、SAL 或 FIBERworks 变色灯，并使其颜色一致。
- `color_swim`：循环切换白色、品红、蓝色和绿色（模拟 Pentair SAm 变色灯）。
- `party`：快速变色，营造活力与兴奋感。
- `romance`：缓慢的颜色过渡，带来宁静效果。
- `caribbean`：在多种蓝色和绿色之间过渡。
- `american`：富有爱国气息的红、白、蓝过渡。
- `sunset`：橙色、红色和品红色调的戏剧性过渡。
- `royal`：更浓郁、更深沉的色调。
- `save`：保存当前显示的确切颜色。
- `recall`：恢复已保存的颜色。
- `blue`：固定颜色蓝色。
- `green`：固定颜色绿色。
- `red`：固定颜色红色。
- `white`：固定颜色白色。
- `magenta`：固定颜色品红。
- `thumper`：切换 MagicStream 层流水柱上的电磁阀 thumper。
- `next_mode`：循环切换到下一个颜色模式。
- `reset`：重置灯光模式。
- `hold`：保持当前的灯光过渡。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：傍晚切换到宁静的颜色

当傍晚来临时，将泳池灯光设置为缓慢、宁静的灯光秀。

- **触发器**：日落
- **动作**：Pentair ScreenLogic：设置颜色模式

<details>
<summary>晚间色彩模式的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Evening pool lights"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: screenlogic.set_color_mode
      data:
        config_entry: YOUR_CONFIG_ENTRY_ID
        color_mode: romance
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



- [开始超级氯化](/home-assistant/actions/screenlogic.start_super_chlorination/)：在 ScreenLogic 网关上启动超级氯化。




- [停止超级氯化](/home-assistant/actions/screenlogic.stop_super_chlorination/)：停止 ScreenLogic 网关上的超级氯化。
