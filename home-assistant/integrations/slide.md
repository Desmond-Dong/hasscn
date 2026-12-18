> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Slide

**Slide** 集成 允许您使用[官方 API](https://documenter.getpostman.com/view/6223391/S1Lu2pSf?version=latest) 将您的 [slide.store](https://slide.store/) 设备集成到 Home Assistant 中。

### 配置

要在您的安装中使用 Slide 集成，请将其添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
slide:
  username: YOUR_SLIDE_APP_USERNAME
  password: YOUR_SLIDE_APP_PASSWORD
```

```yaml
username:
  description: 登录 Slide App 所需的用户名。
  required: true
  type: string
password:
  description: 登录 Slide App 所需的密码。
  required: true
  type: string
scan_interval:
  description: "两次更新之间的最小时间间隔。"
  required: false
  default: 30 seconds
  type: integer
invert_position:
  description: 反转位置百分比。
  required: false
  default: false
  type: boolean
```
