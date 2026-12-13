---
title: SMTP
ha_release: pre 0.7
ha_domain: smtp
ha_integration_type: service
ha_category:
  - Email, SMS & calls
ha_iot_class: Cloud Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@tr4nt0r'
ha_platforms:
  - diagnostics
  - notify
description: 有关如何向 Home Assistant 添加电子邮件通知的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SMTP

**SMTP** 集成 允许您将通知从 Home Assistant 发送到电子邮件收件人。

## 关于 SMTP

<abbr title="Simple Mail Transfer Protocol">SMTP</abbr> 是一种标准协议，用于在邮件服务器和电子邮件客户端之间发送电子邮件。SMTP 服务器由您的电子邮件服务提供，负责处理外发电子邮件的投递。

## 集成的用途

SMTP 集成允许 Home Assistant 通过 SMTP 服务器发送电子邮件通知。您可以在自动化和脚本中使用它，通过电子邮件发送信息、警报或其他通知。

## 前提条件

您需要一个支持 SMTP 访问的电子邮件帐户。您的电子邮件提供商必须允许您连接到其 SMTP 服务器并使用您的帐户进行身份验证。

在设置 SMTP 集成之前，请确保您已掌握电子邮件提供商提供的 SMTP 设置。大多数电子邮件提供商会在其帮助或支持页面上列出这些设置。

## 配置

要将 SMTP service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smtp)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smtp) 按钮。

- 搜索 **SMTP** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`发件人邮箱`**：将显示在发件人（From）字段中的电子邮件地址。
- **`发件人名称`**：显示为电子邮件发件人的名称。
- **`主机`**：您的 SMTP 服务器的主机名或 IP 地址。例如，`smtp.example.com`。
- **`端口`**：您的 SMTP 服务器使用的端口号。常见值为 `587`（STARTTLS）和 `465`（TLS）。
- **`连接安全性`**：SMTP 连接使用的加密方式。`starttls` 将普通连接升级为加密连接（推荐）。`tls` 从一开始就使用加密。`none` 不加密发送。
- **`用户名`**：用于向 SMTP 服务器进行身份验证的用户名。
- **`密码`**：SMTP 帐户的密码或应用专用密码。
- **`验证 SSL 证书`**：为安全的 SSL/TLS 连接启用证书验证。

## 配置选项

该集成提供以下配置选项：

- **`连接超时`**：在中止连接尝试之前，等待 SMTP 服务器响应的最长时间（以秒为单位）。默认为 60 秒。必须在 1 到 1800 秒（30 分钟）之间。
- **`回复邮箱地址`**：用于收件人回复的电子邮件地址。如果未指定，则使用发件人的电子邮件地址。
- **`回复名称`**：显示为回复（Reply-To）名称的名称。

## 添加收件人

您需要至少添加一个收件人电子邮件地址。在集成设置过程中，系统会要求您添加第一个收件人电子邮件地址。之后可以添加更多收件人。收件人可以单独管理，可以随时添加、编辑或删除。

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **SMTP** 集成。
2. 选择 **添加收件人**。
3. 输入您要向其发送通知的电子邮件地址。
4. 选择 **提交**。

重复这些步骤以添加更多收件人。您添加的每个电子邮件地址都可以被选为相应集成的目标。

## 特定电子邮件提供商的配置

以下是一些特定电子邮件提供商的配置示例。
如果您对所需的 SMTP 设置有疑问，请查看您的电子邮件提供商的配置或帮助页面，以了解其特定 SMTP 配置的更多信息。

### Google Mail

Google Mail 的配置示例。

| **参数** | 值 |
| -------- | ------------- |
| **主机** | `smtp.gmail.com` |
| **端口** | `587` |
| **发件人邮箱** | `example@gmail.com` |
| **发件人名称** | _发件人名称_ |
| **连接安全性** | `STARTTLS` |
| **用户名** | `example@gmail.com` |
| **密码** | _您的应用密码_ |

Google 有一些需要特别注意的额外保护层。您必须在通知配置中使用[应用专用密码](https://support.google.com/mail/answer/185833)。

要能够创建应用密码：

- 您的帐户必须已启用两步验证，且使用的是安全密钥以外的其他身份验证机制。
- 您的 Google 帐户不得注册加入 Google 的[高级保护计划](https://landing.google.com/advancedprotection/)。
- 您的 Google 帐户不得属于已禁用此功能的 Google Workspace。由学校、企业或其他组织拥有的帐户就是 Google Workspace 帐户的例子。

## 支持的功能

### 通知器

**SMTP** 集成 会为每个已配置的收件人添加一个 notify 实体。要发送通知，您可以使用 **发送通知消息**（`notify.send_message`）动作。如需更可自定义的通知，请改用 [**发送消息**](/home-assistant/actions/smtp.send_message/)（`smtp.send_message`）。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: notify.send_message
  data:
    title: "Reminder Have you considered frogs?"
    message: "Just checking in. Have you considered frogs today? If not, there's still time."
  target:
    entity_id: notify.my_email
```

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## SMTP 自动化示例

您可以使用此集成创建自动化，在发生某些事情时向您的电子邮件地址发送通知。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：前门打开时发送电子邮件

此自动化在前门打开时向电子邮件地址发送通知消息。

- **触发器**：门已打开
  - **实体**：前门二进制传感器
  - **到**：开
- **动作**：发送通知消息
  - **目标**：我的电子邮件地址（`notify.my_email`）

<details>
<summary>门打开时发送邮件通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify by email: front door opened"
  triggers:
    - trigger: door.opened
      target:
        entity_id: binary_sensor.front_door
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_email
      data:
        title: "Alert: Front Door Opened"
        message: >
          The front door was opened at {{ now().strftime('%Y-%m-%d %H:%M:%S') }}.
```

</details>

</details>

## 已知限制

- **SMTP** 集成目前不支持 OAuth 2.0 身份验证。

## 故障排除

 **SMTP** 集成需要与已配置的 SMTP 服务器建立网络连接。如果您使用互联网上的邮件服务器，请验证您的互联网连接是否稳定。您的电子邮件服务提供商也可能出现停机，包括计划内的维护。

在报告问题时，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。重新加载集成。一旦问题再次出现，请再次停止调试日志记录。调试日志文件将自动下载。

## 移除集成

此集成遵循标准的集成移除流程。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
