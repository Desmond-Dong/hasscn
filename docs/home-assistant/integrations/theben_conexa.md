---
title: Theben Conexa Smart Meter Gateway
ha_release: 2026.10
ha_domain: theben_conexa
related:
  - url: https://www.theben-se.de/conexa/
  - title: Theben Smart Energy 网站
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@mdluhosch'
ha_platforms:
  - sensor
description: 将 Conexa SMGW 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Theben Conexa Smart Meter Gateway

**Theben Conexa** 集成 集成允许你将 Home Assistant 连接到 [Theben Smart Energy](https://www.theben-se.de/conexa/) 的 Conexa 3.0 设备。智能网关（Smart Meter Gateway，SMGW）是现代电网的安全通信枢纽。Conexa 内置了家庭局域网（Home Area Network，HAN）接口。此集成可以利用该本地连接直接读取你的电表数据，而无需依赖云端。

## 支持的设备

以下设备已知受此集成支持：

- Conexa 3.0

## 前提条件

1. 要访问 HAN 接口，你需要从电网运营商处获取 _IP 地址_、_用户名_ 和 _密码_。
2. 有些电网运营商还需要自行启用 HAN 接口。
3. 可选但强烈建议：通过访问 <abbr title="Smart Meter Gateway">SMGW</abbr> 的网页界面（应为 `https://IP/`）来测试连接性和身份验证。
4. 确保运行 Home Assistant 的设备与 <abbr title="Smart Meter Gateway">SMGW</abbr> 之间具有网络连接。

## 配置

要将 Theben Conexa Smart Meter Gateway device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=theben_conexa)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=theben_conexa) 按钮。

- 搜索 **Theben Conexa Smart Meter Gateway** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：你的 SMGW 的 IP 地址或主机名。例如 `192.168.1.200` 或 `conexa.local`。它由你的电网运营商指定，你无法更改。
- **`Username`**：访问你的 SMGW 所用的用户名。由你的电网运营商提供。
- **`Password`**：访问你的 SMGW 所用的密码。由你的电网运营商提供。

## 支持的功能

**Theben Conexa** 集成提供以下实体。

### 传感器

- **消耗的电能**
  - **描述**：你从电网使用的电能总量。此值应与你的电表显示屏上显示的数值相同。
  - **备注**：Conexa SMGW 每 15 分钟提供一次新的测量值。

- **馈入的电能**
  - **描述**：你馈入电网的电能总量。
  - **备注**：仅当你的电网运营商配置了此功能时，网关才会提供该测量值。有关通过 HAN 接口分析 SMGW 原始数据的说明，请参阅 [Theben Conexa SMGW wiki](https://gitlab.com/michael.dluhosch/theben-conexa-smgw/-/wikis/home)。Conexa SMGW 每 15 分钟提供一次新的测量值。

## 数据更新

**Theben Conexa** 集成每 15 分钟轮询一次设备数据。这是由于当前固件版本的限制，不允许轮询实时电表读数。<abbr title="Smart Meter Gateway">SMGW</abbr> 按照以下方案每 15 分钟提供一次新的测量值：在任何 UTC 小时 `hh`，新值会在 `hh:00`、`hh:15`、`hh:30` 和 `hh:45` 提供。因此，此集成会在这些时间点之后几秒进行轮询，以便你在 Home Assistant 中始终能访问最新数据。

## 故障排除

### 无法设置设备

#### 症状：“无法访问此设备”

在尝试设置集成时，表单显示“无法访问此设备”的消息。

#### 描述

最可能的原因是，你运行 Home Assistant 的设备与你的 <abbr title="Smart Meter Gateway">SMGW</abbr> 位于不同的 IPv4 子网中。由于 SMGW 使用由电网运营商设置的静态 IP 地址，你可能需要更改 Home Assistant 的网络设置，以便设备之间能够互相访问。

#### 解决方法

要解决此问题，请尝试以下选项之一：

- 选项 1：更改 <abbr title="Dynamic Host Configuration Protocol">DHCP</abbr> 服务器设置：如果你的 Home Assistant 设备从 DHCP 服务器（你的路由器）获取网络设置，请更改 DHCP 设置，使其分配与你的 <abbr title="Smart Meter Gateway">SMGW</abbr> 相同子网内的 IP 地址。
- 选项 2：为 Home Assistant 设备添加另一个 IP 地址：一个网络接口可以分配多个 IP 地址。例如，如果你的设备目前在 `eth0` 上使用 `192.168.188.4/24`，而 <abbr title="Smart Meter Gateway">SMGW</abbr> 的静态 IP 为 `192.168.1.200/24`，那么你可以为 `eth0` 分配例如 `192.168.1.4/24` 作为另一个 IP。
- 选项 3：你拥有（半）专业路由器：如果你的路由器足够“智能”，你可以将其设置为同时连接两个子网，并在两者之间提供静态路由。_提示：_ 大多数由 <abbr title="Internet service provider">ISP</abbr>（互联网服务提供商）提供的路由器/网关不具备此功能。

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
