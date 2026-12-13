---
title: Trafikverket Ferry
ha_release: 2022.5
ha_domain: trafikverket_ferry
ha_integration_type: service
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - sensor
description: 有关如何在 Home Assistant 中集成 Trafikverket Ferry 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Trafikverket Ferry

从 [Trafikverket](https://www.trafikverket.se/) 获取轮渡出发信息。

## 前提条件

要获取 API 密钥，请[在 Trafikverket 开放数据门户注册](https://data.trafikverket.se/)。

## 配置

要将 Trafikverket Ferry service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_ferry)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_ferry) 按钮。

- 搜索 **Trafikverket Ferry** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 使用场景

- 获取下一次出发及其相关信息。
- 目的港为可选项，留空时将显示所选出发港可用的下一个目的地。
- 选择特定时间后，将仅显示该时间之后的出发班次。
- 通过取消勾选预填的星期几，您可以进行选择，例如仅在需要时选择周一至周五。

## 传感器

- 根据所选条件得出的出发日期和时间。
- 用于跟踪下一次出发之后两个班次的出发传感器（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- 出发港。
- 目的港。
- 修改时间（此传感器默认停用）。

Trafikverket 提供的与特定出发班次相关的其他信息将作为属性显示在所有传感器上。

## 轮渡港口名称

点击[此处](https://www.trafikverket.se/trafikinformation/vag/?TrafficType=personalTraffic&map=1/373767.82/6890962.41/&Layers=Ferries%2b)查看港口名称示例，使用城市名称作为港口，例如 "Ekerö"、"Svanesund"。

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

如果您不再将此 API 密钥用于其他用途，也可以从 [Trafikverket 开放数据门户](https://data.trafikverket.se/)中将其删除。
