---
title: zimi
featured: false
ha_release: 2025.6
ha_domain: zimi
related:
  - url: https://zimi.life/
ha_integration_type: hub
ha_category:
  - Plugs & switches
  - Smart home hubs
ha_iot_class: Local Push
ha_quality_scale: bronze
ha_config_flow: true
ha_codeowners:
  - '@markhannon'
ha_platforms:
  - cover
  - fan
  - light
  - sensor
  - switch
description: 访问并控制您的 Zimi Cloud Controller 及其连接的基于 Zimi 的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# zimi

**Zimi Cloud Controller** 集成 允许您将 Zimi Cloud Controller 连接到 Home Assistant，并通过此集成控制连接到 Zimi 网状网络的本地设备。

有关 Zimi 产品组合的详细说明，请参阅 [Zimi 官网](https://zimi.life/)。

## 支持的设备

此集成支持以下 Zimi 设备：

- Zimi Cloud Connect（[规格链接](https://zimi.life/product/cloud-connect/)）

## 不支持的设备

以下 Zimi 设备尚不支持：

- Zimi Matter Connect（[规格链接](https://zimi.life/product/matter-connect/)）

## 前提条件

此集成需要已配置的 Zimi Cloud Connect 和互联网连接才能工作。

1. 打开应用商店并安装 Zimi 应用。
2. 打开 Zimi 应用，通过添加并命名所有 Zimi 设备来配置 Zimi 网络。
3. 打开 Zimi 应用并配置一个 Zimi Cloud Connect 设备。
4. 记下 Zimi Cloud Connect 的 IP 地址和 MAC 地址。
5. 使用标准配置流程配置 Zimi 集成。

## 配置

要将 zimi hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zimi)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zimi) 按钮。

- 搜索 **zimi** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

系统将提示您通过 Home Assistant 界面配置 Zimi Cloud Connect。

如果 Zimi 发现过程成功且只有一个 Zimi Cloud Connect，则集成将在无需用户进一步输入的情况下完成配置。

如果 Zimi 发现过程成功且存在多个 Zimi Cloud Connect，则系统将提示您选择所需的 Zimi Cloud Connect。

如果 Zimi 发现过程失败（即 Zimi Cloud Connect 在本地局域网上不可达），则系统将提示您输入以下参数：

- **`host`**：您的 Zimi Cloud Connect 的 IP 地址。您可以在路由器管理界面中找到它。
- **`port`**：用于连接到您的 Zimi Cloud Connect 的端口号。如果未输入端口号，集成将使用默认端口。（在几乎所有部署场景中，默认端口都是正确的）

可以添加多个 Zimi Cloud Connect 设备。

## 支持的功能

该集成将支持所有 Zimi 设备。请注意，命名约定和默认集成类型可能与您的预期不同。

1. 属于通用开关的 Zimi 设备将在 UI 中显示为开关（switch）而不是灯（light）。**Identify as light for voice control**（识别为灯以进行语音控制）这一信息无法通过 API 传递给 Home Assistant 以进行正确分类。有关此概念的更多详细信息，以及如何在初始集成后将设备更改为正确的类型，请参阅[将开关更改为其他设备类型](/home-assistant/integrations/switch_as_x/)。
2. Zimi 设备和名称将按照 HA 指南映射，如下表所示。用户可以将这些名称更改为更友好的名称——请参阅[自定义实体](/home-assistant/docs/configuration/customizing-entities/)。

添加受支持的设备时，将创建以下实体：

| Zimi 产品                        | HA 设备名称     | HA 实体              | HA 默认友好名称                                                   |
|---------------------------------|----------------|---------------------|------------------------------------------------------------------|
| Blind Controller                | Cover          | 1xCover             | Cover {Name}                                                     |
| Fan and Light Controller        | Fan            | 1xFan<br>1xSwitch   | Fan {Name}<br>Fan {Name}                                         |
| Garage Door Controller          | Cover          | 1xCover<br>2xSensor | Garage {Name}<br>Garage {Temperature}<br>Garage {Humidity}       |
| Light Dimmer Switch             | Light          | 1xLight             | Light {Name}                                                     |
| Multi Dimmer Switch (2 button)  | Light          | 1xLight             | Light {Name}                                                     |
| Multi Dimmer Switch (4 button)  | Light          | 2xLight             | Light {Name}<br>Light {Name}                                     |
| Multi-Purpose Switch (1 button) | Switch         | 1xSwitch            | Switch {Name}                                                    |
| Multi-Purpose Switch (2 button) | Switch         | 2xSwitch            | Switch {Name}<br>Switch {Name}                                   |
| Multi-Purpose Switch (3 button) | Switch         | 3xSwitch            | Switch {Name}<br>Switch {Name}<br>Switch {Name}                  |
| Multi-Purpose Switch (4 button) | Switch         | 4xSwitch            | Switch {Name}<br>Switch {Name}<br>Switch {Name}<br>Switch {Name} |
| Power Point                     | Outlet         | 2xOutlet            | Outlet {Name}                                                    |

### Zimi 卷帘（cover）

- Cover 实体：基本的打开/关闭以及按百分比打开

### Zimi 风扇（fan）

- Fan 实体：基本的开/关和速度控制

### Zimi 灯（light）

- Light 实体：基本的开/关和亮度控制

### Zimi 传感器（sensor）

- 电池电量（百分比）
- 车库温度
- 车库湿度（百分比）
- 室外温度

### Zimi 开关（switch）

- Switch 实体：基本的开/关

## 数据更新

该集成通过 Zimi API 即时接收来自 Zimi Cloud Controller 的更新。

## 已知限制

在 Zimi 应用中所做的实体名称更改，只有在重启后才会反映到 Home Assistant 中。这是因为实体名称仅在集成设置和 Home Assistant 启动时读取。

## 故障排除

### 缺少 Zimi 设备

如果初始集成后缺少 Zimi 设备，您可能需要重新运行发现过程。

为此：

1. 转到 **设置** > **设备与服务**。
2. 选择 **Zimi**。
3. 选择 **添加集线器**。
这将重新运行发现过程。

### 设备授权失败

由于 Zimi Cloud Controller 的授权生命周期，该设备对授权请求实施了速率限制。如果超出这些限制（通常是在几分钟内超过 3-5 次请求），设备将暂时拒绝新的连接尝试。如果遇到此问题，您需要等待速率限制重置。

为此：

1. 在 [![Open **设置** > **设备与服务** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) > **Zimi** 中移除该集成。
2. 等待大约 5 分钟。
3. 再次尝试添加该集成。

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
