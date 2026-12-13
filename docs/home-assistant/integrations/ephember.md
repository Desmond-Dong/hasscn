---
title: EPH Controls
ha_release: 0.57
ha_domain: ephember
ha_config_flow: true
ha_integration_type: hub
ha_category:
  - Thermostats & heating
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_codeowners:
  - '@ttroy50'
  - '@roberty99'
ha_platforms:
  - climate
description: 有关如何在 Home Assistant 中集成 EPH Controls EMBER 温控器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# EPH Controls

**EPH Controls** 集成 让您可以控制 [EPH Controls](https://emberapp.ephcontrols.com/) 的温控器和热水区域。

## 前提条件

您需要一个连接到 EPH 系统的 EPH Wi-Fi 网关，以及一个 EMBER 应用账户。

## 配置

要将 EPH Controls hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ephember)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ephember) 按钮。

- 搜索 **EPH Controls** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：您用于登录 EMBER 应用的电子邮箱地址。
- **`Password`**：您用于登录 EMBER 应用的密码。

## 实体

EPH 系统的每个区域都会成为一个气候实体。单个网关最多可以处理 32 个已连接的设备。

热水区域会显示水缸温度，并且可以在不同模式之间切换，但其目标温度无法更改。

支持的操作模式对应您的时间开关 / EMBER 应用中的开启/关闭时段选择：

- **Heat/Cool**（`heat_cool`）：遵循您的 EPH 计划；时间开关每天运行 3 个开启/关闭时段。
- **Heat**（`heat`）：时间开关永久开启。
- **Off**（`off`）：时间开关永久关闭。

如果在 EMBER 应用中选择了 **All Day**，则在 Home Assistant 中会显示为 **Heat/Cool**。

## 数据更新

**EPH Controls** 集成与 EPH Ember 云保持实时连接。在 EMBER 应用、温控器或 Home Assistant 中所做的更改会在几秒钟内显示出来。

该集成还会每 2 分钟轮询一次云端。如果无法建立实时连接或连接中断，轮询可以保持您的实体处于最新状态，但更改可能需要长达 2 分钟才能显示。

如果轮询无法连接到云端，实体将变为不可用，直到云端再次响应。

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
