---
title: Pushsafer
ha_release: 0.39
ha_domain: pushsafer
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Push notifications
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - notify
description: 将 Pushsafer 通知添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

[Pushsafer 服务](https://www.pushsafer.com/) 是 notify 集成的一个平台。它允许您使用 Pushsafer 向用户发送消息。

要获取私钥（private key）或别名密钥（alias key），您需要前往 [Pushsafer 网站](https://www.pushsafer.com) 进行注册。

要使用 Pushsafer 通知，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: pushsafer
    private_key: YOUR_KEY
```

```yaml
name:
  description: 设置可选参数 `name` 可以创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
private_key:
  description: 您的私钥或别名密钥。私钥 = 使用标准参数向所有设备发送通知；别名密钥则使用预定义参数向存储在该别名中的设备发送通知。
  required: true
  type: string
```

### 示例

向两台设备发送带有格式化文本的消息。

```yaml
actions:
  - action: notify.notify
    data:
      title: "Test to 2 devices"
      message: "Attention [b]bold[/b] text[br][url=https://www.pushsafer.com]Link to Pushsafer[/url]"
      data:
        icon: "2"
        iconcolor: "#FF0000"
        sound: "2"
        vibration: "1"
        url: "https://www.home-assistant.io/"
        urltitle: "Open Home Assistant"
        time2live: "0"
```

向一台设备发送带有格式化文本以及来自外部 URL 图片的消息。

```yaml
actions:
  - action: notify.notify
    data:
      title: "Test to 1 device with image from an url"
      message: "Attention [i]italic[/i] Text[br][url=https://www.home-assistant.io/]Testlink[/url]"
      data:
        icon: "14"
        iconcolor: "#FFFF00"
        sound: "22"
        vibration: "31"
        url: "https://www.home-assistant.io/"
        urltitle: "Open Home Assistant"
        time2live: "60"
        picture1:
          url: "https://www.home-assistant.io/images/integrations/alexa/alexa-512x512.png"
```

向两台设备和一个设备组发送带有格式化文本和本地图片的消息。

```yaml
actions:
  - action: notify.notify
    data:
      title: "Test to 3 devices with local image"
      message: "Attention [i]italic[/i] Text[br][url=https://www.home-assistant.io/]Testlink[/url]"
      target: ["1111","2222","gs3333"],
      data:
        icon: "20"
        iconcolor: "#FF00FF"
        sound: "33"
        vibration: "0"
        url: "https://www.home-assistant.io/"
        urltitle: "Open Home Assistant"
        time2live: "10"
        priority: "2"
        retry: "60"
        expire: "600"
        confirm: "10"
        answer: "1"
        answeroptions: "yes|no|maybe"
        answerforce: "1"
        picture1: {
          path: "C:\\Users\\Kevin\\AppData\\Roaming\\.homeassistant\\image-760-testimage.jpg"
```

要自定义您的推送通知，可以查看 [Pushsafer API 说明](https://www.pushsafer.com/en/pushapi)。

在设置应用程序时，您可以使用这个[图标](/home-assistant/images/favicon-192x192.png)。

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
