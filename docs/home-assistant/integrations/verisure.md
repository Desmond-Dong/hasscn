---
title: Verisure
ha_release: pre 0.7
ha_domain: verisure
ha_integration_type: hub
ha_category:
  - Alarm systems
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - camera
  - diagnostics
  - lock
  - sensor
  - switch
description: 在 Home Assistant 中设置 Verisure 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Verisure

Home Assistant 支持集成你的 [Verisure](https://www.verisure.com/) 设备。

目前 Home Assistant 支持以下设备类型：

- 报警主机
- 摄像头
- 开关（智能插座）
- 传感器（温度计和湿度计）
- 锁
- 二进制传感器（门窗）

## 配置

要将 Verisure hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=verisure)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=verisure) 按钮。

- 搜索 **Verisure** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 选项

要为 Verisure 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Verisure 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此设备的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/device-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

## 报警控制面板

Verisure 报警控制面板平台允许你控制你的 [Verisure](https://www.verisure.com/) 报警主机。

前提是你已经按照上面的说明设置好了你的 Verisure 主机。

`changed_by` 属性使你能够在[自动化](/home-assistant/getting-started/automation/)中根据布防/撤防报警的人执行不同的动作。

```yaml
automation:
  - alias: "Alarm status changed"
    triggers:
      - trigger: state
        entity_id: alarm_control_panel.alarm_1
    actions:
      - action: notify.notify
        data:
          message: >
            Alarm changed from {{ trigger.from_state.state }}
            to {{ trigger.to_state.state }}
            by {{ trigger.to_state.attributes.changed_by }}
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 二进制传感器

- 以太网状态

## 锁

| method 状态属性 | 描述 |
| ------- | ----------- |
| thumb | 锁通过室内拇指开关上锁/解锁 |
| star | 锁通过室外星号按钮上锁 |
| code | 锁通过室外密码解锁 |
| auto | 锁由 Verisure 规则自动上锁/解锁 |
| remote | 锁由 Verisure 应用自动上锁/解锁 |

## 限制和已知问题

一些用户反馈该集成目前在以下国家/地区无法使用：

- 法国
- 爱尔兰
- 意大利
- 西班牙

## 故障排除

如果你收到类似 *"The code for lock.XXX doesn't match pattern `^\d{0}$`."* 的错误信息，请确保你的密码位数与[配置选项](#options)中定义的位数一致。
