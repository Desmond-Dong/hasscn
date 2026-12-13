---
title: EDL21
ha_release: 0.107
ha_domain: edl21
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Push
ha_config_flow: true
ha_platforms:
  - sensor
description: 将基于 SML 的 EDL21 智能电表集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# EDL21

**EDL21** 集成 集成（integration）让您可以从 Home Assistant 通过 [SML](https://de.wikipedia.org/wiki/Smart_Message_Language) 读取德国 EDL21 智能电表的数据。

要连接智能电表，需要一个红外收发器。

兼容的收发器：

- [DIY](https://wiki.volkszaehler.org/hardware/controllers/ir-schreib-lesekopf-rs232-ausgang)
- [Weidmann Elektronik Schreib-/Lesekopf USB](https://shop.weidmann-elektronik.de/index.php?page=product&info=24)
- [Wattwächter](https://www.smartcircuits.de)

经过测试的智能电表：

- APATOR Norax 3D（按照手册说明启用 InF 模式以获取完整数据）
- DZG DWS76（按照手册说明启用 InF 以获取完整数据）
- Iskraemeco MT175（ISKRA MT175-D2A51-V22-K0t）
- EMH metering eHZ Generation K（按照手册说明启用 InF 以获取完整数据）
- efr SGM-C4（按照手册说明启用 InF 以获取完整数据）
- easymeter Q3（[链接](https://www.easymeter.com/products/zaehler/q3a)）
- EBZ DD3（测试版本：DD3 2R06 DTA - SMZ1）

## 配置

要将 EDL21 device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=edl21)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=edl21) 按钮。

- 搜索 **EDL21** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## InF 模式

启用 InF 模式所需的步骤因电表类型而异，但最常见的情况是您需要输入从电网运营商处获得的 PIN 码。获得 PIN 码后，将其输入电表，然后切换到 InF 菜单，在那里您可以将 InF=Off 切换为 InF=On。
输入 PIN 码可以使用手电筒，或者（如果有的话）通过电表上的物理按钮完成。

对于 efr SGM-C4，操作如下：

- 闪烁三次以进入 PIN 输入模式
- 通过较快的闪烁输入 PIN，每位数字之间等待 3 秒
- PIN 码被接受
- 闪烁 7 次以进入 InF=OFF
- 闪烁 5 秒以切换到 InF=ON

现在您将获得更多读数，例如当前功率、电压和相位角。有些电表不支持此功能，在这种情况下只会提供总读数。

### ser2net

要将此集成与远程收发器一起使用，您可以使用 [ser2net](https://linux.die.net/man/8/ser2net)。

`ser2net.conf` 配置文件示例：

> 2001:raw:0:/dev/ttyUSB0:9600 8DATABITS NONE 1STOPBIT

`ser2net.yaml`（`ser2net` 版本 4.3.3）配置条目示例：

```yaml
connection: &con2001
  enable: on
  accepter: tcp,2001
  options:
    telnet-brk-on-sync: false
    kickolduser: true
  connector: serialdev,/dev/ttyUSB0,9600n81,local
```

添加智能电表并要求输入“USB 设备路径”时，请使用 `socket://<ip-of-host>:2001`。

如果您需要将读取头放置在远程位置，这个技巧也适用于通过 Waveshare RS485 转以太网转换器连接的基于 RS485 的读取头。
