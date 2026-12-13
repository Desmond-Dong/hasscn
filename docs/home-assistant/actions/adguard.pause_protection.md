---
title: 暂停保护
action: adguard.pause_protection
domain: adguard
description: 在 AdGuard Home 中暂停保护一段指定的时间，之后 AdGuard Home 会重新启用保护。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - adguard.refresh
  - adguard.add_url
  - adguard.remove_url
  - adguard.enable_url
  - adguard.disable_url
search: false
---

# 暂停保护

**AdGuard Home: 暂停保护**动作会在设定的时间内关闭 AdGuard Home 保护。时间一到，AdGuard Home 会自动重新开启保护。

当某个网站或应用无法正常工作是因为 AdGuard Home 拦截了它所需的内容时，这个功能就很有用。例如，结账页面、电子邮件中的登录链接，或流媒体应用可能需要几分钟不被拦截的时间。暂停保护意味着您无需记住之后要重新开启。如果想在无时间限制的情况下关闭或开启保护，请改用**保护**开关。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中暂停保护：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **AdGuard Home: 暂停保护**。
6. 输入保护应保持暂停的**持续时间**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### 用户界面中的选项

- **`Duration`**（必需）：暂停保护的时长。持续时间必须至少为 1 秒。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `adguard.pause_protection`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: adguard.pause_protection
  data:
    duration: "00:30:00"
```

</details>

这会将 AdGuard Home 保护暂停 30 分钟。

### YAML 中的选项

- **`duration`**（`[string, integer, map]`，必需）：暂停保护的时长。持续时间必须至少为 1 秒。 有关所有可接受格式的列表，请参阅 [自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。

## 了解更多

- 只有管理员才能运行此动作。
- 如果您在 Home Assistant 中设置了多个 AdGuard Home 实例，此动作会暂停所有实例上的保护。
- 在保护暂停期间，**保护**开关显示为关闭状态。当 AdGuard Home 恢复保护时，开关会在大约 10 秒内重新开启。
- 要在持续时间结束前恢复保护，请开启**保护**开关。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：通过仪表盘按钮暂停保护

当网站无法正常加载时，让家中的每个人都能快速暂停拦截 10 分钟。此示例使用按钮辅助元素，您需要单独创建它，然后可以将其添加到您的仪表盘中。

- **触发器**：状态改变
  - **实体**：暂停广告拦截按钮
- **动作**：AdGuard Home: 暂停保护
  - **持续时间**：00:10:00

<details>
<summary>通过按钮暂停保护的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause AdGuard Home protection from a button"
  triggers:
    - trigger: state
      entity_id: input_button.pause_ad_blocking
  actions:
    - action: adguard.pause_protection
      data:
        duration:
          minutes: 10
```

</details>

</details>

### 自动化：暂停保护并发送通知

在保护暂停时，向您的手机发送通知，让您知道拦截已关闭以及何时恢复。此示例使用相同的用户创建的按钮辅助元素（helper）。

- **触发器**：状态改变
  - **实体**：暂停广告拦截按钮
- **动作**：AdGuard Home: 暂停保护
  - **持续时间**：00:15:00
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

<details>
<summary>暂停保护并发送通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause AdGuard Home protection and notify"
  triggers:
    - trigger: state
      entity_id: input_button.pause_ad_blocking
  actions:
    - action: adguard.pause_protection
      data:
        duration:
          minutes: 15
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          AdGuard Home protection is paused for 15 minutes.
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



- [刷新](/home-assistant/actions/adguard.refresh/)：刷新 AdGuard Home 中的所有过滤订阅。




- [添加 URL](/home-assistant/actions/adguard.add_url/)：向 AdGuard Home 添加新的过滤器订阅。




- [移除 URL](/home-assistant/actions/adguard.remove_url/)：从 AdGuard Home 中移除一个过滤器订阅。




- [启用 URL](/home-assistant/actions/adguard.enable_url/)：启用 AdGuard Home 中的过滤订阅。




- [禁用 URL](/home-assistant/actions/adguard.disable_url/)：禁用 AdGuard Home 中的过滤器订阅。
