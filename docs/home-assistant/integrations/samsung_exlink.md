---
title: Samsung TV via ExLink
ha_release: 2026.9
ha_domain: samsung_exlink
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@balloob'
ha_platforms:
  - media_player
  - remote
description: 有关如何通过 ExLink（RS-232）串口将三星电视集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Samsung TV via ExLink

**通过 ExLink 连接的三星电视**集成允许您通过连接三星消费级电视的 RS-232 串口来控制它们，该串口由三星以 **ExLink**（也写作 EX-Link 或 EXT Link）的名称销售。由于 Home Assistant 直接与电视通信，控制是本地且快速的，并且它也适用于缺乏智能功能或网络连接的电视。

通过 ExLink 控制电视比使用电视的网络或红外接口更可靠、响应更迅速。它还允许您控制没有智能功能或网络连接的电视。

此集成仅使用串口控制协议；它不使用电视的网络或 Wi-Fi API。如需网络控制，请改用 [Samsung Smart TV](/home-assistant/integrations/samsungtv/) 集成。

## 支持的设备

以下设备已通过此集成进行测试：

- Samsung The Frame（LS03B，2022 年），使用 3.5&nbsp;mm 线缆
- Samsung QN55S84FAFXZC，使用 3.5&nbsp;mm 线缆

一般来说，凡是带有 ExLink 控制端口的三星消费级电视（The Frame、Q 系列、8000 系列及类似型号）均受支持。

三星电视以以下两种方式之一提供 ExLink：

- 原生 3.5&nbsp;mm ExLink 插孔，见于较高端的机型（Q70 及以上）。
- USB 端口配合三星专有的 USB 转 ExLink 加密狗，用于 8000 和 Q60 系列。

## 不支持的设备

- 没有 ExLink 插孔且不支持三星 USB 转 ExLink 加密狗的三星电视。
- 使用 MDC 协议而非 ExLink 的三星商用显示器。

## 前提条件

此集成需要与您的设备进行串行连接。您可以将设备连接到运行 Home Assistant 的系统上的串行端口，也可以通过 [ESPHome](/home-assistant/integrations/esphome/) 串行代理在网络中访问该设备。更多详情，请参阅[设置串行连接](/home-assistant/connectivity/serial/#setting-up-a-serial-connection-in-home-assistant)。

- 在三星电视上，将串口线缆连接到 ExLink 插孔，或使用三星 USB 转 ExLink 加密狗。串口设置为 9600&nbsp;波特率、8 个数据位、无校验位、1 个停止位（8N1）。
- 在使用 USB 转 ExLink 加密狗的电视上，必须在电视的隐藏服务菜单中启用 **EXT Link Support** 和 **USB Serial**。要打开该菜单，请在电视关机状态下，使用红外遥控器依次按下 **Mute → 1 → 8 → 2 → Power**。这些设置的具体位置因型号而异，请查阅您电视的文档。

## 配置

要将 Samsung TV via ExLink device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=samsung_exlink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=samsung_exlink) 按钮。

- 搜索 **Samsung TV via ExLink** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Port`**：电视所连接的串口。从 Home Assistant 发现的端口列表中选择，其中包括您的串口代理共享的端口。对于其他系统上的端口，请选择 **Enter manually** 并输入其 URL，例如 `socket://192.168.1.10:4001`。
- **`TV generation`**：可选。选择您电视的代数，以便 Home Assistant 能将当前活动输入转换回命名源（例如 `HDMI 1`）。三星对每一代电视对此回读值的编码方式不同。如果您的型号未列出，请留空；您仍然可以切换源，但当前活动输入将仅根据 Home Assistant 发送的命令进行跟踪。

## 支持的功能

此集成为电视添加一个媒体播放器实体。

### 媒体播放器

对于受支持的电视，您可以使用 Home Assistant：

- 打开和关闭电视。
- 更改音量，以及增大或减小音量。
- 使电视静音和取消静音。
- 选择输入源。

### 遥控器

此集成还会为电视创建一个遥控器实体。您可以使用它打开或关闭电视，或通过 [**Send remote command**](/home-assistant/actions/remote.send_command/) 动作发送一个或多个遥控器按键命令。请使用 Samsung ExLink 按键名称，例如 `KEY_HOME` 或 `KEY_VOLUP`。完整列表请参阅 [samsung-exlink 库中的按键名称](https://github.com/home-assistant-libs/samsung-exlink/blob/main/src/samsung_exlink/const.py)。某个按键是否有效取决于您的电视型号。

遥控器实体的状态跟随电视报告的电源状态。当串口连接丢失时，它将变为不可用。

 要从用户界面发送按键命令：

 1. 前往 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)。
 2. 选择 **Send remote command**（`remote.send_command`）。
 3. 选择 **Add target** 并选择您电视的遥控器实体。
 4. 在 **Command** 中输入 `KEY_HOME`。
 5. 选择 **Perform action**。

 如果您更喜欢 YAML，请使用以下动作并指定您电视的遥控器实体 ID：

```yaml
action: remote.send_command
target:
  entity_id: remote.samsung_tv
data:
  command: KEY_HOME
```

## 数据更新

三星电视不会通过 ExLink 主动报告变化，因此 Home Assistant 每 5 秒轮询一次电视的电源状态、音量、静音状态和输入源。

当电视处于待机状态时，它不会响应状态查询。这被视为电视已关闭（而非不可用），并且音量、静音和输入源控件仅在电视开机后才会提供。

只有在设置过程中选择了电视代数，才会从电视回读当前活动输入源。否则，显示的源反映的是 Home Assistant 最后选择的输入，使用电视自带遥控器所做的更改将不会被检测到。

## 自动化示例

此集成的真正威力在于将电视与您家中的其他设备联系起来。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 当所有人离开家时关闭电视

```yaml
automation:
  - alias: "Turn off the living room TV when away"
    triggers:
      - trigger: state
        entity_id: zone.home
        to: "0"
    actions:
      - action: media_player.turn_off
        target:
          entity_id: media_player.samsung_tv
```

### 在开启电影之夜时切换到 HDMI 输入

```yaml
automation:
  - alias: "Movie night switches the TV to HDMI 1"
    triggers:
      - trigger: state
        entity_id: input_boolean.movie_night
        to: "on"
    actions:
      - action: media_player.turn_on
        target:
          entity_id: media_player.samsung_tv
      - action: media_player.select_source
        target:
          entity_id: media_player.samsung_tv
        data:
          source: "HDMI 1"
```

## 已知限制

- 当电视处于待机状态时，它只接受开机命令。音量、静音和输入源控件在电视开机之前是隐藏的。
- 回读当前活动输入源需要在设置过程中选择一个已知的电视代数。否则，显示的输入仅反映 Home Assistant 最后选择的内容。
- 不同代的三星电视对源回读值的编码方式不同。如果您的型号不在已知代数列表中，则无法自动命名当前活动输入。
- 某些电视和固件完全不响应状态查询。在这些设备上，电源状态和其他属性仅根据 Home Assistant 发送的命令进行跟踪。

## 故障排除

### 无法设置设备

#### 症状："Failed to connect"

在尝试设置集成时，表单显示消息 "Failed to connect"。

#### 描述

Home Assistant 无法通过串口与电视通信。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 在使用 USB 转 ExLink 加密狗的电视上，确保在电视的服务菜单中启用了 **EXT Link Support** 和 **USB Serial**（要打开该菜单，请在电视关机状态下依次按下 **Mute → 1 → 8 → 2 → Power**）。
2. 如果您使用 3.5&nbsp;mm ExLink 插孔，请尝试在电视设置中关闭 **USB Serial**。在某些型号上，启用此设置会禁用 3.5&nbsp;mm 连接。
3. 检查线缆是否已连接到电视的 3.5&nbsp;mm ExLink 插孔（或三星 USB 转 ExLink 加密狗），并且已完全插紧。
4. 确认选择了正确的串口，并且没有其他软件正在使用它。

### 电视变为不可用

如果串口连接丢失，实体会变为不可用，Home Assistant 会自动重新连接。请检查线缆，对于网络串口代理，请检查 Home Assistant 与代理之间的网络连接。

请注意，处于待机状态的电视显示为关闭，而非不可用。只有当串口连接本身断开时，实体才会变为不可用。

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
