---
title: Gree Climate
ha_release: 0.117
ha_domain: gree
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@cmroche'
ha_platforms:
  - climate
  - diagnostics
  - switch
description: 如何在 Home Assistant 中集成 Gree 智能设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Gree Climate

**Gree** 集成 集成允许您在 Home Assistant 中控制 [Gree 智能暖通空调设备](https://global.gree.com/)。

目前 Home Assistant 支持以下设备类型：

- [Climate](#climate)
- [Switch](#switch)

## 配置

要将 Gree Climate integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=gree)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=gree) 按钮。

- 搜索 **Gree Climate** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::important
设备必须先使用 Gree+ 应用或设备制造商提供的应用绑定到 WiFi。目前无法通过此集成将设备连接到 WiFi。
:::

## 支持的型号

任何能与 Gree+ 应用配合使用的 Gree 智能设备都应受支持，包括非 Gree 品牌的设备，例如以下厂商销售的某些设备：

- Trane
- Innova
- Cooper & Hunter
- Proklima
- Tadiran
- Heiwa
- Ekokai
- Lessar
- Tosot
- Wilfa

## Climate

`gree` climate 平台将 Gree 暖通空调系统集成到 Home Assistant 中，可控制以下参数的设置：

- [`set_hvac_mode`](/home-assistant/integrations/climate/#action-set-hvac-mode)
- [`target temperature`](/home-assistant/integrations/climate/#action-set-temperature)
- [`turn on/off`](/home-assistant/integrations/climate/#action-turn-on)
- [`fan mode`](/home-assistant/integrations/climate/#action-set-fan-mode)
- [`swing mode`](/home-assistant/integrations/climate/#action-set-swing-mode)
- [`swing horizontal mode`](/home-assistant/integrations/climate/#action-set-swing-horizontal-mode)
- [`set_preset_mode`](/home-assistant/integrations/climate/#action-set-preset-mode)

:::note
预设模式 **Away** 代表 Gree 的“8°C 制热模式”。
:::

### 摆风模式

垂直和水平气流方向均可独立控制，并支持精细的位置控制。

:::important
垂直摆风模式的取值在 Home Assistant 2026.x 中发生了变化。如果您的自动化或脚本使用了旧值（`off`、`vertical`、`horizontal` 或 `both`），则需要将其更新为下面列出的新值。
:::

垂直摆风模式控制上/下气流方向，支持以下位置：

- `default`：设备默认位置
- `full_swing`：全垂直扫风
- `fixed_upper`：固定在上部位置
- `fixed_upper_middle`：固定在中上部位置
- `fixed_middle`：固定在中间位置
- `fixed_lower_middle`：固定在中下部位置
- `fixed_lower`：固定在下部位置
- `swing_upper`：在上部范围内摆动
- `swing_upper_middle`：在中上部范围内摆动
- `swing_middle`：在中间范围内摆动
- `swing_lower_middle`：在中下部范围内摆动
- `swing_lower`：在下部范围内摆动

水平摆风模式控制左/右气流方向，支持以下位置：

- `default`：设备默认位置
- `full_swing`：全水平扫风
- `left`：固定在左侧位置
- `left_center`：固定在左中位置
- `center`：固定在中间位置
- `right_center`：固定在右中位置
- `right`：固定在右侧位置

## Switch

Gree 设备提供多个开关以控制各种功能：

- **面板灯**：打开/关闭前面板灯。
- **静音模式**：启用/禁用静音模式功能。
- **Xtra fan**：启用/禁用额外风扇模式，以帮助去除盘管上的湿气。

## 移除集成

此集成遵循标准的集成移除流程。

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
