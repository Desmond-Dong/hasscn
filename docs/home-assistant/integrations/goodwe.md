---
title: GoodWe Inverter
ha_release: 2022.2
ha_domain: goodwe
related:
  - docs: /integrations/modbus/
  - title: Modbus
ha_integration_type: device
ha_category:
  - Solar & batteries
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@mletenay'
  - '@starkillerOG'
ha_platforms:
  - button
  - diagnostics
  - number
  - select
  - sensor
description: 将您的 GoodWe 逆变器连接到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# GoodWe Inverter

**GoodWe** 集成 集成（integration）将通过本地网络轮询 [GoodWe](http://www.goodwe.com/) 太阳能逆变器，并将其运行时数值作为传感器呈现在 Home Assistant 中。

它适用于 GoodWe ET、EH、BT、BH、ES、EM、DT、MS、D-NS、XS 和 BP 系列的逆变器。不同的逆变器系列/型号会暴露不同的传感器集合，较新的型号通常支持更广泛。

:::note
即使您的型号在上方列出，如果您仍无法与逆变器通信，请确保在通信加密狗上启用了 Modbus TCP 选项。您也可能使用的是旧版本的 ARM 固件。您应该请求制造商支持升级您的 ARM 固件（而不仅仅是逆变器固件），以便能够通过 UDP 与逆变器通信。

它也可能适用于其他逆变器系列，只要它们监听 UDP 端口 8899 并响应其中一种受支持的通信协议。一般来说，如果您可以通过官方移动应用程序（PvMaster、SolarGo）与逆变器通信，那么该集成很有可能也能正常工作。
:::

## 配置

要将 GoodWe Inverter device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=goodwe)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=goodwe) 按钮。

- 搜索 **GoodWe Inverter** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 能源仪表盘

该插件提供了多个适用于能源仪表盘的数值。
支持最好的是 ET/EH 系列的逆变器，其中传感器 `Meter Total Energy (export)`、`Meter Total Energy (import)`、`Total PV Generation`、`Total Battery Charge` 和 `Total Battery Discharge` 最适合用于仪表盘的测量和统计。

对于其他逆变器系列，如果逆变器无法直接提供此类传感器，则可以通过现有传感器进行计算。可以使用 [Template Sensor](/home-assistant/integrations/template/) 来分离购电和售电功率值，并使用 [Riemann Sum](/home-assistant/integrations/integration/) 将这些瞬时功率（W）值转换为累计能量值（Wh），然后即可在能源仪表盘中使用。

## 逆变器轮询间隔

该集成将每 10 秒轮询一次逆变器以获取新数值。如果您希望以更低（或更高）的频率接收最新的逆变器数据，可以在集成的系统选项中禁用自动刷新（Enable polling for updates），并使用您期望的轮询频率创建自己的自动化（automation）。

```yaml
- alias: "Goodwe inverter data polling"
  triggers:
    - trigger: time_pattern
      hours: "*"
      minutes: "*"
      seconds: "/30"
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.ppv
```

:::note
在少数情况下观察到，频繁的轮询会与 Goodwe SEMS 云门户的更新发生冲突，导致不再收到任何更新。将轮询频率降低到 30 秒或 1 分钟似乎可以解决此类问题。
:::

有关如何定义自定义轮询间隔的更详细步骤，请按照以下流程操作。

### 定义自定义轮询间隔

如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。

要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，并选择您的集成。
2. 在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择**系统选项**。
3. 关闭**启用变更轮询**，然后选择**更新**。
   - 如果 Home Assistant 要求您重启，请重启它。
4. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，并选择**创建自动化** > **创建新自动化**。
5. 添加您希望轮询数据时的触发器和条件。
6. 选择**添加动作**，选择**按类型**，选择**执行动作**，然后选择**执行动作**旁边的 **+**。
7. 在**动作**下，搜索并选择[**更新实体**](/home-assistant/actions/homeassistant.update_entity/)动作。
8. 在**要更新的实体**下，选择您想要轮询的实体。
   - 您只能选择实体。不支持区域、设备和标签。
9. 选择**保存**。

许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。
