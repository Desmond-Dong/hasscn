---
title: 设置门锁凭据
action: matter.set_lock_credential
domain: matter
response: required
description: 在 Matter 门锁上添加或更新凭据，例如 PIN 码。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - matter.clear_lock_credential
  - matter.get_lock_credential_status
  - matter.set_lock_user
search: false
---

# 设置门锁凭据

使用此动作在 Matter 门锁上添加或更新凭据。凭据是用户用来解锁门锁的东西，例如 PIN 码或 RFID 标签。一个常见的用途是为来访的客人提供他们自己的 PIN 码。

如果将凭据索引留空，门锁会自动分配下一个可用的槽位。如果将用户索引留空，门锁会为该凭据创建一个新用户。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置门锁凭据：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要管理的门锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Set lock credential**。
7. 设置 **Credential type** 和 **Credential data**，以及您想要的任何其他详细信息。
8. 选择 **Save**。

### UI 中的选项

- **`Credential type`**：要设置的凭据类型，例如 PIN 或 RFID 标签。请参见下方的凭据类型列表。
- **`Credential data`**：要存储的凭据值。对于 PIN，仅使用数字，例如 1234。对于 RFID，使用十六进制字符串，例如 AABBCCDD。
- **`Credential index`**（可选）：凭据槽位索引（从 0 开始）。留空可让门锁查找可用槽位。
- **`User index`**（可选）：要将凭据关联到的用户（从 1 开始）。留空可让门锁创建一个新用户。
- **`User status`**（可选）：为此凭据创建新用户时要设置的状态，可以是占用并启用，或占用并禁用。
- **`User type`**（可选）：为此凭据创建新用户时要设置的用户类型。请参见“设置 Matter 门锁用户”动作中的用户类型。

可用的凭据类型有：

- `pin`：在门锁键盘上输入的数字 PIN 码。
- `rfid`：在门锁读卡器上轻触的 RFID 标签或卡片。
- `fingerprint`：在门锁生物识别传感器上注册的指纹。
- `finger_vein`：在门锁生物识别传感器上注册的指静脉纹路。
- `face`：在门锁上注册的面部识别档案。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `matter.set_lock_credential`。要为现有用户添加 PIN 码，请将结果存储在响应变量中：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: matter.set_lock_credential
  target:
    entity_id: lock.front_door
  data:
    credential_type: pin
    credential_data: "1234"
    user_index: 1
  response_variable: result
```

</details>

要添加 RFID 标签并让门锁创建一个新用户：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: matter.set_lock_credential
  target:
    entity_id: lock.front_door
  data:
    credential_type: rfid
    credential_data: "AABBCCDD"
  response_variable: result
```

</details>

### YAML 中的选项

- **`credential_type`**（`string`，必需）：要设置的凭据类型：`pin`、`rfid`、`fingerprint`、`finger_vein` 或 `face`。
- **`credential_data`**（`string`，必需）：要存储的凭据值。对于 `pin`，仅使用数字，例如 `1234`。对于 `rfid`，使用十六进制字符串，例如 `AABBCCDD`。
- **`credential_index`**（`integer`，可选）：凭据槽位索引（从 0 开始）。省略此字段可让门锁查找可用槽位。
- **`user_index`**（`integer`，可选）：要将凭据关联到的用户索引（从 1 开始）。省略此字段可让门锁创建一个新用户。
- **`user_status`**（`string`，可选）：为此凭据创建新用户时要设置的状态：`occupied_enabled` 或 `occupied_disabled`。
- **`user_type`**（`string`，可选）：为此凭据创建新用户时要设置的用户类型。请参见[设置门锁用户](/home-assistant/actions/matter.set_lock_user/)动作中的用户类型。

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

该动作返回凭据存储的位置。响应包含以下字段：

- `credential_index`：凭据存储所在的槽位索引。
- `user_index`：凭据关联到的用户。
- `next_credential_index`：下一个可用的凭据槽位（如果门锁有报告）。

## 注意事项

- 凭据始终与一个用户关联。如果您未提供用户索引，门锁会为该凭据创建一个新用户。
- 门锁绝不会返回您存储的凭据值。如果以后需要使用 PIN 码，请将其记录在安全的地方。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [清除锁具凭据](/home-assistant/actions/matter.clear_lock_credential/)：从 Matter 锁具中移除一个凭据，例如 PIN 码。




- [获取锁具凭据状态](/home-assistant/actions/matter.get_lock_credential_status/)：返回 Matter 锁具上某个凭据槽位的状态。




- [设置门锁用户](/home-assistant/actions/matter.set_lock_user/)：在 Matter 门锁上创建或更新用户。
