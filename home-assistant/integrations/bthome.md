> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# BTHome

将 [BTHome](https://bthome.io/) BLE 设备集成到 Home Assistant 中。

## 配置

要将 BTHome integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=bthome)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=bthome) 按钮。

- 搜索 **BTHome** 并选择它。

- 按照屏幕上的说明完成设置。

</details>

一旦 [Bluetooth](/home-assistant/integrations/bluetooth.md) 集成启用并正常工作，BTHome BLE 集成将自动发现设备。

BTHome 是一种节能且灵活的 BLE 格式，用于通过蓝牙广播数据，并允许您创建自己的 DIY BLE 传感器。有关 BTHome BLE 格式以及使用该格式的项目的更多信息，请访问 [BTHome 网站](https://bthome.io/)。

## Bindkey

当您的 BTHome 传感器使用加密时，系统会提示您输入 32 位十六进制字符（16 字节）的加密密钥。该密钥称为 bindkey。有关 bindkey 的更多信息，请参阅[规范说明](https://bthome.io/encryption)。
