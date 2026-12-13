---
title: To-do list
ha_domain: todo
ha_release: 2023.11
related:
  - docs: /integrations/local_todo
  - title: 本地待办列表集成文档
  - docs: /dashboards/todo-list/
  - title: 待办列表卡片
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 在 Home Assistant 中使用待办列表的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# To-do list

**待办列表**（To-do list）集成 提供待办列表 实体，允许其他集成将待办列表集成到 Home Assistant 中。待办列表显示在**待办列表**仪表盘上，用于跟踪条目及其是否已完成。

:::note
**构建块集成**

此 to-do list 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 to-do list 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 to-do list 构建块所提供的功能。
:::

例如，[本地待办](/home-assistant/integrations/local_todo/) 是一个完全本地的集成，可在您的 Home Assistant 实例中创建待办列表和任务；[购物清单](/home-assistant/integrations/shopping_list) 专门用于购物，可以通过 Assist 添加条目；或者其他集成则与提供待办列表数据的在线服务协同工作。

## 查看和管理待办列表

每个待办列表在 Home Assistant 中都表示为它自己的实体，可以在待办列表仪表盘上查看和管理。您可以在 Home Assistant 实例的主侧边栏中找到待办列表仪表盘。

## 待办列表状态

待办列表实体的 状态 是列表中未完成条目的数量，例如 `3`。

此外，该实体还可以具有以下状态。每个条目显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不可知。

## 向指定列表添加条目的蓝图

此蓝图允许您创建一个脚本，将条目添加到预先配置的待办列表中。

[![Open **Import blueprint** in your Home Assistant instance.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/)

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 待办列表自动化示例

待办列表触发器和条件使您更容易对列表中的变化做出反应，或检查列表是否仍需要关注。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当有人添加购物条目时发送通知

如果您与家人共享购物清单，此自动化可以在有人添加新条目时立即通知您。

- **触发器**：待办条目已添加
  - **目标**：购物清单
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>购物清单通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify me when a shopping item is added"
  triggers:
    - trigger: todo.item_added
      target:
        entity_id: todo.shopping_list
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          A new item was added to the shopping list.
```

</details>

</details>

### 自动化：当晚间清单完成时锁上前门

如果您在 Home Assistant 中维护一份晚间清单，此自动化会在最后一项任务标记为完成后锁上前门。

- **触发器**：待办条目已完成
- **条件**：所有待办条目已完成
  - **目标**：晚间清单
- **动作**：锁定门锁

<details>
<summary>晚间清单完成后上锁的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lock the front door when the evening checklist is done"
  triggers:
    - trigger: todo.item_completed
      target:
        entity_id: todo.evening_checklist
  conditions:
    - condition: todo.all_completed
      target:
        entity_id: todo.evening_checklist
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
```

</details>

</details>
