---
title: 区域
description: 将您的设备和实体分组到区域中，并将区域分组到楼层中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /dashboards/area/
  - title: 区域卡片
  - docs: /docs/organizing/
  - docs: /docs/organizing/labels/
  - title: 标签
  - docs: /docs/organizing/categories/
  - title: 类别
  - docs: /template-functions/#area
  - title: Using areas in templates
  - docs: /dashboards/dashboards/#overview-dashboard
  - title: Overview dashboard
search: false
---

# 区域

Home Assistant 中的区域（area）是对 设备 和 实体 的逻辑分组，旨在与您家中物理世界的区域（或房间）相对应。区域允许您通过一个动作来控制整组设备。

例如，“客厅”区域将您客厅中的设备和实体分组在一起。这样您就可以通过一个动作关闭客厅的所有灯光。要了解当您选择一个区域时 Home Assistant 会包含哪些实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

区域可以分配给 楼层。区域还可用于自动生成卡片，例如[区域卡片](/home-assistant/dashboards/area/)。

## 创建区域

按照以下步骤在**区域**视图中创建新区域。

1. 前往 [![Open **设置** > **区域、标签与地理位置区域** in your Home Assistant instance.](https://my.home-assistant.io/badges/areas.svg)](https://my.home-assistant.io/redirect/areas/)，然后选择**添加** > **创建区域**。
2. 在对话框中，输入区域详情：
   - 为区域指定一个**名称**（必填）。
   - 在**图标**下，从 [Material Design Icons (MDI)](https://pictogrammers.com/library/mdi/) 中选择一个图标。
   - 在**楼层**下，将区域分配给一个楼层。
     - 如果您尚未创建楼层，可以[创建新楼层](/home-assistant/docs/organizing/floors/#creating-a-floor)。
   - 在**添加标签**下，添加 标签。
   - 选择**添加图片**以添加代表该区域的图像。
   - 在**别名**下，添加替代名称。
     - 别名是[语音助手](/home-assistant/voice_control/aliases/)中用于指代区域、实体或楼层的替代名称。

    ![创建区域对话框](/home-assistant/images/organizing/create_area_01.png)
3. 选择**创建**。
   - 结果：新区域已创建。

## 将区域分配到楼层并添加标签

如果某个区域尚未分配给 楼层，它将显示在**其他区域**部分中。按照以下步骤将区域分配到楼层。

1. 前往 [![Open **设置** > **区域、标签与地理位置区域** in your Home Assistant instance.](https://my.home-assistant.io/badges/areas.svg)](https://my.home-assistant.io/redirect/areas/)。
2. 将区域卡片拖放到目标楼层。
   - 或者，在区域卡片上选择编辑 [mdi:edit] 按钮，然后分配 楼层 和 标签。

## 将设备或实体分配到区域

当您将设备分配到某个区域时，其实体也会位于该区域中，除非您将某个实体分配到其他区域。

### 将设备分配到区域

1. 前往 [![Open **设置** > **设备与服务** > **设备** in your Home Assistant instance.](https://my.home-assistant.io/badges/devices.svg)](https://my.home-assistant.io/redirect/devices/)，然后选择该设备。
2. 在右上角，选择编辑 [mdi:pencil] 按钮。
3. 在**区域**下，选择区域，然后选择**更新**。
   - 结果：该设备及其实体已位于该区域中。

### 将实体分配到与其设备不同的区域

1. 前往 [![Open **设置** > **设备与服务** > **实体** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/)，然后选择该实体。
2. 选择设置 [mdi:cog] 按钮。
3. 关闭**使用设备区域**，选择区域，然后选择**更新**。
   - 没有自己名称的实体始终使用其设备所在的区域。

An entity with its own area belongs to that area, for example, when you target the area in an automation.
Assigning an entity its own area also has these effects:

- The entity keeps its own area when you move its device to another area later.
  To make the entity follow the area of its device again, turn on **Use device area** in the entity settings.
- By default, the entity is shown with its own name, without the name of its device.
  For example, the `Outdoor temperature` sensor of a device called `Heating controller` is shown as `Outdoor temperature` instead of `Heating controller Outdoor temperature`.
  For more information, refer to [Default name](/home-assistant/dashboards/naming/#default-name).

## Assigning an area to multiple items

您可以在 自动化、场景、脚本 和 设备 页面中一次将区域分配给多个项目。

1. 根据您要分配的内容，前往以下页面之一：
   - 对于自动化、脚本或场景，前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/) 并打开相应的标签页。
   - 对于设备，前往 [![Open **设置** > **设备与服务** > **设备** in your Home Assistant instance.](https://my.home-assistant.io/badges/devices.svg)](https://my.home-assistant.io/redirect/devices/)。
2. 可选：要仅列出尚未分配区域的项目，请按**无区域**[筛选表格](/home-assistant/docs/organizing/tables#filtering-items-in-a-table)。
3. 在列表中，[选择所有](/home-assistant/docs/organizing/tables#selecting-multiple-items-in-a-table)您要分配到某个区域的项目。

    ![显示如何将多个设备分配到某个区域的截图](/home-assistant/images/organizing/area_assign_devices.png)

4. 在右上角，选择**移动到区域**，并从列表中选择目标区域。

## 从设备仪表盘将区域分配给设备

**概览**仪表盘有一个**设备**磁贴，显示所有未分配到区域的设备。仅当某些设备没有区域时才会显示该磁贴。

1. 在侧边栏中，选择**概览**。
2. 选择**设备**磁贴。
3. 对于您的设备，选择**分配区域**，并从列表中选择目标区域。

   ![概览仪表盘上设备卡片的截图，显示未分配设备的分配区域操作](/home-assistant/images/organizing/devices-dashboard-assign-area.png)

## 编辑区域

按照以下步骤编辑区域。

1. 前往 [![Open **设置** > **区域、标签与地理位置区域** in your Home Assistant instance.](https://my.home-assistant.io/badges/areas.svg)](https://my.home-assistant.io/redirect/areas/)，然后在区域卡片上选择编辑 [mdi:edit] 按钮。
2. 在对话框中，调整您要更改的区域详情：
   - 编辑区域**名称**。
   - 在**图标**下，从 [Material Design Icons (MDI)](https://pictogrammers.com/library/mdi/) 中选择一个图标。
   - 在**楼层**下，将区域分配给一个楼层。
     - 如果您尚未创建楼层，可以[创建新楼层](/home-assistant/docs/organizing/floors/#creating-a-floor)。
   - 在**添加标签**下，添加或移除 标签。
   - 选择**添加图片**以添加代表该区域的图像。
   - 在**别名**下，添加替代名称。
     - 别名是[语音助手](/home-assistant/voice_control/aliases/)中用于指代区域、实体或楼层的替代名称。
   - 在**相关传感器**下，选择代表该区域的**温度传感器**和**湿度传感器**。

## 从区域仪表盘编辑区域

您也可以在区域仪表盘上编辑区域详情。

1. 在侧边栏中，选择**概览**。
2. 选择该区域。
3. 在右上角，选择编辑 [mdi:edit] 按钮。
4. 在**更新区域**对话框中，[编辑区域详情](#editing-an-area)。

## 在内置仪表盘上重新排序区域

请按照以下步骤在内置仪表盘（例如 **概览**、**灯光** 和 **安全**）上重新排列楼层和区域。

1. 转到 [![Open **Settings** > **Areas, labels & zones** in your Home Assistant instance.](https://my.home-assistant.io/badges/areas.svg)](https://my.home-assistant.io/redirect/areas/)。
2. 通过以下方式之一重新排列楼层和区域：
   - 拖放楼层和区域。
   - 在楼层旁边，或 **其他区域** 部分旁边，选择 **菜单** [mdi:dots-vertical] > **重新排序**。
     - 在对话框中，移动楼层或区域。
     - 选择 **保存**。

## 将吸尘器发送到指定区域

如果您的吸尘器支持区域清扫，您可以[设置自动化以将吸尘器发送到特定区域](/home-assistant/integrations/vacuum/#creating-an-automation-to-send-the-vacuum-to-clean-specific-areas)。

## 删除区域

按照以下步骤删除区域。该区域将从其所属的楼层中移除，所有分配到该区域的设备将变为未分配状态。如果您在自动化或脚本中将该区域用作目标，或在语音助手中使用它，这些功能将不再起作用。

1. Go to [![Open **Settings** > **Areas, labels & zones** in your Home Assistant instance.](https://my.home-assistant.io/badges/areas.svg)](https://my.home-assistant.io/redirect/areas/) and select the area card.
2. In the top-right corner, select **Menu** [mdi:dots-vertical] > **Delete**.
3. To confirm, select **Delete**.
   - Result: The area is deleted. Its devices are no longer assigned to any area.
4. Adjust or delete the automations and scripts that used this area, and assign its devices to a new area.

## Troubleshooting

<details>
<summary>实体……有区域但没有自己的名称</summary>

### Symptom: "Entity … has an area but no name of its own"

Under [![Open **Settings** > **System** > **Repairs** in your Home Assistant instance.](https://my.home-assistant.io/badges/repairs.svg)](https://my.home-assistant.io/redirect/repairs/), Home Assistant shows **Entity … has an area but no name of its own**. The title shows the entity ID of the affected entity.

#### Description

An entity without a name of its own is the main entity of its device.
It represents the device, so it's shown with the name of the device and always uses the area of the device.
The affected entity has no name of its own, but it has an area of its own, and Home Assistant doesn't support that combination.
This can happen, for example, when the integration that provides the entity removes the entity's name.

#### Resolution

Decide whether the entity should stay the main entity of its device, or have its own name and area:

1. In the repair, select **entity settings**.
2. Choose one of the following:
   - To keep the entity as the main entity of its device, turn on **Use device area**.
     The entity is then in the same area as its device, and is still shown with the name of the device.
   - To keep the entity in its own area, turn off **Main entity of the device**, and enter a **Name** for the entity.
     The entity then keeps its own area, and is shown with its own name, without the name of the device.
     For more information, refer to [Recommendations on entity naming and related elements](/home-assistant/docs/configuration/customizing-entities/#recommendations-on-entity-naming-and-related-elements).
3. Select **Update**.
   - Result: The repair goes away.

</details>
