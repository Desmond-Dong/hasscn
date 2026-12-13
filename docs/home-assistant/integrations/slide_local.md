---
title: Slide Local
ha_release: 2025.1
ha_domain: slide_local
ha_integration_type: device
ha_category:
  - Blinds & curtains
ha_iot_class: Local Polling
ha_quality_scale: gold
ha_config_flow: true
ha_codeowners:
  - '@dontinelli'
ha_platforms:
  - button
  - cover
  - diagnostics
  - switch
description: 如何将 Innovation in Motion Slide 窗帘集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Slide Local

**Slide Local** 集成 集成允许您通过本地 API 将 [Slide](https://slide.store/) 设备集成到 Home Assistant 中。

## 支持的设备

该集成应适用于所有 Slide 窗帘（API 版本 1 和 2）。

## 前提条件

在使用该集成之前，您必须确保 Slide 已配置为使用本地 API。默认情况下，Slide 连接到云端 API，但也可以使用本地 API（两者只能有一个处于活动状态）。要在云端 API 和本地 API 之间切换，请执行以下操作：

    按两次重置按钮

LED 快速闪烁 5 次：云端 API 已禁用，本地 API 已启用
LED 缓慢闪烁 2 次：本地 API 已禁用，云端 API 已启用

![screenshot slide bottom](/home-assistant/images/integrations/slide_local/slide-bottom.png)

## 配置

要将 Slide Local device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=slide_local)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=slide_local) 按钮。

- 搜索 **Slide Local** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

要设置该集成，您需要以下信息：

- **`hostname`**：Slide 设备的主机名或 IP 地址。
- **`password`**：您的 Slide 设备码（位于 Slide 内部或包装盒中，8 个字符）。仅 API 1 需要填写，使用 API 2 时此处可随意填写。

## 选项

要为 Slide Local 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Slide Local 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Invert position`**：如果您的窗帘使用反转的位置来表示打开和关闭，请勾选此框。

## 支持的功能

### 窗帘（cover）

您的 Slide 设备将显示为窗帘（cover）。

### 按钮

您可以通过按下校准按钮来启动 Slide 的校准流程。

### 开关

您可以使用 TouchGo 开关来启用/禁用 Touch&Go 功能（通过短促拉动窗帘来打开/关闭窗帘）。

## 数据更新

该集成每 15 秒从设备获取一次数据。

## 已知限制

该集成仅支持通过本地 API 连接 Slide 设备。云端 API 已不再可用。

## 移除集成

按照以下步骤可以移除该集成：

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
