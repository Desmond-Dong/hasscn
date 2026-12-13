---
title: Monarch Money
ha_release: 2024.10
ha_domain: monarch_money
ha_integration_type: service
ha_category:
  - Finance
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@jeeftor'
  - '@bradleyseanf'
ha_platforms:
  - sensor
description: Monarch Money 集成（个人理财）的使用说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Monarch Money

[Monarch Money](https://monarch.com) 是一项个人财务聚合和预算管理服务，它与三大主要金融后端 Plaid、MX 和 FinCity 集成。

## 前提条件

- 使用此集成需要拥有 Monarch Money 账户。
- 您需要 Monarch Money 账户的电子邮件地址和密码。如果您使用多因素身份验证（MFA），在设置过程中还需要您的身份验证码。

## 配置

要将 Monarch Money service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=monarch_money)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=monarch_money) 按钮。

- 搜索 **Monarch Money** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email`**：您用于登录 Monarch Money 的电子邮件地址。
- **`Password`**：您的 Monarch Money 账户密码。
- **`Enter your MFA code`**：您的 Monarch Money 账户身份验证码。如果您的账户需要多因素身份验证，在您输入电子邮件地址和密码后会出现此字段。

### 账户与设备

每个 `account`（账户）都会在 Home Assistant 中设置为一个设备，并包含以下传感器：

- **Balance（余额）**：账户余额。
- **Age（数据年龄）**：Monarch Money 上次获取数据的时间。
- **Owner（所有者）**：Monarch Money 中的机构所有者。

### 预算

每个 `budget`（预算）类别都会在 Home Assistant 中设置为一个服务设备，并包含当月的以下传感器：

- **Budget actual（预算实际值）**：该类别记录的实际金额。
- **Budget planned（预算计划值）**：该类别的预算金额。
- **Budget remaining（预算剩余）**：Monarch Money 报告的剩余金额，包括从之前月份结转的金额。

预算数据每四小时更新一次。新类别会在下次更新后出现。

如果 Monarch Money 返回的类别没有当月数据，其设备和传感器仍会显示，但在数据可用之前，传感器会显示为**不可用（Unavailable）**。如果有当月数据但缺少某个具体金额，则该传感器会显示为**未知（Unknown）**。

## 数据更新

此集成每 4 小时轮询一次您的 Monarch Money 账户。

## 移除集成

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
