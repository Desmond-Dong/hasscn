---
title: Knocki
ha_release: 2024.7
ha_domain: knocki
ha_integration_type: hub
ha_category:
  - Buttons & remotes
ha_iot_class: Cloud Push
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
  - '@jgatto1'
  - '@JakeBosh'
ha_platforms:
  - diagnostics
  - event
description: 在 Home Assistant 中设置 Knocki 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Knocki

**Knocki** 集成 让您只需在普通表面上敲击自定义模式（例如三连击）即可触发您喜爱的自动化。

## 前提条件

- 您必须拥有一个 [Knocki 设备](https://knocki.com/)。

- 已在 **Knocki** 移动应用中完成设置流程，如下文步骤 1-7 所述。

1. 打开 Knocki 移动应用。可在 [iOS](https://apps.apple.com/app/id1238395440) 和 [Android](https://play.google.com/store/apps/details?id=com.knocki.mobileapp) 上免费下载。
2. 在应用中登录或创建一个新的 Knocki 账户。
3. 在应用的主屏幕上，选择一个 Knocki 或[添加一个 Knocki](https://support.knocki.com/hc/articles/12769368448659)。
4. 在应用的设备屏幕上，选择一个手势或[添加一个手势](https://support.knocki.com/hc/articles/360013333634)。
5. 接下来，选择[添加任务](https://support.knocki.com/hc/articles/12920956118291)选项。
6. 向下滚动任务菜单并选择 Home Assistant。
7. 按照应用内说明添加 Home Assistant 任务。

## 配置

要将 Knocki hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=knocki)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=knocki) 按钮。

- 搜索 **Knocki** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您的 Knocki 账户的电子邮箱地址。
- **`Password`**：您的 Knocki 账户的密码。

## 自动化示例

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，在右下角选择 **Create Automation**。
2. 选择 **Create new automation**。
3. 选择 **Add Trigger**，选择 **Entity** 作为触发器类型。
   - 搜索任务的名称（即您在 Knocki 应用中命名的名称）。选择带有该名称后缀的实体。
   - 选择 **State** 作为实体变化的类型。
4. 选择 **Add action** 并选择您希望自动化触发的任意动作。
5. 最后，通过敲击关联的手势模式来测试该动作。

## 数据更新

该集成会保持与 Knocki 云端的 WebSocket 连接，因此敲击会在发生时即时传达到 Home Assistant。它会在启动时读取您的触发器，并在您在 Knocki 应用中添加或删除触发器时更新列表。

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
