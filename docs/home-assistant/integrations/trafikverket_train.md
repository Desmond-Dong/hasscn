---
title: Trafikverket Train
ha_release: 0.96
ha_domain: trafikverket_train
ha_integration_type: service
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@gjohansson-ST'
ha_platforms:
  - sensor
description: 有关如何在 Home Assistant 中集成 Trafikverket Train 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Trafikverket Train

从 [Trafikverket](https://www.trafikverket.se/) 获取火车出发信息。

## 使用场景

- 获取两个车站之间的下一班出发信息。
- 获取两个车站之间特定出发时间的信息。
- 在您的火车延误或取消时设置提醒或执行动作。

## 获取的数据

- 特定火车线路的下一班出发。
- 取消状态。
- 延误时间。
- 无延误时的计划时间。
- 有延误时的预计到达时间。
- 实际时间——实际到达的时间。
- 其他信息/附加文本。
- 偏差信息。

下一班出发是根据实际、预计和计划时间计算的，以提供最准确的出发信息。

如果未设置特定的出发时间，集成将返回接下来的 3 班出发。

您可以根据产品描述进行筛选，例如 `SJ Regionaltåg`，以仅查看两个车站之间的特定列车。

## 前提条件

请点击[这里](https://data.trafikverket.se/)并注册以获取 API 密钥。

## 配置

要将 Trafikverket Train service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_train)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_train) 按钮。

- 搜索 **Trafikverket Train** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 火车站名称

点击[这里](https://www.trafikverket.se/trafikinformation/tag/?ArrDep=departure&)查看火车站名称的示例。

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

如果您不再将此 API 密钥用于其他用途，也可以从 [Trafikverket 开放数据门户](https://data.trafikverket.se/)中将其移除。
