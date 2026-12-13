---
title: MikroTik
ha_release: 0.44
ha_domain: mikrotik
ha_integration_type: device
ha_category:
  - Routers & network
  - Network presence
ha_iot_class: Local Polling
ha_quality_scale: gold
ha_config_flow: true
ha_codeowners:
  - '@engrbm87'
  - '@chemelli74'
ha_platforms:
  - binary_sensor
  - button
  - device_tracker
  - diagnostics
  - select
  - sensor
  - switch
  - update
description: 将基于 MikroTik/RouterOS 的设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# MikroTik

**MikroTik** 集成 集成为运行 RouterOS 的 [MikroTik](https://mikrotik.com) 路由器、交换机和云托管路由器（CHR）提供在线检测和设备管理功能。

常见用例包括：

- 跟踪已连接的设备以进行在线检测，当家庭成员到家或离开时触发自动化。
- 监控路由器健康状况，例如 CPU、内存和磁盘使用率，或设备温度和电源电压。
- 接收 RouterOS 和 RouterBOARD 固件更新通知，并从 Home Assistant 安装更新。
- 启用或禁用特定的以太网或 Wi-Fi 接口，或支持该功能的接口上的 <abbr title="Power over Ethernet">PoE</abbr> 输出。
- 作为自动化的一部分重启或关闭路由器。

## 支持的设备

此集成适用于任何运行 MikroTik RouterOS 的设备，包括物理路由器和交换机，以及云托管路由器（CHR）虚拟设备，支持 RouterOS 6 和 7 版本。

某些实体取决于硬件和固件功能，只有当路由器报告相应数据时才会创建：

- **RouterBOARD** 更新实体仅在拥有 RouterBOARD 的物理设备上可用。它不会出现在云托管路由器（CHR）或其他没有 RouterBOARD 的 RouterOS 安装上。
- 无线相关实体取决于路由器使用的无线系统：`CAPsMAN`，或 `wireless`、`wifiwave2` 或 `wifi` 软件包。

## 前提条件

您必须在路由器上启用 RouterOS API 访问才能使用此平台。

RouterOS 使用 ping 测试来确定客户端是否在线，请确保您没有在客户端上阻止此功能（Windows 防火墙的默认行为），否则将导致所提供的 `device_tracker` 处于 `not_home` 状态。

终端：

```bash
/ip service
set api disabled=no port=8728
```

Web 前端：

前往 **IP** > **Services** > **API** 并启用它。

请确保端口 8728 或您选择的端口可以从您的网络访问。

## 配置

要将 MikroTik device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mikrotik)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mikrotik) 按钮。

- 搜索 **MikroTik** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 MikroTik 路由器的主机名或 IP 地址。
- **`Username`**：用于通过 RouterOS API 进行身份验证的用户名。
- **`Password`**：上述用户名的密码。
- **`Port`**：RouterOS API 监听的端口。默认为 `8728`。如果您使用 SSL，默认的 `api-ssl` 端口为 `8729`。
- **`Verify SSL certificate`**：启用后，将验证路由器提供的 SSL 证书。如果您使用自签名证书，请禁用此选项。

## 配置选项

该集成提供以下配置选项：

- **`Force scanning using DHCP`**：禁用时（默认），集成从无线注册表（CAPSman、wireless、wifiwave2 或 wifi）检测设备。启用时，它改用 DHCP 租约表。如果您还想检测连接到路由器的有线（非无线）设备，请启用此选项。
- **`Enable ARP ping`**：启用后，集成会向每个拥有活动 DHCP 地址的非无线设备发送 ARP ping，以验证该设备在网络中确实可达。这可以防止过期的 DHCP 租约在设备离开后仍将其标记为在家。
- **`Consider home interval`**：设备在被视为离开之前必须未被看到的时间（以秒为单位）。默认为 300 秒（5 分钟）。

## 使用证书

要使用 SSL 连接到 API（通过 `api-ssl` 服务而不是 `api` 服务），需要在 RouterOS 端进行额外配置。您必须上传或生成证书，并配置 `api-ssl` 服务使用它。以下是一个自签名证书的示例：

```bash
/certificate add common-name="Self signed demo certificate for API" days-valid=3650 name="Self signed demo certificate for API" key-usage=digital-signature,key-encipherment,tls-server,key-cert-sign,crl-sign
/certificate sign "Self signed demo certificate for API"
/ip service set api-ssl certificate="Self signed demo certificate for API"
/ip service enable api-ssl
```

如果一切正常，您可以在 RouterOS 中禁用纯 `api` 服务：

```bash
/ip service disable api
```

## RouterOS 中的用户权限

要使用此设备跟踪器，您只需要有限的权限。为了增强 MikroTik 设备的安全性，可以创建一个仅具有 API 和 ping 测试权限的“只读”组，并将用户添加到该组：

```bash
/user
group add name=homeassistant policy=read,api,test
add group=homeassistant name=homeassistant
```

系统会提示您为新创建的用户设置密码。根据您的 RouterOS 版本和配置，您可能需要自行设置密码：

```bash
/user set [find username=homeassistant] password=PASSWORD
```

## 支持的功能

**MikroTik** 集成 集成提供以下实体。

### 二进制传感器

当所连接的设备公开相关信息时，集成会创建二进制传感器实体。并非每个设备都支持每个传感器。

- **接口**：以太网、Wi-Fi、网桥连接状态

### 传感器

当所连接的设备公开相关信息时，集成会创建传感器实体。并非每个设备都支持每个传感器。

- 运行时间
- 内存使用率
- 磁盘使用率
- CPU 使用率
- 设备温度
- 设备电源电压
- 风扇 1 转速（<abbr title="revolutions per minute">RPM</abbr>）

### 按钮

集成会创建以下按钮实体：

- **Restart**：重启 MikroTik 设备。
- **Shutdown**：关闭 MikroTik 设备电源。关机后，设备将无法通过网络访问，也无法从 Home Assistant 远程重新开机。

### 选择

当所连接的设备公开相关信息时，集成会创建选择实体。并非每个设备都支持每个选择实体。

- **Poe (out)**：为特定接口设置 PoE 输出行为：`off`、`auto-on`、`forced-on`

### 开关

当所连接的设备公开相关信息时，集成会创建开关实体。并非每个设备都支持每个传感器。

- 以太网
- Wi-Fi

### 更新

集成会创建以下更新实体：

- **RouterOS**：更新操作系统固件。
- **RouterBOARD**：更新 BOARD 固件。

## MikroTik 自动化示例

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：家庭成员到家时通知

- **触发器**：状态改变
  - **实体**：John 的手机
  - **到**：Home
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>在线检测通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when a family member arrives home"
  triggers:
    - trigger: state
      entity_id: device_tracker.johns_phone
      to: "home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "John is home."
```

</details>

</details>

### 自动化：就寝时关闭访客 Wi-Fi

- **触发器**：时间
  - **时间**：`22:00:00`
- **动作**：关闭开关
  - **目标**：访客 Wi-Fi（`switch.guest_wifi`）

<details>
<summary>就寝时关闭访客 Wi-Fi 的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the guest Wi-Fi at bedtime"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.guest_wifi
```

</details>

</details>

## 数据更新

**MikroTik** 集成 集成每 10 秒轮询一次路由器的 RouterOS API，以获取设备、接口和系统信息。

## 已知限制

- 在线检测仅跟踪连接到 集成 集成中所配置路由器的客户端。如果您的网络中有多台 MikroTik 设备，例如独立的无线接入点或 CAPsMAN 集群，请将每台设备添加为单独的集成条目，以跟踪连接到它的设备。
- RouterBOARD 更新实体仅在报告 RouterBOARD 信息的设备上创建。它在云托管路由器（CHR）或其他没有 RouterBOARD 的安装上不可用。
- 跟踪并不限于 MikroTik 品牌的设备，但并非每个已连接的客户端都会被跟踪。无线客户端通过路由器的无线注册表进行跟踪，即使没有 DHCP 租约也是如此。有线客户端从 DHCP 租约表进行跟踪，当无线注册表未返回任何设备或启用 **Force scanning using DHCP** 时，集成会使用该表。没有 DHCP 租约的有线设备（例如手动配置静态 IP 地址的设备）不会被跟踪。

## 故障排除

### 有线设备已连接却显示不在家

#### 解决方法

集成从路由器的 DHCP 租约表跟踪有线设备，当无线注册表未返回任何设备时会自动使用该表，而在启用 **Force scanning using DHCP** 时则始终使用该表。如果拥有 DHCP 租约的有线设备在已连接的情况下仍显示为 `not_home`，请启用 **Force scanning using DHCP** [配置选项](#configuration-options)，以便始终扫描租约表，并可选择启用 **Enable ARP ping**，让集成验证设备是否仍然可达，而不是直接信任租约。没有 DHCP 租约的有线设备（例如手动配置静态 IP 地址的设备）无法被跟踪。

### 设置因连接或身份验证错误而失败

#### 解决方法

1. 确保 RouterOS API 服务已启用，并且可以在所配置的端口上访问，如[前提条件](#prerequisites)所述。
2. 确保用户名和密码正确，并且用户至少拥有 `read`、`api` 和 `test` [权限](#the-user-privileges-in-routeros)。
3. 如果您使用 `api-ssl` 服务，请确保 **Verify SSL certificate** 与您的证书设置相匹配。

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
