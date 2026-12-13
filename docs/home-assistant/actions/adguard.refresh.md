---
title: 刷新
action: adguard.refresh
domain: adguard
description: 刷新 AdGuard Home 中的所有过滤订阅。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - adguard.add_url
  - adguard.remove_url
  - adguard.enable_url
  - adguard.disable_url
  - adguard.pause_protection
search: false
---

# 刷新

**AdGuard Home: Refresh** 动作会让 AdGuard Home 重新下载其所有过滤订阅，并获取最新的拦截规则。这能让您的拦截列表保持最新，并立即应用任何更改。

它与其他动作搭配使用效果很好。在添加或启用一个列表后，执行一次刷新可以让新规则立即生效，而无需等待 AdGuard Home 的下一次计划更新。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中刷新您的过滤订阅：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **AdGuard Home: Refresh**。
6. _可选_：打开 **Force** 以绕过 AdGuard Home 的更新限流。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Force`**（可选）：强制更新，绕过 AdGuard Home 的限流。常规刷新时请保持关闭。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `adguard.refresh`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: adguard.refresh
```

</details>

这会刷新 AdGuard Home 中的所有过滤订阅。

### YAML 中的选项

- **`force`**（`boolean`，可选，默认 `false`）：强制更新，绕过 AdGuard Home 的限流。常规刷新时请省略此项。

## 了解更多

- AdGuard Home 通常会对过滤更新进行限流以减少负载。只有在需要立即更新规则时才打开 **Force**，并请谨慎使用。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每晚刷新拦截列表

通过每天在所有人熟睡时刷新一次，让您的拦截列表保持最新。

- **触发器**：时间，04:00
- **动作**：AdGuard Home: Refresh

<details>
<summary>每晚刷新阻止列表的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Refresh AdGuard Home blocklists nightly"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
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



- [添加 URL](/home-assistant/actions/adguard.add_url/)：向 AdGuard Home 添加新的过滤器订阅。




- [移除 URL](/home-assistant/actions/adguard.remove_url/)：从 AdGuard Home 中移除一个过滤器订阅。




- [启用 URL](/home-assistant/actions/adguard.enable_url/)：启用 AdGuard Home 中的过滤订阅。




- [禁用 URL](/home-assistant/actions/adguard.disable_url/)：禁用 AdGuard Home 中的过滤器订阅。




- [暂停保护](/home-assistant/actions/adguard.pause_protection/)：在 AdGuard Home 中暂停保护一段指定的时间，之后 AdGuard Home 会重新启用保护。
