---
title: Weheat
ha_release: 2024.10
ha_domain: weheat
ha_integration_type: hub
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@barryvdh'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置 Weheat 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Weheat

**Weheat** 集成 集成允许您通过 Home Assistant 显示您的 [Weheat](https://www.weheat.nl/) 设备。

## 支持的设备

支持 Blackbird、Sparrow 和 Flint 热泵。

## 前提条件

- 您需要一个 Weheat 账户、**用户名**和**密码**
- 在 Home Assistant 中添加该集成时，系统会提示您输入**名称**、**Client ID** 和 **Client Secret**。
  - 名称可以任意填写，ID 和密钥可在[知识库](https://support.weheat.nl/s/article/Is-er-een-offici%C3%ABle-Home-Assistant-integratie)中获取。
- 在 Home Assistant 中设置该集成时，您将被重定向到 Weheat 登录服务。请使用您的**用户名**和**密码**登录。
  - 登录后，选择 **link account** 以关联您的账户。

## 配置

要将 Weheat hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=weheat)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=weheat) 按钮。

- 搜索 **Weheat** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 实体

### 传感器

Weheat 集成提供以下传感器：

- **输出功率**：添加到水中的热功率，单位为瓦特
- **输入功率**：电功率，单位为瓦特
- **COP**：上述两个功率测量值之间的性能系数
- **进水温度**：热泵进水温度，单位为 °C
- **出水温度**：热泵出水温度，单位为 °C
- **目标水温**：水温目标值，单位为 °C
- **中央供暖进水温度**：中央供暖进水温度，单位为 °C
- **中央供暖水泵流量**：中央供暖水泵的流量
- **室外温度**：室外温度，单位为 °C
- **当前室温**：当前室温，单位为 °C
- **室温设定点**：室温设定点，单位为 °C
- **供暖用电量**：中央供暖模式下的总用电量，单位为 kWh
- **生活热水（DHW）用电量**：生活热水模式下的总用电量，单位为 kWh（可选）
- **制冷用电量**：制冷模式下的总用电量，单位为 kWh
- **除霜用电量**：除霜模式下的总用电量，单位为 kWh
- **待机用电量**：待机模式下的总用电量，单位为 kWh
- **用电量**：室外机的总用电量，单位为 kWh
- **室内机用电量**：室内机的总用电量，单位为 kWh
- **供暖输出能量**：中央供暖模式下的总输出能量，单位为 kWh
- **生活热水（DHW）输出能量**：生活热水模式下的总输出能量，单位为 kWh（可选）
- **制冷输出能量**：制冷模式下的总输出能量，单位为 kWh。请注意，此能量数值为负数，并随着能量从房屋中移除而不断减小。
- **除霜输出能量**：除霜模式下的总输出能量，单位为 kWh。请注意，此能量数值为负数，并随着能量从房屋中移除而不断减小。
- **总输出能量**：总输出能量，单位为 kWh
- **状态**：热泵的当前状态
- **生活热水顶部温度**：水箱顶部的生活热水温度，单位为 °C（可选）
- **生活热水底部温度**：水箱底部的生活热水温度，单位为 °C（可选）
- **生活热水水泵流量**：生活热水水泵的流量（可选）
- **生活热水控制方式**：当前使用的生活热水控制方式
- **生活热水目标温度**：生活热水目标温度
- **出风温度**：出风温度
- **压缩机转速**：压缩机风扇的转速（rpm）。
- **压缩机使用率**：压缩机风扇的使用百分比。某些型号可能会超过 100%。

根据型号/安装情况，室内机状态的以下状态可用：

- **室内机水泵**
- **室内机辅助水泵**
- **室内机生活热水阀门或水泵**
- **室内机允许燃气锅炉供暖**：注意：即使未安装或未启用燃气锅炉，此状态也可能为 True。
- **室内机电加热器**
- **开/关温控器**：当连接的开/关温控器请求供暖时为开启状态。

如果热泵支持制冷，则提供以下传感器：

- **制冷状态**：热泵在制冷方面的状态，例如**制冷中**、**等待启动**或**检查水温**。
- **制冷受阻原因**：第一个未满足的启动条件，例如**室外温度过低**。当热泵正在制冷时，此状态显示为**未受阻**。
- **满足制冷条件数**：九个启动条件中有多少个已满足，显示为 8 of 9，与 Weheat 门户一致。当热泵正在制冷时不会报告此状态。
- **制冷等待至**：上次制冷循环后的重启延迟到期时间。仅在该延迟运行期间才会设置此状态。
- **上次制冷**：上次完成的制冷循环。热泵在制冷期间不会更新此状态，因此在循环期间它指的是上一次循环。
- **制冷暂停原因**：上次制冷循环暂停的原因，例如**水温低于设定点**。
- **制冷停止原因**：上次制冷循环停止的原因，例如**被控制方式停止**。

热泵在开始制冷前会检查一组条件，每个条件都可作为诊断二进制传感器（binary sensor）使用。这些实体[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。您可以[在实体设置中启用它们](/home-assistant/docs/configuration/customizing-entities/)。

- **控制方式允许制冷**
- **无制冷相关故障**
- **制冷室外温度足够高**
- **制冷房间温度高于期望值**
- **制冷室内机已连接**
- **制冷空气温度高于系统水温**
- **制冷曲线需求制冷**
- **水温高于制冷曲线**
- **制冷触点未阻塞**
- **无制冷退避等待时间**
- **过去 24 小时内无供暖**

**控制方式允许制冷**和**制冷触点未阻塞**是设置项，而不是热泵等待的条件，这就是为什么**满足制冷条件数**统计的是九个条件而不是十一个。

## 数据更新

该集成使用 轮询 轮询，每 120 秒检索一次单台热泵的数据。此间隔会随着热泵数量的增加而成比例地增加，例如，两台热泵为 240 秒。此外，能量数据每 1800 秒从云端检索一次。

## 动作

此集成不提供任何动作。

## 已知限制

目前无法通过此集成控制热泵。

## 故障排除

如果未发现任何设备，请确保您可以登录 [Weheat 门户](https://portal.weheat.nl)，并且可以在那里看到正确的热泵。如果设备在那里可用，请联系 Weheat 支持部门。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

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
