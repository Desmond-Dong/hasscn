> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# KIWI

**KIWI** 集成 允许您打开 KIWI 智能门锁和智能门禁设备。
开始使用只需要一个 KIWI 账户。请在 [KIWI 网站](https://kiwi.ki/login/) 注册。

## 配置

要启用 KIWI 集成，请将其添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
lock:
  - platform: kiwi
    username: mail@example.com
    password: mySecretPassword
```

```yaml
username:
  required: true
  description: 您的 KIWI 账户的用户名。
  type: string
password:
  required: true
  description: 您的 KIWI 账户的密码。
  type: string
```
