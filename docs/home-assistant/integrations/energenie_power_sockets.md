---
title: Energenie Power Sockets
ha_release: 2024.5
ha_domain: energenie_power_sockets
ha_integration_type: device
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@gnumpi'
ha_platforms:
  - switch
description: 将 Energenie Power-Strip 开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Energenie Power Sockets

**Energenie Power-Sockets** 集成 允许您将 [Energenie USB Power-Sockets](https://energenie.com/item.aspx?id=7556&lang=de) 添加到您的 Home Assistant 设置中。

## 配置

要将 Energenie Power Sockets device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=energenie_power_sockets)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=energenie_power_sockets) 按钮。

- 搜索 **Energenie Power Sockets** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 故障排除

如果您运行的是 Home Assistant Container 安装：根据您的系统配置，可能需要通过创建 udev 规则来授予 USB 设备明确的用户访问权限。

<details>
<summary>创建 udev 规则</summary>

1. 通过调用 `lsusb` 查找 USB 设备的 *vendor_id* 和 *product_id*：

```bash
lsusb

#e.g.: Bus 001 Device 005: ID 04b4:fd15 Cypress Semiconductor Corp. Energenie EG-PMS2
```

2. 通过调用以下命令创建 udev 规则：

```bash
sudo echo 'SUBSYSTEM=="usb", ATTR{idVendor}=="04b4", ATTR{idProduct}=="fd15", MODE="0666"' > /lib/udev/rules.d/60-energenie-usb.rules
sudo udevadm control --reload-rules
sudo udevadm trigger
```

</details>
