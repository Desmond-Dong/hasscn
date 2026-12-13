---
title: Change device type of a switch
ha_release: 2022.4
ha_domain: switch_as_x
ha_integration_type: helper
ha_category:
  - Helpers
ha_iot_class: calculated
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@home-assistant/core'
ha_platforms:
  - cover
  - fan
  - light
  - lock
  - siren
  - valve
description: 关于如何将任意 Home Assistant 开关转换为其他设备类型的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Change device type of a switch

**更改开关的设备类型**辅助元素（helper）集成 可让你将任意 Home Assistant 开关转换为 Home Assistant 的灯、卷帘、风扇、锁、警报器或阀门。

在 Home Assistant 的世界里，墙壁插座就是一个开关。虽然这对于墙壁插座本身来说是正确的，但这些插座通常用于灯具或风扇等设备。通用继电器也类似，它们有时用于锁或车库门等用途。

使用**更改开关的设备类型**辅助元素集成，你可以将这些开关转换为最符合你使用场景的实体类型。

## 配置

要将 Switch as X helper 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=switch_as_x)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在屏幕顶部，选择标签页：[![Open **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/)。
- 在右下角，选择
  [![Open Create helper in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=switch_as_x) 按钮。

- 搜索 **Switch as X** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Switch entity`**：你想要转换为其他类型的开关实体。
- **`Type`**：你希望开关转换成的实体类型。

## 从现有实体进行**更改开关的设备类型**

在兼容的情况下，**更改开关的设备类型**会显示在实体属性中。实体列表可以在 **[![Open Settings > Devices & services > Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/)** 中找到。

![实体属性示例](/home-assistant/images/integrations/switch_as_x/Entities_Properties.png)

## 新实体的名称

新实体属于与开关相同的设备，并且它与开关同名。如果你重命名了开关，新实体也会使用你设置的名称。

与设备的其他实体一样，新实体显示时会在自身名称前面加上设备名称。如果实体名称重复了设备名称，你就会看到它出现两次。例如，如果设备名为 _Plug lamp XYZ_，而 you 将新实体命名为 _Lamp XYZ_，它将显示为 _Plug lamp XYZ Lamp XYZ_。

为避免这种情况，请选择以下选项之一：

- 将设备重命名为开关所控制的设备，例如 _Lamp XYZ_，并为实体取一个只补充缺失部分的名称，或者不命名。
- 保留设备名称，并为实体取一个简短的名称来描述所连接的设备，例如 _Lamp_。这样它将显示为 _Plug lamp XYZ Lamp_。

有关名称构建方式的更多信息，请参阅[实体和卡片命名](/home-assistant/dashboards/naming/#default-name)。
