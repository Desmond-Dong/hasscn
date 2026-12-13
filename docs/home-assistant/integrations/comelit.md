---
title: Comelit SimpleHome
ha_release: 2023.9
ha_domain: comelit
ha_integration_type: hub
ha_category:
  - Smart home hubs
  - Alarm systems
ha_iot_class: Local Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@chemelli74'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - climate
  - cover
  - diagnostics
  - humidifier
  - light
  - sensor
  - switch
description: 关于如何将 Comelit SimpleHome 智能家居设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Comelit SimpleHome

**Comelit SimpleHome** 集成 允许您控制您的 [Comelit 智能家居设备](https://comelitgroup.it/installatore/offerta/home-building-automation/)。

该集成提供已连接设备的信息，并支持控制报警系统。

## 支持的设备

Home Assistant 支持以下设备：

- **Comelit Serial Bridge**
- **Comelit VEDO System**

## 配置

要将 Comelit SimpleHome hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=comelit)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=comelit) 按钮。

- 搜索 **Comelit SimpleHome** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 配置选项

## 选项

要为 Comelit SimpleHome 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Comelit SimpleHome 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

设备不会报告卷帘（cover）完全打开或关闭所需的时间，因此 Home Assistant 会根据其开始移动后经过的时间来估算其位置。您可以为每个卷帘单独设置此运行时间，因为它取决于卷帘的类型，例如，窗户比门高的卷帘门开合得更快。

1. 选择您要配置的卷帘。
2. 输入卷帘完全打开或关闭所需的预计时间。
3. 选择 **提交** 以保存更改。

- **`Cover`**：要设置运行时间的卷帘 实体。
- **`Travel time`**：卷帘完全打开或关闭所需的预计时间（以秒为单位）。请输入 1 到 120 秒之间的值。默认为 25 秒。

## 示例

### 自动化：离开家时启动报警

```yaml
automation:
- alias: "Arm alarm away"
  id: "arm_alarm_away"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home
      data:
        code: "12345"
```

### 自动化：日落时如果不在家则关闭卷帘

```yaml
automation:
- alias: Close covers at sunset
  id: "covers_close_sunset"
  trigger:
   - trigger: sun.sunset
  condition:
    conditions:
      - alias: "condition alias (not home)"
        condition: zone.occupancy_is_not_detected
        options:
          zone: zone.home
  actions:
    entity_id:
      - cover.group_home_covers
    action: cover.close_cover
```

## 数据更新

此集成默认每 5 秒 轮询 一次设备数据。

## 支持的功能

**Comelit SimpleHome** 集成 提供以下实体：

### Comelit Serial Bridge

- 空调（Climate）
- 卷帘（Cover）- 打开、关闭、停止和设置位置
- 除湿器
- 加湿器
- 灯
- 传感器 - 功耗
- 开关 - 灌溉和插座（其他）

### Comelit VEDO System

- 报警控制面板 - 按区域
- 二进制传感器 - 按防区存在检测
- 传感器 - 按防区状态

## 故障排除

### 无法设置设备

#### 症状：“无法连接”

在尝试设置集成时，表单显示“无法连接”消息。

##### 描述

这意味着指定的 IP 地址或端口有误。

##### 解决方法

要解决此问题，请在网页浏览器中访问设备的 IP 地址和端口进行验证。

### 无法更新数据

#### 症状：设备存储错误

在刷新数据期间，设备可能无法提供预期的数据，并记录上述错误。
在大多数情况下，设备的 Web 界面会显示部分或全部页面为空白。

##### 描述

这通常表明 SD 卡出现故障，无法再可靠地读取。
最常受影响的文件之一是 `DATA\BPAGES.BIN`。

##### 解决方法

要解决此问题，请更换 SD 卡。
如果没有可用的备份，请使用 [Comelit SimpleProg](https://pro.comelitgroup.com/it-it/downloads/domotica/software-3/simpleprog) 恢复配置和固件。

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
