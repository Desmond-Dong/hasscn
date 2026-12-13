---
title: Remember The Milk
ha_release: 0.57
ha_domain: remember_the_milk
related:
  - docs: /integrations/todo
  - title: 待办事项列表集成文档
  - docs: /integrations/#to-do-list
  - title: 待办事项列表集成列表
  - docs: /dashboards/todo-list/
  - title: 待办事项列表卡片
ha_integration_type: service
ha_category:
  - Calendars & to-dos
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@MartinHjelmare'
ha_platforms:
  - todo
description: 在 Home Assistant 中使用 Remember The Milk 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Remember The Milk

**Remember The Milk** 集成 集成将您的 [Remember The Milk](https://www.rememberthemilk.com)（<abbr title="Remember The Milk">RTM</abbr>）账户连接到 Home Assistant。您的 RTM 列表会以[待办事项列表](/home-assistant/integrations/todo/)的形式显示在 Home Assistant 中，因此您可以从**待办事项列表**仪表盘或[**待办事项列表**卡片](/home-assistant/dashboards/todo-list/)管理列表项，并通过自动化添加任务。该集成支持连接多个 Remember The Milk 账户。

## 前提条件

您需要一个 Remember The Milk 账户、一个 API 密钥和一个共享密钥。

1. 登录您的 [Remember The Milk 账户](https://www.rememberthemilk.com)。
2. 申请 [API 密钥](https://www.rememberthemilk.com/services/api/keys.rtm)。密钥获批后，您还会收到一个共享密钥。

## 配置

要将 Remember The Milk service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=remember_the_milk)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=remember_the_milk) 按钮。

- 搜索 **Remember The Milk** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：您的 Remember The Milk API 应用的 API 密钥。
- **`Shared secret`**：您的 Remember The Milk API 应用的共享密钥。

输入 API 密钥和共享密钥后，Home Assistant 会显示一个**授权**链接。选择该链接，在 Remember The Milk 网站上允许 Home Assistant 访问您的 Remember The Milk 账户。完成授权后，返回 Home Assistant 并选择**提交**以完成设置。

要连接多个账户，请为每个 Remember The Milk 账户再次添加该集成。

## 待办事项列表

您的每个 Remember The Milk 列表都会在 Home Assistant 中显示为一个[待办事项列表](/home-assistant/integrations/todo/)实体。您可以从[**待办事项列表**仪表盘卡片](/home-assistant/dashboards/todo-list/)查看和管理您的列表。

您的列表会与 Remember The Milk 账户双向保持同步。在 Home Assistant 中创建、重命名或删除列表会反映到您的 RTM 账户中，反之亦然。智能列表、已归档列表、已锁定列表和已删除列表不会同步。

每个待办事项列表项支持摘要、可选的截止日期或截止日期和时间，以及可选的描述。

### 添加列表

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Remember The Milk** 集成。
2. 选择**添加列表**。
3. 输入列表名称。您的 Remember The Milk 账户中也会创建一个同名的新列表。

### 重命名列表

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Remember The Milk** 集成。
2. 在要重命名的列表旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择**重新配置**。
3. 输入新名称。该列表在您的 Remember The Milk 账户中也会被重命名。

### 移除列表

在 Home Assistant 中移除列表也会将其从您的 Remember The Milk 账户中删除。

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Remember The Milk** 集成。
2. 在要移除的列表旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择**删除**。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 自动化示例

下面是一个自动化示例：当 `sensor.mysensor` 为 `on` 时创建一个新任务，并在传感器报告 `off` 时完成该任务。这样可以提醒您将其关闭。通过使用 `entity_id` 作为任务的 ID，您也可以将同一规则用于多个传感器。

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Match fan to ceiling light"
    - triggers:
        - trigger: state
          entity_id: sensor.mysensor
          to: "on"
      actions:
        - action: remember_the_milk.my_rtm_username_create_task
          data:
            name: "Please switch off {{ trigger.entity_id }}"
            id: "{{ trigger.entity_id }}"
    - triggers:
        - trigger: state
          entity_id: sensor.mysensor
          to: "off"
      actions:
        - action: remember_the_milk.my_rtm_username_complete_task
          data:
            id: "{{ trigger.entity_id }}"
```

</details>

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

## 免责声明

此集成使用了 Remember The Milk API，但并未获得 Remember The Milk 的认可或认证。
