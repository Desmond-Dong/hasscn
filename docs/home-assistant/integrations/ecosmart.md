---
title: ecosmart
ha_release: 2026.11
ha_domain: ecosmart
related:
  - url: https://www.ecosmart.co.nz/electricity/api/home-assistant/
  - title: ecosmart API 文档
ha_integration_type: service
ha_category:
  - Energy prices
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@Daryn-L'
ha_platforms:
  - sensor
description: 如何将 ecosmart 批发电价集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ecosmart

[ecosmart](https://www.ecosmart.co.nz/) 是一家新西兰电力零售商，它将每半小时的批发（现货）电价直接传递给客户。

**ecosmart** 集成 将该价格引入 Home Assistant，以便你可以将用电转移到价格较低的半小时时段。

ecosmart 只发布价格信号。它从不控制你的逆变器、电池或充电器。

## 前提条件

你需要一个至少关联了一处房产的 ecosmart 电力账户，以及一个由你自己创建的 API 密钥。

要创建密钥，请打开 ecosmart 应用并前往 **More** > **Settings** > **Advanced** > **API keys**。

:::important
创建新密钥会禁用之前的密钥。如果你已在其他地方使用 ecosmart API 密钥，为 Home Assistant 创建密钥会导致那个工具停止工作。如果你之后又创建了另一个密钥，Home Assistant 会要求你提供它；请参阅[替换 API 密钥](#replacing-the-api-key)。
:::

如果你切换到 ecosmart 的流程尚未完成，密钥可能已经存在，但尚未附加任何连接点。此时设置会报告该密钥没有连接点。请在房产启用后重试。

## 配置

要将 ecosmart service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ecosmart)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ecosmart) 按钮。

- 搜索 **ecosmart** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：你在 ecosmart 应用中 **More** > **Settings** > **Advanced** > **API keys** 下创建的 API 密钥。

## 替换 API 密钥

在 ecosmart 应用中创建新密钥会禁用 Home Assistant 正在使用的密钥。你无需删除集成。可以通过以下任一方式将新密钥提供给 Home Assistant：

如果 Home Assistant 已经发现旧密钥被拒绝，ecosmart 条目会显示在 **Needs attention** 下。这大约在五分钟内发生。在那里选择 **Reconfigure** 并输入新密钥。

要立即输入新密钥：

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **ecosmart**。
2. 在条目旁边，选择三点 [mdi:dots-vertical] 菜单，然后选择 **Reconfigure**。
3. 输入新密钥并选择 **Submit**。

新密钥必须属于同一个 ecosmart 账户。来自其他账户的密钥会被拒绝，旧密钥会保留。要添加其他账户，请再次添加该集成。

## 支持的功能

对于 API 密钥可以访问的每个 <abbr title="Installation Control Point">ICP</abbr>，该集成都会创建一个服务设备。ICP 是标识新西兰电力连接点的十五位字符编号，会出现在你的账单上。如果你有多处房产，每处房产会获得一个设备，每个设备以其 ICP 命名，并按并网点建模，并网点即本地网络从国家电网取电的变电站。

每个设备都带有一个传感器。它以每千瓦时纽分（含 <abbr title="goods and services tax">GST</abbr>）为单位报告价格，这是新西兰电费账单使用的单位。这是批发电能价格，而非完整的零售费率；不包含网络损耗、线路费用、计量、税费以及 ecosmart 服务费。当市场供过于求时，价格可能为负值。这是真实情况，传感器会直接传递该值。

### 传感器

- **Spot price**
  - **Description**: 你的并网点当前的批发价格。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

该集成针对每个并网点（而非每个 ICP）轮询 ecosmart API，因此同一变电站后的多处房产共享一次请求。

市场大约每五分钟重新发布一次现货价格，集成也以相同的频率轮询。

## 已知限制
### 价格可用性

传感器不会猜测。当它没有可以确信的值时，它会报告 `unavailable`，你的自动化应处理这种情况。

- 当最近发布的价格已过期或不包含值时，现货价格不可用。超过约十五分钟的价格绝不应该成为指示电池充电的依据。
- 当无法访问 ecosmart API 时，现货价格不可用，并在下一次成功轮询时恢复。

### 能源仪表盘成本

现货价格以每千瓦时纽分为单位，且仅为批发价格。不要将其用作[能源仪表盘](/home-assistant/docs/energy/)中的电价。仪表盘会将此值视为每千瓦时美元，因此成本会高出 100 倍，而且仍会遗漏线路费用、损耗和手续费。

### 添加或移除房产

当你重新加载集成时，ecosmart 账户上的新房产会被添加。从账户中移除的房产会在 Home Assistant 中保留其设备，直到你删除集成并重新添加。

## 故障排查

<details>
<summary>设置报告该密钥没有连接点</summary>

### 症状：API 密钥没有连接点

在设置期间，表单报告该密钥尚无任何连接点。密钥有效，但未附加任何房产。在切换到 ecosmart 仍在进行时，这是正常现象。

#### 解决方法

请在房产启用后重试。

</details>

## 移除集成

该集成遵循标准的集成移除流程。无需额外步骤。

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

移除集成不会撤销 API 密钥。要撤销它，请在 ecosmart 应用中创建新密钥，这会禁用旧密钥。
