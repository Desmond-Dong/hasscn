---
title: 获取设备使用报告
action: nintendo_parental_controls.device_usage_report
domain: nintendo_parental_controls
response: required
description: 获取设备今日的应用使用详情。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取设备使用报告

**Nintendo Switch 家长控制：获取设备使用报告**动作会检索指定 Nintendo Switch 设备上今天使用过哪些 Nintendo 应用的详细信息。

此动作返回的响应数据包含设备上每位玩家的应用使用情况明细。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域、实体或标签。而是通过**设备**选项选择要获取报告的 Nintendo Switch。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取设备使用报告：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch 家长控制：获取设备使用报告**。
6. 选择**设备**。
7. 在**响应变量**字段中，输入一个名称来存储结果，例如 `usage_report`。
8. 选择**保存**。

### 用户界面中的选项

- **`Device`**：要获取使用详情的设备 ID。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `nintendo_parental_controls.device_usage_report`。由于此动作会返回数据，需要提供一个 `response_variable` 来捕获输出：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: nintendo_parental_controls.device_usage_report
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
  response_variable: usage_report
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要获取使用详情的设备 ID。

### 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个字典，将设备上每位玩家的昵称映射到今天玩过的应用列表：

```json
{
  "Player 1": [
    {
      "name": "Super Mario Odyssey",
      "playing_time": 45,
      "image": "https://example.com/image.png",
      "whitelisted": true
    }
  ]
}
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：发送每日使用报告通知

此自动化每天晚上 20:00 运行，获取设备使用报告，并发送通知。

- 触发器：时间为 20:00
- 动作：
  - 将设备使用报告获取到 `report` 中
  - 使用结果发送通知

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Daily Nintendo Switch usage report"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: nintendo_parental_controls.device_usage_report
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
      response_variable: report
    - action: notify.notify
      data:
        title: "Daily Switch Usage"
        message: >
          Device report retrieved for {{ report.keys() | list }}.
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
