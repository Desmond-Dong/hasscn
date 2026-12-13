---
title: Home Assistant Analytics Insights
ha_release: 2024.2
ha_domain: analytics_insights
ha_integration_type: service
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
ha_platforms:
  - diagnostics
  - sensor
description: 有关如何在 Home Assistant 中集成 Home Assistant Analytics Insights 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Home Assistant Analytics Insights

**Analytics Insights** 集成 集成（integration）可让您将集成使用统计信息获取到 Home Assistant 中。
数据来自 [Home Assistant Analytics](https://analytics.home-assistant.io/)。
有关收集分析数据的组件的更多信息，请查看 [Analytics](/home-assistant/integrations/analytics)。

自定义集成（custom integration）要显示出来，必须列在 [Marketplace](/home-assistant/integrations/marketplace/) 中。列入之后，其统计数据可能需要几天时间才能可用。

## 配置

要将 Home Assistant Analytics Insights service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=analytics_insights)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=analytics_insights) 按钮。

- 搜索 **Home Assistant Analytics Insights** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Apps`**：您想要跟踪的应用。
- **`Integrations`**：您想要跟踪的集成。
- **`Custom integrations`**：您想要跟踪的自定义集成。

您需要至少选择一个应用、集成或自定义集成。

## 选项

要为 Home Assistant Analytics Insights 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Home Assistant Analytics Insights 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

选项就是同样的三个列表，因此您可以随时更改要跟踪的内容。

## 数据更新

该集成每 12 小时轮询一次 Home Assistant 分析服务。如果对分析服务的请求失败，集成将在 15 分钟后重试更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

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
