---
title: Emoncms
ha_release: 0.29
ha_domain: emoncms
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Meters & monitoring
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@borpin'
  - '@alexandrecuer'
ha_platforms:
  - sensor
description: 将 Emoncms feed 集成为 Home Assistant 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Emoncms

**Emoncms** 集成 会为您本地或云端版本的 [Emoncms](https://emoncms.org) 中可用的 feed 创建传感器。

要将信息从 Home Assistant 写入 Emoncms，您可以使用 [`emoncms_history`](/home-assistant/integrations/emoncms_history) 集成。

## 前提条件

要使用此服务，您需要一个 Emoncms 账户和一个 API 密钥。您可以在本地或云端 Emoncms 的账户设置中找到 API 密钥。

## 配置

要将 Emoncms service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=emoncms)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=emoncms) 按钮。

- 搜索 **Emoncms** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：Emoncms 服务器的 URL，需以协议（`http` 或 `https`）开头。对于云端安装，请使用 <https://emoncms.org>（末尾斜杠可选）。对于本地安装，请使用您的本地服务器地址（例如 `http://localhost:8080`）。请确保您的 Home Assistant 实例可以访问该服务器。
- **`API key`**：身份验证所需的 32 位只读 API 密钥，可在 Emoncms 的 "My Account > Read Only API Key" 下找到。该密钥应为十六进制字符串。此集成只从 Emoncms 读取数据，因此不需要读写 API 密钥。如果您收到身份验证错误，请检查是否正确复制了完整的密钥。

## 选项

要为 Emoncms 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 Emoncms 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

## 传感器

- **energy**（能量），单位为 Wh、kWh
- **power**（功率），单位为 W
- **voltage**（电压），单位为 V
- **current**（电流），单位为 A
- **apparent power**（视在功率），单位为 VA
- **temperature**（温度），单位为 °C、°F 或 K
- **frequency**（频率），单位为 Hz
- **pressure**（气压），单位为 hPa

## 数据更新

此集成每 60 秒从 Emoncms 获取一次数据。

## 故障排除

Emoncms 集成依赖活动的本地网络或互联网连接来与您本地或云端版本的 Emoncms 通信。如果遇到问题，请检查您的连接是否稳定。

## 移除集成

可以按照以下步骤移除此集成：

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
