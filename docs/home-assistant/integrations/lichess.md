---
title: Lichess
ha_release: 2026.4
ha_domain: lichess
ha_integration_type: service
ha_category:
  - Gaming
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@aryanhasgithub'
ha_platforms:
  - sensor
description: 将 Lichess 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Lichess

**Lichess** 集成 集成允许您在 Home Assistant 中监控您的 [Lichess](https://lichess.org) 国际象棋统计数据。

## 前提条件

您需要一个 Lichess 个人 API 令牌才能使用此集成。您可以在 [Lichess API 令牌页面](https://lichess.org/account/oauth/token) 上创建一个。

## 配置

要将 Lichess service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lichess)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lichess) 按钮。

- 搜索 **Lichess** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API Token`**：您的 Lichess 个人 API 令牌。

## 生成 API 令牌

API 令牌用于对 Lichess API 的请求进行身份验证。要生成 API 令牌，请执行以下步骤：

1. 访问 [Lichess API 令牌页面](https://lichess.org/account/oauth/token)。
2. 创建令牌时，请确保允许 **Read preferences**（读取偏好设置）。

## 支持的功能

### 传感器

该集成会为您的 Bullet、Blitz、Rapid 和 Classical 等级分创建传感器，同时还会创建在这些模式下已对局数量的传感器。

以下模式的等级分和对局数量实体也可用，但[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)：
- Puzzles（谜题）
- Ultra Bullet（超快棋）
- Correspondence（通信棋）
- Chess960
- Crazyhouse（疯狂变体）
- Antichess（反棋）
- Atomic（原子棋）
- Horde（兵潮棋）
- King of the Hill（占山为王）
- Racing Kings（赛王棋）
- Three-check（三将棋）

## 数据更新

该集成每小时轮询一次 Lichess API 以更新传感器数据。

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
