---
title: AnyList
ha_release: 2026.11
ha_domain: any_list
related:
  - docs: /integrations/todo/
  - title: 待办事项列表集成文档
  - docs: /dashboards/todo-list/
  - title: 待办事项列表卡片
  - url: https://www.anylist.com/
  - title: AnyList
ha_integration_type: service
ha_category:
  - Shopping & groceries
  - Calendars & to-dos
ha_iot_class: Cloud Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@BookCatKid'
ha_platforms:
  - todo
description: 将 AnyList 购物清单与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AnyList

**AnyList** 集成 集成将您的 [AnyList](https://www.anylist.com/) 购物清单连接到 Home Assistant。每个 AnyList 购物清单都由一个 Home Assistant 待办事项列表实体（entity）表示。

您可以在 Home Assistant 中添加、重命名、完成、重新打开、编辑和删除购物清单项目。在 AnyList 中创建、重命名或删除的清单会自动反映到 Home Assistant 中，无需重新配置集成。

## 您可以用这个集成做什么

- 在 Home Assistant 仪表盘上查看您的购物清单，同时在 AnyList 应用中管理相同的清单。
- 当设备报告需要更换耗材时，自动将其添加到购物清单。
- 当您的购物清单中未完成项目足够多、值得安排一次购物时，收到提醒。

## 前提条件

您需要一个带有电子邮箱地址和密码的 AnyList 账户。

## 配置

要将 AnyList service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=any_list)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=any_list) 按钮。

- 搜索 **AnyList** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 配置参数

- **`Email`**：与您的 AnyList 账户关联的电子邮箱地址。
- **`Password`**：用于登录您的 AnyList 账户的密码。

## 支持的功能

### 待办事项列表

该集成为每个 AnyList 购物清单创建一个待办事项列表实体。实体状态是该清单中未完成项目的数量。

以下项目属性会被同步：

- 项目名称
- 已完成或未完成状态
- 描述

## AnyList 自动化示例

这些示例使用实体 ID 为 `todo.groceries` 的 AnyList 购物清单。请将其替换为您自己清单的实体 ID。您可以在 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/) 下创建这些自动化。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：将电池添加到您的购物清单

如果设备有一个报告电池电量的传感器，您可以在电量低于 20% 时将替换电池添加到 AnyList。请将 `sensor.front_door_battery` 替换为您的电池传感器，并将项目名称更改为您需要的电池类型。

- **触发器**：数值状态越过阈值
  - **实体**：前门电池
  - **低于**：`20`
- **动作**：添加待办事项列表项目
  - **目标**：您的 AnyList 购物清单
  - **项目名称**：`Replacement batteries`

<details>
<summary>添加替换电池的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Add replacement batteries to AnyList"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.front_door_battery
      below: 20
  actions:
    - action: todo.add_item
      target:
        entity_id: todo.groceries
      data:
        item: "Replacement batteries"
```

</details>

</details>

### 自动化：提醒自己去购物

每个 AnyList 待办事项列表的状态显示未完成项目的数量。当未完成项目的数量从少于 10 增加到 10 或更多时，此自动化会在 Home Assistant 中创建一条通知。

- **触发器**：数值状态越过阈值
  - **实体**：食品杂货清单
  - **高于**：`9`
- **动作**：Persistent Notification：创建持久通知
  - **消息**：`There are at least 10 items on the grocery list.`
  - **标题**：`Time to go shopping`

<details>
<summary>购物提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Remind me to go shopping"
  triggers:
    - trigger: numeric_state
      entity_id: todo.groceries
      above: 9
  actions:
    - action: persistent_notification.create
      data:
        title: "Time to go shopping"
        message: "There are at least 10 items on the grocery list."
```

</details>

</details>

## 数据更新

在 Home Assistant 中所做的更改会立即发送到 AnyList。在 AnyList 中所做的更改通过 AnyList 的实时连接传送到 Home Assistant，无需定期轮询。

## 已知限制

该集成仅公开 AnyList 购物清单。不包含食谱和膳食计划。

### 非官方 API

AnyList 不提供公开 API。对 AnyList 服务的更改可能会暂时影响该集成，直到其更新为止。

### 互联网连接

由于所有数据都通过 AnyList 的云服务同步，因此需要互联网连接。

## 故障排除

<details>
<summary>无法连接到 AnyList</summary>

### 症状：“连接失败”或购物清单不可用

Home Assistant 在设置过程中显示“连接失败”，或者您的 AnyList 实体变为不可用。

#### 描述

Home Assistant 无法访问 AnyList 云服务，这可能是网络问题或服务临时中断导致的。

#### 解决方法

1. 检查 Home Assistant 是否有互联网连接。
2. 检查您的购物清单在 AnyList 应用或网站上是否可以访问。如果 AnyList 暂时不可用，请在服务恢复后重试。
3. 如果连接恢复后问题仍然存在，请在 [![Open **Settings** > **System** > **Logs** in your Home Assistant instance.](https://my.home-assistant.io/badges/logs.svg)](https://my.home-assistant.io/redirect/logs/) 中检查与 AnyList 相关的错误。

</details>

<details>
<summary>缺少一个购物清单</summary>

### 症状：缺少一个 AnyList 购物清单

在 AnyList 中可见的清单没有作为待办事项列表出现在 Home Assistant 中。

#### 描述

Home Assistant 仅显示设置时所使用的 AnyList 账户中的购物清单。尚未同步的清单不会显示。

#### 解决方法

1. 检查缺失的清单是否为购物清单。不支持食谱和膳食计划。
2. 确认 Home Assistant 已连接到包含该清单的 AnyList 账户。
3. 如果清单仍然没有出现，请在 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下重新加载 AnyList 集成，以请求一次新的同步。

</details>

## 移除集成

按照以下步骤可以移除此集成：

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
