---
title: Libre Hardware Monitor
ha_release: 2025.10
ha_domain: libre_hardware_monitor
ha_integration_type: device
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@Sab44'
ha_platforms:
  - diagnostics
  - sensor
description: 有关如何在 Home Assistant 中集成 Libre Hardware Monitor 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Libre Hardware Monitor

**Libre Hardware Monitor** 集成 使用你的 [Libre Hardware Monitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor) 安装作为传感器数据来源，以便在 Home Assistant 中显示系统信息。

Libre Hardware Monitor 是 Open Hardware Monitor 的一个分支，是一款免费软件，可以监控计算机的温度传感器、风扇转速、电压、负载和时钟频率。

使用此集成，你可以随时随地关注你的计算机，例如在游戏或运行高负载任务时。你还可以在数值超过阈值时收到通知，例如 GPU 温度过高。

## 支持的设备

Libre Hardware Monitor 检测到的任何硬件均受支持，例如 CPU、GPU、主板、内存、存储驱动器和网络适配器。

## 前提条件

- 在要监控的系统（主机）上安装 Libre Hardware Monitor 0.9.5 或更高版本。不支持更早的版本。你可以从 [Libre Hardware Monitor 发布页面](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/releases) 下载最新版本。
- 设置期间 Libre Hardware Monitor 必须处于运行状态。
- 在 Libre Hardware Monitor 中，确保 **Options** > **Remote web server** > **Run** 处于启用状态。
  - 可选：为 Web 服务器设置身份验证。你可能需要重启服务器才能使设置生效。
- 确保在主机系统的防火墙上打开入站端口（默认为 8085）。
- 在 Libre Hardware Monitor 中，前往 **File** > **Hardware**，勾选你想要监控的设备。

### 打开端口（在 Windows 防火墙上）

1. 在 Windows 中，导航到 **控制面板** > **系统和安全** > **Windows Defender 防火墙**。
2. 选择 **高级设置**，并在左侧窗格中选中 **入站规则**。
3. 右键点击 **入站规则**，选择 **新建规则**。
4. 添加你需要打开的端口，选择 **下一步**。
5. 在下一个窗口中，添加协议（TCP）和端口号（默认为 8085），选择 **下一步**。
6. 在下一个窗口中，选择 **允许连接**，然后选择 **下一步**。
7. 根据需要选择网络类型，选择 **下一步**。
8. 为规则命名，选择 **完成**。

## 配置

要将 Libre Hardware Monitor device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=libre_hardware_monitor)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=libre_hardware_monitor) 按钮。

- 搜索 **Libre Hardware Monitor** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：运行 Libre Hardware Monitor 的系统的 IP 地址或主机名。这是你想要监控的系统。
- **`Port`**：Libre Hardware Monitor API 的端口。默认为 8085。

## 配置选项

仅当需要身份验证时，集成才会提供以下配置选项：

- **`Username`**：用于访问 Libre Hardware Monitor 服务器的用户名。请注意，这**不是**你的 Windows 用户名。
- **`Password`**：用于访问 Libre Hardware Monitor 服务器的密码。请注意，这**不是**你的 Windows 密码。

## 支持的功能

该集成会镜像 Libre Hardware Monitor 为被监控系统显示的所有硬件和传感器。

- 每个硬件组件（例如 CPU 或某个驱动器）都会成为 Home Assistant 中的一个设备。设备名称以计算机名称开头，例如 `[MY-PC] NVIDIA GeForce RTX 4080`。
- 该硬件的每个传感器都会成为一个传感器实体，例如温度、负载、时钟频率、风扇转速、电压、功率和数据大小。
- 每个传感器都有 **Min value** 和 **Max value** 属性，显示 Libre Hardware Monitor 记录的最低值和最高值。
- 当你在 Libre Hardware Monitor 中添加或移除硬件（**File** > **Hardware**）时，对应的设备会自动添加到 Home Assistant 或从中移除。

如果你不需要设备的所有传感器，可以在 UI 中禁用相应的实体。

## 自动化示例

以下是一些自动化示例，用于在需要你关注某些情况时收到通知。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：GPU 温度过高时收到通知

当 GPU 温度超过 95 °C 时，此自动化会向你的手机发送通知。

- **触发器**：温度越过阈值
  - **目标**：GPU Core（`sensor.my_pc_nvidia_geforce_rtx_4080_gpu_core_temperature`）
  - **阈值类型**：高于（95 °C）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：你的 GPU 温度已超过 95 °C。

<details>
<summary>GPU 温度警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the GPU exceeds safe temperature"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        entity_id: sensor.my_pc_nvidia_geforce_rtx_4080_gpu_core_temperature
      options:
        threshold:
          type: above
          value:
            number: 95
            unit_of_measurement: "°C"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your GPU temperature is above 95 °C."
```

</details>

</details>

### 自动化：驱动器即将存满时收到通知

当 NVMe 驱动器的可用空间低于 100 GiB 时，此自动化会向你的手机发送通知。**Below** 值使用传感器显示的单位，默认为 GiB。

- **触发器**：数值状态
  - **实体**：Free disk space（`sensor.my_pc_samsung_ssd_990_pro_2tb_free_space_data`）
  - **低于**：100
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：你的 NVMe 驱动器剩余可用空间不足 100 GiB。

<details>
<summary>磁盘空间不足警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when a drive is almost full"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.my_pc_samsung_ssd_990_pro_2tb_free_space_data
      below: 100
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your NVMe drive has less than 100 GiB of free space left."
```

</details>

</details>

## 数据更新

该集成每 10 秒从 Libre Hardware Monitor 轮询 一次数据。

当被监控系统不可达时（例如已关机），其传感器会变为 `unavailable`。一旦系统重新可达，它们会恢复更新。如果你希望在连接丢失时收到通知，可以创建一个在传感器变为 `unavailable` 时触发的自动化。

## 已知限制

- 如果 Home Assistant 在被监控系统离线时启动，集成会显示错误状态。一旦系统重新可达，它会自动恢复。
- 与被监控系统的连接丢失不会记录为错误，因为计算机通常不会一直在线。

## 故障排除

### 设置期间出现连接问题

检查 Libre Hardware Monitor 远程 Web 服务器是否正在运行且可访问。
在一台**不是**运行 Libre Hardware Monitor 的设备上（智能手机即可），打开浏览器并访问 `http://<IP address>:<Port>`。
确保你可以在那里查看并刷新数据。

### Libre Hardware Monitor 版本不受支持

在集成设置期间，表单可能会显示以下消息：

> 你的 Libre Hardware Monitor 版本已不再受支持。请更新到 0.9.5 或更高版本。

请注意，0.9.5 之前的 Libre Hardware Monitor 版本无法提供稳定的传感器数据。该集成不支持这些版本。

#### 解决方法

1. 从 [Libre Hardware Monitor 发布页面](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/releases) 下载 0.9.5 或更高版本。
2. 在要监控的系统上，关闭 Libre Hardware Monitor。
3. 安装或解压新版本，然后重新启动 Libre Hardware Monitor。
4. 检查 **Options** > **Remote web server** > **Run** 是否仍处于启用状态。你可能需要重新启用它。
5. 在 Home Assistant 中重新设置该集成。如果之前已设置过，请前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Libre Hardware Monitor**，然后选择 **重新加载**。

### 集成停止工作

确保你正在监控的系统的 IP 地址没有变化。理想情况下，在路由器中为该系统设置静态 IP 地址。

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
