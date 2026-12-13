---
title: Swing2Sleep Smarla
ha_release: 2025.6
ha_domain: smarla
ha_integration_type: device
ha_category:
  - Health & wellbeing
ha_iot_class: Cloud Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@explicatis'
  - '@johannes-exp'
ha_platforms:
  - button
  - number
  - sensor
  - switch
  - update
description: 将 Swing2Sleep Smarla 连接到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Swing2Sleep Smarla

**Swing2Sleep Smarla** 集成 集成（integration）让 Home Assistant 能够集成 [Swing2Sleep](https://swing2sleep.de)（Smarla）电动摇篮。此集成将允许您控制您的 Smarla 设备。

## 前提条件

- Swing2Sleep Smarla 设备，版本为 1.6.X 或更高。
- Swing2Sleep 应用程序。
- 互联网连接。

## 注册

1. 按照 Swing2Sleep 应用程序中的说明操作。
2. 将设备连接到您的 Wi-Fi 网络。
3. 按照**配置**的步骤操作，直到出现访问令牌字段。
4. 在 Swing2Sleep 应用程序中，在**设置**下生成一个访问令牌。
5. 复制该访问令牌，然后继续进行**配置**。

## 配置

要将 Swing2Sleep Smarla device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smarla)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smarla) 按钮。

- 搜索 **Swing2Sleep Smarla** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 提供的实体

**Swing2Sleep Smarla** 集成为每个已配置的 Smarla 设备提供一个 `switch` 实体（entity）作为其主要功能，允许您切换摇篮的摆动。
每个设备的固件可以通过设备页面上的 `update` 实体进行监控和更新。

此外，该集成还会创建以下实体：

- **开关（Switches）**
  - `Smart mode`：启用或禁用自动强度控制。
- **数字（Numbers）**
  - `Intensity`：设置强度级别（范围：`0` 到 `100`）。
- **传感器（Sensors）**
  - `Amplitude`：显示当前测量的摆动幅度。
  - `Period`：显示当前测量的摆动周期。
  - `Activity`：显示当前测量的活动水平。
  - `Spring status`：显示摇篮上已安装弹簧组的当前状态。
  - `Swing count`：显示摆动的总次数。
  - `Total swing time`：显示总摆动时间（以秒为单位）。
- **按钮（Buttons）**
  - `Send diagnostics`：触发一次性事件，将诊断数据发送给制造商。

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

删除集成后，请前往 Swing2Sleep 应用程序，在**设置** > **已连接的设备**下同样移除“Home Assistant”条目。
