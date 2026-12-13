---
title: AquaCell
ha_release: 2024.7
ha_domain: aquacell
ha_integration_type: device
ha_category:
  - Water treatment
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@Jordi1990'
ha_platforms:
  - sensor
description: 将 AquaCell 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AquaCell

AquaCell 是由 [Culligan](https://culliganinternational.com) 制造的软水设备。[AquaCell](https://www.aquacell-waterontharder.nl/) 集成 允许您在 Home Assistant 中监控您的 AquaCell 设备。
您需要使用在 **AquaCell** 应用中所使用的 Aquacell 账户信息。

此集成还支持其他 [Culligan 品牌](https://culliganinternational.com/brands)的软水机，例如 [Harvey](https://www.harveywatersofteners.co.uk/) 和 [TwinTec](https://www.twintec.com/)（由 Harvey 制造）软水机。

## 支持的设备

此集成仅适用于配备 **i-Lid** 并通过 'Mijn AquaCell' 或 'myHarvey' 移动应用进行配置的软水机型号。
这些型号也可以通过所需的弧形盐块来识别。

- [AquaCell](https://www.aquacell-waterontharder.nl/aquacell)
- [HarveyArc Water Softener](https://www.harveywatersofteners.co.uk/products/water-softeners/harveyarc-water-softener)
- [TwinTec Cobalt](https://www.twintec.com/our-products/tt-cobalt/)

Mijn AquaCell 应用可以在 [Apple App Store](https://apps.apple.com/app/id1632415201) 或 [Google Play](https://play.google.com/store/apps/details?id=com.aquacell.sws) 上找到。

myHarvey 应用可以在 [Apple App Store](https://apps.apple.com/app/id1551338436) 或 [Google Play](https://play.google.com/store/apps/details?id=com.harvey.sws) 上找到。

## 前提条件

在将软水机集成到 Home Assistant 之前，需要先使用官方应用对其进行设置。

## 配置

要将 AquaCell device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aquacell)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aquacell) 按钮。

- 搜索 **AquaCell** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email address`**（`string`，必需）：用于登录监控软水机的移动应用的电子邮件地址。
- **`Password`**（`string`，必需）：用于登录监控软水机的移动应用的密码。

## 传感器

此集成为软水机设备的以下信息提供 传感器：

- 剩余盐量百分比。
- 达到 0% 盐位前的剩余时间。
- i-Lid 电池电量。
- Wi-Fi 信号强度。
- 上次更新时间。软水机上次向云端报告数据的时间。

## 使用场景

该集成提供用于监控软水机盐位的传感器。您可以使用这些信息创建自动化，例如，在盐位过低需要补充时通知您。

您还可以轻松绘制盐位传感器随时间变化的历史记录，从而更深入地了解使用情况。

## 示例

以下示例展示了如何在 Home Assistant 自动化中使用此集成。

### 盐量即将耗尽时发送通知

以下示例在任一侧的盐量即将耗尽时向您的移动设备发送通知。

```yaml
automation:
  - alias: "Notify when salt is running low"
    triggers:
      - trigger: numeric_state
        entity_id:
          - sensor.my_softener_salt_left_side_percentage
          - sensor.my_softener_salt_right_side_percentage
        below: 10

    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Softener is almost out of salt"
          message: >
            Place new salt blocks in the softener.
```

## 数据更新

该设备不会频繁更新，此集成每天从云端轮询一次新数据。

## 已知限制

此集成没有已知的限制。

## 故障排除

此集成没有常见问题。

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
