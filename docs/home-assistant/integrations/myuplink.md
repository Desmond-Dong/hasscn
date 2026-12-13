---
title: myUplink
ha_release: 2024.2
ha_domain: myuplink
related:
  - url: https://myuplink.com/
  - title: myUplink 网页门户
ha_integration_type: hub
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@pajzo'
  - '@astrandb'
ha_platforms:
  - binary_sensor
  - diagnostics
  - number
  - select
  - sensor
  - switch
  - update
description: 在 Home Assistant 中设置 myUplink 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# myUplink

**myUplink** 集成 集成可让您通过[官方云 API](https://dev.myuplink.com) 获取支持 myUplink 的热泵设备的信息并进行控制。

该集成将连接到您的账户，并从 API 下载所有可用数据。下载的信息将用于在 Home Assistant 中创建设备和实体。实体数量从几个到数百个不等，具体取决于设备类型。该集成会尽最大努力将 API 中的数据点映射为传感器、开关、数字和选择实体。

:::note
您可能需要有效的 myUplink 订阅，才能使用开关、选择和数字实体控制您的设备。
:::

## 前提条件

1. 访问 [https://myuplink.com/register](https://myuplink.com/register) 并注册一个用户账户。
2. 前往 [**Applications**](https://dev.myuplink.com/apps)，注册一个新的 App：

- **Application Name**：Home Assistant（或任何对您有意义的名称）
- **Description**：简要描述您将如何使用此应用程序（例如，“用于控制热泵的 Home Assistant 集成”）
- **Callback URL**：`https://my.home-assistant.io/redirect/oauth`

<details>
<summary>我已手动禁用 My Home Assistant</summary>

如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，
您可以改用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

`<HOME_ASSISTANT_URL>` 必须与配置/身份验证过程中使用的地址相同。

内部示例：`http://192.168.0.2:8123/auth/external/callback`、`http://homeassistant.local:8123/auth/external/callback`。"

</details>

## 配置

要将 myUplink hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=myuplink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=myuplink) 按钮。

- 搜索 **myUplink** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

集成配置需要使用上面创建的 **Client ID** 和 **Client Secret**。详情请参阅[应用程序凭据](/home-assistant/integrations/application_credentials)。

## 支持的热泵系统

该集成支持所有可连接到 myUplink 云服务的热泵设备。请参阅 [Works with myUplink](https://myuplink.com/works-with)。
不过，在 Home Assistant 中的呈现方式取决于制造商实现该服务的方式和程度。

## 支持的功能

myUplink 账户中的每台设备（例如热泵或控制模块）都会成为 Home Assistant 中的一个设备，并以它的 myUplink 系统命名。您会得到哪些实体取决于设备型号以及制造商在 myUplink 中提供的内容，因此不同安装之间会有所差异。

myUplink 为设备报告的大多数数据点都会成为一个实体。实体的类型由数据点自身的描述决定。用于调度的数据点会被排除在外，集成已知在特定型号上无用的某些数据点也会被排除。

实体名称来自 myUplink，例如“Room temperature (BT50)”。

### 二进制传感器

- **Alarm**
  - **描述**：当系统存在活动报警时开启。
  - **备注**：每个 myUplink 系统有一个，位于其第一台设备上。
- **Connectivity**
  - **描述**：设备是否已连接到 myUplink。
  - **备注**：每台设备有一个。
- 只能为开或关、且您无法更改的数据点。

### 数字

- 具有最小值和最大值、且您可以更改的数据点。

### 选择

- 具有选项列表、且您可以更改的数据点。

### 传感器

- 其他所有具有数值的内容，例如温度、能耗和运行时间。
  - 在某些型号上，一些常见数据点（例如状态、优先级、压缩机状态和辅助加热）会以 myUplink 的文本形式显示其状态。对于这些数据点，会有一个以该数据点命名、末尾带有“raw”的额外传感器，保存原始数值。它默认处于禁用状态。
  - 能耗日志传感器默认处于禁用状态。

### 开关

- 只能为开或关、且您可以更改的数据点。

### 更新

- **Firmware**
  - **描述**：已安装的固件版本和最新的可用固件版本。
  - **备注**：固件通过 myUplink 更新，而不是从 Home Assistant 更新。
## 使用场景

常见的使用场景包括：

- **系统监控**：显示泵当前的运行状态（为房屋、泳池或热水加热）
- **智能通知**：当加热水箱中的水温过低时收到警报
- **自动化**：在假期模式下调整温度曲线偏移量
- **分析**：查看相关传感器的长期统计数据和图表

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

当热水储备不足时向智能手机发送通知的自动化。在此示例中，水箱中部的温度低于 42°C 时将触发通知。请注意，实际的实体名称因热泵型号而异。您需要根据自己的安装情况调整 yaml 代码。

```yaml
automation:
  - alias: "Notify on low hot water reserve"
    triggers:
      - trigger: numeric_state
        entity_id:
          - sensor.your_pump_hot_water_charging_bt6
        below: 42
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "Hot water reserve is getting low."
          title: "Water heater"
```

## 数据更新

该集成将每 60 秒轮询一次 API 以获取数据。此轮询间隔旨在在 myUplink API 的速率限制内工作，同时提供及时的更新。

## 已知限制

- 该集成会尽最大努力将 API 中的数据点映射到 Home Assistant 中的相关实体。但是，对于某些热泵型号，某些传感器可能不会出现，或者在其他情况下，可能会创建大量无关的实体。如果您认为映射可以改进，请在 GitHub 上创建一个 issue，并附上您安装中的诊断下载文件。
- 实体名称仅提供英文，Home Assistant 无法自动翻译。原因是这些名称由 API 定义，并且可能会因 API 或设备固件的更新而更改。不过，大多数实体名称都一目了然，例如“Room temperature (BT50)”。

## 故障排除

<details>
<summary>无法登录 myUplink API</summary>

请确保您正确输入了应用程序凭据。一个常见问题是输入的凭据字符串中包含了前导或尾随空格。您可能需要从 Home Assistant 中删除应用程序凭据并重新安装该集成，才能使一切正常。

</details>

## 移除集成

移除集成后，请前往 myUplink [开发者网站](https://dev.myuplink.com/apps)删除凭据，除非您以后还会使用它们。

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
