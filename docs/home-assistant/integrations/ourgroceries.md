---
title: OurGroceries
ha_release: 2023.12
ha_domain: ourgroceries
related:
  - docs: /integrations/todo
  - title: 待办事项列表集成文档
  - docs: /integrations/#to-do-list
  - title: 待办事项列表集成列表
  - docs: /dashboards/todo-list/
  - title: 待办事项列表卡片
  - url: https://www.ourgroceries.com/
  - title: OurGroceries
ha_integration_type: service
ha_category:
  - Shopping & groceries
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@OnFreund'
ha_platforms:
  - todo
description: 将 OurGroceries 购物清单集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OurGroceries

此 集成 会连接到 [OurGroceries](https://www.ourgroceries.com/) 账户，并将您的购物清单集成到 Home Assistant 中。
它为每个购物清单添加一个[待办事项列表实体](/home-assistant/integrations/todo)（to-do list entity），让您可以从**待办事项列表**仪表盘中创建、更新或删除清单中的项目。

## 配置

要将 OurGroceries service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ourgroceries)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ourgroceries) 按钮。

- 搜索 **OurGroceries** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
