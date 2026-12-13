---
title: Xiaomi TV
ha_release: 0.64
ha_domain: xiaomi_tv
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - TV & streaming
ha_iot_class: Assumed State
ha_quality_scale: legacy
ha_codeowners:
  - '@simse'
ha_platforms:
  - media_player
description: 将小米电视集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Xiaomi TV** 集成 集成允许您控制 [小米电视](https://www.mi.com/global/mitv3s/65flat/)。
Xiaomi TV 集成仅支持运行 MIUI 的小米电视。

您需要确保电视已连接到互联网，并且您的 Home Assistant 实例位于同一网络中。

要将电视添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: xiaomi_tv
```

:::important
在启动或重启 Home Assistant 时，请确保您的电视处于关闭状态。这是电视本身的缺陷。
:::

```yaml
host:
  description: "小米电视的 IP 地址，例如 `192.168.0.10`。"
  required: false
  type: string
name:
  description: 在前端显示的名称。
  required: false
  default: Xiaomi TV
  type: string
```

如果您未在配置文件中设置 host，本地电视将被自动发现。

要手动添加电视，您可以使用以下配置：

```yaml
# Example configuration.yaml entry
media_player:
  - platform: xiaomi_tv
    host: YOUR_TV_IP
    name: YOUR_TV_NAME
```

:::note
该平台永远不会关闭您的电视。相反，它会让电视进入睡眠状态并被唤醒。这可能很有用，因为电视所选的信号源将保持不变。这实际上会将您的电视变成一台普通电视。
:::
