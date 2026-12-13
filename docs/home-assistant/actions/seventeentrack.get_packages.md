---
title: 获取包裹
action: seventeentrack.get_packages
domain: seventeentrack
response: required
description: 查询 17Track API 以获取最新的包裹数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - seventeentrack.add_package
  - seventeentrack.archive_package
search: false
---

# 获取包裹

**17TRACK: Get packages** 动作会查询 17Track API，并返回您所追踪包裹的最新数据。您可以将结果限制为处于特定状态的包裹，例如运输途中或待取件的包裹。

当您想在自动化或脚本中使用最新的包裹信息时，这个动作非常实用，例如给自己发送一条通知，列出今天正在派送的所有包裹。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取包裹数据：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **17TRACK: Get packages**。
6. 选择要查询的 **17Track service**，并可选择要返回哪些 **Package states**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `result`。
8. 选择 **Save**。```

此动作不支持目标。在用户界面中，您通过 **17Track service** 字段来选择 17Track 服务，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

- **`17Track service`**（必需）：要为其获取包裹的 17Track 服务。
- **`Package states`**（可选）：仅返回处于所选状态的包裹。留空时返回所有包裹。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `seventeentrack.get_packages`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: seventeentrack.get_packages
  data:
    config_entry_id: 2b4be47a1fa7c3764f14cf756dc98991
    package_state:
      - delivered
      - in_transit
  response_variable: result
```

</details>

这会在 `result` 响应变量中返回匹配的包裹，位于 `result.packages` 下。
### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要为其获取包裹的 17Track 服务配置条目的 ID。
- **`package_state`**（`list`，可选）：仅返回处于所列状态的包裹。省略时返回所有包裹。可为 `not_found`、`in_transit`、`expired`、 `ready_to_be_picked_up`、`undelivered`、`delivered` 或 `alert` 中的一项或多项。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个 `packages` 列表。每个条目通过以下字段描述一个包裹：

- `tracking_number`：包裹的追踪单号。
- `friendly_name`：您为包裹设置的友好名称。
- `status`：包裹的当前状态。
- `info_text`：最新追踪事件的简短描述。
- `location`：包裹最后已知的位置。
- `timestamp`：最新追踪事件的时间，采用 ISO 8601 格式。仅在 17Track 报告了时间时才会出现。
- `origin_country`：包裹的发货国家/地区。
- `destination_country`：包裹的目的地国家/地区。
- `package_type`：包裹的类型。
- `tracking_info_language`：追踪信息的语言。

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



- [添加包裹](/home-assistant/actions/seventeentrack.add_package/)：通过跟踪号将包裹添加到 17Track。




- [归档包裹](/home-assistant/actions/seventeentrack.archive_package/)：按跟踪号在 17Track 中归档包裹。
