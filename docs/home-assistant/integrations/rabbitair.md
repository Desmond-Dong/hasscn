---
title: Rabbit Air
ha_release: 2024.2
ha_domain: rabbitair
ha_integration_type: device
ha_category:
  - Air purifiers & humidifiers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@rabbit-air'
ha_platforms:
  - fan
  - sensor
description: 如何在 Home Assistant 中集成 Rabbit Air 空气净化器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Rabbit Air

**Rabbit Air** 集成让您可以通过本地网络控制您的空气净化器。

## 支持的设备

目前支持以下设备型号：

- MinusA2（第二代）
- A3

## 前提条件

要设置该集成，您需要从 **Rabbit Air 2** 应用中获取 **Thing ID** 和 **User key**。在 Home Assistant 中，将 **Thing ID** 用作 `host` 的一部分，将 **User key** 用作 `access_token`。

1. 打开 **Rabbit Air 2** 应用。您将看到连接到您账户的设备列表。
2. 点击您的 Rabbit Air 设备，打开设备控制页面。
3. 在右上角，点击三点菜单并选择 **Rename**（重命名）。
4. 在 **Rename device**（重命名设备）屏幕上，点击您的设备名称（例如 **MinusA2**）以展开该部分，显示 **Thing ID** 和 **User key**。

**Thing ID** 是设备的 mDNS 主机名。您可以在 **Thing ID** 末尾添加后缀 `.local`，将其用作 `host`。将 **User key** 用作 `access_token`。

例如，应用中显示：

<p class='img'>
  <a href='/home-assistant/images/integrations/rabbitair/rename_device_menu.jpg' target='_blank'>
    <img height='460' src='/home-assistant/images/integrations/rabbitair/rename_device_menu.jpg' alt='Screenshot: Rabbit Air 2 device menu with Rename selected'>
  </a>
  <a href='/home-assistant/images/integrations/rabbitair/rename_device_keys.jpg' target='_blank'>
    <img height='460' src='/home-assistant/images/integrations/rabbitair/rename_device_keys.jpg' alt='Screenshot: Rabbit Air 2 Rename device screen showing Thing ID and User key'>
  </a>
</p>

然后将 **Thing ID** 用作 `host`，将 **User key** 用作 `access_token`。

如果应用提示“您的设备不受支持”，则可能表示您尝试连接的是第一代 MinusA2 型号（较旧的硬件版本）。该集成尚不支持此型号。

## 配置

要将 Rabbit Air device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rabbitair)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rabbitair) 按钮。

- 搜索 **Rabbit Air** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`host`**：设备的主机名或 IP 地址。
- **`access_token`**：可在 Rabbit Air 应用中获取的访问令牌（Access Token）。

## 支持的功能

**Rabbit Air** 集成提供以下实体。

### 风扇

- **Rabbit Air**：打开或关闭空气净化器、选择预设模式，或手动设置风速。

### 传感器

- **空气质量**：显示设备报告的当前空气质量。该传感器可以报告 `lowest`、`low`、`medium`、`high` 或 `highest`。
