---
title: Balboa Spa Client
ha_release: 2021.12
ha_domain: balboa
ha_integration_type: device
ha_category:
  - Pools & spas
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@garbled1'
  - '@natekspencer'
ha_platforms:
  - binary_sensor
  - climate
  - event
  - fan
  - light
  - select
  - switch
  - time
description: 如何在 Home Assistant 中集成 Balboa Spa WiFi 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Balboa Spa Client

**Balboa Spa Client** 集成 集成让 [Balboa](https://www.balboawatergroup.com/) Spa WiFi 模块可以在 Home Assistant 中使用。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器（过滤循环和循环泵）
- Climate（温控）
- 事件（最近一次已知故障，如有）
- 风扇（泵/喷嘴）
- 灯
- 选择（低温/高温范围）
- 开关（启用/禁用过滤循环 2）
- 时间（设置过滤循环开始/结束时间）

## 兼容硬件

Balboa Spa Client 集成支持对配备 Balboa BP 系统和 bwa™ Wi-Fi 模块（50350）的热水浴缸进行本地控制。

Balboa Spa Client 集成不兼容 Balboa ControlMySpa Gateway Ultra（59303）所使用的 ControlMySpa™ 云 API。

## 配置

要将 Balboa Spa Client device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=balboa)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=balboa) 按钮。

- 搜索 **Balboa Spa Client** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`host`**：Balboa Spa WiFi 设备的主机名或 IP 地址，例如 `192.168.1.58`。

## 选项

要为 Balboa Spa Client 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Balboa Spa Client 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`sync_time`**：每天将 Spa 的内部时钟与 Home Assistant 同步

## 已知限制

- WiFi 模块是直接连接到 Spa 的控制面板。由于 Spa 本身的限制，某些设置组合无法实现。
- 开启某些泵时，取决于 Spa 的配置，可能会导致其他泵也随之启动。
- Spa WiFi 模块需要先通过手机应用进行初始配置，以完成身份验证并在您的网络中获取 IP 地址。
- WiFi 模块会定期自动断开与 Home Assistant 的连接，然后自动重新连接。这种断开是硬件内置的行为。

## 调试集成

如果您在使用 Balboa 或该集成时遇到问题，可以在日志中添加调试输出。

```yaml
logger:
  default: info
  logs:
    pybalboa: debug
    homeassistant.components.balboa: debug
```
