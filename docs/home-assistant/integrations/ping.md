---
title: Ping (ICMP)
ha_release: 0.43
ha_domain: ping
ha_integration_type: service
ha_category:
  - Network presence
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@jpbede'
ha_platforms:
  - binary_sensor
  - device_tracker
  - diagnostics
  - sensor
description: 有关如何在 Home Assistant 中使用 ICMP ping 检查的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ping (ICMP)

Home Assistant 目前支持以下设备类型：

- [二元传感器](#binary-sensor)
- [传感器](#sensors)
- [存在检测](#presence-detection)

## 配置

要将 Ping (ICMP) service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ping)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ping) 按钮。

- 搜索 **Ping (ICMP)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

设置对话框会询问以下信息：

- **`主机`**：你希望 Home Assistant 执行 ping 的设备的主机名或 IP 地址。

## 向集成添加设备

添加设备之前，请为其分配稳定的网络地址。对于要 ping 的设备，请使用静态 IP 地址或路由器中的 DHCP 保留地址。如果地址发生变化，Home Assistant 会继续检查旧地址。

1. 转到 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，然后选择 **添加集成**。
2. 搜索并选择 **Ping**。
3. 选择 **添加服务**。
4. 在 **主机** 中，输入设备的主机名或 IP 地址。
5. 选择 **提交**。
6. 可选：更改默认设备名称或将设备添加到区域。
7. 选择 **完成**。

## 轮询间隔

默认情况下，该集成每 30 秒 ping 一次设备。
如果希望以不同的间隔执行 ping，可以在集成的系统选项中禁用自动刷新（启用更新轮询），并创建具有所需频率的自定义自动化。

有关如何定义自定义间隔的详细步骤，请按照以下过程操作。

### 定义自定义轮询间隔

如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。

要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，并选择您的集成。
2. 在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择**系统选项**。
3. 关闭**启用变更轮询**，然后选择**更新**。
   - 如果 Home Assistant 要求您重启，请重启它。
4. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，并选择**创建自动化** > **创建新自动化**。
5. 添加您希望轮询数据时的触发器和条件。
6. 选择**添加动作**，选择**按类型**，选择**执行动作**，然后选择**执行动作**旁边的 **+**。
7. 在**动作**下，搜索并选择[**更新实体**](/home-assistant/actions/homeassistant.update_entity/)动作。
8. 在**要更新的实体**下，选择您想要轮询的实体。
   - 您只能选择实体。不支持区域、设备和标签。
9. 选择**保存**。

许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。

## 配置选项

该集成提供以下配置选项：

- **`主机`**：你希望 Home Assistant 执行 ping 的设备的主机名或 IP 地址。
- **`Ping 次数`**：要向目标发送的回显请求数量。默认值为 5。
- **`视为在家`**：设备追踪器在上次成功 ping 后继续将设备报告为 home 的秒数。默认值为 180 秒（3 分钟）。二元传感器反映最新的 ping 检查结果。

## 二元传感器

二元传感器会发送 ICMP 回显请求，因此你可以检查设备（或特定 IP 地址上的主机）是否可达，并确定从你的 Home Assistant 实例到该主机的往返时间。
此传感器默认启用。默认轮询间隔为 30 秒。

## 传感器

该集成将不同的往返时间（以毫秒为单位）作为实体公开：

- `Round Trip Time Mean Deviation` - 标准差
- `Round Trip Time Average` - 平均往返时间
- `Round Trip Time Minimum` - 最短往返时间
- `Round Trip Time Maximum` - 最长往返时间
- `Jitter` - 往返时间的变化量
- `Packet loss` - 未收到 ICMP 回复的百分比

当主机完全不回复时，`Packet loss` 显示 100%，并且往返时间和抖动实体会变为不可用，因为没有什么可测量的。当无法解析主机名时，所有这些实体都会变为不可用。

**这些实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，如有需要，可以在 UI 中启用。**

## 存在检测

使用 ping 存在检测来检查设备在你的网络中是否可达，并将其用作存在信号（例如 `home` 或 `not_home`）。当你希望检测连接到家庭网络的手机、平板电脑或其他设备的存在状态时，这会很有帮助。

当你向集成添加设备或地址时，Home Assistant 会为不同用途创建不同的实体：

- 二元传感器默认启用，并显示设备或地址是否可达。
- 设备追踪器默认禁用，并提供存在状态，例如 `home` 或 `not_home`。

要将 ping 用于存在检测，请启用设备追踪器实体：

1. 转到 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，然后选择 **Ping** 集成。
2. 选择要追踪的设备或地址。
3. 要查看所有实体，请在 **诊断** 下选择 **N 个已禁用实体**。
4. 选择带有人员图标 [mdi:account] 的实体，选择齿轮 [mdi:cog-outline]，然后开启 **启用**。
5. 选择 **更新**。

这些设备追踪器是[连接追踪器](/home-assistant/integrations/device_tracker/#connection-trackers)。它们的 `tracking_type` 状态属性设置为 `connection`，并报告设备是否连接到关联的地理位置区域，默认情况下为家庭地理位置区域。它们不提供纬度或经度属性。在自动化中进行简单的家庭存在检查时，请使用检查追踪器是否为 `home` 的状态条件。

:::note
手机在空闲时可能会关闭 Wi-Fi。单个 ping 追踪器本身可能并不可靠。
:::

对于基于人员的存在检测，请将 ping 设备追踪器添加到[人员](/home-assistant/integrations/person/)实体。你可以将其与同一人员的其他追踪器结合使用，例如来自 Home Assistant Companion 应用或路由器集成的追踪器。这样，Home Assistant 就可以使用多个信号来决定该人员是否在家。

如果你只需要来自多个 ping 设备或地址的一个开/关存在信号，并且不使用人员实体，请使用 ping 二元传感器实体创建[二元传感器组](/home-assistant/integrations/group/#binary-sensor-light-and-switch-groups) 辅助元素。默认情况下，当至少一个分组设备可达时，该组为 `on`。

### ping 存在检测的工作原理

该集成通过向配置的主机名或 IP 地址发送 ICMP 回显请求来检查存在状态。对于阻止 UDP 或 TCP 数据包但仍会响应 ICMP 请求的设备（例如某些 Android 手机），它也可以工作。

由于 ping 使用配置的地址，因此不需要设备的 MAC 地址。这对于位于另一个子网上的设备会很有帮助，在这些情况下，依赖 ARP 的方法（例如某些网络扫描）无法工作。
