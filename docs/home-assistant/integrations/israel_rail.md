---
title: Israel Railways
ha_release: 2024.8
ha_domain: israel_rail
ha_integration_type: service
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@shaiu'
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成以色列铁路出行时刻表数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Israel Railways

**Israel Railways** 集成 将为您提供从以色列铁路的某一地点前往另一地点的接下来三班出发时间。

## 配置

要将 Israel Railways service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=israel_rail)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=israel_rail) 按钮。

- 搜索 **Israel Railways** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

公共时刻表数据来自 [Israel rail](https://www.rail.co.il)。

## 传感器

对于每条已配置的线路，该集成会为接下来三班即将出发的列车创建一组传感器。第一班列车的传感器没有 `+N` 后缀。第二班和第三班分别标记为 `+1` 和 `+2`。

- **Departure / Departure +1 / Departure +2**
  - **描述**：从起始站出发的计划出发时间。
- **Platform / Platform +1 / Platform +2**
  - **描述**：列车在起始站出发的站台。
- **Train number / Train number +1 / Train number +2**
  - **描述**：执行该线路的列车标识。
- **Trains / Trains +1 / Trains +2**
  - **描述**：该线路涉及的列车数量（直达线路为 1，需要换乘时则更多）。
- **Departure delay / Departure delay +1 / Departure delay +2**
  - **描述**：出发延误的分钟数，基于 Israel Rail 的实时数据。

如果某个出发时间已经过去，该线路将被跳过。传感器只会显示即将出发的班次。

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
