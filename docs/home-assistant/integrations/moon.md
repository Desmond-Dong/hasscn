---
title: Moon
ha_release: 0.38
ha_domain: moon
ha_integration_type: service
ha_category:
  - Weather & alerts
ha_iot_class: calculated
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@fabaff'
  - '@frenck'
ha_platforms:
  - sensor
description: 将月亮传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Moon

**Moon**（月亮）集成 为 Home Assistant 添加一个传感器，告诉你当前月相，从新月到满月再循环往复。

它根据当前日期在你自己的系统上计算月相，因此不需要账户、API 密钥，也不需要互联网连接。你可以在仪表盘上显示月相，或将其用作自动化中的条件，例如只在满月当晚运行花园灯光场景。

## 配置

要将 Moon service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=moon)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=moon) 按钮。

- 搜索 **Moon** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

无需任何设置。Moon 集成没有选项，并且只能添加一次。

## 支持的功能

### 传感器

该集成提供一个 **Phase**（月相）传感器。它将当前月相报告为以下八个值之一：

- **New moon（新月）**：月亮位于地球和太阳之间，不可见。
- **Waxing crescent（娥眉月）**：一弯细长的光弧，每晚逐渐增大。
- **First quarter（上弦月）**：半个月亮被照亮，且被照亮的部分在增大。
- **Waxing gibbous（盈凸月）**：超过一半被照亮，并继续向满月增大。
- **Full moon（满月）**：月亮的整个正面都被照亮。
- **Waning gibbous（亏凸月）**：超过一半被照亮，但被照亮的部分在缩小。
- **Last quarter（下弦月）**：半个月亮被照亮，且被照亮的部分在缩小。
- **Waning crescent（残月）**：一弯细长的光弧，逐渐缩小直至下一个新月。

传感器为每个月相显示对应的月亮图标，因此你可以一眼识别当前月相。

<p class='img'>
<img src='/home-assistant/images/screenshots/more-info-dialog-moon.png' alt="显示当前月相的更多信息对话框。">
更多信息对话框 显示当前月相。
</p>

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 数据更新

月相是根据当前日期在你自己的系统上计算的，因此不会从互联网获取任何数据。Home Assistant 会随着日期推进重新计算，因此该传感器每天最多变化一次。

## 已知限制

- 月相仅基于日期。该传感器不会报告确切的照亮百分比、月出和月落时间，也不会报告月亮从你所在位置或半球看起来的样子。
- 触发器（trigger）和条件（condition）也仅基于月相。它们不会对月出、月落、月亮高度角或确切的照亮百分比作出反应。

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
