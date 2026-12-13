---
title: LiteJet
ha_release: 0.32
ha_domain: litejet
ha_integration_type: hub
ha_category:
  - Lighting systems
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@joncar'
ha_platforms:
  - diagnostics
  - light
  - scene
  - switch
description: 在 Home Assistant 中设置 LiteJet 主机、Centralite Elegance 或 Centralite Jetstream 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LiteJet

LiteJet 是一种集中式照明系统，其诞生早于大多数家庭自动化技术。所有灯具和墙壁开关都连接到一个中央面板。该中央面板具有串口接口，允许计算机通过 LiteJet 的第三方协议控制系统。Home Assistant 集成了 LiteJet 第三方协议，让您能够获取已连接灯具的状态并对其进行控制。此集成还支持 Centralite Elegance 和 Centralite Jetstream。

## 前提条件

您的 LiteJet MCP 应配置为 19.2 K 波特率、8 个数据位、1 个停止位、无奇偶校验，并在每次响应后发送一个 'CR'。这些设置可以使用 [Dragon Technologies](https://www.dragontechinc.com/) 编程页面上的 LiteJet 编程软件进行配置。将 LiteJet 的 RS232-2 端口连接到您的计算机。

## 配置

要将 LiteJet hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=litejet)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=litejet) 按钮。

- 搜索 **LiteJet** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

默认情况下仅启用灯光实体。场景和开关实体可以在集成的实体列表页面中单独启用。

### 触发器

LiteJet 开关可以用作触发器，让这些按钮根据按住的时间表现出不同的行为。例如，自动化可以区分快速点按和长按。

- **platform**（*必填*）：必须为 'litejet'。
- **number**（*必填*）：要监控的开关编号。
- **held_more_than**（*可选*）：触发器激活前开关必须被按住的最短时间。
- **held_less_than**（*可选*）：触发器激活时开关最多可被按住的时间。

触发器将在已知 `held_more_than` 和 `held_less_than` 两个条件都满足的最早时刻激活。如果两者都未指定，触发器会在开关被按下的那一刻激活。如果只指定了 `held_more_than`，触发器会在开关被按住至少该时间的那一刻激活。如果指定了 `held_less_than`，则触发器只能在开关被释放时激活。

```yaml
automation:
- triggers:
    platform: litejet
    number: 55
    held_more_than:
      milliseconds: 1000
    held_less_than:
      milliseconds: 2000
```
