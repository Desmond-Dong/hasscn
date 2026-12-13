---
title: Twinkly
ha_release: 2020.12
ha_domain: twinkly
ha_integration_type: device
ha_category:
  - LED strips & controllers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@dr1rrb'
  - '@Robbie1221'
  - '@Olen'
ha_platforms:
  - diagnostics
  - light
  - select
description: 将 Twinkly LED 灯串集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Twinkly

**Twinkly** 集成 允许您从 Home Assistant 控制 [Twinkly](https://twinkly.com/) LED 灯串。

此集成可用于：
- 打开和关闭您的 Twinkly 灯串
- 调节亮度
- 控制静态颜色和效果
- 在工作模式之间切换（请参阅下面的说明）

目前不支持音乐模式。

## 效果

对于软件版本 > 2.7.1 的设备，您还可以控制 Twinkly 灯串上的效果。

Twinkly 设备最初没有在本地存储任何效果。必须先从 Twinkly 应用程序中添加效果，它们才会在 Home Assistant 中显示。

请确保您的 Twinkly 设备上安装了最新固件，并通过在 Twinkly 应用中_应用_（apply）效果来添加效果。

## 工作模式

可以使用选择实体（select entity）来切换模式。

对于大多数使用场景，“Color”、“Movie”和“Playlist”模式最为常用。

**Color 模式**
- 显示静态颜色
- 通过灯实体（light entity）控制
- 颜色可以通过 RGB/RGBW 设置

**Movie 模式**
- 播放之前通过 Twinkly 应用上传的效果
- 必须先使用应用创建效果并将其传输到设备
- 效果选择通过灯实体完成

**Playlist 模式**
- 顺序播放多个效果
- 播放列表必须先通过 Twinkly 应用上传

**Off 模式**
- 关闭灯光

**Demo 模式**
- 显示预定义的演示效果
- 主要用于展示目的
- 实际用途有限

**不支持的模式：**
- Effect 模式：设备内置的预定义效果。或者，您可以使用 Movie 模式
- RT（实时）：对单个 LED 的实时控制
- Music：音乐控制的灯光秀

## 配置

要将 Twinkly device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=twinkly)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=twinkly) 按钮。

- 搜索 **Twinkly** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

_如果使用 IP 地址进行配置，您应该在路由器 / DHCP 上为您的 Twinkly 设备分配一个静态 IP。_

## 移除集成

Twinkly 遵循 Home Assistant 中的标准移除步骤。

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
