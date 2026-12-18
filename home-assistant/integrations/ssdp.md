> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Simple Service Discovery Protocol (SSDP)

**简单服务发现协议（SSDP）**（UPnP 的一部分）集成 将扫描网络以查找受支持的设备和服务。发现的集成将显示在配置面板中集成页面的“已发现”部分。

集成可以通过在其 `manifest.json` 中添加 [SSDP 部分](https://contributors.home-assistant.io/core/integrations/manifest/#ssdp) 来选择被自动发现。

## 配置

此集成默认已启用，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/index.md) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
ssdp:
```

## 故障排除

### SSDP/UPnP 浏览器

**SSDP/UPnP 浏览器**显示 Home Assistant 使用 SSDP（简单服务发现协议）发现的设备，SSDP 是 UPnP（通用即插即用）标准的核心部分。智能电视、媒体服务器和打印机等设备通常使用 SSDP 在网络上宣告自己。Home Assistant 会监听这些广播以自动检测兼容的设备。

要打开 SSDP/UPnP 浏览器，请前往：
[![Open Settings > System > Network > SSDP Browser in your Home Assistant instance.](https://my.home-assistant.io/badges/config_ssdp.svg)](https://my.home-assistant.io/redirect/config_ssdp/)

## 已发现的集成

以下集成可由 SSDP 集成自动发现：

- [Arcam FMJ 接收器](/home-assistant/integrations/arcam_fmj/index.md)
- [AVM FRITZ!Box Tools](/home-assistant/integrations/fritz/index.md)
- [AVM FRITZ!SmartHome](/home-assistant/integrations/fritzbox/index.md)
- [Axis](/home-assistant/integrations/axis/index.md)
- [Belkin WeMo](/home-assistant/integrations/wemo/index.md)
- [Control4](/home-assistant/integrations/control4/index.md)
- [deCONZ](/home-assistant/integrations/deconz/index.md)
- [Denon AVR 网络接收器](/home-assistant/integrations/denonavr/index.md)
- [Denon HEOS](/home-assistant/integrations/heos/index.md)
- [DirecTV](/home-assistant/integrations/directv/index.md)
- [DLNA 数字媒体渲染器](/home-assistant/integrations/dlna_dmr/index.md)
- [DLNA 数字媒体服务器](/home-assistant/integrations/dlna_dms/index.md)
- [Frontier Silicon](/home-assistant/integrations/frontier_silicon/index.md)
- [Huawei LTE](/home-assistant/integrations/huawei_lte/index.md)
- [Hyperion](/home-assistant/integrations/hyperion/index.md)
- [Imeon 逆变器](/home-assistant/integrations/imeon_inverter/index.md)
- [Kaleidescape](/home-assistant/integrations/kaleidescape/index.md)
- [Keenetic NDMS2 路由器](/home-assistant/integrations/keenetic_ndms2/index.md)
- [LaMetric](/home-assistant/integrations/lametric/index.md)
- [LG webOS 电视](/home-assistant/integrations/webostv/index.md)
- [Linn / OpenHome](/home-assistant/integrations/openhome/index.md)
- [Logitech Harmony Hub](/home-assistant/integrations/harmony/index.md)
- [MusicCast](/home-assistant/integrations/yamaha_musiccast/index.md)
- [Nanoleaf](/home-assistant/integrations/nanoleaf/index.md)
- [NETGEAR](/home-assistant/integrations/netgear/index.md)
- [OctoPrint](/home-assistant/integrations/octoprint/index.md)
- [Onkyo](/home-assistant/integrations/onkyo/index.md)
- [Roku](/home-assistant/integrations/roku/index.md)
- [Samsung Smart TV](/home-assistant/integrations/samsungtv/index.md)
- [Samsung SyncThru 打印机](/home-assistant/integrations/syncthru/index.md)
- [Sonos](/home-assistant/integrations/sonos/index.md)
- [Sony Bravia 电视](/home-assistant/integrations/braviatv/index.md)
- [Sony Songpal](/home-assistant/integrations/songpal/index.md)
- [Synology DSM](/home-assistant/integrations/synology_dsm/index.md)
- [UniFi Network](/home-assistant/integrations/unifi/index.md)
- [UniFi Protect](/home-assistant/integrations/unifiprotect/index.md)
- [Universal Devices ISY/IoX](/home-assistant/integrations/isy994/index.md)
- [UPnP/IGD](/home-assistant/integrations/upnp/index.md)
- [WiLight](/home-assistant/integrations/wilight/index.md)
