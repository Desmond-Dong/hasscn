> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# SendGrid

**SendGrid** 集成 通过 [SendGrid](https://sendgrid.com/)（一个成熟可靠的基于云的电子邮件平台）发送电子邮件通知。

## 设置

您需要一个来自 SendGrid 的 [API 密钥](https://app.sendgrid.com/settings/api_keys)。

## 配置

要在您的安装中启用通过 SendGrid 发送的通知邮件，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: sendgrid
    api_key: YOUR_API_KEY
    sender: SENDER_EMAIL_ADDRESS
    recipient: YOUR_RECIPIENT
```

```yaml
name:
  description: 设置可选参数 `name` 可以创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
api_key:
  description: 您的 SendGrid API 密钥。
  required: true
  type: string
sender:
  description: 发件人的电子邮件地址。
  required: true
  type: string
sender_name:
  description: 发件人的名称。如果未设置，默认为 "Home Assistant"。
  required: false
  type: string
recipient:
  description: 通知的接收者。
  required: true
  type: string
```

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/index.md)。
