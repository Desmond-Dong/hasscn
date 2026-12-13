---
title: igloohome
ha_release: 2025.2
ha_domain: igloohome
ha_integration_type: hub
ha_category:
  - Locks & access
ha_iot_class: Cloud Polling
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@keithle888'
ha_platforms:
  - lock
  - sensor
description: 集成 igloohome 智能门禁设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# igloohome

**igloohome** 集成 通过 [igloodeveloper API](https://igloocompany.stoplight.io/docs/igloohome-api/1w1cuv56ge5xq-overview) 让 Home Assistant 能够访问已配对的[智能门禁设备](https://www.igloohome.co/#products)。此集成的功能包括：

- 对于 [Bridge](https://www.igloohome.co/products/bridge) 拥有者：
  - 上锁/解锁/打开已连接到 Bridge 的锁。
  - 定期更新所有已连接设备的电池电量。

- 对于没有 Bridge 的用户：
  - 定期更新设备最近已知的电池电量。
    - 电池电量通过使用 igloohome 移动应用中的同步功能与设备进行更新。

## 前提条件

- 您拥有 igloohome 设备，并已将其配对到某个账户。
- 在 [iglooaccess](https://access.igloocompany.co/register) 上使用同一账户拥有有效订阅。

## 设置

在您注册并激活 [iglooaccess](https://access.igloocompany.co/register) 账户后：

- [登录](https://access.igloocompany.co/login)。
- 跳转到 [API 访问](https://access.igloocompany.co/api-access)。
- 创建一个名为 `Home Assistant` 的凭据。
- 复制 `Client ID` 和 `Client Secret`。
- 请妥善保管这些凭据，切勿与他人分享。
- 将此集成添加到您的 Home Assistant 实例。
- 当集成提示时，将 `Client ID` 和 `Client Secret` 复制到相应的文本字段中。
- 该集成将检索您账户下的设备，并在 Home Assistant 中为其创建条目。

## 配置

要将 igloohome hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=igloohome)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=igloohome) 按钮。

- 搜索 **igloohome** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Client ID`**（`string`，必需）：由您的 iglooaccess 账户提供的 Client ID。
- **`Client secret`**（`string`，必需）：由您的 iglooaccess 账户提供的 Client Secret。

## 数据更新

该集成每小时 轮询 igloohome 云端以获取电池电量。锁实体会显示假定的锁定状态。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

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

一些通用的故障排除步骤：

- 确保您的订阅仍然有效。

### 电池电量未更新

- 如果您使用 Bridge，请确保它已连接到正确的设备。
- 如果您没有 Bridge。请使用 igloohome 移动应用同步设备，然后重新加载与该设备关联的配置条目。

### 身份验证问题

- 验证您的 [API 凭据](https://access.igloocompany.co/api-access) 是否填写正确。
- 确保您的 API 凭据未过期或未被撤销。

### 无法上锁/解锁/打开锁

- 验证 Bridge 是否：
  - 已通电
  - 具有有效的互联网连接
  - 并且处于锁的蓝牙范围内
- 如果您更改了 Bridge 与锁之间的连接，请重新加载配置条目。
