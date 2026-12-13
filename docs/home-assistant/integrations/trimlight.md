---
title: Trimlight
ha_categories:
  - lighting.led_strips_controllers
ha_release: 2026.12
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@spdevpro'
  - '@bsholy'
ha_domain: trimlight
ha_platforms:
  - light
ha_integration_type: device
ha_quality_scale: bronze
ha_zeroconf: true
ha_category:
  - LED strips & controllers
description: 在 Home Assistant 中控制 Trimlight Edge Pro 灯光的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Trimlight

**Trimlight** 集成可让您通过本地网络控制 [Trimlight](https://trimlight.com/) Edge Pro 永久照明。例如，您可以安排室外灯光在就寝时间关闭。

## 支持的设备

该集成支持 **Trimlight Edge Pro** 控制器。

## 不支持的设备

早期的 Trimlight Edge 控制器不受支持。

## 前提条件

1. 在 Trimlight 应用中设置您的 Trimlight Edge Pro 控制器。
2. 确保控制器已通电，并与 Home Assistant 连接到同一网络。

## 配置

要将 Trimlight device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trimlight)

Trimlight 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 **已发现**。然后您就可以立即进行设置。

<details>
<summary>手动配置步骤</summary>

如果没有被自动发现，别担心！您可以设置一个
手动集成条目：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=trimlight) 按钮。

- 搜索 **Trimlight** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：Trimlight 控制器的主机名或 IP 地址。

## 支持的功能

**Trimlight** 集成提供以下实体（entity）。

### 灯光

每个 Trimlight Edge Pro 控制器提供一个[灯光](/home-assistant/integrations/light/)实体。

- **灯光**
  - **描述**：打开或关闭灯光，并设置亮度和静态颜色。该实体默认使用控制器的名称。
  - **备注**：可用的颜色和白色通道控制取决于控制器上配置的 LED 类型。支持的类型为 RGB、带一个白色通道的 RGB（RGBW），以及带冷白和暖白通道的 RGB（RGBWW）。

## Trimlight 自动化示例

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日落时打开灯光

此示例在日落时以 50% 亮度和静态橙色打开灯光。

- **触发器**：日落
- **动作**：打开灯光
  - **目标**：Trimlight Edge Pro (`light.trimlight_edge_pro`)
  - **亮度**：50%
  - **颜色**：橙色

<details>
<summary>日落时开灯的 YAML 示例</summary>

将 `light.trimlight_edge_pro` 替换为您的 Trimlight 灯光的实体 ID。

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on Trimlight lights at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.trimlight_edge_pro
      data:
        brightness_pct: 50
        rgb_color: [255, 128, 0]
```

</details>

</details>

## 数据更新

该集成每 30 秒轮询一次每个控制器。来自 Home Assistant 的命令会立即更新显示的灯光状态；下一次成功轮询会检查控制器的实际状态并纠正任何差异。

## 已知限制

不支持场景选择和单个区域控制。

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
