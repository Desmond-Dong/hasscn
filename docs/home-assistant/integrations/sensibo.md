---
title: Sensibo
ha_release: 0.44
ha_domain: sensibo
ha_integration_type: hub
ha_category:
  - Heat pumps & air conditioning
  - Air purifiers & humidifiers
  - Air quality
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@andrey-git'
  - '@gjohansson-ST'
ha_platforms:
  - binary_sensor
  - button
  - climate
  - diagnostics
  - number
  - select
  - sensor
  - switch
  - update
description: 将 Sensibo 空调控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Sensibo** 集成 将 [Sensibo](https://sensibo.com) 设备集成到 Home Assistant 中。

## 前提条件

请点击[这里](https://home.sensibo.com/me/api)注册以获取 API 密钥。

:::tip
如果您使用专用用户（而非您的主用户）创建 API 密钥，
那么在 Sensibo 应用日志中，您将能够区分在应用中执行的操作
和由 Home Assistant 执行的操作。
:::

## 支持的设备

**Sensibo** 集成 支持以下设备和配件。

- **Sensibo Sky**：智能空调控制设备。
- **Sensibo Air**：智能空调控制设备。
- **Sensibo Air Pro**：带空气质量监测的智能空调控制设备。
- **Sensibo Pure**：智能空气净化器。
- **Sensibo Elements**：智能空气质量监测。
- **Sensibo Room Sensor**：运动传感器和温度读数（需要与 Air 设备连接）。

## 配置

要将 Sensibo hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sensibo)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sensibo) 按钮。

- 搜索 **Sensibo** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：之前创建的 API 密钥。

## 支持的功能

:::note
某些实体（entity）默认处于禁用状态，因此您需要[启用它们](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)才能使用。

根据设备支持情况，某些实体可能不可用，因为设备不支持它们。
:::

### Sensibo Sky、Air、Air Pro、Pure、Elements 和 Room sensor

#### 数字（Number）

- **Temperature calibration**：校准设备的温度读数。
- **Humidity calibration**：校准设备的湿度读数。

#### 更新（Update）

- **Firmware**：固件更新可用。

### Sensibo Sky、Air、Air Pro、Pure 和 Elements

#### 二进制传感器（Binary sensor）

- **Filter clean required**：空调的滤网是否需要清洁。

#### 按钮（Button）

- **Reset filter**：清洁后重置滤网计时器。

#### 气候（Climate）

- **[设备名称]**：设备的主要气候实体，用于控制 <abbr title="Heating, ventilation, and air conditioning">HVAC</abbr>（供暖、通风与空调）模式。

#### 选择（Select）

- **Light**：打开/关闭设备灯光或调节亮度。

#### 传感器（Sensor）

- **Filter last reset**：滤网清洁的上次重置时间。

### Sensibo Sky、Air 和 Air Pro

#### 传感器（Sensor）

- **Feels like**：体感温度。
- **Timer end time**：计时器结束时间。
- **Climate React type**：Climate React 类型：温度、体感温度或湿度。
- **Climate React low temperature threshold**：Climate React 的低温阈值设置。
- **Climate React high temperature threshold**：Climate React 的高温阈值设置。

#### 开关（Switch）

- **Timer**：计时器开/关。启用计时器会将其设置为 10 分钟。
- **Climate React**：启用/禁用 Climate React。

### Sensibo Air、Air Pro 和 Elements

#### 传感器（Sensor）

- **TVOC**：设备的 TVOC 读数。
- **Co2**：设备的 Co2 读数。

### Sensibo Elements

#### 传感器（Sensor）

- **PM2.5**：设备的 PM2.5 读数。
- **Ethanol**：设备的乙醇读数。
- **Air quality**：基于设备读数的空气质量。

### Sensibo Pure

#### 二进制传感器（Binary sensor）

- **Pure Boost linked with AC**：Pure Boost 是否与空调设备关联。
- **Pure Boost linked with presence**：Pure Boost 是否与人员在场检测关联。
- **Pure Boost linked with indoor air quality**：Pure Boost 是否与室内空气质量关联。
- **Pure Boost linked with outdoor air quality**：Pure Boost 是否与室外空气质量关联。

#### 传感器（Sensor）

- **Pure AQI**：以“良好”、“中等”和“较差”表示的 PM2.5 水平。
- **Pure Boost Sensitivity**：Pure Boost 的灵敏度。

#### 开关（Switch）

- **Pure Boost**：启用/禁用 Pure Boost。

### Sensibo Room sensor

#### 二进制传感器（Binary sensor）

- **Motion**：是否有运动
- **Connectivity**：运动传感器是否存活并已连接
- **Main sensor**：已连接的运动传感器是否为所连接 Air 设备的主传感器。
- **Room occupied**：所连接 Air 设备所在房间内是否有人。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

### 打开或关闭 HVAC 设备的模板开关

一个简单的开关，其模式为 `heat` 或 `off`。

```yaml
# Example configuration.yaml entry
template:
  - switch:
      - name: "AC"
        unique_id: ac_heat_switch
        state: "{{ is_state('climate.ac', 'heat') }}"
        turn_on:
          - action: climate.set_hvac_mode
            target:
              entity_id: climate.ac
            data:
              hvac_mode: "heat"
        turn_off:
          - action: climate.set_hvac_mode
            target:
              entity_id: climate.ac
            data:
              hvac_mode: "off"
```

### 当我到家时启动 30 分钟的计时器

```yaml
automation:
  alias: "Example timer"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.me
      options:
        zone: zone.home
  actions:
    - action: sensibo.enable_timer
      data:
        minutes: 30
      target:
        entity_id: climate.hvac_device
```

### 在下午 6 点设置 HVAC 设备的完整状态

```yaml
automation:
  alias: "Example full state"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: sensibo.full_state
      data:
        mode: "heat"
        target_temperature: 23
        fan_mode: "medium"
        swing_mode: "fixedMiddleTop"
        horizontal_swing_mode: "fixedCenter"
        light: "off"
      target:
        entity_id: climate.hvac_device
```

## 数据获取与限制

数据每分钟从 **Sensibo** API 轮询一次，适用于所有设备。

如果由于连接中断或 API 故障而无法进行 轮询，它将重试几次后才会失败。
如果用户已解决连接问题，可以使用 [`homeassistant.update_entity`](/home-assistant/integrations/homeassistant/#action-update-entity) 动作稍后手动重试。

## 故障排除

此服务依赖于互联网连接以及 **Sensibo** API 的可用性。在提交问题之前，您可以尝试以下操作：

- 检查您的 Home Assistant 实例是否可以访问互联网。
- 通过访问 [Sensibo API 页面](https://home.sensibo.com/api/v1/users/me)检查 **Sensibo** API 是否可用。如果您之前登录过 Sensibo 网页，您将获得一个包含您账户信息的 JSON。如果未登录，API 将以 `login_required` 响应。
- 在 Home Assistant 实例上的终端中使用与之前在浏览器中打开的相同 URL 运行 `curl`。`curl https://home.sensibo.com/api/v1/users/me`

### 特定日志条目

**日志条目：** `Device [name of device] not correctly registered with remote on Sensibo cloud.`

首次设置设备时，需要在 **Sensibo** 应用中为该设备定义一个 `remote`（遥控器），可以是自动的也可以是手动的。
该设备会出现在 Home Assistant 中，但由于无法选择任何 HVAC 模式，因此无法使用。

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
