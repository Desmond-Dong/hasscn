---
title: Velbus
ha_release: 0.50
ha_domain: velbus
ha_integration_type: hub
ha_category:
  - Building automation
ha_iot_class: Local Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@Cereal2nd'
  - '@brefra'
ha_platforms:
  - binary_sensor
  - button
  - climate
  - cover
  - diagnostics
  - event
  - light
  - select
  - sensor
  - switch
description: 访问并控制您的 Velbus 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Velbus** 集成 集成用于控制 [Velbus](https://www.velbus.eu/?lang=en) 模块。它可以通过 Velbus USB 接口、Velbus TCP/IP 网关或 [Velbus Manager](https://github.com/velbus/velbus-manager) 进行连接。

要使用 Velbus 集成，您需要在总线上有 Velbus 模块，并拥有上述接口之一。Velbus Manager 本身通过 USB 或 TCP/IP 连接到总线，而 Home Assistant 则连接到 Velbus Manager。在 Home Assistant OS 上，您可以通过 [Velbus Manager 应用](https://github.com/cereal2nd/hassio-velbus-manager) 运行它。

## 配置

要将 Velbus hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=velbus)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=velbus) 按钮。

- 搜索 **Velbus** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 配置参数

在设置过程中，您需要选择 Home Assistant 如何连接到总线：

- USB
- 通过网络连接（Velbus TCP/IP 网关）
- 通过 Velbus Manager

USB 和网络设置会运行连接测试。Velbus Manager 在 API 连接成功后添加。如果设置成功，该集成将被添加到 Home Assistant。

### USB

USB 连接是一种连接 Velbus 总线的方式。您需要一个 Velbus USB 接口来连接到总线。USB 接口连接到 Home Assistant 设备的 USB 端口。
接口的 USB 设备会被自动检测并显示在列表中。
从列表中选择正确的 USB 接口，然后选择 **提交**。

随后会进行连接测试以确保连接正常工作，如果连接正常，该集成将被添加到 Home Assistant。

### TCP/IP

当 Home Assistant 直接连接到网络上的 Velbus TCP/IP 网关时使用此方式（例如 VelServ、velbus-tcp 或带有 Velbus TCP 服务的 Signum）。

- **`tls`**：当 Velbus TCP/IP 网关需要安全连接时启用 TLS（Signum 通常如此）。
- **`host`**：Velbus TCP/IP 网关的 IP 地址或主机名。
- **`port`**：Velbus 网关的 TCP 端口（通常为 27015 或 6000，取决于产品）。
- **`password`**：网关密码（如果设备使用 Velbus TCP 身份验证）。

#### 示例：signum

- tls: 是
- host: 您的 signum IP 地址
- port: 27015
- password: 您的 signum 密码（如果已配置）

#### 示例：velser

- tls: 否
- host: 您的 velser IP 地址
- port: 6000
- password: 留空

#### 示例：其他主机上的 TCP 网关

- tls: 取决于您的网关
- host: 运行 TCP 网关的机器的 IP 地址
- port: 如果保持默认值则为 27015
- password: 除非在网关上已配置，否则留空

### Velbus Manager

Velbus Manager 通过 HTTP（REST API v2 和 WebSocket）公开安装。Home Assistant 使用此方式而非 Velbus TCP 线路协议。请先在 Manager UI 中配置总线网关（USB 或 TCP），然后再添加 Velbus 集成。

- **`host`**：Velbus Manager 可访问的主机名或 IP 地址。在 Home Assistant OS 上，默认建议的主机为 `manager`，它会在 Supervisor 内部网络上解析。对于与 Manager 在同一台机器上的原生 Home Assistant Core 安装，请使用 `127.0.0.1` 或主机的局域网地址。对于 Home Assistant Container 或 Docker，请使用主机网关 IP、Manager 容器主机名或 Home Assistant 容器可访问的其他地址；`127.0.0.1` 指向容器本身，而不是主机。对于远程 Manager 实例，请使用其主机名或 IP 地址。
- **`port`**：Velbus Manager HTTP 端口（默认 `4201`）。
- **`access_token`**：当 Velbus Manager 启用身份验证时使用的 Bearer 令牌。仅当身份验证已禁用且 API 不会被不受信任的客户端访问时才留空；否则请在 Manager 中配置身份验证并在此处提供令牌。

#### 示例：Home Assistant OS 上的 Velbus Manager 应用

1. 安装并启动 Velbus Manager 应用，并在 Manager UI 中配置 **总线连接**。
2. 添加 Velbus 集成并选择 **通过 Velbus Manager**。
3. 输入以下值：
   - host: `manager`
   - port: `4201`
   - access_token: 来自 Velbus Manager 的令牌（如果启用了身份验证）

您可以从应用侧边栏（ingress）中的 `/velbus-ui/` 打开 Manager Web UI。

#### 示例：同一台机器上的 Velbus Manager（Home Assistant Core）

- host: `127.0.0.1` 或主机的局域网地址
- port: `4201`
- access_token: 仅当身份验证已禁用且 Manager 不会被不受信任的客户端访问时才留空

#### 示例：配合 Home Assistant Container 的 Velbus Manager

- host: 主机网关 IP、Manager 容器名称或局域网地址（不要使用 `127.0.0.1`）
- port: `4201`
- access_token: 如果启用了 Manager 身份验证或 API 可能从其他网络访问，请使用令牌

如果访问令牌被拒绝，Home Assistant 会提示您 **重新进行身份验证** 并输入新令牌。

:::note
Velbus Manager 已经存储了模块配置（包括 VLP 数据）。可选的 VLP 上传步骤不用于 Manager 连接。
:::

## 支持的功能

Velbus 集成支持以下功能：

### 开关

每个继电器模块都会在 Home Assistant 中表示为一个开关实体。您可以打开和关闭该开关来控制继电器。

### 灯

每个调光器模块都会在 Home Assistant 中表示为一个灯实体。您可以打开和关闭灯并设置亮度级别。
对于每个输入模块，都会创建一个灯实体来控制按键按钮的 LED。您可以打开和关闭 LED 并设置闪烁模式。

:::note
输入模块的按键按钮 LED [默认是禁用的](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。可以在 Web 界面的 **配置** 页面的 **设备** 面板中启用它们。
:::

### 二进制传感器

每个输入模块都会在 Home Assistant 中表示为一个二进制传感器实体。当输入激活时，二进制传感器为开启状态；当输入未激活时，为关闭状态。

### 事件

每个物理 Velbus 按钮还有一个事件实体，其名称与该按钮的二进制传感器相同。事件实体记录按钮的按压方式，因此您可以在自动化中对短按或长按做出反应：

- `short_press`：按钮被按下并释放，且没有长按。这会在您释放按钮时记录。
- `long_press`：Velbus 模块报告了长按。这会在您仍按住按钮时立即记录。之后释放按钮不会记录另一次按压。

由 Velbus 模块决定一次按压是否算作长按。您无法在 Home Assistant 中更改此设置。
### 选择

每个支持程序的模块都会在 Home Assistant 中有一个选择实体。您可以选择要激活的程序。

### 气候

每个支持恒温器功能的模块都会在 Home Assistant 中表示为一个气候实体。您可以设置目标温度、模式（制热/制冷）和预设模式（离家/舒适/节能/在家）。

### 遮帘

每个百叶窗模块都会在 Home Assistant 中表示为一个遮帘实体。您可以打开和关闭百叶窗，如果模块支持，还可以设置百叶窗的位置。

### 按钮

每个输入模块都会在 Home Assistant 中有一个按钮实体，用于触发按钮按压事件。这可用于从 Home Assistant 触发 Velbus 动作。

### 传感器

一些模块公开可在 Home Assistant 中使用的传感器。
已知并已实现的传感器包括：

- 能耗传感器：kWh
- 温度传感器：°C
- 光照度传感器：Lux
- PSU 电压传感器：电压
- PSU 电流传感器：安培
- PSU 负载传感器：百分比

模拟输入模块（VMB4AN）将有 4 个传感器实体用于读取模拟值。
VMBMETEO 模块将有多个传感器实体用于读取温度、湿度、风速、风向和降雨量。

### VLP 文件导入

:::note
此步骤是可选的。
:::

在 USB 或 TCP/IP 设置完成后，您可以导入从 VelbusLink 导出的 Velbus VLP 配置文件。这可以减少扫描时间并改善模块检测。当您选择 **通过 Velbus Manager** 连接时，将跳过此步骤。

- **`vlp`**：要导入的 VLP 文件的路径。如果未提供，则不会导入 VLP 文件，并将执行总线扫描。

如果您没有 VLP 文件或不想导入它，可以跳过此步骤，集成将执行总线扫描以发现已连接的模块，但已知这不如使用 VLP 文件可靠。

## 重新配置集成

您可以按照以下步骤重新配置 Velbus 集成：

## 选项

要为 Velbus 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Velbus 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`vlp`**：重新配置期间要导入的 VLP 文件的路径。如果未提供，则不会导入 VLP 文件，并将执行总线扫描。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

### 将 Velbus 按钮链接到另一个实体

Velbus 集成 允许您将 Velbus 按钮（例如 [VMBGPOD](https://www.velbus.eu/products/view/?id=416302&lang=en) 模块的按钮）链接到 Home Assistant 的可控制 实体。
实际的链接可以通过两条自动化规则实现。一条规则用于使用按键按钮控制设备，另一条规则用于在 实体 状态变化时更新按键按钮的 LED 状态。

```yaml
# Control light living from Velbus push_button_10
- alias: "Control light living using Velbus push_button_10"
  triggers:
    - trigger: state
      entity_id: binary_sensor.push_button_10
      to: "on"
  actions:
    - action: light.toggle
      entity_id: light.living


# Keep status LED push_button_10 in sync to status light living
- alias: "Update LED state of push_button_10"
  triggers:
    - trigger: state
      entity_id: light.living
      to: "on"
    - trigger: state
      entity_id: light.living
      to: "off"
  conditions:
    - condition: or
      conditions:
        - condition: and
          conditions:
          - condition: state
            entity_id: light.led_push_button_10
            state: "on"
          - condition: state
            entity_id: light.living
            state: "off"
        - condition: and
          conditions:
            - condition: state
              entity_id: light.led_push_button_10
              state: "off"
            - condition: state
              entity_id: light.living
              state: "on"
  actions:
    - action: light.toggle
      entity_id: light.led_push_button_10

```

### VMB7IN 与能源仪表盘

VMB7IN 传感器可以与 Home Assistant 的能源仪表盘集成，以跟踪您的公用事业消耗。

在某些情况下，VMB7IN 传感器不会报告计数器正在统计什么。如果计数器与能源设备相关，一切都会开箱即用。
但如果 VMB7IN 传感器是水表或燃气表，您需要在 `configuration.yaml` 文件中进行指定。

```yaml
homeassistant:
  customize:
    sensor.eau_counter:
      device_class: water
```

`device_class` 属性可以有 2 个值：

- gas：如果计数器代表燃气表
- water：如果计数器代表水表

## 数据更新

该集成是事件驱动的，这意味着一旦发生变化，更新就会从 Velbus 模块推送到 Home Assistant。这确保了 Home Assistant 中实体的状态始终是最新的。

对于传感器实体，Velbus 模块会定期发送更新。这些更新的间隔可以通过 VelbusLink 软件进行配置。

## 已知限制

- 该集成永远不会重新编程 Velbus 模块。所有未在 [Velbus 模块协议](https://github.com/velbus/moduleprotocol) 中实现的更改都需要通过 VelbusLink 软件完成。
- 该集成不支持升级 Velbus 模块固件。这需要通过 VelbusLink 软件完成。
- 对于继电器模块，该集成不支持强制开/关状态。这需要通过 VelbusLink 软件完成。

## 故障排除

如果您在使用 Velbus 集成时遇到问题，可以启用调试日志记录以获取有关问题的更多信息。

### 常见问题

- 如果您使用 VelbusLink 软件更改了 Velbus 模块的配置，您可能需要使用 `velbus.clear_cache` 动作清除 Velbus 缓存，以确保 Home Assistant 拥有最新的配置。
- 如果您为集成使用 VLP 文件配置，请确保 VLP 文件是最新的，并且与您的 Velbus 模块配置相匹配。

### 启用调试日志记录

要为 Velbus 集成启用调试日志记录，您可以查看 [Home Assistant 故障排除文档](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics) 以获取更多信息。

### 无法连接到 Velbus 接口

#### 症状：“无法设置 Velbus”

此错误表示 Home Assistant 无法连接到 Velbus 接口。

#### 解决方法

请尝试以下步骤：
- 对于 USB 连接：
  - 确保 Velbus USB 接口已正确连接到 Home Assistant 设备。
  - 确保没有其他应用程序（如 VelbusLink）同时使用 Velbus USB 接口。
- 对于 TCP/IP 连接：
  - 确保 Velbus TCP/IP 接口已通电并连接到网络。
  - 确保 IP 地址和端口号正确。
  - 确保防火墙或网络安全设置没有阻止与 Velbus TCP/IP 接口的连接

### 模块未被检测到

#### 症状：“某些模块未被集成检测到”

此问题表示某些 Velbus 模块未被 Velbus 集成检测到。

#### 描述

这可能是由以下问题之一引起的：
- Velbus 模块未正确连接到 Velbus 总线。
- Velbus 模块未通电。
- 添加新模块后未执行 Velbus 总线扫描。
- Velbus 模块未被 VelbusLink 软件检测到。
- Velbus 集成调试日志中存在与模块检测相关的错误消息。

#### 解决方法

- 检查 VelbusLink 软件是否正确检测到所有模块。
- 如果 VelbusLink 软件检测到所有模块，但它们未显示在 Home Assistant 中，请提交包含调试日志、诊断信息和您的 VLP 文件的错误报告。

## 支持的设备

Velbus 集成支持多种 Velbus 模块。以下是不完整的支持模块列表：

- VMB1RYNOS
- VMBPIRM
- VMBPIRC
- VMBPIRO
- VMBGP4PIR
- VMB1BLS
- VMBDMI-R
- VMBMETEO
- VMB4AN
- VMBEL1
- VMBEL2
- VMBEL4
- VMBELO
- VMBELPIR
- VMBGP1-2
- VMBGP2-2
- VMBGP4-2
- VMBGPOD-2
- VMBGP4PIR-2
- VMB1RYS
- VMBIN
- VMB4PB
- VMBDALI
- VMB4RYLD-10
- VMB4RYNO-10
- VMB2BLE-10
- VMB8DC-20
- VMB6PB-20
- VMBPIR-20
- VMB8IN-20
- VMBEL1-20
- VMBEL2-20
- VMBEL4-20
- VMBELO-20
- VMBGP1-20
- VMBGP2-20
- VMBGP4-20
- VMBGPO-20
- VMBPIRO-20
- VMBDALI-20
- VMBEL4PIR-20
- VMBGP4PIR-20
- VMB2BLE-20

## 不支持的设备

以下 Velbus 模块目前不受该集成支持：

- VMBRF8S
- VMBVP01
- VMBCM3
- VMBUSBIP
- VMBKP
- VMBSIG
- VMBSIG-20
- VMBSIG-21

## 使用场景

1. 使用 Home Assistant 内置的记录器和历史功能保存 Velbus 传感器数据的长期统计信息。
2. 创建自动化，基于时间、状态变化或其他传感器数据来控制您的 Velbus 设备。
3. 将 Velbus 设备与 Home Assistant 支持的其他智能家居设备和服务集成。
4. 使用 Google Home 或 Amazon Alexa 等语音助手通过 Home Assistant 控制您的 Velbus 设备。
5. 在 Home Assistant 中创建自定义仪表盘，以监控和控制您的 Velbus 设备。
6. 使用 Home Assistant 的能源管理功能，通过 Velbus 能源传感器监控和优化能源消耗。
7. 将 Velbus 按钮链接到其他 Home Assistant 实体，实现无缝控制。
8. 使用与 Home Assistant 集成的 Velbus 恒温器模块实现气候控制自动化。
9. 使用 Velbus 天气模块监控环境条件，并基于传感器读数创建自动化。
10. 为特定事件设置通知，例如当 Velbus 传感器检测到移动或门被打开时。

## 移除集成

可以按照以下步骤移除 Velbus 集成及其实体：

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

注意：移除集成将从 Home Assistant 中删除所有 Velbus 设备及其历史记录。
