> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Shopping list

The **Shopping list** integration keeps a shopping list in Home Assistant.
During onboarding, Home Assistant sets it up for you.
The list is a to-do entity called **Shopping list**.

You find the list on the **To-do lists** dashboard in the sidebar.
To show it on another dashboard, add a [To-do list card](/home-assistant/dashboards/todo-list/index.md).
With [Assist](/home-assistant/voice_control/index.md), you can add items with your voice.
For example, say "Add eggs to my shopping list."

The Shopping list integration has one list, and you can set it up only once.
For more lists, add the [Local to-do](/home-assistant/integrations/local_todo/index.md) integration, once for each list.

## 配置

要将 Shopping list integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=shopping_list)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=shopping_list) 按钮。

- 搜索 **Shopping list** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/index.md)。

## 在自动化中使用

Home Assistant fires a `shopping_list_updated` event when the list or an item on it changes.
An automation can react to this event.
For example, it can send a notification when someone adds an item to the list.
When you select the notification in the [Home Assistant Companion app](https://companion.home-assistant.io/), it opens the list.

The event has the following data:

- `action`: What changed. It has one of the following values:
  - `add`: A new item is added.
  - `update`: An item is updated (unless using the `shopping_list.complete_item` action, or one of the whole list actions).
  - `complete`: An item is completed (using the `shopping_list.complete_item` action only).
  - `remove`: An item is removed.
  - `clear`: The completed items are removed from the list.
  - `sorted`: The items are sorted by name.
  - `reorder`: An item is moved to another place in the list.
  - `update_list`: All items are updated, for example with the `shopping_list.complete_all` or `shopping_list.incomplete_all` actions.
- `item`: The item that changed. For the `clear`, `sorted`, `reorder`, and `update_list` actions, the event has no item. The item has the following data:
  - `item.id`: The unique ID of the item.
  - `item.name`: The text of the item, for example `Milk`.
  - `item.complete`: `true` if the item is marked as complete, otherwise `false`.

```yaml
alias: "Notify on new shopping list item"
triggers:
  - trigger: event
    event_type: shopping_list_updated
    event_data:
      action: "add"
actions:
  - action: notify.notify
    data:
      message: "{{ trigger.event.data.item.name }} has been added to the shopping list"
      data:
        clickAction: "/todo?entity_id=todo.shopping_list"
        url: "/todo?entity_id=todo.shopping_list"
```
