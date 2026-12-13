---
title: Ridwell
ha_release: 2021.12
ha_domain: ridwell
ha_integration_type: service
ha_category:
  - Local services
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@bachya'
ha_platforms:
  - calendar
  - diagnostics
  - sensor
  - switch
description: 设置 Ridwell 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ridwell

**Ridwell** 集成 集成允许用户跟踪在 [Ridwell](https://www.ridwell.com) 上安排的垃圾回收取件。

## 配置

要将 Ridwell service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ridwell)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ridwell) 按钮。

- 搜索 **Ridwell** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 选项

要为 Ridwell 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Ridwell 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

### 事件摘要详情

日历事件摘要可以自定义，以显示有关某次取件的不同详情。

以下选项可用于自定义文本。每个选项还会在下面的单独章节中详细介绍。

- **`取件状态`**：当天发生的单次取件的当前状态 _（默认选项）_
- **`轮换类别`**：为该次取件选择的轮换类别的名称
- **`无详情`**：事件标题后不会显示任何文本

#### 取件状态

单次取件的常见状态包括：
- `initialized`：可供客户选择加入取件
- `scheduled`：已选择加入；Ridwell 会在当天将您纳入其路线
- `notified`：Ridwell 已尝试联系尚未选择加入即将进行的取件的客户
- `skipped`：之前已安排但后来被取消安排（已取消）

#### 轮换类别

一旦取件成功安排，轮换类别将会显示。

如果取件没有 `scheduled` 状态，日历事件将显示[取件状态](#pickup-status)下描述的**取件状态**值，直到该取件具有 `scheduled` 状态。

#### 无详情

日历标题将仅显示 "Ridwell Pickup"，但各种取件类型的完整详情仍会包含在事件的描述中。

:::note
更改此选项后，Ridwell 集成将会重新加载。

您可能会注意到 Ridwell 日历短暂消失，然后以新格式的日历事件重新出现。
:::

## 日历

日历传感器包含一个 `calendar` 状态属性，其中包含：

- Ridwell 日历的名称。
- 事件是否为全天事件（布尔值）。
- 日历事件的开始时间。从午夜开始。
- 事件的结束时间。到午夜结束。
- 事件的位置。
- 所取物品的描述。
- 日历事件的友好名称。

例如：

```yaml
message: Ridwell Pickup (scheduled)
all_day: true
start_time: 2024-07-26 00:00:00
end_time: 2024-07-27 00:00:00
location:
description: Pickup types: Light Bulbs (quantity: 1), Hand Tools (quantity: 1), Batteries (quantity: 1), Threads (quantity: 1), Plastic Film (quantity: 1)
friendly_name: Ridwell
```

## 取件类型

取件传感器包含一个 `pickup_types` 状态属性，其中包含：

- 此特定事件中要取走的物品
- 每件物品的类别
- 每件物品的数量

例如：

```json
{
  "Latex Paint": {
    "category": "add_on",
    "quantity": 7
  },
  "Beyond the Bin": {
    "category": "add_on",
    "quantity": 2
  },
  "Fluorescent Light Tubes": {
    "category": "add_on",
    "quantity": 1
  },
  "Winter Coats and Jackets": {
    "category": "rotating",
    "quantity": 1
  },
  "Light Bulbs": {
    "category": "standard",
    "quantity": 1
  },
  "Batteries": {
    "category": "standard",
    "quantity": 1
  },
  "Threads": {
    "category": "standard",
    "quantity": 1
  },
  "Plastic Film": {
    "category": "standard",
    "quantity": 1
  }
}
```

## 故障排除

:::tip
Ridwell 集成大约每小时检查一次来自您的 Ridwell 账户的更新信息。

**对取件的更改可能需要长达 60 分钟才会显示在 Home Assistant 中。**
:::

如果 Home Assistant 中的取件信息与您 Ridwell 账户的最近更改不匹配，您可以通过重新加载 Ridwell 集成来手动触发对新详情的检查。在集成概览页面上，从您想要刷新的特定账户实例的选项菜单中选择**重新加载**。

## 移除集成

此集成遵循标准的集成移除步骤。

:::note
从 Home Assistant 中移除此集成不会终止或影响您的付费订阅。
:::

由此集成安排或修改的任何取件在移除集成后仍会保留，并且可以继续使用 Ridwell 网站或应用程序进行管理。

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
