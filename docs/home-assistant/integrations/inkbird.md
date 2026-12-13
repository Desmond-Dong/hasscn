---
title: INKBIRD
ha_release: 2022.8
ha_domain: inkbird
ha_integration_type: device
ha_category:
  - Temperature & humidity
  - Cooking
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
ha_platforms:
  - sensor
description: 将 INKBIRD 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# INKBIRD

将 [INKBIRD](https://www.inkbird.com/) 设备集成到 Home Assistant 中。

## 支持的设备

- [INKBIRD 蓝牙温度计 IBS-TH1](https://inkbird.com/products/bluetooth-thermometer-ibs-th1)
- [INKBIRD 蓝牙泳池温度计 IBS-P01B](https://inkbird.com/products/bluetooth-pool-thermometer-ibs-p01b)
- [INKBIRD 温湿度计 IBS-TH2](https://inkbird.com/products/hygrometer-ibs-th2)
- [INKBIRD 蓝牙智能传感器 ITH-12S](https://inkbird.com/products/bluetooth-smart-sensor-ith-12s)
- [INKBIRD 蓝牙 BBQ 温度计 IBT-6XS](https://inkbird.com/products/bluetooth-bbq-thermometer-ibt-6xs)
- [INKBIRD 蓝牙烧烤温度计 IBT-4XS](https://inkbird.com/products/bluetooth-grill-thermometer-ibt-4xs)
- [INKBIRD 蓝牙烧烤温度计 IBT-2X](https://inkbird.com/products/bluetooth-grill-thermometer-ibt-2x)
- [INKBIRD 蓝牙温湿度计 ITH-11-B](https://inkbird.com/products/bluetooth-hygrometer-thermometer-ith-11-b)
- [INKBIRD 蓝牙温湿度计 ITH-13-B](https://inkbird.com/products/bluetooth-hygrometer-thermometer-ith-13-b)
- [INKBIRD 蓝牙温湿度计 ITH-21-B](https://inkbird.com/products/bluetooth-hygrometer-thermometer-ith-21-b)
- [INKBIRD 蓝牙四合一空气质量监测仪 IAM-T1](https://inkbird.com/collections/air-quality-monitors/products/smart-indoor-air-quality-monitor-iam-t1)
- [INKBIRD 蓝牙三合一室内空气质量监测仪 IAM-T2](https://inkbird.com/products/bluetooth-3-in-1-indoor-air-quality-monitor-iam-t2)
- [Nutrichef 智能无线烧烤温度计](https://nutrichefkitchen.com/products/pwirbbq40)
- [Nutrichef 智能蓝牙 BBQ 烧烤温度计](https://nutrichefkitchen.com/products/pwirbbq80-1)

虽然许多设备无需主动扫描即可更新，但某些实体（entity），包括电池传感器，需要主动扫描。

## 发现

启用 [Bluetooth](/home-assistant/integrations/bluetooth) 集成并使其正常工作后，INKBIRD 集成将自动发现设备。

大多数设备需要主动扫描才能被发现。

## 配置

要将 INKBIRD device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=inkbird)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=inkbird) 按钮。

- 搜索 **INKBIRD** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 故障排除

IAM-T1 型号仅定期报告温度单位，可能会显示过时的温度读数。如果数值看起来过时，请**按两次** **°C/°F** 按钮（位于盖子下方）以刷新数据。
