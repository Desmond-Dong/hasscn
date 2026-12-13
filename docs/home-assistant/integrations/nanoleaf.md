---
title: Nanoleaf
ha_release: 0.67
ha_domain: nanoleaf
ha_integration_type: device
ha_category:
  - Lighting systems
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@milanmeu'
  - '@joostlek'
  - '@loebi-ch'
  - '@JaspervRijbroek'
  - '@jonathanrobichaud4'
ha_platforms:
  - button
  - diagnostics
  - event
  - light
description: 将 Nanoleaf Panels 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Nanoleaf

**Nanoleaf** 集成 集成允许您控制和监测 Nanoleaf Light Panels、Canvas、Shapes、Elements、Lines 和 Essentials 灯具。不支持 Nanoleaf Remote。

Nanoleaf Essentials 灯具不会向 Home Assistant 发送状态变化，因此在 Home Assistant 之外（例如在 Nanoleaf 应用中）所做的更改可能需要长达一分钟才能显示出来。也可以通过 [HomeKit Controller](/home-assistant/integrations/homekit_controller/) 集成，使用 Thread 和蓝牙控制 Nanoleaf Essentials 灯具。

## 配置

要将 Nanoleaf device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nanoleaf)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nanoleaf) 按钮。

- 搜索 **Nanoleaf** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 过渡和亮度

在动作（action）中使用过渡效果时（例如 `light.turn_on`），过渡仅应用于亮度，不适用于颜色。当动作设置了过渡但未包含亮度时，灯具将自动过渡到 100% 亮度。

## 屏幕镜像模式

对于 Nanoleaf 4D，屏幕镜像模式（1D、2D、3D 和 4D）可作为灯实体的效果使用。选择其中之一即可激活该模式，当前激活的模式会显示为当前效果。

## 触摸手势

支持触摸的设备会提供一个**触摸手势**（Touch gesture）事件实体。您可以在自动化中使用它来响应单击、双击、上滑、下滑、左滑或右滑。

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
