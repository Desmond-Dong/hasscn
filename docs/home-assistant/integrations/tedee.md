---
title: Tedee
ha_release: 2024.2
ha_domain: tedee
ha_integration_type: hub
ha_category:
  - Locks & access
ha_iot_class: Local Push
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@patrickhilker'
  - '@zweckj'
ha_platforms:
  - binary_sensor
  - diagnostics
  - lock
  - sensor
description: 有关如何将 Tedee 锁集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tedee

此集成通过 HTTP 与 Tedee 桥接器通信，从而与您的 [Tedee](https://tedee.com) 锁进行交互。该集成将在本地与您的锁通信。

## 前提条件

- 您需要拥有桥接器才能使用此集成添加您的锁。
- 您需要启用**本地 API** 和**加密令牌**。
- 桥接器固件版本至少需要为 `2.2.18086`，推送更新才能正常工作。

:::tip
如果您没有桥接器，根据您的锁型号，您仍然可以通过其他方式将锁添加到 Home Assistant，但功能有限：

- Lock PRO：[HomeKit 设备集成](/home-assistant/integrations/homekit_controller/)。在这种情况下将通过蓝牙通信
- Lock GO 和 GO 2：[Matter 集成](/home-assistant/integrations/matter/)。在这种情况下将通过 Thread 通信
:::

:::note
该集成将尝试配置 Webhook，以便从您的桥接器接收关于锁状态变化的近实时推送更新。为使其正常工作，桥接器必须能够访问您的 Home Assistant 实例。它将优先使用配置的 `internal_url`，因此请确保您的桥接器在网络上可以访问此地址。如果无法通过 Webhook 通信，该集成将每 30 秒查询一次更新。
:::

## 配置

要将 Tedee hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tedee)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tedee) 按钮。

- 搜索 **Tedee** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的桥接器的 IP 地址。您可以在路由器中或 Tedee 应用的 **Bridge Settings** > **Local API** 下找到它。
- **`Local Access Token`**：您的桥接器的本地访问令牌。您可以在 Tedee 应用的 **Bridge Settings** > **Local API** 下找到它。

## 支持的设备

此集成支持

- Tedee PRO
- Tedee GO

## 二进制传感器

- **Charging**：指示电池当前是否正在充电。
- **Pullspring enabled**：指示拉簧设置是否已启用。
- **Semi locked**：指示锁是否处于“半锁定”位置。“半锁定”表示锁已被手动转动，并处于其正常终点位置之间。在此位置，锁本身将不可用。
- **Lock uncalibrated**（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）：当锁处于“未校准状态”时显示。
- **Connectivity**：指示锁当前是否已连接到桥接器。

:::note
`lock.open` 服务只有在锁在 tedee 应用中配置为“**auto pull-spring enabled**”时才会拉动弹簧。这是由于 tedee API 的限制。
:::

## 传感器

该集成目前提供两个传感器：一个**电池**传感器，指示您锁的电量；以及一个**“拉簧持续时间”**传感器，指示拉动操作后（如果支持）您的锁舌将保持拉动状态多长时间（以秒为单位）。

## 可能的使用场景

- 基于在家状态自动锁门/解锁
- 从智能家居面板控制您的锁
- 电量低时接收提醒

## 自动化

通过这些自动化示例快速上手。

### 当最后一个人离开家时自动锁门

<details>
<summary>YAML 配置示例</summary>

```yaml
alias: Lock door when last person leaves
description: Lock the door when last person leaves the home
mode: single
triggers:
  - trigger: state
    entity_id:
      - zone.home
    to: "0"
conditions: []
actions:
  - action: lock.lock
    metadata: {}
    data: {}
    target:
      entity_id: lock.lock_a1b2
```

</details>

## 已知限制

此集成仅支持本地可用的功能。这意味着以下元素不受支持：

- 活动日志
- 更新
- 键盘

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

## 故障排除

<details>
<summary>锁状态未实时更新</summary>

请确保您的桥接器可以访问您的 Home Assistant 实例。这意味着如果您使用独立的 VLAN，则需要适当配置防火墙。此外，如果您为内部 URL 配置了启用 SSL 的端点（[![Open Settings > System > Network in your Home Assistant instance.](https://my.home-assistant.io/badges/network.svg)](https://my.home-assistant.io/redirect/network/)> Home Assistant URL），请尝试将其改回您实例的 IP 地址（或非 HTTPS URL），因为 HTTPS 有时会导致推送更新出现问题。

</details>

<details>
<summary>尝试使用集成时出现身份验证失败</summary>

- 此集成仅适用于*本地*令牌，来自云端的令牌无法使用
- 在[桥接器设置](https://docs.tedee.com/bridge-api#tag/Authenticate)中必须启用**加密令牌**
- 用于与您的锁通信的令牌是有时间限制的。有时当 Home Assistant 主机的时钟略有不同步时会出现问题，因此请尝试同步您主机的时钟。

</details>
