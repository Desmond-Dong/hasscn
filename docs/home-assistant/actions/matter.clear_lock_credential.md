---
title: 清除锁具凭据
action: matter.clear_lock_credential
domain: matter
description: 从 Matter 锁具中移除一个凭据，例如 PIN 码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - matter.set_lock_credential
  - matter.get_lock_credential_status
  - matter.clear_lock_user
search: false
---

# 清除锁具凭据

使用此动作从 Matter 锁具中移除单个凭据，例如 PIN 码或 RFID 标签。一个常见用途是撤销某个凭据，同时保留该用户及其其他凭据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中清除锁具凭据：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要管理的锁具。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Clear lock credential**。
7. 设置要移除的 **Credential type** 和 **Credential index**。
8. 选择 **Save**。

### 界面中的选项

- **`Credential type`**：要移除的凭据类型。请参阅“设置 Matter 锁具凭据”动作中的凭据类型。
- **`Credential index`**：要清除的凭据槽位索引（从 0 开始）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `matter.clear_lock_credential`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: matter.clear_lock_credential
  target:
    entity_id: lock.front_door
  data:
    credential_type: pin
    credential_index: 1
```

</details>

### YAML 中的选项

- **`credential_type`**（`string`，必需）：要移除的凭据类型。请参阅[设置锁具凭据](/home-assistant/actions/matter.set_lock_credential/)动作中的凭据类型。
- **`credential_index`**（`integer`，必需）：要清除的凭据槽位索引（从 0 开始）。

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

## 了解更多

- 此动作仅移除您指定的凭据。该凭据所属的用户仍保留在锁具上，其其他凭据也保持不变。要移除用户及其所有凭据，请使用[清除锁具用户](/home-assistant/actions/matter.clear_lock_user/)动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [设置门锁凭据](/home-assistant/actions/matter.set_lock_credential/)：在 Matter 门锁上添加或更新凭据，例如 PIN 码。




- [获取锁具凭据状态](/home-assistant/actions/matter.get_lock_credential_status/)：返回 Matter 锁具上某个凭据槽位的状态。




- [清除锁用户](/home-assistant/actions/matter.clear_lock_user/)：从 Matter 门锁中删除一个用户及其凭据。
