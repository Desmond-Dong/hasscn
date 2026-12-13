---
title: Yardian
ha_release: 2023.9
ha_domain: yardian
ha_integration_type: device
ha_category:
  - Garden & plants
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@aeon-matrix'
ha_platforms:
  - binary_sensor
  - button
  - sensor
  - switch
description: 如何在 Home Assistant 中集成 Yardian 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Yardian

**Yardian** 集成 允许您控制 [Yardian 智能洒水控制器](https://yardian.com/products/yardian-pro-smart-sprinkler-controller/)。

目前 Home Assistant 支持以下平台：

- 开关（Switch）- 允许您查看区域（zone）的状态并进行控制。
- 二元传感器（Binary sensor）- 显示洒水状态以及待机和防冻诊断信息。提供按区域启用的诊断信息，但[默认为禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 配置

要将 Yardian device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=yardian)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=yardian) 按钮。

- 搜索 **Yardian** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

在配置过程中，您需要手动设置 **Host** 和 **Access Token**。您可以在 [Yardian App](https://yardian.com/app/) 中找到它们。

![Yardian Host/Token Location](/home-assistant/images/integrations/yardian/yardian_config_flow.jpg)

## 支持的功能

**Yardian** 集成提供以下实体。

### 二元传感器

- **Watering running**：当某个区域正在灌溉时为 `on`。
- **Standby**：当控制器处于待机模式时为 `on`。
- **Freeze prevent**：当控制器启用防冻功能时开启。
- **Zone enabled**：如果某个区域已启用则为 `On`。这些实体默认为禁用状态，并按区域创建。

### 按钮

- **Stop all irrigation**：默认启用。按下此按钮实体会立即停止所有当前活跃的区域。

## 动作

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 故障排除

### 更新访问令牌

如果 Home Assistant 报告身份验证错误，请前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Yardian**，并按照重新身份验证提示操作。输入来自 [Yardian app](https://yardian.com/app/) 的当前访问令牌。

Home Assistant 会为同一控制器验证令牌，并保留您现有的设备、实体和设置。

如果您更改了访问令牌但没有出现提示，请重新加载 Yardian 集成以再次检查令牌。临时连接故障会自动重试，无需重新进行身份验证。

## 移除集成

要从 Home Assistant 中移除 Yardian，请删除其集成条目。您仍可以在 Yardian app 中继续使用您的控制器。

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
