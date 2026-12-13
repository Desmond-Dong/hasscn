---
title: LOQED Touch Smart Lock
ha_release: 2023.7
ha_domain: loqed
ha_integration_type: device
ha_category:
  - Locks & access
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@mikewoudenberg'
ha_platforms:
  - lock
  - sensor
description: 有关如何集成 LOQED Touch 智能锁的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LOQED Touch Smart Lock

将您的 [LOQED Touch 智能锁](https://www.loqed.com)与 Home Assistant 集成。锁具会立即将锁状态变化通知 Home Assistant，您也可以自行更改锁的状态。

## 功能

此集成支持：

- 实时发送锁的状态变化（打开、解锁、上锁）
- 更改锁的状态（打开、解锁、上锁）。
  - 仅当您的锁在门外侧装有固定旋钮时，才能使用“打开”锁状态。如果没有（即门外侧是可以按下的把手），此命令将表现为发送了解锁命令。

## 前提条件

在 [LOQED 个人访问令牌网站](https://integrations.loqed.com/personal-access-tokens)上，请按照以下步骤操作：

<details>
<summary>生成访问 token</summary>

1. 使用您的 LOQED App 电子邮件地址登录（您需要是管理员）。
2. 选择 **Create**。
3. 为您的个人访问令牌命名（之后不会再用到，但建议使用类似“Home Assistant”的名称，以便识别它是被 Home Assistant 使用的）。
4. 选择 **Save**。
5. 将访问令牌保存在便于复制/粘贴的地方，因为您在后续步骤中会用到它（且它只会显示一次）。注意：您可以使用此令牌设置多把锁。

</details>

## 配置

要将 LOQED Touch Smart Lock device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=loqed)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=loqed) 按钮。

- 搜索 **LOQED Touch Smart Lock** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API token`**：您在上一步中创建的 LOQED 个人访问令牌。您可以将同一令牌用于多把锁。
- **`Lock`**：要添加的锁。仅当您的 LOQED 账户中包含多把锁时，才会在手动设置时询问此项。只有一把锁时，会自动选择。

当您的 Home Assistant 与锁处于同一网络时，Home Assistant 应会自动检测到您的锁。在这种情况下，配置集成时只需提供 API 令牌。

如果由于某些原因未自动检测到锁，您也可以手动设置。在这种情况下，您需要提供上一步中的 API 令牌。如果您的 LOQED 账户中包含多把锁，则需要从列表中选择要添加的锁。

## 动作

有关锁可用的动作，请参阅默认的[锁集成页面](/home-assistant/integrations/lock/)。

## 移除集成

此集成遵循标准的集成移除流程。移除它也会移除 Home Assistant 在您的锁上注册的 webhook。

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

移除集成后，您还可以删除为其创建的个人访问令牌。如果您在 Home Assistant 中将同一令牌用于其他锁，请保留它，直到您已移除所有使用该令牌的锁。

在 [LOQED 个人访问令牌网站](https://integrations.loqed.com/personal-access-tokens)上，按照以下步骤操作：

1. 使用您的 LOQED App 电子邮件地址登录（您需要是管理员）。
2. 在创建此集成时使用的个人访问令牌旁边选择 **delete**。
