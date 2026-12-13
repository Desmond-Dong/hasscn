---
title: NINA
ha_release: 2022.2
ha_domain: nina
ha_integration_type: service
ha_category:
  - Public warnings
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@DeerMaximum'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置 NINA 预警的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# NINA

[NINA](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warn-App-NINA/warn-app-nina_node.html) 集成 集成显示来自德国联邦民众保护与灾害援助局（[Bundesamt für Bevölkerungsschutz und Katastrophenhilfe](https://www.bbk.bund.de/)）的预警。

它会为每个县/市创建预警槽位，当存在预警时状态会变为 Unsafe（不安全）。预警的详细信息通过单独的实体提供。

使用场景：让您的家对官方预警做出反应。例如，当报告发生火灾时，您可以关闭通风系统以防止烟雾进入家中；或者在预计有风暴时关闭天窗。

## 配置

要将 NINA service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nina)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nina) 按钮。

- 搜索 **NINA** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`City/county`**：要接收预警的市/县。为便于搜索进行了分组。
- **`Maximum warnings`**：每个市/县获取的最大预警数量
- **`Affected area filter`**：用于根据受影响区域筛选预警的白名单正则表达式。详情见下文。
- **`Headline blocklist`**：用于根据标题筛选预警的黑名单正则表达式。详情见下文。

## 选项

要为 NINA 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 NINA 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`City/county`**：要接收预警的市/县。为便于搜索进行了分组。
- **`Maximum warnings`**：每个市/县获取的最大预警数量
- **`Affected area filter`**：用于根据受影响区域筛选预警的白名单正则表达式。详情见下文。
- **`Headline blocklist`**：用于根据标题筛选预警的黑名单正则表达式。详情见下文。

## 筛选器

该集成支持通过正则表达式以两种方式筛选预警。

:::note
所有筛选器仅应用于小写文本。
:::

### 标题黑名单

此黑名单根据标题筛选预警。换句话说，如果正则表达式匹配到预警的标题，该预警将被**忽略**。

默认值：不匹配任何内容（`/(?!)/`）

#### 示例

忽略包含单词 `corona` 的预警

正则表达式：`.*corona.*` <br>
标题：`corona-verordnung des landes: warnstufe durch landesgesundheitsamt ausgerufen`

### 受影响区域筛选器

此筛选器根据受影响区域对预警进行**白名单**筛选。换句话说，如果正则表达式匹配到该区域，该预警将被**显示**。

默认值：匹配所有内容（`.*`）

#### 示例

仅显示来自 nagold 市的预警。

正则表达式：`.*nagold.*` <br>
区域：`gemeinde oberreichenbach, gemeinde neuweiler, stadt nagold`

## 支持的功能

该集成为每个预警槽位提供以下实体。

### 传感器

- **受影响区域**：
  - **描述**：受预警影响的区域。
  - **备注**：缩短至 250 个字符。要获取所有区域，请使用[获取预警详情](#action-get-warning-details)动作（`nina.get_details`）。
- **过期时间**：
  - **描述**：预警的过期时间戳。
- **标题**：
  - **描述**：预警的标题。
- **更多信息 URL**：
  - **描述**：包含有关预警更多信息的 URL。
- **发送方**：
  - **描述**：预警的发送方。
- **发送时间**：
  - **描述**：预警的传输时间戳。
- **严重程度**：
  - **描述**：预警的严重程度。
  - **选项**：Extreme（极端）、Severe（严重）、Moderate（中等）、Minor（轻微）、Unknown（未知）
- **开始时间**：
  - **描述**：预警的开始时间戳。

### 二进制传感器

- **预警**：
  - **描述**：是否存在预警。
  - **属性**：可用属性如下所列。

### 属性

以下属性可用于预警。

- **属性**：
  - `id`：每条预警的唯一 ID。

## 动作

该集成提供以下动作。

### 动作：获取预警详情

`nina.get_details` 动作用于获取预警的所有详细信息。

- **目标**：NINA 二进制传感器实体
  - **描述**：要获取其建议行动的 NINA 预警二进制传感器。
  - **可选**：否

#### 响应数据

响应数据是一个包含所有预警数据的对象。当没有活动预警时返回 `null`。

```json
{
  {
  "binary_sensor.bad_ditzenbach_goppingen_baden_wurttemberg_warning_1": {
    "headline": "Amtliche WARNUNG vor extremer HITZE",
    "description": "Am Freitag wird eine extreme Wärmebelastung bis zu einer Höhe von 400m erwartet.<br/><br/>Am Samstag wird eine extreme Wärmebelastung bis zu einer Höhe von 600m erwartet.<br/><br/>Heute ist der 9. Tag der Warnsituation in Folge.",
    "sender": "Zentrum für Medizin-Meteorologische Forschung",
    "severity": "Severe",
    "recommended_actions": "Hitzebelastung kann für den menschlichen Körper gefährlich werden und zu einer Vielzahl von gesundheitlichen Problemen führen. Vermeiden Sie nach Möglichkeit die Hitze, trinken Sie ausreichend Wasser und halten Sie die Innenräume kühl.",
    "affected_areas": "Gemeinde Oberreichenbach, Gemeinde Neuweiler, Gemeinde Simmersfeld, Gemeinde Simmozheim, Gemeinde Rohrdorf, Gemeinde Ostelsheim, Gemeinde Egenhausen, Gemeinde Dobel, Gemeinde Schopfloch, Stadt Haiterbach, Gemeinde Gechingen, Gemeinde Wörnersberg, Gemeinde Enzklösterle, Gemeinde Seewald, Gemeinde Waldachtal, Stadt Bonndorf im Schwarzwald, Stadt Engen, Gemeinde Eigeltingen, Mitgliedsgemeinde in Verwaltungsgemeinschaft Pfofeld, Stadt Pappenheim und 229 weitere.",
    "web": "https://dwd.de/warnungen",
    "id": "dwd.2.49.0.0.276.0.DWD.PVW.1782460800000.559ba8f2-38a1-484f-b6e7-1424f85d1441.MUL",
    "sent": "2026-06-26T09:59:50+02:00",
    "start": "2026-06-26T10:00:00+02:00",
    "expires": "2026-06-27T19:00:00+02:00"
  }
}
```

## 示例

<details>
<summary>使用示例</summary>

```yaml
alias: "Notify on NINA warning with full affected areas"
description: "When a NINA warning becomes active, fetch the full list of affected areas and send a notification."
triggers:
  - trigger: state
    entity_id: binary_sensor.nina_warning_1
    to: "on"
actions:
  - action: nina.get_details
    target:
      entity_id: binary_sensor.nina_warning_1
    response_variable: warning_data
  - action: notify.mobile_app
    data:
      title: "NINA warning active"
      message: "Affected areas: {{ warning_data['binary_sensor.nina_warning_1']['affected_areas'] }}"
```

</details>

## 数据更新

该集成每 5 分钟检查一次预警。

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
