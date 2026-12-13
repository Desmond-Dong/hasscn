---
title: VIZIO SmartCast
ha_release: 0.49
ha_domain: vizio
ha_integration_type: device
ha_category:
  - TV & streaming
  - Speakers & audio
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@raman325'
ha_platforms:
  - binary_sensor
  - diagnostics
  - media_player
  - remote
  - sensor
description: 将 VIZIO SmartCast 电视和回音壁集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# VIZIO SmartCast

**VIZIO SmartCast** 集成 集成允许您从 Home Assistant 本地控制兼容 [SmartCast](https://www.vizio.com/smartcast-app) 的电视和回音壁（2016 年及之后的型号）。

## 使用场景

- 从仪表盘和自动化中控制您的电视或回音壁（电源、音量、输入源和应用程序）。
- 在激活电影之夜场景时打开电视并启动特定应用。
- 在夜间或门铃响起时自动降低音量。
- 从自动化或脚本中发送遥控器按键（导航、播放、频道控制）。

## 前提条件

您的设备必须与 Home Assistant 连接到同一网络。如果启用了 [Zeroconf](/home-assistant/integrations/zeroconf/) 发现功能，您的设备将被自动发现，您可以从发现的卡片开始设置。

电视需要访问令牌才能与 Home Assistant 通信。您无需事先准备：在设置过程中将访问令牌字段留空，集成将引导您完成配对过程，配对过程中电视屏幕上会显示一个 PIN 码。回音壁不需要访问令牌。

## 配置

要将 VIZIO SmartCast device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vizio)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vizio) 按钮。

- 搜索 **VIZIO SmartCast** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Name`**：在 Home Assistant 中用于该设备及其实体的名称。
- **`Host`**：您设备的 `IP address:port`（例如 `192.168.1.10:7345`）。如果您不知道该地址，请参阅[查找设备地址](#finding-your-devices-address)。
- **`Device type`**：设备是 `tv`（电视）还是 `speaker`（回音壁）。
- **`Access token`**：用于向您的电视进行身份验证的访问令牌。留空即可启动将提供令牌的配对过程。扬声器不需要此令牌。

### 查找设备地址

如果您的设备未被自动发现，您可以在同一网络中的任何一台计算机上使用 [`vizaio`](https://github.com/raman325/vizaio) 命令行工具查找其地址：

```bash
pip3 install 'vizaio[cli]'
vizaio discover
```

如果找不到 `pip3` 命令，请将其替换为 `pip`。

记下您要添加的设备的 IP 地址和端口号。如果您在查找预期设备时遇到困难，可以尝试通过添加 `--timeout` 选项来延长发现超时时间（例如 `vizaio discover --timeout 10`）。

### 使用 `vizaio` 手动配对

建议通过 Home Assistant 前端进行配对，但您也可以手动获取访问令牌。确保您的电视已开机，然后将 `DEVICE_IP:DEVICE_PORT` 替换为上一节中获取的地址，运行交互式配对命令：

```bash
vizaio pair interactive DEVICE_IP:DEVICE_PORT
```

电视屏幕顶部将显示一个 PIN 码。在提示时输入该 PIN 码。对于脚本化使用，`vizaio pair begin DEVICE_IP:DEVICE_PORT` 会开始配对并打印出匹配的 `vizaio pair complete` 命令，其中除 PIN 码外的所有内容均已填写。在设置过程中，将返回的身份验证令牌填入访问令牌字段。

## 选项

要为 VIZIO SmartCast 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 VIZIO SmartCast 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

- **`Volume step size`**：每次音量增大或减小命令时音量变化的级数。默认为 1。
- **`Include or exclude apps?`**：对于电视，所选应用是包含在源列表中还是从源列表中排除。
- **`Apps to include or exclude`**：应包含在源列表中或从源列表中排除的应用。

### 获取可包含或排除的有效应用列表

应用列表每天从 VIZIO 的应用目录中获取（[vizaio](https://github.com/raman325/vizaio) 库中捆绑了一份副本作为后备）。要查看您可以包含或排除的名称，请在 [![Open **Settings** > **Tools** > **States** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 下检查您电视的媒体播放器实体的 `source_list` 属性。

## 支持的功能

### 媒体播放器

该集成为每个已配置的设备创建一个媒体播放器实体。根据设备类型，它支持：

- 电源开/关和电源状态。
- 按配置的音量步长增大/减小音量、设置绝对音量级别以及静音。
- 源选择：对于电视，源列表将设备的物理输入与可用的 SmartCast 应用组合在一起，选择一个应用即可启动它。对于扬声器，源列表仅包含物理输入。
- 声音模式选择（当设备报告均衡器声音模式时）。
- 播放/暂停和下一曲/上一曲（在电视上，下一曲/上一曲会切换频道）。

当电视上正在运行某个应用时，媒体播放器会显示该应用的名称。

#### 获取应用配置

如果您希望从 Home Assistant 启动某个默认未被检测到的应用，您可以在该（未知的）应用在设备上运行时，从媒体播放器实体的 `app_id` 属性中读取该应用的配置。

### 遥控器

该集成为每个已配置的设备（电视和扬声器）创建一个遥控器实体。您可以使用它通过 `remote.send_command` 动作发送遥控命令。命令不区分大小写。您可以使用原生按键名称（例如 `vol_up`）或更人性化的别名（例如 `volume_up`）。

#### 电视命令

| 命令 | 其他别名 | 描述 |
| :------ | :------ | :------ |
| `back` | | 返回上一个屏幕 |
| `ch_down` | `channel_down` | 频道减 |
| `ch_prev` | `previous_channel` | 跳转到上一个观看的频道 |
| `ch_up` | `channel_up` | 频道加 |
| `down` | | 向下导航 |
| `exit` | | 退出当前菜单 |
| `guide` | | 打开频道指南 |
| `info` | | 显示当前频道或输入源的信息 |
| `input_next` | `next_input` | 循环切换到下一个输入源 |
| `left` | | 向左导航 |
| `menu` | | 打开屏幕菜单 |
| `mute_off` | | 取消静音 |
| `mute_on` | | 静音 |
| `mute_toggle` | `mute`, `toggle_mute` | 切换静音状态 |
| `num_0` 到 `num_9` | | 输入频道数字（不带调谐器的型号会拒绝这些命令） |
| `ok` | `enter`, `select` | 确认当前选择 |
| `pause` | | 暂停播放 |
| `play` | | 恢复播放 |
| `pow_off` | `off`, `power_off` | 关闭设备 |
| `pow_on` | `on`, `power_on` | 打开设备 |
| `pow_toggle` | `power`, `power_toggle`, `toggle_power` | 切换电源状态 |
| `right` | | 向右导航 |
| `seek_back` | `reverse`, `rewind` | 快退播放 |
| `seek_fwd` | `forward`, `fast_forward`, `ff` | 快进播放 |
| `smartcast` | | 打开 SmartCast 主屏幕 |
| `up` | | 向上导航 |
| `vol_down` | `volume_down` | 减小音量 |
| `vol_up` | `volume_up` | 增大音量 |

#### 扬声器命令

扬声器支持上述命令的一个子集：

`input_next`, `mute_off`, `mute_on`, `mute_toggle`, `pause`, `play`, `pow_off`, `pow_on`, `pow_toggle`, `vol_down`, `vol_up`

映射到这些命令的别名（例如 `mute`、`volume_up`、`on`、`off`）在扬声器上也有效。

#### 遥控命令示例

发送单个命令：

```yaml
action: remote.send_command
target:
  entity_id: remote.vizio_smartcast
data:
  command:
    - enter
```

发送多个命令：

```yaml
action: remote.send_command
target:
  entity_id: remote.vizio_smartcast
data:
  command:
    - down
    - down
    - enter
```

以一定延迟重复某个命令：

```yaml
action: remote.send_command
target:
  entity_id: remote.vizio_smartcast
data:
  command:
    - volume_up
  num_repeats: 5
  delay_secs: 0.4
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

### Crave 便携式扬声器

电池供电的 VIZIO Crave 便携式扬声器（Crave Go、Crave 360 和 Crave Pro）可作为扬声器获得支持。设置扬声器时，集成会自动检测它是否为 Crave 型号——无需额外配置。在此检测功能存在之前设置的扬声器将在集成下次加载时重新检查。

Crave 扬声器还提供两个诊断实体：

- **电池**：以百分比表示的当前电池电量。
- **充电中**：电池充电时处于开启状态。充满电的扬声器不再吸收电量并报告为关闭状态，因此请使用电池电量来判断是否已充满。

在扬声器的电源关闭时，两者都显示为 `unknown`。

## VIZIO SmartCast 自动化示例

以下是一个帮助您入门的示例。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：开始电影之夜

当您开始电影之夜时，此自动化会打开电视并启动一个应用。它由一个名为 **Movie night** 的开关型 辅助元素 触发，您需要在 [![Open **Settings** > **Devices & services** > **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/) 下单独创建它。

- **触发器**：状态改变
  - **实体**：Movie night（`input_boolean.movie_night`）
  - **到**：On
- **动作**：打开媒体播放器
  - **目标**：VIZIO SmartCast（`media_player.vizio_smartcast`）
- **动作**：选择媒体播放器源
  - **目标**：VIZIO SmartCast（`media_player.vizio_smartcast`）
  - **源**：Netflix

<details>
<summary>启动电影之夜的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Movie night"
  triggers:
    - trigger: state
      entity_id: input_boolean.movie_night
      to: "on"
  actions:
    - action: media_player.turn_on
      target:
        entity_id: media_player.vizio_smartcast
    - action: media_player.select_source
      target:
        entity_id: media_player.vizio_smartcast
      data:
        source: Netflix
```

</details>

</details>

## 数据更新

此集成使用本地 轮询：每 30 秒轮询一次设备的电源状态、音量、当前输入源和正在运行的应用。

用于构建电视源列表的 SmartCast 应用目录每天从 VIZIO 的服务器获取一次。如果无法获取该目录，则使用 [vizaio](https://github.com/raman325/vizaio) 库中捆绑的副本作为后备。

## 已知限制

### 切换曲目

切换曲目类似于切换频道。如果当前输入源不是普通电视，此命令可能不起作用。

## 故障排除

### 设置期间无法访问设备

- 确保设备已开机并与 Home Assistant 连接到同一网络。
- 验证地址和端口。运行 `vizaio discover` 会显示网络上每台设备的正确地址和端口。
- 某些设备只有在开机时才会响应网络请求。在设置之前请先打开设备。

### 无法打开设备

如果您设备的 `Power Mode` 设置为 `Eco Mode`，则设备在关机时不会监听网络流量，因此从 Home Assistant 打开它将无法工作。请将电源模式设置为 `Quick Start`，以便能够打开设备。

### 设备的 IP 地址更改后变为不可用

如果启用了 Zeroconf 发现功能，集成会在设备被重新发现时自动更新其地址。否则，为设备分配静态 IP 地址（通过路由器中的 DHCP 保留）可以防止地址更改。

### 配对失败

- 确保 PIN 码的输入与电视上显示的完全一致，并且在配对过程中电视保持开机状态。
- 如果 PIN 码界面从未出现，请将电视断电重启并重新开始设置。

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
