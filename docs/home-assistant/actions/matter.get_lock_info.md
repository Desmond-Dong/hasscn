---
title: 获取锁信息
action: matter.get_lock_info
domain: matter
response: required
description: 返回 Matter 锁的功能能力。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - matter.get_lock_users
  - matter.set_lock_user
  - matter.set_lock_credential
search: false
---

# 获取锁信息

使用此动作可以了解 Matter 锁支持哪些功能，例如它接受的凭据类型、可容纳的用户数量以及 PIN 长度限制。一个常见用途是在开始添加用户或凭据之前，先检查锁的功能能力。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取锁信息：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要查询的锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Get lock info**。
7. 选择 **Save**。

### UI 中的选项

此动作没有选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `matter.get_lock_info`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: matter.get_lock_info
  target:
    entity_id: lock.front_door
  response_variable: lock_info
```

</details>

### YAML 中的选项

此动作没有选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Matter lock 运行动作。

- **实体**：一个特定的 Matter lock，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Matter lock。
- **区域**：某个房间或区域中的所有 Matter lock。
- **楼层**：某个楼层上的所有 Matter lock。
- **标签**：共享某个标签的所有 Matter lock。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Matter lock。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回锁的功能能力。响应包含以下字段：

- `supports_user_management`：锁是否支持管理用户和凭据。
- `supported_credential_types`：锁接受的凭据类型，例如 `pin` 或 `rfid`。
- `max_users`：锁可容纳的最大用户数量。
- `max_pin_users`：可以拥有 PIN 的最大用户数量。
- `max_rfid_users`：可以拥有 RFID 标签的最大用户数量。
- `max_credentials_per_user`：每个用户可拥有的最大凭据数量。
- `min_pin_length`：允许的最小 PIN 长度。
- `max_pin_length`：允许的最大 PIN 长度。
- `min_rfid_length`：允许的最小 RFID 长度。
- `max_rfid_length`：允许的最大 RFID 长度。

锁未报告的字段将不带值返回。

## 注意事项

- 并非所有 Matter 锁都支持用户和凭据管理。在尝试添加用户或凭据之前，请先检查响应中的 `supports_user_management`。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [获取门锁用户](/home-assistant/actions/matter.get_lock_users/)：返回 Matter 门锁上配置的所有用户。




- [设置门锁用户](/home-assistant/actions/matter.set_lock_user/)：在 Matter 门锁上创建或更新用户。




- [设置门锁凭据](/home-assistant/actions/matter.set_lock_credential/)：在 Matter 门锁上添加或更新凭据，例如 PIN 码。
