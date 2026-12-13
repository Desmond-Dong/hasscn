---
title: Prowl
ha_release: 0.52
ha_domain: prowl
ha_integration_type: service
ha_category:
  - Push notifications
ha_iot_class: Cloud Push
ha_config_flow: true
ha_platforms:
  - notify
description: 关于如何将 Prowl 通知添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Prowl

**Prowl** 集成 集成使用 [Prowl](https://www.prowlapp.com/) 将推送通知从 Home Assistant 发送到您的 iOS 设备。

## 前提条件

前往 [Prowl 网站](https://www.prowlapp.com/) 并创建一个新的 API 密钥。

## 配置

要将 Prowl service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=prowl)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=prowl) 按钮。

- 搜索 **Prowl** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：您在 Prowl 网站上创建的 Prowl API 密钥。

## 发送通知

**Prowl** 集成为每个已配置的 API 密钥添加一个 notify 实体 实体。要发送通知，请使用 [**Send a notification message**](/home-assistant/actions/notify.send_message/)（`notify.send_message`）动作 动作，并选择 Prowl notify 实体作为目标。要设置优先级或附加 URL，请改用 [**Prowl: Send message**](/home-assistant/actions/prowl.send_message/)（`prowl.send_message`）动作。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: notify.send_message
  target:
    entity_id: notify.prowl
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
```

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## Prowl 自动化示例

您可以使用此集成，在您家中发生某些事情时向您的 iOS 设备发送推送通知。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：前门打开时发送通知

此自动化在前门打开时发送一条高优先级通知。

- **触发器**：门被打开
  - **目标**：前门（`binary_sensor.front_door`）
- **动作**：发送消息
  - **目标**：Prowl（`notify.prowl`）
  - **优先级**：高

<details>
<summary>前门打开时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Prowl: front door opened"
  triggers:
    - trigger: door.opened
      target:
        entity_id: binary_sensor.front_door
  actions:
    - action: prowl.send_message
      target:
        entity_id: notify.prowl
      data:
        title: "Front door"
        message: "The front door was opened."
        priority: high
```

</details>

</details>

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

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
