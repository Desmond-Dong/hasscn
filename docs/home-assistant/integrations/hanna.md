---
title: Hanna
ha_release: 2025.12
ha_domain: hanna
ha_integration_type: hub
ha_category:
  - Pools & spas
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@bestycame'
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成 HannaCloud 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Hanna

**Hanna** 集成 集成通过连接您的 [HannaCloud](https://www.hannacloud.com) 账户，从您的 [Hanna Pool Controller](https://www.hannainstruments.be/en/Applicatons-measure-analyze/swimming-pool/ph-chlorine-control/systems/) 设备获取数据。

## 支持的设备

以下设备已知可被该集成支持：
-  Hanna Instruments BL122
-  Hanna Instruments BL132

## 前提条件

在添加 Hanna 集成之前，您需要：

- 一个 [HannaCloud](https://www.hannacloud.com) 账户。
- 您的 HannaCloud 登录凭据（电子邮件和密码）。
- 一台已连接到您 HannaCloud 账户的 Hanna Pool Controller 设备。

## 配置

要将 Hanna hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hanna)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hanna) 按钮。

- 搜索 **Hanna** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`email`**：您的 HannaCloud 账户的电子邮件地址。
- **`password`**：与您的 HannaCloud 账户关联的密码

## 数据更新

该集成将通过 轮询 HannaCloud 账户获取新值来更新其传感器。

## 支持的功能

### 实体

Hanna 集成提供以下实体。

#### 传感器
- **氯注入**：当前投加周期内投加的氯（mL）体积。它从 0 开始递增，并在周期结束时重置；它不是速率。
- **氯 ORP 值**：测量氧化还原电位，校准数据作为属性显示
- **pH 酸/碱注入**：当前投加周期内投加的酸/碱（mL）体积。它从 0 开始递增，并在周期结束时重置；它不是速率。
- **pH 值**：测量 pH 水平，校准数据作为属性显示
- **空气温度**：设备报告的空气温度
- **水温**：设备报告的水温

## 故障排除

此集成没有常见的已知问题。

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
