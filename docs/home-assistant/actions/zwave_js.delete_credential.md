---
title: 删除凭据
action: zwave_js.delete_credential
domain: zwave_js
description: 从 Z-Wave 锁的某个用户中删除单个凭据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zwave_js.set_credential
  - zwave_js.delete_all_credentials
search: false
---

# 删除凭据

使用此动作从 Z-Wave 锁的某个用户中删除单个凭据，例如 PIN 码或密码。用户本身不会被删除，之后仍可为其添加新的凭据。

凭据由用户索引、凭据类型和凭据槽位的组合来标识，这三项均为必填。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中删除凭据：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要从中删除凭据的锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Delete credential**。
7. 设置 **User index**、**Credential type** 和 **Credential slot**。
8. 选择 **Save**。

### 界面中的选项

- **`User index`**（必需）：拥有该凭据的用户槽位索引。
- **`Credential type`**（必需）：要删除的凭据类型，为 pin_code 或 password。
- **`Credential slot`**（必需）：要清除的凭据槽位索引。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `zwave_js.delete_credential`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.delete_credential
  target:
    entity_id: lock.front_door
  data:
    user_id: 1
    credential_type: pin_code
    credential_slot: 1
```

</details>

### YAML 中的选项

- **`user_id`**（`integer`，必需）：拥有该凭据的用户槽位索引。
- **`credential_type`**（`string`，必需）：要删除的凭据类型，为 pin_code 或 password。
- **`credential_slot`**（`integer`，必需）：要清除的凭据槽位索引。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 lock 实体 运行动作。

- **实体**：一个特定的 lock 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 lock 实体。
- **区域**：某个房间或区域中的所有 lock 实体。
- **楼层**：某个楼层上的所有 lock 实体。
- **标签**：共享某个标签的所有 lock 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 lock 实体。

## 相关须知

- 只有 `pin_code` 和 `password` 类型的凭据可以通过此动作删除。其他凭据类型必须直接在设备上进行管理。
- 用户会被保留。如果也要删除用户，请使用 [Delete user](/home-assistant/actions/zwave_js.delete_user/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [设置凭据](/home-assistant/actions/zwave_js.set_credential/)：为 Z-Wave 门锁上的现有用户添加或更新 PIN 码或密码。




- [删除所有凭证](/home-assistant/actions/zwave_js.delete_all_credentials/)：删除 Z-Wave 门锁上属于单个用户的所有凭证。
