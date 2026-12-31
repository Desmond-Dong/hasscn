> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Salda Smarty

**Salda Smarty** 集成 集成让您可以从 Home Assistant 控制 Salda [Smarty](http://www.salda.lt/en/products/category/compact-counter-flow-units) 通风设备。您需要一个 [MB-GATEWAY](http://www.salda.lt/en/products/item/5637227077) 或类似设备来连接到您的本地网络。

目前 Home Assistant 支持以下设备类型：

- 按钮（Button）
- 风扇（Fan）
- 传感器（Sensor）
- 开关（Switch）

该集成包含一个风扇平台，用于查看和控制通风速度；一个开关平台，用于控制 Boost 状态（将风扇速度临时提升到最大值，持续 10 分钟后恢复到之前的速度）；一个按钮平台，用于重置滤网计时器；以及一个传感器平台，用于读取：

- 室外空气温度
- 排风温度
- 送风温度
- 排风风扇转速（rpm）
- 送风风扇转速（rpm）
- 报警
- 警告
- 滤网更换计时器

## 配置

要将 Salda Smarty hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smarty)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=smarty) 按钮。

- 搜索 **Salda Smarty** 并选择它。

- 按照屏幕上的说明完成设置。

</details>
