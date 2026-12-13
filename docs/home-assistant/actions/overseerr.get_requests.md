---
title: 获取请求
action: overseerr.get_requests
domain: overseerr
response: required
description: 从 Seerr 检索媒体请求列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取请求

**Seerr: Get requests** 动作从 Seerr 检索媒体请求列表。您可以按状态和发起请求的用户筛选结果，并选择返回结果的排序方式。

例如，您可以使用结果来提醒自己有待处理的请求。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取媒体请求：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Seerr: Get requests**。
6. 选择 **Seerr instance**，并根据需要设置 **Request status**、**Sort order** 和 **Requested by** 筛选条件。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `requests`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Seerr instance`**（必需）：要从中获取请求的 Seerr 实例。
- **`Request status`**：按状态筛选请求。可以是 approved、pending、available、processing、unavailable 或 failed 之一。
- **`Sort order`**：按添加或修改日期对请求排序。
- **`Requested by`**：按发起请求的用户 ID 筛选请求。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `overseerr.get_requests`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: overseerr.get_requests
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    status: pending
    sort_order: added
  response_variable: requests
```

</details>

这将获取待处理的媒体请求，并按添加日期排序。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要从中获取请求的 Seerr 实例。
- **`status`**（`string`，可选）：按状态筛选请求。可以是 approved、pending、available、processing、unavailable 或 failed 之一。
- **`sort_order`**（`string`，可选）：按日期对请求排序。可以是 added 或 modified 之一。
- **`requested_by`**（`integer`，可选）：按发起请求的用户 ID 筛选请求。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `requests` 列表。每一项描述一个媒体请求，包括其状态、所涉及的媒体，以及发起请求和最后修改该请求的用户。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
