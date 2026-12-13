---
title: Intergas gateway
ha_release: 0.93
ha_domain: incomfort
ha_integration_type: hub
ha_category:
  - Thermostats & heating
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@jbouwh'
ha_platforms:
  - binary_sensor
  - climate
  - diagnostics
  - sensor
  - water_heater
description: 将 Intergas 网关与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Intergas gateway

此集成将 Home Assistant 与您的 Intergas 网关连接，包括锅炉以及连接到它的任何房间温控器。
该集成使用 [incomfort-client](https://pypi.org/project/incomfort-client/) 库。

### 支持的设备

Intergas 网关连接基于 OpenTherm 标准的温控器。此类温控器的一个例子是 [Comfort Touch Thermostat](https://www.intergas-verwarming.nl/en/consumer/products/comfort-touch-thermostat/)。这些温控器和 LAN2RF 网关通常作为套装出售。该网关适用于 2014 年及以后制造的 Intergas Kombi Kompakt HRE 和 HReco 设备。如果 Comfort Touch 温控器与网关一起使用，则它可与 2017 年及以后制造的 Intergas Kombi Kompakt HRE、HReco 或 Xtreme 设备配合使用。

:::important
此集成不支持 V3 版本（EAN: 8718556040273）的 Intergas LAN2RF 网关。
:::

### 锅炉

锅炉表示为一个**热水器**设备。它将报告锅炉的 `state` 和 `current_temperature`。网关不提供任何直接控制锅炉或更改其配置的方式。

请注意，`current_temperature` 会根据锅炉当前的运行模式在 CV（循环容积）温度和自来水温度之间切换。如果锅炉既不在供暖也不在放水，则将报告两者中较高的一个。

### 房间

任何房间温控器（可以有 0、1 或 2 个）都表示为**气候**设备。它们将报告温控器的目标 `temperature` 和 `current_temperature`，并且可以更改目标温度。这类似于使用随温控器/网关附带的 Comfort Touch App 更改目标温度覆盖值。请注意，当温控器的日程表达到新的设定点时，任何覆盖值都将被重置。

## 配置

要将 Intergas gateway hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=incomfort)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=incomfort) 按钮。

- 搜索 **Intergas gateway** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`host`**（`string`，必需）：Intergas 网关的主机名或 IP 地址。
- **`username`**（`string`，可选）：登录网关的用户名。大多数情况下为 `admin`。
- **`password`**（`string`，可选）：登录网关的密码，印在网关底部，某些较旧的设备为 `intergas`。

该集线器不必与 HA 在同一网络中，但必须可以通过 80/HTTP 端口访问。

上述配置也可以稍后通过
[![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)进行调整，
选择"Intergas gateway"，点击 [mdi:dots-vertical] 并选择**重新配置**。

:::important
某些较旧的房间温控器在手动更改设定点时可能会报告错误的设定点。如果遇到此情况，可以启用 `Legacy setpoint handling` 选项。
:::

## 选项

要为 Intergas gateway 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Intergas gateway 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

### 用于诊断的传感器

请注意，**所有**传感器[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **传感器**
  - 锅炉压力：指示锅炉的压力。
  - 锅炉温度：指示中央供暖温度。
  - 锅炉自来水温度：指示自来水温度。
- **二进制传感器**
  - 锅炉燃烧器：指示燃烧器是否开启。
  - 锅炉故障：指示是否存在问题。故障代码将作为属性设置。
  - 锅炉热水龙头：指示热水龙头是否在放水。
  - 锅炉水泵：指示水泵是否正在为中央供暖运行。

## 故障排除

如果设置较旧类型的网关失败，请尝试将 `username` 和 `password` 字段留空。

## 数据更新

Intergas 网关将每 30 秒从网关获取一次状态数据。当温控器上的目标温度被更改时，Home Assistant 气候实体上的设定点可能需要一些时间才能更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。

## 自动化

要在 CV 压力过低或过高时发送警报，请参考以下示例：

```yaml
- alias: "Low CV Pressure Alert"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.boiler_pressure
      below: 1.0
  actions:
    - action: notify.pushbullet_notifier
      data:
        title: "Warning: Low CH Pressure"
        message: >-
          {{ trigger.to_state.attributes.friendly_name }}
          is low, {{ trigger.to_state.state }} bar.
```

其他属性可通过每个设备的属性获取。
