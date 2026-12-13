---
title: Discogs
ha_release: 0.61
ha_domain: discogs
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Music & radio services
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_config_flow: true
ha_codeowners:
  - '@thibmaek'
ha_platforms:
  - sensor
description: 在 Home Assistant 中设置 Discogs 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Discogs

**Discogs** 集成 集成允许您查看 [Discogs](https://www.discogs.com) 收藏中当前唱片数量。

## 前提条件

您需要一个来自 Discogs 账户的个人访问令牌。您可以在个人资料的 [开发者设置](https://www.discogs.com/settings/developers) 中生成一个。

## 配置

要将 Discogs service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=discogs)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=discogs) 按钮。

- 搜索 **Discogs** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Token`**：您在 Discogs 开发者设置中的个人访问令牌。

## 传感器

此集成会创建以下传感器：

- **Collection（收藏）**：您收藏中的唱片数量。
- **Wantlist（想要列表）**：您想要列表中的唱片数量。
- **Random record（随机唱片）**：从您的收藏中随机选择的一张唱片，包括艺术家、标题、厂牌、目录编号、格式、封面图片和发行年份等详细信息。每次更新时都会随机挑选一张新唱片。

每个传感器都会将您的 Discogs 用户名作为 `identity` 状态属性公开。

## 数据更新

**Discogs** 集成每 10 分钟轮询一次 Discogs API。

## YAML 配置

不推荐再通过 YAML 配置 Discogs。如果您的 `configuration.yaml` 文件中已有 `discogs` 条目，Home Assistant 会使用其 `token` 和 `name` 值自动将其导入为配置条目。导入过程中不会使用 `monitored_conditions`，并且导入始终会创建上述列出的全部三个传感器。`name` 值将成为导入的配置条目的标题，而不是实体名称前缀。此集成的 YAML 支持将在未来的 Home Assistant 版本中移除，因此在导入后，请从您的 `configuration.yaml` 文件中删除 `discogs` 配置块。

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
