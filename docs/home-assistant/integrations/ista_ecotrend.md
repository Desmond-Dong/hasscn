---
title: ista EcoTrend
ha_release: 2024.7
ha_domain: ista_ecotrend
ha_integration_type: service
ha_category:
  - Meters & monitoring
  - Meters & leak detection
ha_iot_class: Cloud Polling
ha_quality_scale: gold
ha_config_flow: true
ha_codeowners:
  - '@tr4nt0r'
ha_platforms:
  - diagnostics
  - sensor
description: 将 ista EcoTrend 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ista EcoTrend

**ista EcoTrend** 集成用于 Home Assistant，可让您从 [ista EcoTrend](https://ecotrend.ista.de) 服务导入您的每月抄表数据。

## 关于 ista SE

**ista SE** 是一家总部位于德国的公司，为出租人和业主提供计量服务。其解决方案专为出租或自住的多户住宅设计，能够为租户或个别业主准确测量、分摊和结算供暖与用水消耗。

## 如何使用此集成

**ista EcoTrend** 集成允许您在 Home Assistant 的能源仪表盘中监控您每月的供暖和用水情况。查看历史用量趋势、跟踪每月消耗量，并在有新数据时接收通知。此集成帮助您随时了解家庭的资源使用情况，并就能源效率做出明智决策。

## 前提条件

### 新用户

1. 如果您通过邮件收到了激活码，请在 [ecotrend.ista.com](https://ecotrend.ista.com/) 注册。
2. 如果您搬入带有 **ista** 计量设备的房产后未收到激活码，请联系您的出租人或物业管理人。

### 现有用户

1. 确保您拥有一个有效的 **ista EcoTrend** 账户以设置此集成。
2. 在 Home Assistant 的设置过程中，输入与您的 **ista EcoTrend** 账户关联的电子邮件地址和密码。

:::note
此集成目前仅支持德国的 EcoTrend 服务。
:::

## 配置

要将 ista EcoTrend service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ista_ecotrend)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ista_ecotrend) 按钮。

- 搜索 **ista EcoTrend** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：输入与您的 ista EcoTrend 账户关联的电子邮件地址，以将其连接到 Home Assistant。
- **`Password`**：输入您的 ista EcoTrend 账户的密码，以启用与 Home Assistant 的连接。

## 传感器

**ista EcoTrend** 集成将最近一个月的抄表数据公开为传感器。它提供以下传感器：

- **Heating（供暖）**：来自您的热耗分摊器的读数（以单位计量）
- **Heating energy（供暖能量）**：以 kWh 为单位的估算值
- **Heating costs（供暖费用）**：以 EUR 为单位的估算费用
- **Hot water（热水）**：以 m³ 为单位的消耗读数
- **Hot water energy（热水能量）**：以 kWh 为单位的估算值
- **Hot water costs（热水费用）**：以 EUR 为单位的估算费用
- **Water（水）**：以 m³ 为单位的消耗读数
- **Water costs（水费）**：以 EUR 为单位的估算费用

并非所有值在您的 ista EcoTrend 账户中都可用。费用估算是需要由您的物业管理人或出租人订购的可选服务。因此，费用传感器默认处于停用状态。

## 长期统计

**ista EcoTrend** 集成允许您将 ista EcoTrend 账户中的所有历史消耗数据导入长期统计实体（entity）。这些实体可以显示在您的 Home Assistant 能源仪表盘中，全面展示您随时间变化的消耗数据。

### 识别 ista EcoTrend 统计实体

通过此集成导入的统计实体带有 `ista_ecotrend:` 前缀。此前缀可帮助您在能源仪表盘中设置长期统计时，识别这些实体并将其与其他传感器统计数据区分开来。

### 在能源仪表盘中设置长期统计

要在您的 Home Assistant 能源仪表盘中设置 **ista EcoTrend** 长期统计，请按照以下步骤操作：

- **访问能源配置面板**
  - 前往您的 Home Assistant 实例的[能源配置面板](https://my.home-assistant.io/redirect/config_energy/)。

    [![打开您的 Home Assistant 实例并显示能源配置面板。](https://my.home-assistant.io/badges/config_energy.svg)](https://my.home-assistant.io/redirect/config_energy/)

- **添加供暖能量使用**
  - 前往 **Gas consumption（燃气消耗）**。
  - 选择 **Add gas source（添加燃气来源）**。
  - 选择您的 **Heating energy（供暖能量）** 实体（例如，`ista_ecotrend:luxemburger_str_1_heating_energy`）。
  - 对于费用跟踪，选择 **Use an entity tracking the total costs（使用跟踪总费用的实体）** 选项。
  - 选择对应的 **Heating costs（供暖费用）** 实体（例如，`ista_ecotrend:luxemburger_str_1_heating_cost`）。
- **添加热水能量使用**
  - 要跟踪热水能量的使用和费用（例如，`ista_ecotrend:luxemburger_str_1_hot_water_energy` 和 `ista_ecotrend:luxemburger_str_1_hot_water_cost`），请为您的 **Hot water energy（热水能量）** 和 **Hot water costs（热水费用）** 实体重复上述步骤。
- **添加热水消耗**
  - 前往 **Water consumption（用水消耗）**。
  - 选择 **Add water source（添加水源）**。
  - 选择 **Hot water（热水）** 实体（例如，`ista_ecotrend:luxemburger_str_1_hot_water`）。
  - 对于费用跟踪，选择 **Use an entity tracking the total costs（使用跟踪总费用的实体）** 选项。
  - 选择对应的 **Hot water costs（热水费用）** 实体（例如，`ista_ecotrend:luxemburger_str_1_hot_water_cost`）。
- **添加用水消耗**
  - 要跟踪冷水的消耗和费用（例如，`ista_ecotrend:luxemburger_str_1_water` 和 `ista_ecotrend:luxemburger_str_1_water_cost`），请为您的 **Water（水）** 和 **Water costs（水费）** 实体重复上述步骤。

## 数据更新

此集成每 24 小时检查一次新的抄表数据。

## 已知限制

- 此集成不支持双因素身份验证。要将 Home Assistant 连接到 **ista Ecotrend**，您必须先禁用双因素身份验证。为此，请前往 **Menü** > **Benutzerkonto** > **Zwei-Stufen-Authentifizierung**，并移除所有已注册的身份验证设备。
- 传感器值反映的是上个月的抄表数据，因为 **ista** 会在账单周期结束几天后发布新的读数。长期统计会进行调整，以将这些读数显示为对应月份的最后一天的数据。

## 故障排除

**ista EcoTrend** 集成依赖有效的互联网连接与 ista 通信。如果遇到问题，请确认您的网络连接稳定。此外，ista EcoTrend 服务本身也可能出现停机，无论是意外停机还是计划维护。

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启此集成，并在问题再次出现后立即停止调试日志（*调试日志文件将自动开始下载*）。此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

此集成可以按照以下步骤移除：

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
