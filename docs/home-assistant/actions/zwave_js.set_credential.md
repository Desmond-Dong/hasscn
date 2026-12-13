---
title: 设置凭据
action: zwave_js.set_credential
domain: zwave_js
response: required
description: 为 Z-Wave 门锁上的现有用户添加或更新 PIN 码或密码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zwave_js.set_user
  - zwave_js.delete_credential
search: false
---

# 设置凭据

使用此操作为 Z-Wave 门锁上的现有用户添加或更新凭据，例如 PIN 码或密码。用户必须已经存在，因此如果需要创建用户，请先调用[设置用户](/home-assistant/actions/zwave_js.set_user/)操作。

如果省略凭据槽位，集成会为该凭据类型分配第一个可用的槽位。该操作会在响应变量中返回分配的凭据槽位和用户索引。

:::note
只有 `pin_code` 和 `password` 类型的凭据可以通过此操作添加或修改。其他凭据类型（如 RFID、NFC 或生物识别）可能会出现在[获取用户](/home-assistant/actions/zwave_js.get_users/)和[获取凭据能力](/home-assistant/actions/zwave_js.get_credential_capabilities/)操作的响应中，但必须直接在设备上注册。
:::

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置凭据：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要设置凭据的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Set credential**。
7. 设置 **User index**、**Credential type** 和 **Credential data**。
8. 在 **Response variable** 字段中，输入一个名称来存储结果，例如 `result`。
9. 选择 **Save**。

### UI 中的选项

- **`User index`**（必需）：拥有该凭据的用户槽位索引。必须指向一个已存在的用户。
- **`Credential type`**（必需）：凭据类型，为 pin_code 或 password。
- **`Credential data`**（必需）：凭据数据，例如 PIN 数字或密码字符串。
- **`Credential slot`**（可选）：凭据槽位索引。未设置时，将使用该凭据类型的第一个可用槽位。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `zwave_js.set_credential`。将结果存储在响应变量中，以便在后续步骤中使用分配的槽位：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.set_credential
  target:
    entity_id: lock.front_door
  data:
    user_id: 1
    credential_type: pin_code
    credential_data: "1234"
  response_variable: result
```

</details>

### YAML 中的选项

- **`user_id`**（`integer`，必需）：拥有该凭据的用户槽位索引。必须指向一个已存在的用户。
- **`credential_type`**（`string`，必需）：凭据类型，为 pin_code 或 password。
- **`credential_data`**（`string`，必需）：凭据数据，例如 PIN 数字或密码字符串。在 YAML 中请始终为该值加引号，例如 "0123"，以保留前导零并防止其被读取为数字。对于 PIN 码，只能使用数字。
- **`credential_slot`**（`integer`，可选）：凭据槽位索引。未设置时，将使用该凭据类型的第一个可用槽位。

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

响应以门锁实体为键。每个条目包含分配的凭据槽位和用户索引：

```yaml
lock.front_door:
  credential_slot: 1
  user_id: 1
```

## 注意事项

- 用户必须已经存在。请先使用[设置用户](/home-assistant/actions/zwave_js.set_user/)操作创建用户。
- 可接受的凭据长度范围由[获取凭据能力](/home-assistant/actions/zwave_js.get_credential_capabilities/)操作报告。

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



- [设置用户](/home-assistant/actions/zwave_js.set_user/)：在 Z-Wave 门锁上创建或更新门禁控制用户。




- [删除凭据](/home-assistant/actions/zwave_js.delete_credential/)：从 Z-Wave 锁的某个用户中删除单个凭据。
