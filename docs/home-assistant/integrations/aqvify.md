---
title: Aqvify
ha_release: 2026.7
ha_domain: aqvify
related:
  - url: https://www.aqvify.com/
  - title: Aqvify 网站
  - url: https://app.aqvify.com/
  - title: Aqvify 用户账户
ha_integration_type: hub
ha_category:
  - Water
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@astrandb'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置 Aqvify 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Aqvify

**Aqvify** 集成 集成允许用户通过[官方公共 API](https://public.aqvify.com/swagger/index.html) 集成他们的 [Aqvify](https://www.aqvify.com) 水井和水箱传感器。

## 使用场景

- 监测水井中的水位，并根据这些传感器数值触发自动化（automation）。

## 配置

要将 Aqvify hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aqvify)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aqvify) 按钮。

- 搜索 **Aqvify** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

**Aqvify** 集成 集成支持以下实体（entity）：

### 传感器

目前支持从不同角度测量井水水位的传感器。有关数值的确切含义，请参阅 Aqvify 的文档。

- **仪表值**：此指标通常表示从地表到井中水面的距离。
- **水位**：此指标通常表示从井底或水箱底部到水面的距离。
- **储存水量**：水井或水箱中的可用水量。
- **温度**：某些传感器探头除压力传感器外还包含温度传感器。此实体在 UI 中[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 自动化示例

通过以下自动化示例开始使用：

### 当井中水位低于限制值时发送通知

<details>
<summary>YAML 配置示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when water level is below 15 meters from ground surface"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.water_level
      below: -15.0
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_phone
      data:
        message: "Low water level in well."
```

</details>

</details>

## 数据更新

该集成每 5 分钟轮询一次 API 以获取设备数据，每 30 分钟轮询一次前一小时汇总的数值。这些轮询间隔旨在符合 Aqvify API 的速率限制，同时提供及时的更新。

## 故障排除

### 无法设置设备

要解决此问题，请尝试以下步骤：

1. 确保您的 Home Assistant 已连接到互联网。
2. 确保您输入了正确的 API 密钥。
3. 确保制造商的应用程序可以看到该设备。

### 安装过程顺利，但看不到我的设备

请确保设备可以通过制造商的应用程序查看和控制。
如果不能，请检查设备的电源和网络连接，并参阅制造商的文档。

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
