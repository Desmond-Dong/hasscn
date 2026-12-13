---
title: 获取门锁用户
action: matter.get_lock_users
domain: matter
response: required
description: 返回 Matter 门锁上配置的所有用户。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - matter.set_lock_user
  - matter.clear_lock_user
  - matter.get_lock_info
search: false
---

# 获取门锁用户

使用此操作可以列出 Matter 门锁上配置的所有用户。一个常见用途是查看谁拥有访问权限，例如在添加或删除用户之前。

出于安全考虑，门锁绝不会返回实际的凭据机密，例如 PIN 码或 RFID 标签值。它只会返回每个凭据的引用。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取门锁用户：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要查询的门锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Get lock users**。
7. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `matter.get_lock_users`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: matter.get_lock_users
  target:
    entity_id: lock.front_door
  response_variable: lock_users
```

</details>

### YAML 中的选项

此操作没有任何选项。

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

此操作返回门锁支持的最大用户数以及已配置用户的列表。响应包含以下字段：

- `max_users`：门锁可容纳的最大用户数。
- `users`：已配置用户的列表。每个用户包含以下内容：
  - `user_index`：用户槽位索引。
  - `user_name`：用户名称（如果已设置）。
  - `user_status`：用户是否处于活动状态。
  - `user_type`：用户类型，例如 `unrestricted_user`。
  - `credential_rule`：用户开锁时需要出示多少个凭据。
  - `credentials`：用户凭据的列表，每个凭据包含其 `type` 和槽位 `index`。
  - `creator_fabric_index`：创建该用户的控制器。
  - `last_modified_fabric_index`：最后修改该用户的控制器。

## 相关信息

- `creator_fabric_index` 和 `last_modified_fabric_index` 字段指的是创建或修改该用户的控制器（例如 Home Assistant、Apple Home 或 Google Home）。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [设置门锁用户](/home-assistant/actions/matter.set_lock_user/)：在 Matter 门锁上创建或更新用户。




- [清除锁用户](/home-assistant/actions/matter.clear_lock_user/)：从 Matter 门锁中删除一个用户及其凭据。




- [获取锁信息](/home-assistant/actions/matter.get_lock_info/)：返回 Matter 锁的功能能力。
