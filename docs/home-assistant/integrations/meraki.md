---
title: Meraki
ha_release: 0.60
ha_domain: meraki
related:
  - url: https://dashboard.meraki.com/
  - title: Meraki Dashboard
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: hub
ha_category:
  - Network presence
  - Routers & network
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_config_flow: true
ha_codeowners:
  - '@felixblang'
ha_platforms:
  - device_tracker
description: 关于如何在 Home Assistant 中使用 Cisco Meraki 网络进行在场检测的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Meraki** 集成 通过 [Meraki Dashboard API](https://developer.cisco.com/meraki/api-v1/) 将 Home Assistant 连接到 [Cisco Meraki](https://meraki.cisco.com/) 网络。它会跟踪您网络中的客户端（例如 Wi-Fi 上的手机和笔记本电脑，或 Meraki 交换机上的计算机）是否已连接。

通过 Meraki CMX 位置服务进行在场检测的旧方式通过 YAML 设置；请参阅[使用 CMX 位置服务进行在场检测](#presence-detection-with-the-cmx-location-service)。

## 使用场景

- 知道谁在家：连接到您 Wi-Fi 的手机会将其主人标记为在家。
- 注意有线设备（例如 NAS）何时从网络中掉线。

## 前提条件

该集成需要一个有权访问您组织的 Meraki Dashboard API 密钥。在 Meraki Dashboard 中，为组织启用 API 访问并创建 API 密钥，如 Meraki 的[授权指南](https://developer.cisco.com/meraki/api-v1/authorization/)所述。具有只读权限的管理员密钥即可。

## 配置

要将 Meraki hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meraki)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meraki) 按钮。

- 搜索 **Meraki** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：您的 Meraki Dashboard API 密钥。
- **`Organization`**：要添加的 Meraki 组织。仅当 API 密钥有权访问多个组织时才会显示此步骤。要添加多个组织，请为每个组织再次添加该集成。

## 支持的功能

### 设备跟踪器

- **客户端**：为过去一小时内组织的网络中出现的每个 Wi-Fi 或有线客户端提供一个跟踪器。当 Meraki 报告该客户端在线时，它显示为在家，并显示该客户端的 IP 地址、MAC 地址和主机名。

每个客户端都有自己的设备，以客户端命名并通过其 MAC 地址标识。与其他基于网络的跟踪器一样，新跟踪器默认处于禁用状态，直到您为想要跟踪的客户端启用它们。

## 自动化示例

### 当所有人都离开时关灯

<details>
<summary>YAML 配置示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the lights when the phones leave"
  triggers:
    - trigger: state
      entity_id:
        - device_tracker.pixel_9
        - device_tracker.iphone
      to: not_home
      for: "00:10:00"
  conditions:
    - condition: state
      entity_id:
        - device_tracker.pixel_9
        - device_tracker.iphone
      state: not_home
  actions:
    - action: light.turn_off
      target:
        area_id: living_room
```

</details>

</details>

## 数据更新

该集成每分钟轮询一次 Meraki Dashboard API：一次请求获取组织的网络，另外为每个网络的客户端各发送一次请求。网络数量不多时，这完全在 Meraki 每秒每组织 10 次请求的速率限制之内。

连接的客户端会在大约一分钟内显示为在家。Meraki 只在客户端约五分钟没有流量后才将其标记为离线，因此离开或关闭 Wi-Fi 的手机会在大约五到六分钟后显示为离开。对于响应有人离开的自动化，请记住这一点。

## 已知限制

- 每个组织都作为单独的条目添加。同一个 API 密钥可用于多个组织。
- Dashboard API 不提供客户端的位置，因此与 CMX 在场检测不同，这些跟踪器不会在地图上显示设备。它们只告知设备是否在家。
- 蓝牙设备尚未被跟踪。CMX 在场检测仍然支持它们。

## 故障排除

### API 密钥不被接受

- 确保已在 Meraki Dashboard 中为组织启用 API 访问。
- 确保 API 密钥属于您要添加的组织的管理员。

### 集成在之前正常工作后设置失败

API 密钥已被撤销，或其管理员失去了对该组织的访问权限。在 Meraki Dashboard 中为有权访问该组织的管理员创建新的 API 密钥，或先恢复该管理员的访问权限。然后移除该集成，并使用新密钥重新添加。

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

下文描述的 CMX 在场检测通过 YAML 设置，通过从您的 `configuration.yaml` 文件中移除其配置来移除。

## 使用 CMX 位置服务进行在场检测

:::important
使用 CMX 位置服务进行在场检测已被弃用，并将在 Home Assistant 2027.5 中停止工作。要切换到在 UI 中设置的集成：

1. 从 `configuration.yaml` 文件的 `device_tracker` 部分中移除 `meraki` 平台，并从您的 `known_devices.yaml` 文件中移除它跟踪的设备。
2. 重启 Home Assistant。
3. 使用 Meraki Dashboard API 密钥在 UI 中添加 Meraki 集成，如上所述。
4. 启用您想要跟踪的设备的跟踪器，因为它们默认处于禁用状态，并更新使用旧跟踪器的自动化和脚本。

该集成跟踪 Wi-Fi 和有线客户端是否已连接，但不提供它们在地图上的位置。蓝牙设备尚未被跟踪。
:::

将您的 Meraki AP 用作设备跟踪器。请注意，Meraki 会看到所有设备，而不仅仅是连接到网络的设备。这要求 Home Assistant 可以从互联网访问，因为 Meraki 会将数据发送给它。

### 前提条件

1. 转到 Network-wide/General 页面，找到 Location and scanning 部分。
2. 确保分析和 Scanning API 均已启用。
3. 记下 Validator 字符串，它将用于 `device_tracker` 配置。
4. 点击 **Add a Post URL**：
   1. 将 Post URL 设置为 `https://YOUR_HOSTNAME/api/meraki`
   2. 将 Secret 设置为随机生成的字符串，并记下它以用于 `device_tracker` 配置。
   3. 确保 API Version 设置为 `2.0`。
   4. 点击页面右下角的 **Save**。

### 配置

配置好对 Meraki CMX API 的访问后，将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: meraki
    secret: your_secret
    validator: meraki_validator
```

```yaml
secret:
    description: 在 Meraki 中添加的密钥代码。
    required: true
    type: string
  validator:
    description: 来自 Meraki 的验证字符串。
    required: true
    type: string
```
