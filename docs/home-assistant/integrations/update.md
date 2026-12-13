---
title: Update
ha_release: 2022.4
ha_domain: update
related:
  - docs: /common-tasks/general/updating/
  - title: 更新 Home Assistant、应用和设备
  - docs: /docs/configuration/customizing-entities/
  - title: 自定义设备
  - docs: /dashboards/
  - title: 仪表盘
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中使用更新实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Update

更新（update）实体 是一种实体，用于指示设备或服务是否有可用更新。这可以是任何更新，包括灯泡或路由器等设备的固件更新，或附加组件（add-on）、容器等软件更新。

:::note
**构建块集成**

此 update 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 update 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 update 构建块所提供的功能。
:::

要查看提供更新实体的 集成 列表，请在集成页面上选择[“更新”分类](/home-assistant/integrations/#update)。

## 更新状态

更新 实体 的 状态 显示是否有可用更新。每一项都显示你在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果你编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **有可用更新**（`on`）：有更新的版本可用。
- **已是最新**（`off`）：已安装的版本是最新版本，或者你跳过了最新版本。

此外，该实体还可能具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

以下状态属性提供了有关更新状态的更多信息：

- `title`：可用软件或固件的标题/名称。由于设备名称或实体名称可以在 Home Assistant 中更改，此标题将提供软件或固件的实际名称。
- `installed_version`：当前已安装并正在使用的版本。
- `latest_version`：可供安装的最新版本。
- `skipped_version`：如果跳过了某个版本的更新，则会设置此属性，并包含被跳过的实际版本。
- `release_summary`：可用更新的发行说明摘要。
- `release_url`：指向可用更新完整发布公告的链接。

## 安装更新

要安装、跳过或检查更新，请参阅[更新 Home Assistant、应用和设备](/home-assistant/common-tasks/general/updating/)。

## 设备类别

设备类别（device class）告诉 Home Assistant 更新是否针对设备的固件。Home Assistant 使用设备类别来选择默认名称 **固件**。

提供更新实体的集成会设置设备类别。当你使用[模板辅助元素](/home-assistant/integrations/template/)自行创建更新实体时，可以选择设备类别。

### 自动化和模板中的设备类别

- 自动化：设备类别不会改变更新实体在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。使用存储的值，例如 `firmware`。例如，你可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

每一项都显示你在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。

- 无设备类别：通用软件更新。这是默认值。
- **固件**（`firmware`）：针对设备固件的更新。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 更新自动化示例

当你想及时了解可用更新或在合适的时机采取行动时，更新实体会非常有用。以下是一些帮助你入门的示例。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当更新可用时发送通知

如果设备或服务有可用更新，此自动化会立即向你的手机发送通知。

- **触发器**：更新变为可用
  - **目标**：办公室路由器更新
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>新更新通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send a notification when an update becomes available"
  triggers:
    - trigger: update.became_available
      target:
        entity_id: update.office_router_firmware
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Update available"
        message: >
          A new update is available for the office router.
```

</details>

</details>

### 自动化：在晚上安装仍然可用的更新

如果你希望在更安静的时间安装更新，此自动化会在每天晚上检查更新是否仍然可用，并开始安装。

- **触发器**：时间：21:00
- **条件**：更新可用
  - **目标**：办公室路由器更新
- **动作**：安装更新

<details>
<summary>晚上安装更新的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Install an update during the evening if it is still available"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: update.is_available
      target:
        entity_id: update.office_router_firmware
  actions:
    - action: update.install
      target:
        entity_id: update.office_router_firmware
```

</details>

</details>
