---
title: SRP Energy
ha_release: 2020.12
ha_domain: srp_energy
ha_integration_type: service
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@briglx'
  - '@ammmze'
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中集成 SRP Energy。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SRP Energy

**SRP Energy** 集成 集成为其客户显示来自 SRP 每小时用电量报告的信息。

您需要一个用户名、密码和账户 ID，可以在 [SRP](https://www.srpnet.com) 上创建。

## 配置

要将 SRP Energy service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=srp_energy)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=srp_energy) 按钮。

- 搜索 **SRP Energy** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 能源

由于公用事业公司发布用量/费用数据存在延迟，该集成会将数据插入到统计对象中。
您可以在 [![Open **Settings** > **Tools** > **Statistics** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_statistics.svg)](https://my.home-assistant.io/redirect/tools_statistics/) 中找到这些统计信息，并搜索 "srp"。

:::note
由于这种延迟，您在能源仪表盘中看不到今天的数据，昨天的数据可能需要几个小时才能完整显示。
:::

在初始设置时，该集成会拉取上个月的每小时数据。

在能源仪表盘的配置中（[![Open **Settings** > **Dashboards** > **Energy** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_energy.svg)](https://my.home-assistant.io/redirect/config_energy/)）：

对于电力：

1. 在 **Electricity grid** 下选择 **Add consumption**。
2. 为 **consumed energy** 选择 **SRP {custom name} electric consumption**。
3. 选择单选按钮 **Use an entity tracking the total costs**。
4. 为 **entity with the total costs** 选择 **SRP {custom name} electric cost**。

## 已知限制

- 数据存在延迟，通常最长可达一天。
- SRP 任意一天的每小时费用数据之和，与其网站上显示的每日费用相比，往往会有几美分的差异。

## 故障排除

- 在提交 issue 之前，请确保您可以访问公用事业公司网站上的用电量部分或仪表盘，并验证那里的数据是最新的。
- 在 Home Assistant 的能源仪表盘中，请确保使用的是统计信息而不是传感器。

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

如果您移除该集成，统计信息不会自动删除。
您可以在 [![Open **Settings** > **Tools** > **Statistics** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_statistics.svg)](https://my.home-assistant.io/redirect/tools_statistics/) 中找到并删除这些统计信息，搜索 "srp" 即可。
