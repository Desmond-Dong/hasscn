---
title: QVR Pro
ha_release: 0.107
ha_domain: qvr_pro
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Cameras
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@oblogic7'
ha_platforms:
  - camera
description: 在 Home Assistant 中集成 QVR Pro 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

[QVR Pro](https://www.qnap.com/en/software/qvr-pro) 允许您在 QNAP NAS 上创建独立且可扩展的监控环境。`qvr_pro` 集成允许您在 Home Assistant 中查看您的 QVR Pro 通道。

目前，此集成仅支持摄像头。

## 配置

要启用 QVR Pro 集成，请将以下内容添加到您的
`configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
qvr_pro:
  host: YOUR_HOST
  username: YOUR_USERNAME
  password: YOUR_PASSWORD
```

```yaml
host:
  description: 可访问 QVR Pro 的 IP 地址。
  required: true
  type: string
username:
  description: 用于访问您的 QVR 账户的用户名。
  required: true
  type: string
password:
  description: 用于访问您的 QVR 账户的密码。
  required: true
  type: string
port:
  description: QVR 接受连接的端口。
  required: false
  default: 8080
  type: integer
exclude_channels:
  description: 要排除的通道编号列表，以逗号分隔。
  required: false
  type: list
```

启用 QVR Pro 摄像头平台后，默认会添加所有 QVR Pro 通道。如果您希望排除特定通道不在 Home Assistant 中显示，请参阅 `exclude_channels`。

:::important
QVR Pro 用户必须拥有 Surveillance Management（监控管理）权限。
:::

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## QVR Pro 自动化示例

通过录制动作，Home Assistant 可以决定您的 QVR Pro 服务器何时进行录制。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：检测到移动时录制车道

一旦移动传感器检测到移动，立即开始在 QVR Pro 服务器上录制车道摄像头。

- **触发器**：状态改变
  - **实体**：车道移动（`binary_sensor.driveway_motion`）
  - **到**：已检测
- **动作**：QVR Pro: Start record
  - **GUID**：`YOUR_CHANNEL_GUID`

<details>
<summary>检测到移动时录制的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Record the driveway when motion is detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "on"
  actions:
    - action: qvr_pro.start_record
      data:
        guid: "YOUR_CHANNEL_GUID"
```

</details>

</details>

### 自动化：车道恢复安静时停止录制

当移动传感器连续 2 分钟未检测到移动时，停止录制车道摄像头。

- **触发器**：状态改变
  - **实体**：车道移动（`binary_sensor.driveway_motion`）
  - **到**：已清除
  - **持续至少**：2 分钟
- **动作**：QVR Pro: Stop record
  - **GUID**：`YOUR_CHANNEL_GUID`

<details>
<summary>恢复安静时停止录制的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Stop recording when the driveway is quiet"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "off"
      for:
        minutes: 2
  actions:
    - action: qvr_pro.stop_record
      data:
        guid: "YOUR_CHANNEL_GUID"
```

</details>

</details>
