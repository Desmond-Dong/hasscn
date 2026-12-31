> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Rocket.Chat

**Rocket.Chat** 集成 集成允许您从 Home Assistant 向您的 [Rocket.Chat](https://rocket.chat/) 实例发送消息。

## 配置

要将 Rocket.Chat 添加到您的安装中，请在您的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - platform: rocketchat
    name: NOTIFIER_NAME
    url: https://rocketchat.example.com
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    room: YOUR_ROOM_NAME
```

- `name`（_可选_）：在前端显示的名称。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
- `url`（_必填_）：您的 Rocket.Chat 实例的 URL。
- `username`（_必填_）：Rocket.Chat 用户名。
- `password`（_必填_）：Rocket.Chat 密码。
- `room`（_必填_）：要发送消息到的聊天室名称。

### 脚本示例

```yaml
rocketchat_notification:
  sequence:
  - action: notify.NOTIFIER_NAME
    data:
      message: "Message to Rocket.Chat from Home Assistant!"
      data:
        emoji: ":smirk:"
```

#### 消息变量

- **message**（_必填_）：要显示的消息。
- **data**（_可选_）：包含 [Rocket.Chat 文档](https://developer.rocket.chat/apidocs/post-message)中定义的任意变量的字典。

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/index.md)。
