---
title: Anthem A/V Receivers
ha_release: 0.37
ha_domain: anthemav
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@hyralex'
ha_platforms:
  - media_player
description: 如何将 Anthem 音视频接收器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Anthem A/V Receivers

[Anthem] 当前世代和上一代的 <abbr title="Audio & video">音视频</abbr> 接收器和处理器均支持基于 IP 的网络控制。此 Home Assistant 集成 可为网络中的这些接收器添加适当的“本地推送”支持。

## 支持的型号

### 音视频接收器

- [MRX 540](https://www.anthemav.com/products-current/type=av-receiver/model=mrx-540/page=overview)、[MRX 740](https://www.anthemav.com/products-current/type=av-receiver/model=mrx-740/page=overview)、[MRX 1140](https://www.anthemav.com/products-current/type=av-receiver/model=mrx-1140/page=overview)
- [MRX 520](https://www.anthemav.com/products-current/series=mrx-series-gen3/model=mrx-520/page=overview)、[MRX 720](https://www.anthemav.com/products-current/collection=performance/model=mrx-720/page=overview)、[MRX 1120](https://www.anthemav.com/products-current/collection=performance/model=mrx-1120/page=overview)
- [MRX 310](https://www.anthemav.com/products-archived/type=av-receiver/model=mrx-310/page=overview)、[MRX 510](https://www.anthemav.com/products-archived/series=mrx-series/model=mrx-510/page=overview)、[MRX 710](https://www.anthemav.com/products-archived/type=av-receiver/model=mrx-710/page=overview)

### 音视频处理器

- [AVM 60](https://www.anthemav.com/products-current/model=avm-60/page=overview)、[AVM 70](https://www.anthemav.com/products-current/model=avm-70/page=overview)

### 分布式解决方案

- [MDX 8](https://www.anthemav.com/products-current/type=distribution/model=mdx-8/page=overview)、[MDX 16](https://www.anthemav.com/products-current/type=distribution/model=mdx-16/page=overview)
- Martin Logan [MDA 8](https://www.martinlogan.com/en/product/mda8)、[MDA 16](https://www.martinlogan.com/en/product/mda16)

如果您的型号不在列表中，请进行测试。如果一切正常，请通过选择上方的 **在 GitHub 上编辑此页面** 链接将其添加到列表中。

支持通过 Python [anthemav] 模块提供。较旧的基于 RS-232 串口的设备（如 [D2v 系列](https://www.anthemav.com/products-archived/model=d2v/page=overview)）使用完全不同的协议，目前不受支持。

[Anthem]: https://www.anthemav.com/
[anthemav]: https://github.com/nugget/python-anthemav

## 配置

要将 Anthem A/V Receivers device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=anthemav)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=anthemav) 按钮。

- 搜索 **Anthem A/V Receivers** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`host`**：设备的主机名或 IP 地址。
- **`port`**：设备的端口号。

## 备注与限制

- 调谐器目前不受支持，`media_player` 的播放、暂停、上一个和下一个控制也不受支持。
- 启用此平台将在您的 Anthem 设备中设置并强制启用 **Standby IP Control On**。您几乎肯定需要这样做。如果您在设备上禁用它，Home Assistant 会将其重新启用。

:::warning
该 集成 将保持与网络控制端口的持久连接，这会阻止任何其他应用程序与接收器通信。这包括 Anthem iOS 和 Android 遥控应用以及 ARC-2 Anthem Room Calibration 软件。如果您想使用另一个占用网络控制端口的应用程序，请禁用此 集成 并重启 Home Assistant。
<br /><br />
*底层 Python 模块具有暂停和恢复网络连接的钩子，但 Home Assistant 平台目前不支持这些功能。*
:::
