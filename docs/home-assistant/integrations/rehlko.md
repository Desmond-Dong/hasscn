---
title: Rehlko
ha_release: 2025.5
ha_domain: rehlko
ha_integration_type: hub
ha_category:
  - Backup power
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
  - '@peterager'
ha_platforms:
  - binary_sensor
  - sensor
description: 支持 Rehlko 设备（前身为 Oncue 和 Kohler Energy） 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Rehlko

**Rehlko**（前身为 Kohler Energy Management）集成允许您通过 Home Assistant 监控[已启用的 Kohler 发电机](https://www.kohlerhomeenergy.rehlko.com/kohler-energy-management-app)的状态。此集成取代了旧版 Oncue 集成。

## 配置

要将 Rehlko hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rehlko)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rehlko) 按钮。

- 搜索 **Rehlko** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 必需的手动输入

要配置 Rehlko（Kohler Energy Management）账户，请输入以下信息：

- **`email`**：用于登录 Rehlko（Kohler Energy Management）应用程序的电子邮箱。
- **`password`**：用于登录 Rehlko（Kohler Energy Management）应用程序的密码。

该集成使用您的发电机名称作为设备名称，并将其用于实体名称中。若要更改此名称，建议在配置集成之前先在 Kohler 应用程序中进行更改。

## 二进制传感器

此集成提供以下二进制传感器，帮助您跟踪发电机的关键状态：

- **Auto run（自动运行）**
  让您了解停电时发电机是否会自动启动。

- **Connectivity（连接状态）**
  显示您的发电机当前是否已连接到 Rehlko 云。

- **Oil pressure（机油压力）**
  监控机油压力传感器。如果此传感器为*开启*状态，则表示机油压力存在问题。

- **Load shed（负载削减）**
  监控受管负载的削减状态。如果此传感器为*开启*状态，则表示负载正在被削减。发电机最多可管理6个负载。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 传感器

此集成提供的传感器取决于您的发电机和转换开关上安装的具体仪表设备。传感器的可用性可能差异很大——即使是同一型号的设备之间也是如此。

### 状态传感器

状态传感器提供发电机整体状态的信息。

> **注意：** 此值列表并不完整。如果您观察到新的值，请通过提交 issue 进行报告。

#### 发电机状态

提供发电机的整体状态。

|  值                              | 描述                     |
|--------------------------------------|---------------------------------|
| `ReadyToRun` | 发电机已就绪，可在停电时运行。 |
| `Running` | 发电机正在运行。 |
| `RunningExercise` | 发电机当前正在运行其锻炼程序。 |
| `Shutdown` | 发电机因故障已停机，停电时**不会**运行。 |
| `SwitchStateOff` | 发电机已关闭，停电时**不会**运行。 |

#### 发动机状态

提供详细的发动机状态。

|  值                            | 描述                     |
|--------------------------------------|---------------------------------|
| `CrankOn` | 发电机当前正在启动并尝试启动。 |
| `Off` | 发电机已关闭，停电时**不会**运行。 |
| `Running` | 发电机正在运行。 |
| `Standby` | 发电机已就绪，可在停电时运行。 |
| `Stopping` | 发电机正在停止。 |
| `PerformingFullSpeedDiagnostics` | 发电机正在运行全速诊断。 |
| `PerformingUnloadedFullSpeedExercise` | 发电机正在运行无负载全速锻炼。 |
| `PerformingVariableSpeedExercise` | 发电机正在运行变速锻炼。 |

#### 电源来源

提供家庭电源来源的指示。

|  值                            | 描述                     |
|--------------------------------------|---------------------------------|
| `Generator` | 发电机正在为家庭供电。 |
| `Utility` | 公用电网正在为家庭供电。 |

## 已测试的发电机

以下是已测试的发电机型号：

- [38RCLB](https://resources.kohler.com/power/kohler/residential/pdf/tp6908.pdf)
- [26RCA](https://www.kohlerhomeenergy.rehlko.com/products/home+generators/26rca)
- [20RESA](https://resources.kohler.com/power/kohler/residential/pdf/tp6804.pdf)
- [20RCA](https://www.kohlerhomeenergy.rehlko.com/products/home+generators/20rca)
- [14RESA](https://www.kohler.com/content/dam/kohler-com-NA/Lifestyle/PDF/PDF-tp6803.pdf)
- [30RCL](https://www.kohlerhomeenergy.rehlko.com/products/home+generators/30rcla)

## 数据更新

该集成每10分钟轮询一次 Rehlko 云。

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
