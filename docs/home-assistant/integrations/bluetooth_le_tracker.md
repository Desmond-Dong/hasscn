---
title: Bluetooth LE Tracker
ha_release: 0.27
ha_domain: bluetooth_le_tracker
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Presence & location
ha_iot_class: Local Push
ha_quality_scale: legacy
ha_platforms:
  - device_tracker
description: 在 Home Assistant 中集成蓝牙低功耗（Bluetooth low-energy）追踪的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

此 集成 会在启动时以及以固定间隔发现新设备，并根据 interval_seconds 的值周期性地追踪蓝牙低功耗设备。无需将设备相互配对。

发现的设备会以 'BLE_' 作为设备 MAC 地址的前缀存储在 `known_devices.yaml` 中。

## 设置

此 集成 需要启用并正常运行 [Bluetooth](/home-assistant/integrations/bluetooth) 集成。

## 配置

要在你的安装中使用蓝牙追踪器，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: bluetooth_le_tracker
```

```yaml
track_new_devices:
  description: 是否默认追踪新发现的设备。
  required: false
  default: false
  type: boolean
track_battery:
  description: 集成是否应尝试读取被追踪设备的电池状态。
  required: false
  default: false
  type: boolean
track_battery_interval:
  description: "被追踪设备电池状态检查之间的最小间隔。每个间隔内最多检查一次电池状态。如果 `track_battery` 为 `false` 则忽略此项。接受时间段，例如 `\"01:00:00\"` 表示一小时，或嵌套在 `track_battery_interval` 下的映射，例如 `track_battery_interval:` 后在下一缩进行写 `days: 1`。"
  required: false
  default: "24:00:00"
  type: time
interval_seconds:
  description: 每次扫描新设备之间的秒数。
  required: false
  default: 12
  type: integer
```

由于某些 BT LE 设备会定期更改其 MAC 地址，因此只有当新设备被看到 5 次后才会被发现。
某些 BTLE 设备（如健身追踪器）仅对其配对的设备可见。在这种情况下，BTLE 追踪器将无法看到该设备。

启用电池追踪可能会略微缩短电池续航，但由于每天最多只进行一次，因此应该不会察觉到。并非所有设备都提供电池状态信息；如果信息不可用，集成将只在启动时尝试一次。

有关其他配置变量，请查看[设备追踪器页面](/home-assistant/integrations/device_tracker/)。
