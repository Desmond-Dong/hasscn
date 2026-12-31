> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Melnor Bluetooth

**Melnor Bluetooth** 集成允许您控制 Melnor Bluetooth 浇水阀门。
这些设备通过 Bluetooth 进行设置，无需任何额外的网桥或网关。

支持 1 区、2 区和 4 区阀门。

这些设备至少曾以以下品牌销售：

- [Melnor](https://melnor.com/)
- [Eden](https://edengarden.com/)

## 配置

要将 Melnor Bluetooth device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=melnor)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=melnor) 按钮。

- 搜索 **Melnor Bluetooth** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

一旦 [Bluetooth](/home-assistant/integrations/bluetooth/index.md) 集成启用并正常工作，Melnor Bluetooth 集成将自动发现设备。

## 故障排除

### 网络上未找到设备

请确保没有其他设备连接到阀门。如果其他设备（例如您的手机）已连接，阀门将不会响应来自 Home Assistant 的 Bluetooth 发现请求。
