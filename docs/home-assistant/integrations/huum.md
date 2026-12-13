---
title: Huum
ha_release: 2024.2
ha_domain: huum
related:
  - url: https://huum.eu/
  - title: Huum
  - url: https://huum.eu/products/uku-wifi/
  - title: Huum UKU WiFi 智能桑拿控制系统
ha_integration_type: device
ha_category:
  - Pools & spas
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@frwickst'
  - '@vincentwolsink'
ha_platforms:
  - binary_sensor
  - climate
  - diagnostics
  - light
  - number
  - sensor
description: 有关如何将 Huum 桑拿集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Huum

**Huum** 集成 集成让您可以从 Home Assistant 监控和控制您的 [Huum](https://huum.eu/) 桑拿。Huum 制造具有智能连接功能的电桑拿加热器，让您可以直接在仪表盘上调节温度，并且当您的桑拿控制器支持这些功能时，还可以控制灯光和管理蒸汽加湿器的湿度水平。

使用场景：在您到家之前预热桑拿房，当您的控制器包含灯光或蒸汽加湿器控制功能时，根据日程自动化灯光和湿度，或者随时随地监控桑拿温度。

## 前提条件

在设置此集成之前，请确保您拥有：

1. 已安装并连接到互联网的 Huum UKU WiFi 桑拿控制系统。
2. 一个 Huum 账户。您可以在 **Huum** 应用中创建一个。您的用户名通常是您的电子邮件地址。

## 配置

要将 Huum device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=huum)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=huum) 按钮。

- 搜索 **Huum** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Username`**：您的 Huum 账户的用户名，通常是您的电子邮件地址。
- **`Password`**：您的 Huum 账户的密码。

## 支持的功能

**Huum** 集成提供以下实体。

### 二进制传感器

- **门**
  - **描述**：指示桑拿房的门是打开还是关闭。

### 气候

- **桑拿加热器**
  - **描述**：控制桑拿加热器。您可以在桑拿控制器上配置的范围内调节目标温度（默认为 40–110 °C，步长为 1 °C）。
  - **模式**：制热、关闭
  - **备注**：只有在桑拿处于制热模式时才能更改目标温度。

### 灯光

- **灯**
  - **描述**：打开或关闭桑拿房的灯。
  - **备注**：仅当桑拿控制器配置了灯光，或蒸汽加湿器与灯光的组合时才可用。

### 数字

- **湿度**
  - **描述**：控制蒸汽加湿器以调节桑拿房的湿度水平，以百分比表示。
  - **备注**：仅当桑拿控制器配置了蒸汽加湿器，或蒸汽加湿器与灯光的组合时才可用。只有在桑拿正在加热时才能更改湿度水平。您可以设置的最高水平取决于目标温度，并由桑拿控制器报告。例如，在 45 °C 时允许最高 90%，但在 90 °C 时仅允许 10%。

### 传感器

- **温度**
  - **描述**：显示桑拿房的当前温度（摄氏度）。
- **测量的湿度**
  - **描述**：显示桑拿房内测得的相对湿度，以百分比表示。
  - **备注**：仅当桑拿控制器报告测得的湿度值时才可用。这是桑拿房内的实际湿度，而不是 **湿度** 数字实体的蒸汽加湿器设置。

## 示例

使用 Huum 集成可以创建的自动化示例。

### 当桑拿房准备就绪时运行动作

当 Huum 桑拿达到目标温度时运行动作。

## 数据更新

**Huum** 集成每 30 秒轮询一次 Huum 云服务以获取状态更新。

## 已知限制

- 灯光和蒸汽加湿器实体仅在桑拿控制器上配置了相应硬件时才可用。
- **测量的湿度** 传感器仅在桑拿控制器报告测得的湿度值时才可用。
- 只有在桑拿正在加热时才能调节蒸汽加湿器的湿度水平，并且只能调节到桑拿控制器针对目标温度所允许的最大值。
- 只有在桑拿处于制热模式时才能更改目标温度。
- 该集成采用与 Huum 应用相同的安全措施。如果触发了安全条件（例如，桑拿房的门是打开的），桑拿将不会开启。

## 故障排除

<details>
<summary>设置期间出现连接错误</summary>

**症状：** 配置流程显示连接错误

1. 确保您的 Home Assistant 实例具有有效的互联网连接。
2. 仔细检查您输入的用户名和密码是否正确。尝试登录 Huum 应用以确认。
3. Huum 云服务可能偶尔不可用。请等待几分钟后再试。

</details>

<details>
<summary>凭据无效</summary>

**症状：** 设置期间出现“身份验证无效”错误

1. 确保您的用户名（通常是您的电子邮件地址）没有多余的空格或拼写错误。
2. 如果您不确定密码，请通过 Huum 应用重置密码，然后再次尝试设置。
3. 确认您可以使用相同的凭据登录 Huum 应用。

</details>

<details>
<summary>设置后桑拿房未出现</summary>

**症状：** 设置完成但没有出现桑拿设备

1. 打开 Huum 应用并确认您的桑拿房显示为已连接，而不仅仅是已注册。
2. 确保您的桑拿房已链接到您在设置期间使用的同一个 Huum 账户。
3. 将 UKU WiFi 控制器断电重启，等待其重新连接，然后再次尝试设置。

</details>

<details>
<summary>桑拿房变为不可用</summary>

**症状：** 实体显示为不可用

1. 确保您的 Home Assistant 实例和 UKU WiFi 控制器都具有稳定的互联网连接。
2. 打开 Huum 应用并确认桑拿房显示为在线。如果没有，请检查控制器的电源和 Wi‑Fi 连接。
3. 前往 [![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，选择 **Huum** 集成，然后选择三点菜单 [mdi:dots-vertical] 并选择 **重新加载**。

</details>

<details>
<summary>无法调节温度或湿度</summary>

**症状：** 更改目标温度或湿度水平没有效果

1. 只有在桑拿处于制热模式时才能更改目标温度和湿度水平。请确保桑拿正在加热。
2. 如果门传感器指示门是打开的，桑拿将不会开启。请关门后再试。
3. 如果您无法设置更高的湿度水平，请检查 **湿度** 实体上显示的最大值。目标温度越高，桑拿控制器允许的蒸汽加湿器水平越低。
4. 确认您可以通过 Huum 应用调整设置。如果应用也显示限制，则问题出在桑拿控制器上。

</details>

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
