---
title: FRITZ!Box Tools
ha_release: 0.10
ha_domain: fritz
related:
  - docs: /docs/configuration/customizing-entities/#disabling-or-enabling-an-entity
  - title: 启用或禁用实体
ha_integration_type: hub
ha_category:
  - Routers & network
  - Network presence
ha_iot_class: Local Polling
ha_quality_scale: gold
ha_config_flow: true
ha_codeowners:
  - '@AaronDavidSchneider'
  - '@chemelli74'
  - '@mib1185'
ha_platforms:
  - binary_sensor
  - button
  - device_tracker
  - diagnostics
  - image
  - sensor
  - switch
  - update
description: 将 FRITZ!Box 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# FRITZ!Box Tools

**FRITZ!Box Tools** 集成 集成允许您控制 [FRITZ!Box](https://en.fritz.com/products/fritzbox/) 路由器（由 FRITZ!，原 AVM 出品），并对已连接的网络设备进行在场检测。

## 支持的设备

Home Assistant 支持以下设备系列：

- **FRITZ!Box 路由器**（4xx0、5xx0、6xx0、7xx0）
- **FRITZ!Repeater**（600、1200/AX、2400、3000/AX）

## 前提条件

:::important
FRITZ!Box 需要在 **Home Network** > **Network** > **Network settings** > **Access Settings in the Home Network** 下同时启用 TR-064（_Permit access for apps_）和 UPnP（_Transmit status information over UPnP_）协议，Home Assistant 才能登录并读取设备信息。

要使用 [dial](/home-assistant/actions/fritz.dial/) 动作，还必须在 **Telephony** > **Calls** > **Click to Dial** 下启用 FRITZ!Box 的点击拨号服务。
:::

### 凭据

#### FRITZ!Box

建议创建一个单独的用户来将 Home Assistant 连接到您的 FRITZ!Box。要创建用户，请在 FRITZ!Box 中前往 **System** > **FRITZ!Box Users** > **Users** > **Add User**。请确保该用户拥有 **FRITZ!Box Settings** 权限。

:::note
如果您仍想使用预定义用户，从 FRITZ!OS 7.24 开始，如果您没有自行设置用户名，FRITZ!Box 会为管理员用户创建一个随机用户名。登录 FRITZ!Box 后，可在 **System** > **FRITZ!Box Users** > **Users** 中找到。该用户名以 `fritz` 开头，后跟四个随机数字。右侧属性中会显示 `created automatically`。在 FRITZ!OS 7.24 之前，默认用户名为 `admin`。

FRITZ!Powerline 设备不会验证 **Username** 值。只检查 **Password** 值，因此您可以在 **Username** 中输入任意值。
:::

#### FRITZ!Repeater

建议为 FRITZ!Repeater 设置密码。前往 **System** > **Password**，选择 **Login with the FRITZ!Repeater password**，并设置密码。使用此设置时 FRITZ!Repeater 不使用用户名，因此您可以在 **Username** 中输入任意值。

:::note
在 FRITZ!OS 8.50 之前，当在 **System** > **Password** 下选择了 **Login without password (not recommended, unprotected)** 时，FRITZ!Repeater 会接受任何凭据进行 API 调用。即使 FRITZ!Repeater 的网页界面受 mesh 主设备的凭据保护，情况也是如此。从 FRITZ!OS 8.50 开始，选择此选项时 FRITZ!Repeater 会阻止 API 访问。我们建议改用 **Login with the FRITZ!Repeater password**。
:::

## 配置

要将 FRITZ!Box Tools hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fritz)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fritz) 按钮。

- 搜索 **FRITZ!Box Tools** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 FRITZ!Box 路由器的主机名或 IP 地址。
- **`Port`**：用于连接 FRITZ!Box 路由器的端口。留空以使用默认端口。
- **`Username`**：Home Assistant 用于连接 FRITZ!Box 的用户名（_参见[凭据](#credentials)_）
- **`Password`**：用于将 Home Assistant 连接到 FRITZ!Box 的用户密码（_参见[凭据](#credentials)_）
- **`Uses an SSL certificate`**：连接 FRITZ!Box 路由器时是否使用 SSL 加密。
- **`Enable network device tracking`**：是否启用或禁用网络设备跟踪功能。禁用时，所有与网络设备相关的实体（_家长控制开关、设备跟踪器和 WoL 按钮_）也将被移除或不创建。

## 选项

要为 FRITZ!Box Tools 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 FRITZ!Box Tools 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Consider home`**：将已断开连接的设备视为“不在家”之前所需经过的秒数。
- **`Enable old discovery method`**：在某些场景下需要启用，例如不支持 mesh 的网络（_FritzOS <= 6.x_）、混合品牌的网络设备或 LAN 交换机。
- **`Enable network device tracking`**：是否启用或禁用网络设备跟踪功能。禁用时，所有与网络设备相关的实体（_家长控制开关、设备跟踪器和 WoL 按钮_）也将被移除或不创建。

## 支持的功能

FRITZ!Box Tools 集成提供以下主要功能：

- **设备跟踪器** - 通过查看已连接的设备进行在场检测。
- **二进制传感器** - 连接状态。
- **Image** - 访客 Wi-Fi 的二维码。
- **Button** - 重启、重新连接、固件更新。
- **传感器** - 外部 IP 地址、运行时间、CPU 温度、网络监控器和链路传感器。
- **Switch** - 呼叫转移、端口转发、家长控制和 Wi-Fi 网络。
- **更新** - 设备的固件状态。

## 数据更新

此集成每 30 秒从 FRITZ!Box 路由器获取一次数据。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 附加信息

:::note
从 FRITZ!Box 已知设备列表中移除的网络设备也会从 Home Assistant 中移除，包括其[设备跟踪器](#device-tracker)和[家长控制开关](#parental-control-switches)实体。在家庭网络中，只有当您在 FRITZ!Box 中手动移除设备时才会发生这种情况。在访客网络中，FRITZ!Box 会在设备断开连接时立即将其移除。要保留访客设备，请在 FRITZ!Box 中的 **Home Network** > **Network** > **Network Connections** 下对其进行自定义，例如为其指定一个自定义名称。
:::

### 家长控制开关

家长控制 switches 开关可用于启用和禁用单个设备的互联网访问。您还可以在 FRITZ!Box 的界面中，在 **Internet** > **Filters** > **Parental Controls** > **Device Block** 下查看各设备当前的阻止状态。

### 设备跟踪器

**注意**：如果您不想自动跟踪新检测到的设备，请禁用 集成 集成系统选项 `Enable new added entities`。

### 链路传感器

对于每个已连接的设备，该集成可以创建显示设备如何连接到您的网络的 传感器 传感器：

- **Signal strength**：设备连接到的 FRITZ!Box 或 mesh 中继器所接收到的 Wi-Fi 信号强度（单位为 dBm）。仅适用于 Wi-Fi 设备。
- **Download link rate** 和 **Upload link rate**：设备与 FRITZ!Box 之间的当前链路速度，默认单位为 Mbit/s。仅适用于 Wi-Fi 设备。
- **Max download link rate** 和 **Max upload link rate**：连接所支持的最高链路速度，默认单位为 Mbit/s。适用于 Wi-Fi 和 LAN 设备。

这些是诊断类传感器，[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。只有当您的 FRITZ!Box 提供 mesh 信息时才会创建它们。如果您的 FRITZ!Box 不支持 mesh，或者您使用[旧发现方法](#enable-old-discovery-method)，则不会创建这些传感器。当设备断开连接时，其链路传感器将显示为未知。

### 端口转发开关

出于安全原因，FRITZ! 实现了仅允许从规则所涉及的主机启用/禁用端口转发规则的功能。因此，此集成只会为以您的 Home Assistant 主机为目标地址的规则创建实体。

**注意 1**：在您的 FRITZ!Box 中的 **Internet** > **Permit Access** 下，为运行 HA 的设备启用 `Permit independent port sharing for this device` 设置。

**注意 2**：仅当您拥有独立的 IPv4 地址时才有效（_DS-Lite 下无法使用_）

### WiFi 开关

会为 FRITZ!Box 提供服务的每个 SSID 创建 WiFi switches 开关。借助这些开关，可以启用和停用每个单独的 SSID。

**注意 1**：在 mesh 设置中，WiFi 设置会被每个 mesh 中继器采用（_**Home Network > Mesh > Mesh Settings > Automatically Adopting Settings from the Mesh**_）

**注意 2**：对于 mesh 中继器，这些开关默认处于禁用状态，但可以启用。当您的 mesh 基于 mesh 主设备与 mesh 中继器之间的 WiFi 连接时，也不会为 mesh 中继器创建 WiFi 开关。

## 自动化和脚本示例

## 使用场景

您可以将 FRITZ!Box Tools 集成用于各种智能家居场景，例如：

- _夜间自动重新连接互联网_：安排 FRITZ!Box 的重新连接或重启，以刷新您的外部 IP 地址或解决连接问题。
- _启用访客 Wi-Fi 时将 Wi-Fi 凭据发送到您的手机_：在开启访客网络时，自动发送包含访客 Wi-Fi 密码的通知。
- _控制孩子设备的互联网访问_：使用家长控制开关在设定的时间启用或禁用特定设备的互联网访问。
- _监控谁在家_：基于已连接的设备跟踪在场情况，并在人们到达或离开时触发自动化。
- _监控网络健康状况_：在 FRITZ!Box 离线时收到警报，或监控网络统计信息和设备状态。
- _自动化端口转发_：根据远程访问或安全需要，启用或禁用 Home Assistant 主机的端口转发规则。

以下是一些帮助您入门的自动化和脚本示例：

### 脚本：重新连接 / 获取新 IP

以下 脚本 脚本可用于轻松向您的界面添加一个重新连接按钮。如果您想重启 FRITZ!Box，可以改用 `fritz.reboot`。

```yaml
fritz_box_reconnect:
  alias: "Reconnect FRITZ!Box"
  sequence:
    - action: button.press
      target:
        entity_id: button.fritzbox_7530_reconnect

```

### 自动化：每晚重新连接 / 获取新 IP

```yaml
automation:
- alias: "Reconnect FRITZ!Box"
  triggers:
    - trigger: time
      at: "05:00:00"
  actions:
    - action: button.press
      target:
        entity_id: button.fritzbox_7530_reconnect

```

### 自动化：创建访客 Wi-Fi 时向手机发送包含 Wi-Fi 凭据的通知

```yaml
automation:
  - alias: "Guests Wi-Fi Turned On -> Send Password To Phone"
    triggers:
      - trigger: state
        entity_id: switch.fritzbox_7530_wifi_myssid
        to: "on"
    actions:
      - action: notify.notify
        data:
          title: "Guest Wi-Fi is enabled"
          message: "Password: ..."

```

## 故障排除

无论如何，在报告问题时，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#enabling-debug-logging)，重启集成，一旦问题再次出现，立即停止调试日志记录（_调试日志文件将自动开始下载_）。此外，_如果仍然可能_，请同时下载[诊断数据](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)。如果您已收集了调试日志和诊断数据，请在问题报告中一并提供。

### FRITZ!Repeater 的身份验证失败

某些搭载较新 FRITZ!OS 版本的 FRITZ!Repeater 型号使用其自己的用户进行应用访问。如果在中继器固件更新后 Home Assistant 报告身份验证错误，请登录中继器的网页界面，并前往 **System** > **FRITZ!Box Users** > **Users**。

在中继器上为 Home Assistant 创建一个专用用户，或在集成中使用现有的本地中继器用户（_详情请参见上文[凭据](#credentials)部分_）。在 mesh 设置中，不要假定主 FRITZ!Box 上的用户在中继器上也可用。

### 设备在场检测未按预期工作

检查是否属于以下情况之一：

- 您看到某个设备仍显示为在场，即使它已离线或断开连接的时间超过了配置的 [consider home](#consider-home) 秒数。
- 您使用了除 Fritz!Repeater 或其他 FRITZ! 组件之外的其他网络设备（如网络交换机或 Wi-Fi 接入点），但未在家庭网络中配置为 [mesh](https://en.fritz.com/service/knowledge-base/dok/FRITZ-Box-7590/3329_Mesh-with-FRITZ/)。

如果上述情况之一适用于您的设置，请尝试在[集成选项](#integration-options)中[启用旧发现方法](#enable-old-discovery-method)。这可能会解决该问题。

## 移除集成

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

如果您不再使用单独创建的 FRITZ!Box 用户，请在 FRITZ!Box 中的 **System** > **FRITZ!Box Users** > **Users** 下将其移除。
