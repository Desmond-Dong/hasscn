---
title: Uptime
ha_release: 0.56
ha_domain: uptime
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Local Push
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@frenck'
ha_platforms:
  - sensor
description: 将 uptime 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Uptime

**Uptime** 集成提供一个传感器，用于存储 Home Assistant 上次启动的日期和时间。这对于重启后需要不同行为的自动化非常有用，例如，避免在设备仍处于上线过程中时触发动作。

## 配置

要将 Uptime service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=uptime)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=uptime) 按钮。

- 搜索 **Uptime** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

### 传感器

- **Uptime**
  - **描述**：Home Assistant 上次启动的日期和时间。
  - **设备类别**：时间戳。状态是一个 UTC 日期时间。

传感器值在启动时设置一次，直到 Home Assistant 再次重启之前不会改变。

## 示例

### 在重启后跳过自动化

您可以在条件中使用 uptime 传感器，以防止自动化在 Home Assistant 启动后的最初几分钟内运行。这可以避免在设备和集成仍在初始化时出现误触发。

```yaml
conditions:
  - condition: template
    value_template: >
      {{
        now() - as_datetime(states('sensor.uptime'))
        > timedelta(minutes=5)
      }}
```

此条件仅在 Home Assistant 已运行超过 5 分钟时才会通过。

## 数据更新

传感器值在 Home Assistant 启动时设置一次，之后不会被轮询或更新。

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
