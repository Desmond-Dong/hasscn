---
title: Elvia
ha_release: 2024.2
ha_domain: elvia
ha_integration_type: service
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@ludeeus'
description: Elvia 集成的文档。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Elvia

**Elvia** 集成 将导入您的历史电网用电数据。
只要电网由 Elvia 运营，无论您订阅的是哪家供应商，都可以使用 Elvia 集成。如果您不确定这是否适用于您，请登录 [Min side](https://www.elvia.no/logg-inn/) 进行检查。如果您在那里能看到电表，就可以使用它。

与大多数其他集成不同，此集成不提供任何实体（entity）。导入的数据可以在[能源仪表盘](/home-assistant/docs/energy/)和 [statistics-graph 卡片](/home-assistant/dashboards/statistics-graph/)中使用。

## 前提条件

要使用此集成，您需要创建一个 API 令牌（token）。

1. 首先登录您的 [Min side](https://www.elvia.no/logg-inn/)。
2. 登录后，选择您的主账户（通常是带有您名字的那个）。
3. 选择 **Tilganger** 标签页。
4. 在 **Tilgang til data** 部分下，选择 **Opprett token for målerverdier i API**。
5. 在对话框中，选择您要为其导入数值的电表（[关于多个电表的说明见下文](#multiple-meters-for-a-single-api-token)），为其命名（例如 "Home Assistant integrasjon"），然后使用 **Opprett** 按钮创建您的令牌。
6. 复制对话框中显示的令牌，并将其粘贴到集成配置中。

## 配置

要将 Elvia service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=elvia)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=elvia) 按钮。

- 搜索 **Elvia** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 更新

此集成每小时会获取一次新数据。
首次运行时，将导入过去三年的数据。

此集成计划每小时更新一次，因此与 [Min side](https://www.elvia.no/logg-inn/) 和 Elvia 的移动应用相比，您在 Home Assistant 中看到更新数据时会有些延迟。

如果您对实时监控感兴趣，那么此集成不适合您。在这种情况下，您需要使用像 [Tibber](/home-assistant/integrations/tibber/) 这样的实时计量集成。

## 单个 API 令牌对应多个电表

虽然您在创建令牌时可以选择多个电表，但此集成每次配置只允许使用 1 个电表。
因此，如果您将同一个令牌用于多个电表，则必须多次添加此集成，并在每次添加时选择不同的电表。
