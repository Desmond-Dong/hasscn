---
title: MeteoAlarm
ha_release: 0.93
ha_domain: meteoalarm
ha_integration_type: service
ha_category:
  - Public warnings
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@rolfberkenbosch'
  - '@mastermc0'
  - '@jjprz'
ha_platforms:
  - binary_sensor
description: 关于如何在 Home Assistant 中从 MeteoAlarm 获取欧洲地区天气预警的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# MeteoAlarm

**MeteoAlarm** 集成 显示欧洲各国气象服务发布在 [MeteoAlarm](https://meteoalarm.org)（EUMETNET）上的天气预警。它会为您选择的区域创建一个二进制传感器。当该区域有当前生效的预警时，传感器处于开启状态，其属性描述最严重的那个预警，例如其级别、类型、标题和说明。您可以用它来接收风暴、暴雨、高温或降雪的通知，或在仪表盘上显示预警。

该集成每 5 分钟获取一次各国的公开 MeteoAlarm 数据源。无需账户或 API 密钥。

## 前提条件

您需要所在区域的 EMMA_ID 代码，或 MeteoAlarm 所使用的区域名称。
EMMA_ID 标识的是一个 MeteoAlarm 预警区域，而不是一个地址。
它由五个字符组成：两位字母的国家代码加三位数字，例如 `DK008` 或 `ES098`。

要查找 EMMA_ID 代码：

1. 打开 [MeteoAlarm EMMA_ID 区域浏览器](https://saratoga-weather.org/meteoalarm-map/)。搜索您的地址，或放大到您所在的位置。
2. 将鼠标悬停在您的区域上。
   - 提示框会显示代码，例如 **EMMA_ID: DK008**，以及 **Name** 旁边的区域名称。
   - **Center** 旁边的坐标是该区域的中心。地图下方的 **LAT** 和 **LON** 显示的是光标的位置。两者都不是代码。
3. 记下代码或区域名称。
   - 添加集成时，您将在 **Region** 字段中输入它。

代码是最安全的选择：有些名称会出现在多个区域中，而且名称是按正则表达式匹配的。例如在西班牙，内陆和沿海区域的名称往往相似，例如 "Ceuta" 和 "Costa - Ceuta"，因此名称 "Ceuta" 也会匹配到沿海区域。

## 配置

要将 MeteoAlarm service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meteoalarm)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meteoalarm) 按钮。

- 搜索 **MeteoAlarm** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Country`**：要使用其 MeteoAlarm 数据源的国家。
- **`Region`**：MeteoAlarm 显示的区域名称，或其 EMMA_ID 代码。
- **`Language`**：预警文本的语言。默认为您 Home Assistant 的语言。并非每个国家都以每种语言发布预警。如果预警没有您所用语言的版本，文本将以数据源中的第一种语言显示。

Home Assistant 在添加区域之前会检查能否加载该国家的数据源。它无法检查区域本身，因为 MeteoAlarm 的数据源只列出当前有预警的区域。如果 MeteoAlarm 显示您的区域有预警而传感器从未开启，请检查区域名称或代码。

您可以添加多个区域。每个区域和语言的组合只能添加一次。

## 支持的功能

### 二进制传感器

对于每个区域，该集成会创建一个二进制传感器：

- **开启**：该区域至少有一个当前生效的预警。
- **关闭**：没有当前生效的预警。已过期的预警不会使传感器开启，即使数据源中仍列出该预警。

当传感器开启时，其属性描述当前最严重的预警。预警按其知晓级别（awareness level）排序，然后按严重程度排序。这些属性来自预警的 [CAP](https://en.wikipedia.org/wiki/Common_Alerting_Protocol) 消息，并因国家而异，但通常包括：

- `awareness_level`：级别和颜色，例如 `3; orange; Severe`。预警分为黄色（2）、橙色（3）或红色（4）。
- `awareness_type`：天气类型，例如 `1; Wind` 或 `8; forest-fire`。
- `event`、`headline`、`description` 和 `instruction`：预警的文本内容。
- `onset`、`effective` 和 `expires`：天气预计开始的时间、预警生效的时间以及结束的时间。
- `severity`、`certainty` 和 `urgency`：CAP 分类。
- `identifier`、`message_type`、`references` 和 `sent`：CAP 消息字段。它们标识每条预警，并将更新或取消与被替换的预警关联起来。

传感器开启时属性的一个示例：

```yaml
awareness_level: 3; orange; Severe
awareness_type: 8; forest-fire
event: Severe forest-fire warning
headline: Orange forest-fire for Hedmark, Oppland
description: >-
  High grass and heather fire hazard in areas without snow until significant
  amount of precipitation.
instruction: >-
  Be very careful with open fire. Follow the instructions from the local
  authorities.
onset: "2019-05-02T22:00:00+00:00"
expires: "2019-05-03T21:59:00+00:00"
severity: Severe
certainty: Likely
urgency: Immediate
identifier: 2.49.0.0.578.0.NO.190502140112.2805_190502
message_type: Alert
attribution: Information provided by MeteoAlarm
```

## 数据更新

该集成每 5 分钟轮询一次该国家的 MeteoAlarm 数据源。如果无法访问 MeteoAlarm，错误会被记录一次，传感器将变为不可用，直到下一次成功更新。如果 Home Assistant 启动时无法访问 MeteoAlarm，集成会稍后重试设置。

## MeteoAlarm 自动化示例

当您的区域收到预警时，二进制传感器会开启，因此您可以用它来获知新的天气预警。以下是一个入门示例。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：收到新预警时获得通知

当您的区域收到天气预警时，在手机上收到通知，包含其标题、描述和时间。

- **触发器**：状态改变
  - **实体**：您的 MeteoAlarm 二进制传感器
  - **从**：关闭
  - **到**：开启
- **动作**：发送通知消息
  - **目标**：您的手机
  - **标题**和**消息**：读取传感器的 `headline`、`description`、`onset` 和 `expires` 属性的模板，如下面的 YAML 示例所示。

使用**从**：关闭意味着当您的区域从没有预警变为至少有一个预警时，您会收到通知。当传感器已经开启时出现更多预警，或在预警仍然有效期间传感器从不可用恢复时，您不会再次收到通知。

<details>
<summary>新预警通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify me about weather warnings"
  triggers:
    - trigger: state
      entity_id: binary_sensor.meteoalarm
      from: "off"
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        title: "{{ state_attr('binary_sensor.meteoalarm', 'headline') }}"
        message: >
          {{ state_attr('binary_sensor.meteoalarm', 'description') }}
          From {{ state_attr('binary_sensor.meteoalarm', 'onset') }}
          until {{ state_attr('binary_sensor.meteoalarm', 'expires') }}.
```

</details>

</details>

将 `binary_sensor.meteoalarm` 替换为您传感器的实体 ID，将 `notify.my_phone` 替换为您手机的 notify 实体。

## 已知限制

- 传感器只显示一条预警，即最严重的那条。当同时有多条预警生效时，其余的不会显示。
- 传感器从预警发布时开启，直到其过期，这可能早于天气预计发生的时间。一些气象服务（例如西班牙的 AEMET）会提前一两天发布预警。使用 `onset` 属性可以查看天气预计开始的时间。
- 区域按名称或 EMMA_ID 代码匹配。尚不支持按位置匹配。
- 并非每个国家在其数据源中使用相同的区域名称或代码，而且一些数据源会在预警过期后仍保留一段时间。

## 故障排除

<details>
<summary>MeteoAlarm YAML 配置导入失败</summary>

### 症状：修复问题提示 MeteoAlarm YAML 配置导入失败

升级后，Home Assistant 显示修复问题 "The MeteoAlarm YAML configuration import failed"，并且该区域没有 MeteoAlarm 传感器。

#### 描述

此集成的早期版本通过 YAML 设置。Home Assistant 启动时会导入您的 YAML 配置，并保留传感器的实体 ID，默认为 `binary_sensor.meteoalarm`。修复问题会说明导入失败的原因：

- **MeteoAlarm could not be reached**：Home Assistant 无法加载该国家的数据源。
- **MeteoAlarm has no feed for that country**：YAML 配置中的国家与任何 MeteoAlarm 数据源都不匹配。

#### 解决方案

1. 如果是 MeteoAlarm could not be reached，请检查您的互联网连接并重启 Home Assistant 再试。
2. 如果是 MeteoAlarm has no feed for that country，请更正 YAML 配置中的国家并重启 Home Assistant。国家必须按照 MeteoAlarm 数据源地址的写法书写，即 `https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-<country>`，例如 `united-kingdom`。
3. 或者，移除 YAML 配置，改在 UI 中添加集成。

导入成功后，从您的 `configuration.yaml` 文件中移除 `meteoalarm` 二进制传感器并重启 Home Assistant。

</details>

<details>
<summary>传感器从不开启</summary>

### 症状：MeteoAlarm 显示您的区域有预警，但传感器保持关闭

MeteoAlarm 网站显示您的区域有当前生效的预警，但二进制传感器保持关闭。

#### 描述

MeteoAlarm 的数据源只列出当前有预警的区域，因此 Home Assistant 在添加时无法检查您输入的区域。如果名称与数据源中的区域不匹配，传感器将永远不会开启。

#### 解决方案

1. 按照[前提条件](#prerequisites)下的步骤查找您区域的 EMMA_ID 代码。
2. 移除该区域，然后在 **Region** 字段中使用其 EMMA_ID 代码重新添加。

</details>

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

:::note
此集成与 MeteoAlarm 或 EUMETNET 无关联。
:::
