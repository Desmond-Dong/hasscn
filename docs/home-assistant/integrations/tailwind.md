---
title: Tailwind
ha_release: 2024.1
ha_domain: tailwind
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
  - title: 调试日志和诊断
ha_integration_type: device
ha_category:
  - Blinds & curtains
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@frenck'
ha_platforms:
  - binary_sensor
  - button
  - cover
  - diagnostics
  - number
description: 有关如何将 Tailwind 车库门控制器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tailwind

**Tailwind** 集成可让您完全在本地控制 [Tailwind](https://gotailwind.com/) 车库门控制器，无需依赖云服务。

此集成的用例包括：

- 从 Home Assistant 用户界面或自动化中打开和关闭车库门。
- 监控车库门当前是打开还是关闭。
- 基于在场检测自动化控制车库门，例如在您到家时打开车库门。
- 调节 Tailwind 设备上状态 LED 的亮度。

## 支持的设备

支持以下 Tailwind 设备：

- [Tailwind iQ3](https://gotailwind.com/products/iq3-smart-garage-controller)

## 前提条件

在设置此集成之前，请确保您的 Tailwind 设备已完成设置、已连接到您的网络，并已在 Tailwind 应用中完成配置。

在设置过程中，您将需要以下信息：

- **Tailwind 设备的 IP 地址。** 在 Tailwind 应用中，选择您设备上的齿轮图标。IP 地址显示在 **Device Info**（设备信息）部分。
- **本地控制密钥令牌。** 前往 [Tailwind web portal](https://web.gotailwind.com/client/integration/local-control-key)，使用您的 Tailwind 账户登录，然后选择 **Local Control Key**（本地控制密钥）选项卡。显示的 6 位数字就是您的本地控制密钥令牌。

## 配置

要将 Tailwind device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tailwind)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tailwind) 按钮。

- 搜索 **Tailwind** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：Tailwind 设备的主机名或 IP 地址。
- **`Local control key token`**：来自 [Tailwind web portal](https://web.gotailwind.com/client/integration/local-control-key) 的 6 位本地控制密钥令牌。

要在设置后更改主机或本地控制密钥令牌，请前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Tailwind** 集成，然后选择 **重新配置**。

## 支持的功能

### 卷帘（cover）

此集成为连接到 Tailwind 控制器的每个车库门创建一个卷帘实体（entity）。您可以打开和关闭门，并查看其当前状态（打开或关闭）。

### 二进制传感器

- **运行问题**
  - **描述**：指示门是否存在运行问题（被锁定）。
  - **实体类别**：诊断

### 按钮

- **识别**
  - **描述**：闪烁 Tailwind 设备上的状态 LED，以便您识别该设备。
  - **实体类别**：配置

### 数字

- **状态 LED 亮度**
  - **描述**：控制 Tailwind 设备上状态 LED 的亮度（0 到 100%）。
  - **实体类别**：配置

## 示例

### 车库门未关时发送通知

当车库门打开超过 10 分钟时，发送移动设备通知：

```yaml
alias: "Notify when garage door left open"
triggers:
  - trigger: state
    entity_id: cover.garage_door
    to: "open"
    for:
      minutes: 10
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Garage door"
      message: "The garage door has been open for 10 minutes."
```

### 就寝时关闭未关的车库门

当您激活就寝场景（scene）时自动关闭车库门，但仅在其当前处于打开状态时：

```yaml
alias: "Close garage door at bedtime"
triggers:
  - trigger: state
    entity_id: scene.bedtime
conditions:
  - condition: state
    entity_id: cover.garage_door
    state: "open"
actions:
  - action: cover.close_cover
    target:
      entity_id: cover.garage_door
```

### 所有人离家时关闭车库门

当家中无人时自动关闭车库门：

```yaml
alias: "Close garage door when leaving home"
triggers:
  - trigger: state
    entity_id: zone.home
    to: "0"
conditions:
  - condition: state
    entity_id: cover.garage_door
    state: "open"
actions:
  - action: cover.close_cover
    target:
      entity_id: cover.garage_door
```

## 数据更新

此集成每 5 秒通过本地网络轮询一次 Tailwind 设备，以获取更新的门和设备状态。

## 已知限制

- 此集成通过本地网络与 Tailwind 设备通信。如果设备无法访问，实体将变为不可用。
- Tailwind 设备需要最低固件版本。如果您的固件过旧，集成将无法设置。请使用 Tailwind 应用将设备更新到最新固件。

## 故障排除

### 设置期间无法连接

如果您在设置期间看到“无法连接”错误，请验证：

1. Tailwind 设备已通电并连接到您的网络。
2. 您输入的 IP 地址正确。您可以在 Tailwind 应用中设备齿轮图标下的 **Device Info**（设备信息）部分找到它。
3. Home Assistant 可以在本地网络上访问该设备。

### 身份验证无效

如果您看到“身份验证无效”错误，您的本地控制密钥令牌可能已更改。请前往 [Tailwind web portal](https://web.gotailwind.com/client/integration/local-control-key) 验证当前令牌。您可以在 Home Assistant 中通过在集成卡片上选择 **重新配置** 来更新它。

### 不支持的固件

如果您看到“不支持的固件”消息，请使用 Tailwind 应用将您的 Tailwind 设备更新到最新固件版本，然后再次尝试设置集成。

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
