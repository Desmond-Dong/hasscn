---
title: NETGEAR LTE
ha_release: 0.72
ha_domain: netgear_lte
ha_integration_type: device
ha_category:
  - Routers & network
  - Email, SMS & calls
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@tkdrob'
ha_platforms:
  - binary_sensor
  - notify
  - sensor
description: 关于如何在 Home Assistant 中集成 NETGEAR LTE 调制解调器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# NETGEAR LTE

Home Assistant 的 **NETGEAR LTE** 集成允许您观察和控制 [NETGEAR LTE 调制解调器](https://www.netgear.com/home/mobile-wifi/lte-modems/)。

目前 Home Assistant 支持以下设备类型：

- 通知
- 传感器
- 二进制传感器

该集成支持通过 SMS 发送通知、以事件形式报告收到的 SMS，并通过多个传感器和二进制传感器报告调制解调器及连接状态。

:::note
不支持拆分长 SMS 消息，因此通知最多只能包含 70 个字符。使用精简 GSM-7 字符集的简单消息最多可包含 160 个字符。大多数表情符号不受支持。
:::

## 配置

要将 NETGEAR LTE device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=netgear_lte)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=netgear_lte) 按钮。

- 搜索 **NETGEAR LTE** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 通知动作

该集成会创建一个与集成条目名称匹配的 `notify` 动作。默认情况下，这是设备的型号名称。

## 事件

### 事件 `netgear_lte_sms`

到达调制解调器收件箱的消息会以 `netgear_lte_sms` 类型的事件发送，包含以下内容。

| 事件数据属性 | 描述                                     |
| -------------------- | ---------------------------------------- |
| `host`               | 接收该消息的调制解调器。
| `sms_id`             | 所收到消息的收件箱 ID。
| `from`               | 消息的发送者。
| `message`            | SMS 消息内容。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

以下自动化示例使用 [Conversation](/home-assistant/integrations/conversation/) 集成处理收到的 SMS 消息，然后将该消息从收件箱中删除。

```yaml
automation:
  - alias: "SMS conversation"
    triggers:
      - trigger: event
        event_type: netgear_lte_sms
    actions:
      - action: conversation.process
        data:
          text: "{{ trigger.event.data.message }}"
      - action: netgear_lte.delete_sms
        data:
          host: "{{ trigger.event.data.host }}"
          sms_id: "{{ trigger.event.data.sms_id }}"
```
