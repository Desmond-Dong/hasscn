---
title: 需要重启
condition: homeassistant.restart_required
domain: homeassistant
description: 测试 Home Assistant 是否需要重启才能应用已安装的更新或已更改的设置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - homeassistant.host_reboot_required
search: false
---

# 需要重启

当 Home Assistant 需要重启时，**需要重启**条件通过，例如在安装自定义集成的更新后，或更改了仅在重启后生效的设置。

使用它可让例行任务仅在有待重启时运行，例如在需要时才在夜间重启。若要改为在有待重启时暂缓某项例行任务，可将此条件包装在**非**条件中。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择**添加条件**。
4. 在搜索框中，搜索并选择**需要重启**。
5. 选择**保存**。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `homeassistant.restart_required`。它没有选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: homeassistant.restart_required
```

</details>

当有待重启时，此条件通过。

## 须知

- 在 Home Assistant 重启之前，重启将保持待处理状态。没有其他方式可清除此状态。
- 若要在重启变为待处理时立即执行操作，请使用[需要重启](/home-assistant/triggers/homeassistant.restart_required/)触发器。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：需要时在夜间重启

每晚 4:00 重启 Home Assistant，但仅在有待重启时执行。

- **触发器**：时间
  - **时间**：4:00:00 AM
- **条件**：需要重启
- **动作**：重启 Home Assistant

<details>
<summary>夜间重启的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Restart at night when needed"
  triggers:
    - trigger: time
      at: "04:00:00"
  conditions:
    - condition: homeassistant.restart_required
  actions:
    - action: homeassistant.restart
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::




## 相关条件

探索相关条件：



- [主机需要重启](/home-assistant/conditions/homeassistant.host_reboot_required/)：测试主机是否需要重启才能应用已安装的更新或已更改的设置。
