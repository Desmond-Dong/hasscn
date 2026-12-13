---
title: OMIE - Spain and Portugal electricity prices
ha_release: 2026.5
ha_domain: omie
ha_integration_type: service
ha_category:
  - Energy prices
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@luuuis'
ha_platforms:
  - sensor
description: 在 Home Assistant 中直接监控西班牙和葡萄牙的 OMIE 日前电力市场价格。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OMIE - Spain and Portugal electricity prices

[OMIE](https://www.omie.es/en) 是西班牙和葡萄牙日前及日内能源市场的电力市场运营商。**OMIE** 集成 集成从 OMIE API 获取日前市场价格，并使其在 Home Assistant 中可用。

在 Home Assistant 中获取批发电力价格可以实现多种用例，例如：

- 提前计算电费账单（适用于电价与批发价格挂钩的浮动电价用户）
- 决定是否将本地生产的能源（例如来自太阳能电池板）输出到电网

## 配置

要将 OMIE - Spain and Portugal electricity prices service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=omie)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=omie) 按钮。

- 搜索 **OMIE - Spain and Portugal electricity prices** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

**OMIE** 集成每天获取西班牙和葡萄牙的[日前市场](https://www.omie.es/en/mercado-de-electricidad)结果，并将其公开为以下 传感器 传感器。

- **葡萄牙现货价格**：葡萄牙当前一刻钟的电力现货价格，单位为 €/kWh。
- **西班牙现货价格**：西班牙当前一刻钟的电力现货价格，单位为 €/kWh。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

OMIE 集成在每个一刻钟开始时（按中欧时间）轮询 轮询 OMIE 以获取新数据。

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
