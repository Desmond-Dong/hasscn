> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# WMS WebControl pro

**WMS WebControl pro** 集成 集成允许您将 WAREMA 设备集成到 Home Assistant 中。

此集成使用本地 API，该 API 自固件容器版本 11H 起可用。

有关支持信息，请参阅设备部分：[按钮](#buttons)、[卷帘/窗帘](#covers)、[灯](#lights)、
[数字](#numbers)、[场景](#scenes)和[开关](#switches)。

## 配置

要将 WMS WebControl pro hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wmspro)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wmspro) 按钮。

- 搜索 **WMS WebControl pro** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

WMS WebControl pro &#x4E5F;_&#x53EF;&#x80FD;_&#x4F1A;通过 DHCP 在您的本地网络中被发现。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/index.md)。

## 支持的功能

**WMS WebControl pro** 集成提供以下实体。

### 按钮

- 所有支持识别活动的设备（例如，遮阳篷摆动或灯光闪烁）都可以被触发执行此类活动。

### 卷帘/窗帘

- _遮阳篷_、_垂帘遮阳篷_（垂直下落的遮阳帘）&#x548C;_&#x5377;帘/百叶&#x5E18;_&#x53EF;以打开、关闭、设置到特定位置以及停止。
- _百叶式窗&#x5E18;_&#x8FD8;可以将叶片旋转至打开、关闭或特定的旋转角度。

#### 旋转支持

Home Assistant 将叶片旋转视为从完全打开到完全关闭的线性刻度。此集成使用最大旋转角度作为完全关闭的位置，但最小（相反）角度并不被视为完全打开。相反，当您在 Home Assistant 中将叶片设置为打开位置时，它们会按预期移动到叶片与地面平行的位置。您可以通过配置[数字](#numbers)实体或[自动学习](#automatic-learning)来更改最小和最大旋转角度。

### 灯

- 调光器（带亮度控制）和开关均完全受支持。

### 数字

- _百叶式窗&#x5E18;_&#x5177;有配置实体，可用于覆盖最小和最大旋转角度。
  这是必需的，因为 WMS WebControl pro 目前报告的最小和最大旋转值无效。
- _支持旋转的叶片驱动&#x5668;_&#x8FD8;具有一个诊断实体，用于控制原始旋转角度。
  这对&#x4E8E;_&#x767E;叶式屋&#x9876;_&#x5C24;其有用，因为目前没有其他方式可以控制它们。
- _仅具有旋转而没有位置控制的百叶式卷帘/窗帘_（如屋顶）仅具有此实体。
  对于仅支持旋转的卷帘/窗帘，此实体将作为主控制显示。

#### 自动学习

数字实体会跨 Home Assistant 重启持久保存。它们会在叶片旋转时自动更新，以便根据当前旋转角度自动学习有效的旋转范围。对于学习，只需在 Home Assistant 连接时&#x5C06;_&#x767E;叶式窗&#x5E18;_&#x65CB;转到两个端点位置，然后等待位置更新即可。

### 场景

- 场景可以被激活，但不能更改或监控。
- 场景可通过每个房间的虚拟设备进行访问。

### 开关

- 负载开关（例如，连接的加热器）可以打开和关闭。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 \[mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/index.md#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/index.md#deleting-application-credentials)。
