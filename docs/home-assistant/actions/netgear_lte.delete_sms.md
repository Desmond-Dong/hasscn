---
title: 删除短信
action: netgear_lte.delete_sms
domain: netgear_lte
description: 从 NETGEEAR LTE 调制解调器收件箱中删除消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - netgear_lte.connect_lte
  - netgear_lte.disconnect_lte
  - netgear_lte.set_option
search: false
---

# 删除短信

**NETGEAR LTE: Delete SMS** 动作会根据收件箱 ID，从 NETGEAR LTE 调制解调器的收件箱中删除一条或多条消息。

当您想保持调制解调器收件箱整洁时，这个功能非常实用，例如在自动化处理完收到的消息后将其删除。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中删除消息：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **NETGEAR LTE: Delete SMS**。
6. 输入要删除的消息的 **SMS ID**，或消息 ID 列表。如果您有多个调制解调器，还需输入 **主机**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，您通过 **主机** 字段选择调制解调器，而不是选择区域、设备、实体或标签。当您只配置了一个调制解调器时，可以将其留空。

### 用户界面中的选项

- **`Host`**（可选）：要从中删除消息的调制解调器。仅配置了一个调制解调器时可选。
- **`SMS ID`**（必需）：要删除的消息的单个收件箱 ID，或收件箱 ID 列表。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `netgear_lte.delete_sms`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: netgear_lte.delete_sms
  data:
    host: 192.168.5.1
    sms_id:
      - 7
      - 8
```

</details>

这将从调制解调器中删除收件箱 ID 为 7 和 8 的消息。

### YAML 中的选项

- **`host`**（`string`，可选）：要从中删除消息的调制解调器。仅配置了一个调制解调器时可选。
- **`sms_id`**（`integer`，必需）：要删除的消息的单个收件箱 ID，或收件箱 ID 列表。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：处理短信后将其删除

当新短信到达时，先处理它，然后将其从调制解调器收件箱中移除。

- **触发器**：收到手动事件
  - **事件类型**：`netgear_lte_sms`
- **动作**：NETGEAR LTE: Delete SMS

<details>
<summary>处理完 SMS 后删除的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Clean up processed SMS"
  triggers:
    - trigger: event
      event_type: netgear_lte_sms
  actions:
    - action: netgear_lte.delete_sms
      data:
        host: "{{ trigger.event.data.host }}"
        sms_id: "{{ trigger.event.data.sms_id }}"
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



- [连接 LTE](/home-assistant/actions/netgear_lte.connect_lte/)：请求 NETGEAR LTE 调制解调器建立其 LTE 连接。




- [断开 LTE 连接](/home-assistant/actions/netgear_lte.disconnect_lte/)：请求 NETGEEAR LTE 调制解调器关闭其 LTE 连接。




- [设置选项](/home-assistant/actions/netgear_lte.set_option/)：在 NETGEAR LTE 调制解调器上设置连接选项。
