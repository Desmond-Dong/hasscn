---
title: Washington State Department of Transportation (WSDOT)
ha_release: 0.37
ha_domain: wsdot
related:
  - docs: /docs/configuration/
  - title: 配置文件
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
  - title: 调试日志
ha_integration_type: service
ha_category:
  - Vehicles & transport
  - Local services
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@ucodery'
ha_platforms:
  - sensor
description: 将 WSDOT 数据集成到您家中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Washington State Department of Transportation (WSDOT)

**华盛顿州交通部（Washington State Department of Transportation，WSDOT）**集成将为您提供来自[华盛顿州交通部（WSDOT）](https://wsdot.com/)的出行时间信息。

## 前提条件

首先，您需要从 [WSDOT API 网页](https://wsdot.com/traffic/api/)获取一个免费的出行者信息 `api_key`。只需输入您的电子邮件地址即可立即获取密钥。

获得密钥后，您就可以配置 **WSDOT** 传感器了。

## 配置

要将 Washington State Department of Transportation (WSDOT) service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wsdot)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wsdot) 按钮。

- 搜索 **Washington State Department of Transportation (WSDOT)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`api_key`**：您从 WSDOT 获取的 API 密钥。
- **`travel_time`**（默认 `仅使用 `id``）：路线的名称。

## 支持的功能

:::note
**WSDOT** 确实提供渡轮时刻表、山口和收费信息，但到目前为止，此平台仅提供出行时间（Travel Time）数据。
:::

## 示例

以下是使用中的传感器示例：

<p class='img'>
    <img
        src='/home-assistant/images/screenshots/wsdot_sensor.png'
        alt='screenshot of a travel duration x time of day graph showing that the I-90 Eastbound HOV lane from Seattle to Bellevue has held steady at 11 minutes for the last 16 minutes'
    />
</p>

## 数据更新

**WSDOT** 每 3 分钟检索一次出行时间更新。目前无法配置此间隔。

## 高级配置

如果您想手动整理 **WSDOT** 提供的传感器，可以编辑您的 `configuration.yaml` 文件，以移除、重命名或重新添加路线。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

弄清楚哪条路线对应哪个出行时间 ID（`id`）有点难度。如果您访问
<https://wsdot.com/Traffic/api/TravelTimes/TravelTimesREST.svc/GetTravelTimesAsJson?AccessCode=[your_api_key_here]>
并替换为您自己的 `api_key`，您将获得所有可用路线的列表。
在其中搜索并找到键 `TravelTimeID`。
它就是您需要的编号。

## 故障排除

如果这里的提示都无法解决您的问题，欢迎
[提交错误报告](https://github.com/home-assistant/core/issues/new?template=bug_report.yml&integration_name=wsdot&integration_link=https%3A%2F%2Fwww.home-assistant.io%2Fintegrations%2Fwsdot)
并尽可能附上
[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)和
[诊断数据](/home-assistant/integrations/diagnostics)。

### 无法设置设备

#### 症状：“Invalid API Key”（无效的 API 密钥）

在尝试设置集成时，表单显示“Invalid API Key”消息。

##### 描述

这意味着配置中输入的 API 密钥被 <https://wsdot.wa.gov> 拒绝访问。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 仔细检查您输入的 API 密钥是否正确。
   - 正确的 API 密钥是由八、四、四、四、十二个十六进制字符（`0,1,2,3,4,5,6,7,8,9,a,b,c,d,e,f`）组成的序列。
   - 示例：`0123456a-789b-012c-345d-6789012345ef`。
   - 请确保包含连字符，且没有多余的空格或换行符。
2. 测试您的 API 密钥。
   - 通过在浏览器中将其输入到以下 URL，直接对 WSDOT 测试您的 API 密钥：<https://wsdot.wa.gov/Traffic/api/TravelTimes/TravelTimesREST.svc/GetTravelTimesAsJson?AccessCode=[your-api-key-here]>。
   - 如果返回一个显示“Invalid Access Code”的“Request Error”页面，您需要检查您的密钥或获取新密钥。
   - 如果返回一个原始 JSON 数据页面，则说明您的 API 密钥有效。
3. 获取新的 API 密钥。
   - 如果您尚未获取 API 密钥，或者丢失或输错了之前的 API 密钥，您可以获取一个新的。
   - 前往 <https://wsdot.wa.gov/traffic/api/>，输入您的电子邮件并点击 <kbd>Submit</kbd> 按钮。新的 API 密钥将立即显示在输入框下方。

### 未显示数据

#### 症状：显示“Unknown”（未知）时间

##### 描述

一个或多个 **WSDOT** 元素内容显示 `unknown`。

##### 解决方法

**WSDOT** 出行传感器每 3 分钟轮询一次新的出行时间。
您可能需要等待最多 4 分钟才能填充初始时长。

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
