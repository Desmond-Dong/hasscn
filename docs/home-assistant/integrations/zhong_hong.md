---
title: ZhongHong
ha_release: 0.72
ha_domain: zhong_hong
ha_integration_type: hub
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@crhan'
ha_platforms:
  - climate
description: 关于如何将 ZhongHong HVAC 网关背后的空调集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ZhongHong

**ZhongHong** 集成 集成让您可以从 Home Assistant 控制 ZhongHong HVAC 网关背后的空调。

该网关连接在中央空调或 <abbr title="variable refrigerant flow">VRF</abbr>（变冷媒流量）空调系统的总线上，并将室内机接入您的本地网络。Home Assistant 通过 TCP 直接与其通信，因此无需云账户或互联网连接，而且网关会实时上报变化，包括通过墙面面板或遥控器进行的操作。

## 前提条件

- 一台在您的网络中可访问的 ZhongHong HVAC 网关。请记下它所设置的 IP 地址。
- 网关地址。每个网关都有自己的地址，出厂默认为 `1`，只有在系统安装时被修改过才会不同。

## 配置

要将 ZhongHong hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zhong_hong)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zhong_hong) 按钮。

- 搜索 **ZhongHong** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：网关在您网络中的主机名或 IP 地址。
- **`Port`**：网关接受连接的端口。除非在网关上修改过，否则为 `9999`。
- **`Gateway address`**：网关自身应答的地址，出厂默认为 `1`。仅当网关被设置为其他地址时才需要修改。

## 支持的功能

设置网关后，会发现其背后的每台室内机，并为每台创建一个 climate 实体（entity），以其应答的地址命名。请将它们重命名为您容易识别的名称，例如每台室内机所在的房间。

每个实体会上报其室内机测得的温度，并允许您：

- 打开和关闭室内机。
- 在 16 到 30 °C 之间以 1 °C 为步长设置目标温度。
- 在**制冷**、**制热**、**除湿**和**仅送风**模式之间选择。
- 将风速设置为**低**、**中低**、**中**、**中高**或**高**。

## 数据更新

网关会在状态变化发生时将其推送到 Home Assistant，因此通过墙面面板打开空调的操作会在几秒内反映出来，无需 Home Assistant 主动询问。

在集成设置完成时，Home Assistant 会向网关查询一次每台室内机的状态。之后它只进行监听。

## 已知限制

- 同一时间只能有一个程序与网关通信。当 Home Assistant 已连接时，网关会拒绝其他所有连接，因此 Home Assistant 和手机应用无法同时连接到它。
- 室内机只在集成设置完成时被发现一次。之后添加到系统中的室内机不会自动出现；请从 [![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 重新加载集成以发现它。
- 每个实体都会提供全部五档风速。许多空调只有三档，且无法得知它具有哪几档，因此室内机会忽略它不支持的风速并保持原来的风速。

## 故障排除

### 设置期间无法连接到网关

请检查地址和端口是否正确，以及 Home Assistant 能否访问网关，然后确保没有其他程序正在与它通信。由于同一时间只能有一个程序连接，连接到网关的手机应用或另一个 Home Assistant 实例会导致设置无法成功。

### 未发现任何空调

网关有响应但未上报任何室内机。可能是网关地址与网关实际设置的地址不匹配，或者网关尚未就绪——这是它在完成系统中室内机发现之前会报告的状态。

### 某个实体不再跟随其空调

与网关的连接很可能已断开，导致实体显示的是最后获知的状态。请从 [![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 重新加载集成以重新连接。如果仍然无效，请将网关关闭后重新开启，并检查是否有其他程序占用了连接。

## 移除集成

此集成遵循标准的集成移除流程。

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
