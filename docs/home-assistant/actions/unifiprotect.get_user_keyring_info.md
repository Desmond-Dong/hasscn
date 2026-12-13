---
title: 获取用户钥匙串信息
action: unifiprotect.get_user_keyring_info
domain: unifiprotect
response: required
description: 返回 UniFi Protect 用户及其 NFC 和指纹密钥信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取用户钥匙串信息

通过此动作（action），您可以获取 UniFi Protect 实例已知的用户列表，以及他们的 NFC 和指纹关联信息。它以[响应数据](/home-assistant/docs/automation/action/#action-response-data)的形式返回信息，因此您可以在自动化中使用它，例如在特定人员使用指纹解锁门时做出反应。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 开始创建新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **UniFi Protect: Get user keyring info**。
6. 从您想要读取的 UniFi Protect 实例中选择一个设备。
7. 选择 **Save**。

### 界面中的选项

- **`UniFi Protect NVR`**：来自您想要读取钥匙串信息的 UniFi Protect 实例中的任意设备。当您有多个 Protect 实例时，这一点很重要。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `unifiprotect.get_user_keyring_info`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: unifiprotect.get_user_keyring_info
  data:
    device_id: 1234567890abcdef1234567890abcdef
  response_variable: keyring
```

</details>

`response_variable` 保存返回的钥匙串信息，以便稍后在您的脚本或自动化中使用。

### YAML 中的选项

- **`device_id`**（`string`，必需）：来自您想要读取钥匙串信息的 UniFi Protect 实例中任意设备的 ID。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个 `users` 列表。每个用户包含：

- `full_name`：用户的全名。
- `user_status`：用户的状态，例如 `ACTIVE`。
- `ulp_id`：唯一的 UniFi 用户 ID。
- `keys`：与该用户关联的密钥列表。每个密钥的 `key_type` 为 `nfc` 或 `fingerprint`，并带有 `nfc_id` 或 `fingerprint_id`。

```yaml
users:
  - full_name: User One
    user_status: ACTIVE
    ulp_id: d23e27e0-a32a-41e5-9424-be646330c2d5
    keys: []
  - full_name: User Two
    user_status: ACTIVE
    ulp_id: a243ffdb-3ab2-4186-b2fe-0b53ccb29f24
    keys:
      - key_type: nfc
        nfc_id: ABCDEF12
      - key_type: fingerprint
        fingerprint_id: "1"
```

## 其他须知

- 没有注册任何 NFC 或指纹密钥的用户将返回空的 `keys` 列表。
- 您可以将 `fingerprint_id` 或 `nfc_id` 与有人解锁门时报告的值进行匹配，这样您的自动化就能知道是谁解锁的。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
