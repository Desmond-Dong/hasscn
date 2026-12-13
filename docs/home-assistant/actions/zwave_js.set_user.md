---
title: 设置用户
action: zwave_js.set_user
domain: zwave_js
response: required
description: 在 Z-Wave 门锁上创建或更新门禁控制用户。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zwave_js.set_credential
  - zwave_js.delete_user
  - zwave_js.get_users
search: false
---

# 设置用户

使用此动作在 Z-Wave 门锁上创建或更新门禁控制用户。用户是凭证所属的人。您可以在同一次调用中通过凭证选项添加 PIN 码或密码，也可以之后使用[设置凭证](/home-assistant/actions/zwave_js.set_credential/)动作添加。有些门锁只接受同时带有凭证的新用户。

此动作取代了较旧的[设置门锁用户码](/home-assistant/actions/zwave_js.set_lock_usercode/)动作，并适用于多种传统和现代 Z-Wave 门锁。它允许您为每个用户存储多个凭证、分配用户类型，以及要求多个凭证才能解锁。

如果您省略用户索引，集成会分配第一个可用的槽位。该动作会在响应变量中返回分配的用户索引，以及写入凭证时的凭证槽位。

:::note
支持的具体功能因门锁而异。在调用其他动作之前，请使用[获取凭证能力](/home-assistant/actions/zwave_js.get_credential_capabilities/)动作来了解您的门锁支持哪些功能。
:::

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中创建或更新用户：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择要在其上创建或更新用户的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择**设置用户**。
7. 设置您想要使用的选项。
8. 在**响应变量**字段中，输入一个名称来存储结果，例如 `result`。
9. 选择**保存**。

### UI 中的选项

- **`User index`**（可选）：用户槽位索引。未设置时，使用第一个可用的槽位。
- **`User name`**（可选）：用户的显示名称。
- **`User type`**（可选）：用户类型。更新时默认为现有值，创建时默认为 general。
- **`Credential rule`**（可选）：解锁时需要出示多少个凭证，可选 single、dual 或 triple。
- **`Active`**（可选）：用户是否处于活动状态。非活动用户存在于门锁上，但在重新激活之前无法解锁。
- **`Credential type`**（可选）：与用户一起写入的凭证类型，为 pin_code 或 password。需与 Credential data 一起设置。
- **`Credential slot`**（可选）：凭证槽位索引。未设置时，使用该凭证类型的第一个可用槽位；对于无法在没有凭证的情况下存储用户的门锁，则使用用户自己的槽位（用户 ID）。在这类门锁上，向现有用户写入凭证会替换该用户的凭证。
- **`Credential data`**（可选）：凭证数据，例如 PIN 数字或密码字符串。需与 Credential type 一起设置。

可用的用户类型有：

- `general`：可以操作门锁。
- `programming`：可以对设备进行编程、管理用户并操作门锁。
- `non_access`：会被识别，但无法打开门锁（仅发送事件）。
- `duress`：可以打开门锁，但会向集线器发送警报。
- `disposable`：只能打开门锁一次，之后被禁用。
- `expiring`：可以操作门锁。首次使用后经过设定的时间即被禁用。
- `remote_only`：只能远程操作门锁。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `zwave_js.set_user`。将结果存储在响应变量中，以便在后续步骤中使用分配的用户索引：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.set_user
  target:
    entity_id: lock.front_door
  data:
    user_name: "Jane"
    user_type: general
    credential_rule: single
  response_variable: result
```

</details>

要在一次调用中创建用户及其 PIN 码：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.set_user
  target:
    entity_id: lock.front_door
  data:
    user_name: "Jane"
    user_type: general
    credential_type: pin_code
    credential_data: "0123"
  response_variable: result
```

</details>

### YAML 中的选项

- **`user_id`**（`integer`，可选）：用户槽位索引。未设置时，使用第一个可用的槽位。
- **`user_name`**（`string`，可选）：用户的显示名称。省略时，更新时保留现有名称，创建时留空。
- **`user_type`**（`string`，可选）：用户类型。更新时默认为现有值，创建时默认为 general。
- **`credential_rule`**（`string`，可选）：解锁时需要出示多少个凭证，可选 single、dual 或 triple。更新时默认为现有值，创建时默认为门锁的默认值。
- **`active`**（`boolean`，可选，默认 `true`）：用户是否处于活动状态。非活动用户存在于门锁上，但在重新激活之前无法解锁。更新时默认为现有值，创建时默认为 true。
- **`credential_type`**（`string`，可选）：与用户一起写入的凭证类型，为 pin_code 或 password。必须与 credential_data 一起提供。
- **`credential_slot`**（`integer`，可选）：凭证槽位索引。未设置时，使用该凭证类型的第一个可用槽位；对于无法在没有凭证的情况下存储用户的门锁，则使用用户自己的槽位（用户 ID）。在这类门锁上，向现有用户写入凭证会替换该用户的凭证。
- **`credential_data`**（`string`，可选）：凭证数据，例如 PIN 数字或密码字符串。必须与 credential_type 一起提供。在 YAML 中始终为该值加引号，例如 "0123"，以保留前导零并防止其被读取为数字。PIN 码只能使用数字。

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

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应以门锁实体为键。每个条目包含分配的用户索引和凭证槽位，当同一次调用中未写入凭证时，凭证槽位为 `null`：

```yaml
lock.front_door:
  user_id: 1
  credential_slot: 1
```

## 谨记

- 用户是一个人；凭证是一个 PIN 码或密码。可以在一次调用中创建用户及其第一个凭证，也可以先创建用户，然后使用[设置凭证](/home-assistant/actions/zwave_js.set_credential/)添加凭证。当添加用户时要求必须带有凭证的门锁，会对不带凭证的调用返回“此设备在添加用户时需要凭证”。
- 用户名称的最大长度以及支持的用户类型和凭证规则因门锁而异。请使用[获取凭证能力](/home-assistant/actions/zwave_js.get_credential_capabilities/)动作进行检查。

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



- [设置凭据](/home-assistant/actions/zwave_js.set_credential/)：为 Z-Wave 门锁上的现有用户添加或更新 PIN 码或密码。




- [删除用户](/home-assistant/actions/zwave_js.delete_user/)：从 Z-Wave 门锁中删除一个门禁用户及其所有凭证。




- [获取用户](/home-assistant/actions/zwave_js.get_users/)：列出 Z-Wave 门锁上的所有访问控制用户及其凭证引用。
