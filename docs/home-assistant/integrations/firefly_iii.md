---
title: Firefly III
ha_release: 2025.11
ha_domain: firefly_iii
ha_integration_type: service
ha_category:
  - Finance
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@erwindouna'
ha_platforms:
  - diagnostics
  - sensor
description: 有关如何将 Firefly III 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Firefly III

**Firefly III** 集成 集成用作 [Firefly III API](https://api-docs.firefly-iii.org/) 的接口。
Firefly III 是一款免费的开源个人财务管理工具。它包含完整的交易管理系统、预算、分类和报告。你可以通过 Firefly III 提供的多种方式轻松导入交易。它甚至包含一个规则引擎，可帮助自动化并整理你的记账。

## 前提条件

在 Home Assistant 中配置 Firefly III 之前，你需要准备以下几项：

- 已安装 Firefly III，并拥有一个具有管理员权限的用户
- 一个访问令牌（access token）。

按照以下步骤创建 Firefly III 个人访问令牌（Personal Access Token）：

1. 登录你的 Firefly III 实例。
2. 要创建访问令牌，请按照 [Firefly III 文档](https://docs.firefly-iii.org/how-to/firefly-iii/features/api/#personal-access-tokens)中的步骤操作。
3. 复制生成的访问令牌并将其保存在安全的地方，后续步骤中会用到它。

## 配置

要将 Firefly III service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=firefly_iii)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=firefly_iii) 按钮。

- 搜索 **Firefly III** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

目前 Home Assistant 支持以下设备类型：

- 传感器（sensor） - 用于监控账户、分类及其余额。

## 数据更新

该集成每 5 分钟轮询一次 Firefly III 服务器。

## 移除集成

此集成遵循标准的集成移除流程。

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

移除集成后，建议删除 Firefly III 访问令牌。
