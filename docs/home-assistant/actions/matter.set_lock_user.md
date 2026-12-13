---
title: 设置门锁用户
action: matter.set_lock_user
domain: matter
description: 在 Matter 门锁上创建或更新用户。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - matter.clear_lock_user
  - matter.get_lock_users
  - matter.set_lock_credential
search: false
---

# 设置门锁用户

使用此动作在 Matter 门锁上创建或更新用户。用户是能够解锁门锁的人，每个用户可以拥有一个或多个凭证，例如 PIN 码或 RFID 标签。

如果将用户索引留空，门锁会自动分配下一个可用的槽位。

您的门锁必须支持 Matter 门锁集群（Door Lock cluster）的用户管理功能，此动作才能正常工作。请使用[获取门锁信息](/home-assistant/actions/matter.get_lock_info/)动作来查看您的门锁支持哪些功能。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置门锁用户：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要管理的门锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择**设置门锁用户**。
7. 填写您想要设置的用户详细信息。
8. 选择**保存**。

### 界面中的选项

- **`User index`**（可选）：用户槽位索引（从 1 开始）。留空可让门锁自动查找可用槽位。
- **`User name`**（可选）：用户的名称。
- **`User type`**（可选）：要创建的用户类型。请参见下方的用户类型列表。
- **`Credential rule`**（可选）：用户解锁时需要出示多少个凭证：单个（single）、双个（dual）或三个（tri）。

可用的用户类型有：

- `unrestricted_user`：没有任何访问限制的普通用户。
- `year_day_schedule_user`：访问仅限于特定的日期范围。
- `week_day_schedule_user`：访问仅限于每周特定的日期和时间。
- `programming_user`：可以管理门锁上其他用户和凭证的用户。
- `non_access_user`：存在于门锁上但无法解锁的用户记录。
- `forced_user`：其访问会触发特殊警报或通知的用户，例如胁迫码。
- `disposable_user`：其凭证在单次使用后自动失效的用户。
- `expiring_user`：其访问权限在设定的时间段后过期的用户。
- `schedule_restricted_user`：同时受周日程和年日程限制的用户。
- `remote_only_user`：只能远程操作门锁、无法通过物理键盘操作的用户。

可用的凭证规则有：

- `single`：解锁需要一个凭证，例如仅一个 PIN 码。
- `dual`：解锁需要两个不同的凭证，例如一个 PIN 码和一个 RFID 标签。
- `tri`：解锁需要三个不同的凭证。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `matter.set_lock_user`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: matter.set_lock_user
  target:
    entity_id: lock.front_door
  data:
    user_name: "Jane"
    user_type: unrestricted_user
    credential_rule: single
```

</details>

### YAML 中的选项

- **`user_index`**（`integer`，可选）：用户槽位索引（从 1 开始）。省略此字段可让门锁自动查找可用槽位。
- **`user_name`**（`string`，可选）：用户的名称。
- **`user_type`**（`string`，可选）：要创建的用户类型。请参见上方的用户类型列表。
- **`credential_rule`**（`string`，可选）：用户解锁时需要出示多少个凭证：`single`、`dual` 或 `tri`。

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

## 须知

- 创建用户并不会让他们获得解锁门锁的方式。请使用[设置门锁凭证](/home-assistant/actions/matter.set_lock_credential/)动作添加凭证，例如 PIN 码。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [清除锁用户](/home-assistant/actions/matter.clear_lock_user/)：从 Matter 门锁中删除一个用户及其凭据。




- [获取门锁用户](/home-assistant/actions/matter.get_lock_users/)：返回 Matter 门锁上配置的所有用户。




- [设置门锁凭据](/home-assistant/actions/matter.set_lock_credential/)：在 Matter 门锁上添加或更新凭据，例如 PIN 码。
