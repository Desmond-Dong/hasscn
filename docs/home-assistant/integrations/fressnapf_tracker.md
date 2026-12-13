---
title: Fressnapf Tracker
ha_release: 2026.1
ha_domain: fressnapf_tracker
ha_integration_type: hub
ha_category:
  - Pets
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@eifinger'
ha_platforms:
  - binary_sensor
  - device_tracker
  - diagnostics
  - light
  - sensor
  - switch
description: 有关如何将 Fressnapf GPS 追踪器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fressnapf Tracker

**Fressnapf Tracker** 集成 允许您将 [Fressnapf GPS 追踪器](https://tracker.fressnapf.de/) 集成到 Home Assistant 中。

您可以使用此集成来追踪您宠物的位置，并在 Home Assistant 中监控它们的活动。

## 支持的功能

### 实体

**Fressnapf Tracker** 集成提供以下实体。

- **设备追踪器**
  - **描述**：显示您宠物的当前位置。
- **电池**
  - **描述**：显示追踪器的当前电池电量。
- **充电状态**
  - **描述**：指示追踪器当前是否正在充电。
- **手电筒**
  - **描述**：允许您打开追踪器的手电筒，以便在黑暗中帮助找到您的宠物。
- **睡眠模式**
  - **描述**：允许您控制追踪器的睡眠模式以节省电量。
- **最后出现时间**
  - **描述**：显示追踪器最后一次被看到的时间。
- **最近出现**
  - **描述**：指示追踪器最近是否有移动。只有在此状态开启时，您才能打开**手电筒**。
- **订阅到期时间**
  - **描述**：显示追踪器的订阅到期时间。

**电池**、**充电状态**、**最后出现时间**、**最近出现**和**订阅到期时间**是诊断实体。您可以在追踪器的设备页面上的**诊断**下找到它们。

## 前提条件

您必须使用移动应用将追踪器添加到您的 Fressnapf Tracker 账户中。
注册时使用的手机号码随后可用于设置此集成。

在设置过程中，您将通过短信收到一个验证码以确认您的身份。

## 配置

要将 Fressnapf Tracker hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fressnapf_tracker)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fressnapf_tracker) 按钮。

- 搜索 **Fressnapf Tracker** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 定义自定义轮询间隔

**Fressnapf Tracker** 每 15 分钟从云端轮询一次数据。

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

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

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
