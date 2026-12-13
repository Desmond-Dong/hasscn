---
title: HDFury
ha_release: 2026.2
ha_domain: hdfury
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@glenndehaan'
ha_platforms:
  - button
  - diagnostics
  - number
  - select
  - sensor
  - switch
description: 如何在 Home Assistant 中集成 HDFury 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# HDFury

**HDFury** 集成 集成允许您控制和监测您的 [HDFury](https://hdfury.com/) 设备。

## 使用场景

- 监测设备当前状态。
- 控制 HDMI 端口选择器和运行状态。
- 控制音频静音以及显示/继电器配置。
- 监测 HDMI 输入、输出和音频信号状态。

## 支持的设备

- [VRROOM](https://hdfury.com/product/8k-vrroom-40gbps/)
- [Diva](https://hdfury.com/product/4k-diva-18gbps/)
- [Vertex 2](https://hdfury.com/product/4k-vertex2-18gbps/)

## 配置

要将 HDFury device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hdfury)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hdfury) 按钮。

- 搜索 **HDFury** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：HDFury 设备的主机名或 IP 地址。

## 支持的功能

该集成将从每台设备获取数据。
以下是该集成提供的实体（entity）的完整概览。

### 按钮（Button）

- 热插拔（发送命令以热插拔已连接的 TX 和 RX 设备）
- 重启（远程重启设备）

### 数字（Number）

- 取消静音延迟（控制向 SINK0 发送音频数据前的时间偏移）
- eARC 取消静音延迟（控制向 eARC TX 发送音频数据前的时间偏移）
- OLED 渐隐计时器（控制前面板 OLED 显示屏渐隐前的时间）
- 重启计时器（控制设备自动重启的间隔）
- IP 中断端口（控制 TCP 命令服务器的端口号）

### 选择（Select）

- 运行模式（控制设备的运行模式，例如 Splitter 或 Matrix）
- 端口选择 TX0（控制输出 TX0 的 HDMI 信号源选择）
- 端口选择 TX1（控制输出 TX1 的 HDMI 信号源选择）

### 传感器（Sensor）

- 音频 TX0（HDMI 输出 TX0 当前的音频格式/状态）
- 音频 TX1（HDMI 输出 TX1 当前的音频格式/状态）
- 音频输出（HDMI 输出 AUD 当前的音频格式/状态）
- eARC/ARC 状态（当前 eARC 或 ARC 的连接状态）
- EDID TXA0（从 TX0 音频通道接收到的 EDID）
- EDID TXA1（从 TX1 音频通道接收到的 EDID）
- EDID AUDA（从 AUD 音频输出接收到的 EDID）
- 输入 RX0（HDMI 输入 RX0 的状态和信号信息）
- 输入 RX1（HDMI 输入 RX1 的状态和信号信息）
- EDID TX0（从 TX0 视频通道接收到的 EDID）
- EDID TX1（从 TX1 视频通道接收到的 EDID）
- EDID AUD（从 AUD 视频通道接收到的 EDID）
- 输出 TX0（HDMI 输出 TX0 的状态和信号信息）
- 输出 TX1（HDMI 输出 TX1 的状态和信号信息）

### 开关（Switch）

- 自动切换输入（自动切换到活动的 HDMI 输入）
- CEC（在所有输入和输出上启用或禁用 HDMI-CEC）
- CEC RX0（在输入 RX0 上启用或禁用 HDMI-CEC）
- CEC RX1（在输入 RX1 上启用或禁用 HDMI-CEC）
- CEC RX2（在输入 RX2 上启用或禁用 HDMI-CEC）
- CEC RX3（在输入 RX3 上启用或禁用 HDMI-CEC）
- HTPC 模式 RX0（为 HDMI 输入 RX0 启用 HTPC 优化模式）
- HTPC 模式 RX1（为 HDMI 输入 RX1 启用 HTPC 优化模式）
- HTPC 模式 RX2（为 HDMI 输入 RX2 启用 HTPC 优化模式）
- HTPC 模式 RX3（为 HDMI 输入 RX3 启用 HTPC 优化模式）
- 红外（启用或禁用红外接收器）
- 静音音频 TX0（静音 HDMI 输出 TX0 上的音频输出）
- 静音音频 TX1（静音 HDMI 输出 TX1 上的音频输出）
- OLED 显示屏（打开或关闭前面板 OLED 显示屏）
- 继电器（控制板载继电器输出）
- TX0 强制 +5v（强制 TX0 的 HDMI 线缆上的 +5v 线路保持活动）
- TX1 强制 +5v（强制 TX1 的 HDMI 线缆上的 +5v 线路保持活动）
- IP 中断（启用或禁用 TCP 命令服务器）

## 数据更新

该集成使用本地 轮询，即通过与 HDFury 设备定期通信来检查所有实体的变化。

该集成将每分钟从设备获取一次数据。

## 示例

以下示例展示了如何在 Home Assistant 自动化（automation）中使用 HDFury 集成。
这些示例只是一个起点，您可以以此为灵感创建自己的自动化。

### 切换 HDMI 输入

以下示例在媒体播放器开机时，将 HDFury 输入切换到正确的信号源。

```yaml
automation:
  - alias: "Switch HDFury input to Nvidia SHIELD when powered on"
    triggers:
      - trigger: state
        entity_id:
          - remote.nvidia_shield
        to:
          - "on"
        from:
          - "off"

    actions:
      - action: select.select_option
        target:
          entity_id: select.hdfury_port_selector_tx0
        data:
          option: 1
```

## 已知限制

HDFury 集成目前没有已知的限制。

## 故障排除

如果您的 HDFury 集成出现问题，请尝试以下常规故障排除步骤：

1. 确保您的 HDFury 设备已通电并正确连接到家庭网络。
2. 检查 HDFury 设备上的 OLED 屏幕是否显示了 IP 地址。
3. 如果集成显示为不可用，请尝试同时重启您的 HDFury 设备和 Home Assistant。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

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
