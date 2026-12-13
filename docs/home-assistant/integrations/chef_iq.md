---
title: Chef iQ
ha_release: 2026.7
ha_domain: chef_iq
ha_integration_type: device
ha_category:
  - Cooking
ha_iot_class: Local Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@Invader444'
ha_platforms:
  - diagnostics
  - sensor
description: 有关如何将 Chef iQ 无线探针与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Chef iQ

**Chef iQ** 集成 可让你直接通过低功耗蓝牙读取 Chef iQ 无线烹饪探针的温度。无需云账户、基站或集线器：探针会广播其读数，Home Assistant 则被动监听。

## 支持的设备

支持以下 Chef iQ 无线探针：

- Chef iQ Smart Wireless Meat Thermometer (CQ60)

**iQ Sense** 基站使用相同的蓝牙标识符进行广播，但它是 Wi-Fi 设备，而不是被动探针，因此本集成不支持它。

## 先决条件

此集成需要可用的 [Bluetooth](/home-assistant/integrations/bluetooth/) 设置，可以是本地蓝牙适配器或 [ESPHome Bluetooth proxy](/home-assistant/integrations/esphome/)。探针由电池供电，并且仅在唤醒时广播，因此在添加它之前，请确保它处于唤醒状态（例如，将其从充电底座上取下）。

## 配置

要将 Chef iQ device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=chef_iq)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=chef_iq) 按钮。

- 搜索 **Chef iQ** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

**Chef iQ** 集成 提供以下 实体。

### 传感器

探针提供以下传感器：

- **食物温度**：探针尖端的食物（内部）温度。
- **环境温度**：环境（烹饪环境）温度。
- **探针尖端 1 至 4 温度**：沿探针杆测量的温度（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）。
- **电池**：探针电池百分比。
- **SoC 温度**：探针片上系统（SoC）的温度，即其内部电子元件的温度（诊断，默认禁用）。
- **信号强度**：蓝牙信号强度（诊断，默认禁用）。

## 使用场景

- 在家中任何地方跟踪长时间烹饪：将食物温度和环境温度放到仪表盘上，让 Home Assistant 在烤肉达到目标温度时通知你，而不必走回烤架旁或让手机一直亮着。
- 及时发现将要熄灭的火或温度失控的烟熏炉：当环境温度偏离你期望的范围时收到通知，即使你离探针很远。
- 记录你的烹饪过程：温度历史记录会显示食物和烹饪环境的变化情况，有助于重现一次成功的烹饪或修正一次失败的烹饪。
- 知道何时充电：当探针电池电量低时收到提醒，以便为下一次烹饪做好准备。

## 示例

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

下面的实体 ID 属于名为 `CQ60 079A` 的探针；请将它们替换为你探针的实体 ID。阈值以 °C 为单位。如果你的 Home Assistant 使用 °F，传感器也会以 °F 报告，因此烤肉使用 145，烟熏炉范围使用 212 到 275。通知通过 `notify.mobile_app_<device>` 动作发送到运行 [Home Assistant Companion app](/home-assistant/integrations/mobile_app/) 的手机；请将 `notify.mobile_app_phone` 替换为你手机对应的动作。如果你的目标改为 notify 实体，请使用 `notify.send_message` 动作并将该实体作为目标，因为仅使用该动作不会选择目标。

### 自动化：食物完成时通知

在烤架旁等待并不有趣。当食物核心温度达到目标时发送通知，本示例中烤肉的目标温度为 63 °C。

- **触发器**：数值状态
  - **实体**：食物温度（`sensor.cq60_079a_food_temperature`）
  - **高于**：`63`
- **动作**：通知：通过 mobile_app_phone 发送通知（`notify.mobile_app_phone`）
  - **消息**：`Roast is at {% raw %}{{ states('sensor.cq60_079a_food_temperature') }}{% endraw %}°. Time to take it out.`

<details>
<summary>食物做好时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Roast is done"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.cq60_079a_food_temperature
      above: 63
  actions:
    - action: notify.mobile_app_phone
      data:
        message: >
          Roast is at {{ states('sensor.cq60_079a_food_temperature') }}°.
          Time to take it out.
```

</details>

</details>

### 自动化：烟熏炉温度超出范围时警告

火势减弱或失控会毁掉一次长时间烹饪。当环境温度持续五分钟低于或高于你的烟熏范围时发送通知。

- **触发器**：数值状态
  - **实体**：环境温度（`sensor.cq60_079a_ambient_temperature`）
  - **低于**：`100`
  - **持续**：5 分钟
- **触发器**：数值状态
  - **实体**：环境温度（`sensor.cq60_079a_ambient_temperature`）
  - **高于**：`135`
  - **持续**：5 分钟
- **动作**：通知：通过 mobile_app_phone 发送通知（`notify.mobile_app_phone`）
  - **消息**：`The smoker is out of range. Check the fire.`

<details>
<summary>熏烤炉温度偏离范围时警告的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Smoker temperature out of range"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.cq60_079a_ambient_temperature
      below: 100
      for: "00:05:00"
    - trigger: numeric_state
      entity_id: sensor.cq60_079a_ambient_temperature
      above: 135
      for: "00:05:00"
  actions:
    - action: notify.mobile_app_phone
      data:
        message: "The smoker is out of range. Check the fire."
```

</details>

</details>

### 自动化：提醒你给探针充电

烹饪当天探针没电很烦人。当电池电量低于 20% 时发送通知。

- **触发器**：数值状态
  - **实体**：电池（`sensor.cq60_079a_battery`）
  - **低于**：`20`
- **动作**：通知：通过 mobile_app_phone 发送通知（`notify.mobile_app_phone`）
  - **消息**：`The meat probe battery is below 20%. Put it back on its dock.`

<details>
<summary>提醒给探针充电的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Charge the meat probe"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.cq60_079a_battery
      below: 20
  actions:
    - action: notify.mobile_app_phone
      data:
        message: >
          The meat probe battery is below 20%. Put it back on its dock.
```

</details>

</details>

## 数据更新

此集成是被动的：它从不轮询或连接到探针。每当 Home Assistant 收到探针的蓝牙广播时，实体就会更新；探针在唤醒时进行广播。电池电量和 <abbr title="system-on-chip">SoC</abbr> 温度在与烹饪温度（食物、环境和探针尖端）不同的广播中发送，因此它们在设置后可能会晚几秒出现。当探针停止广播时，例如一旦它被放回底座并进入睡眠状态，在再次检测到它之前不会收到新的读数。

## 已知限制

此集成是被动的且只读的。它会报告探针广播的读数，但无法开始烹饪、设置目标温度或更改探针设置。这些功能需要 Chef iQ 应用。

## 故障排除

### 未发现探针

如果未发现设备，请尝试以下操作：

1. 确保探针处于唤醒状态并正在广播（将其从底座上取下）。
2. 确保你的蓝牙适配器或代理在探针的范围内。
3. 确保已设置 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成并且其正常工作。

### 传感器不可用

探针仅在唤醒时广播。一旦它停止广播几分钟，例如因为它回到底座上，其传感器就会变为不可用。它们会在探针下一次广播时自行恢复，因此请唤醒探针或将其带回蓝牙适配器或代理的范围内。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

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
