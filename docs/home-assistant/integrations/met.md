---
title: Meteorologisk institutt (Met.no)
ha_release: 0.79
ha_domain: met
related:
  - docs: /integrations/weather/
  - title: 天气实体
  - url: https://api.met.no/doc/TermsOfService
  - title: Met.no 服务条款
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@danielhiversen'
ha_platforms:
  - diagnostics
  - weather
description: 如何将 Met.no 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Meteorologisk institutt (Met.no)

**Meteorologisk institutt (Met.no)** 集成 使用 [Met.no](https://met.no/) 网络服务获取您所在位置的气象数据。天气预报由挪威气象局（Norwegian Meteorological Institute）和 NRK 提供。该服务免费，且不需要 API 密钥。

## 配置

要将 Meteorologisk institutt (Met.no) service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=met)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=met) 按钮。

- 搜索 **Meteorologisk institutt (Met.no)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

在初始设置期间，如果您设置了家庭位置，Home Assistant 会为该位置设置此集成。
此预报跟随您的家庭位置。
当您更改家庭位置时，预报也会随之更改。
要更改您的家庭位置，请按照[编辑家庭信息](/home-assistant/docs/configuration/basic/#editing-the-home-information)中的步骤操作。

要为更多地点获取预报，请为每个地点[添加一个服务](/home-assistant/common-tasks/general/integrations/#adding-another-instance-of-an-integration)。
**位置**地图从您的家庭位置开始。
您自行添加的预报会保留在其所在位置，即使您之后更改了家庭位置也是如此。

创建服务时，您可以输入**设备名称**并选择一个**区域**。
天气 实体 会使用该设备名称。
如果没有名称，它会显示该地点的坐标，例如 `Met.no (59.91, 10.75)`。
对于其他地点的预报，您通常不需要 区域。
当该地点属于您的家庭时，区域会很有帮助，例如您设置为区域的度假屋。
要了解更多信息，请参阅[区域](/home-assistant/docs/organizing/areas/)。

## 配置选项

- **`Location`**：要获取天气预报的地点。如果您更改了初始设置所设置的预报位置，它就不再跟随您的家庭位置。
- **`Elevation`**：位置的海拔高度（米）。这会影响温度预报的准确性，尤其是在山区。

## 支持的功能

该集成为每个配置的位置创建一个 `weather` 实体。每个实体提供当前天气、每日预报和每小时预报。

该实体公开以下当前天气属性：

- 温度和露点
- 湿度和气压
- 风速、阵风和风向
- 云量
- 紫外线指数

预报还包括降水量和降水概率。

## 数据更新

该集成每 55 到 65 分钟轮询一次天气数据。轮询间隔是随机的，以分散 Met.no API 的负载。

当您更新 Home Assistant 的家庭位置时，该集成会自动刷新跟踪家庭位置的实例的天气数据。

## 已知限制

该集成使用免费的 Met.no 公共 API。使用须遵守 [Met.no 服务条款](https://api.met.no/doc/TermsOfService)，其中包括合理使用政策和署名要求。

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
