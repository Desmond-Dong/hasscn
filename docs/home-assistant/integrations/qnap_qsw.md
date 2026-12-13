---
title: QNAP QSW
ha_release: 2022.5
ha_domain: qnap_qsw
ha_integration_type: device
ha_category:
  - Routers & network
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@Noltari'
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - sensor
  - update
description: 如何在 Home Assistant 中集成 QNAP QSW 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# QNAP QSW

此集成与 [QNAP QSW 管理型交换机](https://www.qnap.com/en/product/series/qsw-managed-switches)的本地 API 交互。

## 配置

要将 QNAP QSW device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=qnap_qsw)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=qnap_qsw) 按钮。

- 搜索 **QNAP QSW** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：设备 URL（通常为 http://IP）
- **`Username`**：用户名（通常为 admin）
- **`Password`**：密码

## 二进制传感器

将创建以下*二进制传感器*：

| 二进制传感器         | 描述                               |
| :------------------ | :--------------------------------- |
| anomaly             | 设备异常。                         |

将为每个端口（或 LACP）创建以下*二进制传感器*：

| 二进制传感器         | 描述                               |
| :------------------ | :--------------------------------- |
| link                | 链路状态。                         |

## 按钮

将创建以下*按钮*：

| 按钮                | 描述                               |
| :------------------ | :--------------------------------- |
| reboot              | 重启设备。                         |

## 传感器

将创建以下*传感器*：

| 传感器              | 描述                               |
| :------------------ | :--------------------------------- |
| fan_1_speed         | 风扇 1 速度。                      |
| fan_2_speed         | 风扇 2 速度。                      |
| ports               | 已使用端口数。                     |
| rx                  | 总 RX 字节数。                     |
| rx_errors           | RX 错误总数。                      |
| rx_speed            | 总 RX 速度。                       |
| temperature         | 交换机温度。                       |
| tx                  | 总 TX 字节数。                     |
| tx_speed            | 总 TX 速度。                       |
| uptime              | 运行时间（秒）。                   |

将为每个端口（或 LACP）创建以下*传感器*：

| 传感器              | 描述                               |
| :------------------ | :--------------------------------- |
| link_speed          | 链路速度。                         |
| rx                  | RX 字节数。                        |
| rx_errors           | RX 错误数。                        |
| rx_speed            | RX 速度。                          |
| tx                  | TX 字节数。                        |
| tx_speed            | TX 速度。                          |

## 更新

| 更新                | 描述                               |
| :------------------ | :--------------------------------- |
| firmware_update     | 固件更新状态。                     |

## 已知限制

QNAP QSW 固件一次只允许一个已认证的会话。由于此集成会维持一个持久会话来轮询交换机，因此在该集成处于活动状态时，您无法登录交换机的 Web 管理控制台（QSS）。尝试这样做会导致“检测到重复登录”错误。

要访问交换机的 Web 控制台，请在 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下暂时禁用该集成，完成后重新启用即可。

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
