---
title: Notifications for Android TV / Fire TV
ha_release: 0.32
ha_domain: nfandroidtv
ha_integration_type: service
ha_category:
  - Push notifications
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@tkdrob'
ha_platforms:
  - notify
description: Android TV / Fire TV 通知 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Notifications for Android TV / Fire TV

[Notifications for Android TV](https://play.google.com/store/apps/details?id=de.cyberdream.androidtv.notifications.google) 和 [Notifications for Fire TV](https://www.amazon.com/Christian-Fees-Notifications-for-Fire/dp/B00OESCXEK) 的通知集成。您可以使用此集成向您的 Android TV 设备发送通知。包含消息内容的覆盖层会显示一段可配置的秒数，然后再次消失。还支持发送图片（例如，安防摄像头画面）和自定义图标。图标本质上与图片相同（支持 Android TV 支持的任何图片格式），但图标显示得较小，并位于通知的左侧，而图片则显示得较大，并位于通知的上方。

这些通知处于您的 Android TV 设备的全局范围内。无论正在运行哪个应用程序，它们都会显示。

在设置时请注意，这里有两个应用程序：一个用于您的智能手机发送通知（此平台不需要），另一个用于您的 Android TV 设备接收通知。您的 Android TV 设备应用商店中提供的应用程序是显示从 Home Assistant 发送的通知所需的应用程序。应用内购买仅适用于 Android 智能手机客户端，因此从 Home Assistant 推送通知没有任何限制。

## 前提条件

请确保您电视上的应用程序已启用以下权限：

- **通知访问权限**
- **显示在其他应用上层**

在某些电视上，打开应用程序并按照其设置向导操作时，会提示您授予这些权限。更改这些权限后，您可能需要重启电视。

## 配置

要将 Notifications for Android TV / Fire TV service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nfandroidtv)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nfandroidtv) 按钮。

- 搜索 **Notifications for Android TV / Fire TV** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

### 发送通知

**Notifications for Android TV / Fire TV** 集成 会为每台已配置的电视添加一个 notify 实体，例如 `notify.my_android_tv`。要在您的电视上显示通知，请使用 [**发送通知消息**](/home-assistant/actions/notify.send_message/)（`notify.send_message`）动作，并选择您电视的 notify 实体作为目标。如需更可自定义的通知，请改用 [**Notifications for Android TV / Fire TV: 发送通知消息**](/home-assistant/actions/nfandroidtv.send_message/)（`nfandroidtv.send_message`）。

您可以发送基本消息，也可以添加图片和图标，用于摄像头快照、提醒和状态更新。

要从自动化或脚本发送通知：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **发送通知消息**。
6. 在 **目标** 下，选择您电视的 notify 实体。
7. 输入 **消息** 并设置其他任何选项。
8. 选择 **保存**。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: notify.send_message
  target:
    entity_id: notify.my_tv
  data:
    title: "Just a reminder"
    message: "You are awesome!"
```

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 自动化示例

这些示例展示了如何在自动化中使用电视 notify 实体。请将示例实体 ID 替换为您 Home Assistant 实例中的实体 ID。

### 自动化：显示门铃通知

当门铃响起时，在电视上显示带有摄像头快照的通知。

- **触发器**：门铃响起
  - **目标**：前门门铃
- **动作**：通过 `nfandroidtv.send_message` 发送通知
  - **目标**：客厅电视（`notify.living_room_tv`）
  - **消息**：有人在前门。
  - **图片**：来自 `camera.front_door` 的快照
  - **持续时间**：4 秒
  - **位置**：左下角

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Show doorbell notification on the TV"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  actions:
    - action: nfandroidtv.send_message
      target:
        entity_id: notify.living_room_tv
      data:
        message: "Someone is at the front door."
        image:
          media_content_id: media-source://camera/camera.front_door
          media_content_type: application/vnd.apple.mpegurl
        duration:
          seconds: 4
        position: "bottom-left"
```

</details>

</details>
