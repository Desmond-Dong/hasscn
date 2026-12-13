---
title: Nature Remo
ha_release: 2026.11
ha_categories:
  - buttons_remotes
  - energy.meters_monitoring
  - sensors.temperature_humidity
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_domain: nature_remo
ha_platforms:
  - sensor
ha_codeowners:
  - '@tnj'
ha_integration_type: hub
ha_quality_scale: bronze
ha_category:
  - Buttons & remotes
  - Meters & monitoring
  - Temperature & humidity
description: 将 Nature Remo 智能遥控器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Nature Remo

**Nature Remo** 集成 通过 [Nature Remo Cloud API](https://developer.nature.global/) 将 [Nature](https://nature.global/) 生产的智能遥控器连接到 Home Assistant。Remo 系列是内置环境传感器的红外遥控集线器，常用于控制空调、电视和灯光。Remo E 系列是另一条产品线：它没有红外硬件，而是一个 ECHONET Lite 控制器，可读取并控制 ECHONET Lite 设备，最常见的是住宅智能电表。

您可以使用此集成来追踪每个装有 Remo 的房间的温度和湿度而无需额外硬件，通过 Remo E 将从电网输入和输出到电网的电能数据接入能源仪表盘，并根据最后一次检测到移动的时间戳发现某个房间已长时间无人。

## 支持的设备

该集成与 Nature 云端通信，因此在 Nature Home 应用中注册的每一台 Remo 都会被自动发现，包括同一账户下多个住宅中的设备。已验证支持的设备有：

- Nature Remo 3
- Nature Remo mini
- Nature Remo（第一代）
- Nature Remo Lapis
- Nature Remo E lite（ECHONET Lite 控制器）

其他型号，例如红外集线器 Nature Remo 2 和 Remo nano 以及 Nature Remo E 控制器，使用相同的云端 API，预计也能正常工作。请注意，Remo nano 没有内置传感器，因此不提供任何传感器实体。

## 前提条件

1. 先在 **Nature Home** 应用中设置好您的 Remo 设备；该集成只能看到 Nature 云端所知的信息。
2. 使用您的 Nature 账户登录 [home.nature.global](https://home.nature.global/) 并生成一个**访问令牌（access token）**。请将其妥善保存；该令牌只显示一次。

## 配置

要将 Nature Remo hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nature_remo)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nature_remo) 按钮。

- 搜索 **Nature Remo** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Access token`**：在 [home.nature.global](https://home.nature.global/) 生成的个人访问令牌。一个令牌即可访问该账户下的所有住宅和设备。

## 传感器

Remo 集线器提供其内置传感器（可用性因型号而异）：

- **温度**
- **湿度**
- **照度**：设备报告的原始亮度数值；Nature 未提供其物理单位的说明。
- **最后移动时间**：最近一次检测到移动的时间戳。

Remo E 和 Remo E lite 提供其智能电表读数，可直接用于[能源仪表盘](/home-assistant/docs/energy/)：

- **功率**：电表测量的瞬时功率。
- **输入电能**：从电网获取的累计电能。
- **输出电能**：回馈到电网的累计电能，例如来自太阳能电池板。仅当电表报告该数据时才会创建。

## 自动化示例

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：房间变热时发出警告

当客厅温度持续 10 分钟高于 28 °C 时，此自动化会发送通知。

- **触发器**：数值状态
  - **实体**：Living Remo Temperature（`sensor.living_remo_temperature`）
  - **高于**：`28`
  - **持续时间**：10 分钟
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`Living room is at {{ states('sensor.living_remo_temperature') }} °C.`

<details>
<summary>房间过热警告的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Warn when the living room gets hot"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.living_remo_temperature
      above: 28
      for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >-
          Living room is at
          {{ states('sensor.living_remo_temperature') }} °C.
```

</details>

</details>

## 数据更新

该集成每 60 秒轮询一次 Nature 云端（每个周期两次 API 请求）。Nature API 允许**每个账户**每 5 分钟 30 次请求，该额度由使用同一账户的所有 API 客户端共享，因此每个账户只需配置一次该集成。如果账户仍然达到速率限制，该集成会暂停轮询，并在 API 报告的重置时间过后重试。

## 已知限制

### 轮询延迟

Nature 云端没有推送通道，因此所有数据都通过轮询获取；状态变化可能需要长达一分钟才会显示。

### 移动检测

移动仅以最后一次检测的时间戳形式报告。使用此 API 无法实现实时的移动二进制传感器。

### 离线检测

运行旧版固件的集线器不报告在线/离线标志；拔掉电源的集线器只能通过读数停止更新来察觉。

## 故障排除

<details>
<summary>访问 token 无效或已撤销导致条目失败</summary>

Home Assistant 无法通过 Nature 云端的身份验证，因为访问令牌已被撤销，或属于一个已不存在的账户。请在 [home.nature.global](https://home.nature.global/) 生成新令牌，删除 Nature Remo 条目，然后使用新令牌重新设置该集成。

</details>

<details>
<summary>关于速率限制的日志消息</summary>

每 5 分钟 30 次请求的额度由使用您的 Nature 账户的所有内容共享。如果您看到速率限制错误，请检查是否有第二个 Home Assistant 实例、脚本或其他集成在轮询同一账户，并移除重复项。

</details>

<details>
<summary>某设备未显示任何 sensor 实体</summary>

并非每个 Remo 型号都有所有传感器：Remo nano 一个传感器都没有，只有 Remo E 系列提供智能电表读数，而湿度需要带有湿度传感器的型号。设备从未报告过的读数不会创建实体。

</details>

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

移除集成后，如果访问令牌不再使用，您可以在 [home.nature.global](https://home.nature.global/) 撤销它。
