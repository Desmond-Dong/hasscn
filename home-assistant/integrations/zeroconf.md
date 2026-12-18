> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Zero-configuration networking (zeroconf)

**零配置网络（Zero-configuration networking，zeroconf）**&#x96C6;成 集成会扫描网络以查找受支持的设备和服务。发现的集成将显示在配置面板的集成页面中的“已发现”部分。它还会使 Home Assistant 可被网络中的其他服务发现。Zeroconf 有时也被称为 Bonjour、Rendezvous 和 Avahi。

集成可以通过在其 `manifest.json` 中添加 [Zeroconf 部分](https://contributors.home-assistant.io/core/integrations/manifest/#zeroconf) 或 [HomeKit 部分](https://contributors.home-assistant.io/core/integrations/manifest/#homekit) 来选择被自动发现。

## 配置

此集成默认已启用，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/index.md) 行。如果是这种情况，并且您希望 Home Assistant 使用 zeroconf 和 HomeKit 扫描集成，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
zeroconf:
```

## 网络接口与自动检测

Zeroconf 基于 [Network](/home-assistant/integrations/network/index.md) 集成来选择要在哪些接口上进行广播。

如果所选接口之一具有通过 Network 集成启用的 IPv6 地址，则将自动启用 IPv6。

## 故障排除

### Zeroconf 浏览器

**Zeroconf 浏览器**显示 Home Assistant 使用 Zeroconf（也称为 mDNS 或 Bonjour）发现的设备。此方法允许设备在本地网络上通告其服务，而无需中央目录。Home Assistant 使用 Zeroconf 主动搜索特定服务，任何匹配的设备都将显示在此浏览器中。

要打开 Zeroconf 浏览器，请前往：
[![Open Settings > System > Network > Zeroconf Browser in your Home Assistant instance.](https://my.home-assistant.io/badges/config_zeroconf.svg)](https://my.home-assistant.io/redirect/config_zeroconf/)

### 依赖 Zeroconf 流量的集成无响应

某些集成依赖 Zeroconf 流量才能工作，例如 [HomeKit](/home-assistant/integrations/homekit/index.md) 集成。
如果主机设备配置不正确，这些集成将不会响应来自其他设备的流量。

#### 使用 macvtap 适配器的 Libvirt 虚拟机

默认情况下，libvirt 创建的 macvtap 适配器不允许客户机接收 Zeroconf 或多播流量。

通过在适配器的 XML 中添加 `trustGuestRxFilters="yes"` 设置，将虚拟机配置为接受此流量。例如：

```xml
<interface type="direct" trustGuestRxFilters="yes">
  <mac address="xx:xx:xx:xx:xx:xx"/>
  <source dev="eno1" mode="bridge"/>
  <model type="virtio"/>
  <link state="up"/>
  <address type="pci" domain="0x0000" bus="0x01" slot="0x00" function="0x0"/>
</interface>
```

这仅适用于 `virtio` 网络适配器类型，并且出于安全原因默认处于禁用状态。更多详情请参阅 [libvirt 文档](https://libvirt.org/formatdomain.html#elementsNICS)。

## 已发现的集成

以下集成会被 `zeroconf` 集成自动发现：

- [1-Wire](/home-assistant/integrations/onewire/index.md)
- [AirGradient](/home-assistant/integrations/airgradient/index.md)
- [Altruist](/home-assistant/integrations/altruist/index.md)
- [Android TV Remote](/home-assistant/integrations/androidtv_remote/index.md)
- [Apple TV](/home-assistant/integrations/apple_tv/index.md)
- [Awair](/home-assistant/integrations/awair/index.md)
- [Axis](/home-assistant/integrations/axis/index.md)
- [Bang & Olufsen](/home-assistant/integrations/bang_olufsen/index.md)
- [Big Ass Fans](/home-assistant/integrations/baf/index.md)
- [BleBox 设备](/home-assistant/integrations/blebox/index.md)
- [Bluesound](/home-assistant/integrations/bluesound/index.md)
- [Bond](/home-assistant/integrations/bond/index.md)
- [Bosch SHC](/home-assistant/integrations/bosch_shc/index.md)
- [Bose SoundTouch](/home-assistant/integrations/soundtouch/index.md)
- [Brother 打印机](/home-assistant/integrations/brother/index.md)
- [BSB-Lan](/home-assistant/integrations/bsblan/index.md)
- [Cambridge Audio](/home-assistant/integrations/cambridge_audio/index.md)
- [大金空调](/home-assistant/integrations/daikin/index.md)
- [Deako](/home-assistant/integrations/deako/index.md)
- [Denon HEOS](/home-assistant/integrations/heos/index.md)
- [Devialet](/home-assistant/integrations/devialet/index.md)
- [devolo Home Control](/home-assistant/integrations/devolo_home_control/index.md)
- [devolo Home Network](/home-assistant/integrations/devolo_home_network/index.md)
- [DoorBird](/home-assistant/integrations/doorbird/index.md)
- [Droplet](/home-assistant/integrations/droplet/index.md)
- [ecobee](/home-assistant/integrations/ecobee/index.md)
- [EHEIM Digital](/home-assistant/integrations/eheimdigital/index.md)
- [Elexa Guardian](/home-assistant/integrations/guardian/index.md)
- [Elgato Light](/home-assistant/integrations/elgato/index.md)
- [Elmax](/home-assistant/integrations/elmax/index.md)
- [Enphase Envoy](/home-assistant/integrations/enphase_envoy/index.md)
- [ESPHome](/home-assistant/integrations/esphome/index.md)
- [Freebox](/home-assistant/integrations/freebox/index.md)
- [Google Cast](/home-assistant/integrations/cast/index.md)
- [Home Connect](/home-assistant/integrations/home_connect/index.md)
- [HomeKit Bridge](/home-assistant/integrations/homekit/index.md)
- [HomeKit 设备](/home-assistant/integrations/homekit_controller/index.md)
- [HomeWizard Energy](/home-assistant/integrations/homewizard/index.md)
- [Hunter Douglas PowerView](/home-assistant/integrations/hunterdouglas_powerview/index.md)
- [互联网打印协议（IPP）](/home-assistant/integrations/ipp/index.md)
- [IOmeter](/home-assistant/integrations/iometer/index.md)
- [iRobot Roomba 和 Braava](/home-assistant/integrations/roomba/index.md)
- [Kodi](/home-assistant/integrations/kodi/index.md)
- [Lektrico 充电桩](/home-assistant/integrations/lektrico/index.md)
- [LinkPlay](/home-assistant/integrations/linkplay/index.md)
- [LOOKin](/home-assistant/integrations/lookin/index.md)
- [LOQED Touch 智能锁](/home-assistant/integrations/loqed/index.md)
- [Lutron Caséta](/home-assistant/integrations/lutron_caseta/index.md)
- [Matter](/home-assistant/integrations/matter/index.md)
- [Miele](/home-assistant/integrations/miele/index.md)
- [Modern Forms](/home-assistant/integrations/modern_forms/index.md)
- [Music Assistant](/home-assistant/integrations/music_assistant/index.md)
- [Nanoleaf](/home-assistant/integrations/nanoleaf/index.md)
- [Nettigo 空气监测仪](/home-assistant/integrations/nam/index.md)
- [Network UPS Tools (NUT)](/home-assistant/integrations/nut/index.md)
- [OctoPrint](/home-assistant/integrations/octoprint/index.md)
- [Overkiz](/home-assistant/integrations/overkiz/index.md)
- [OwnTone](/home-assistant/integrations/forked_daapd/index.md)
- [Peblar](/home-assistant/integrations/peblar/index.md)
- [Philips Hue](/home-assistant/integrations/hue/index.md)
- [Philips 电视](/home-assistant/integrations/philips_js/index.md)
- [Plex 媒体服务器](/home-assistant/integrations/plex/index.md)
- [Plugwise](/home-assistant/integrations/plugwise/index.md)
- [Powerfox](/home-assistant/integrations/powerfox/index.md)
- [Pure Energie](/home-assistant/integrations/pure_energie/index.md)
- [Rabbit Air](/home-assistant/integrations/rabbitair/index.md)
- [Rachio](/home-assistant/integrations/rachio/index.md)
- [RainMachine](/home-assistant/integrations/rainmachine/index.md)
- [ROMY 扫地机器人](/home-assistant/integrations/romy/index.md)
- [Russound RIO](/home-assistant/integrations/russound_rio/index.md)
- [三星智能电视](/home-assistant/integrations/samsungtv/index.md)
- [Shelly](/home-assistant/integrations/shelly/index.md)
- [Slide Local](/home-assistant/integrations/slide_local/index.md)
- [Smappee](/home-assistant/integrations/smappee/index.md)
- [SMLIGHT SLZB](/home-assistant/integrations/smlight/index.md)
- [Sonos](/home-assistant/integrations/sonos/index.md)
- [Synology DSM](/home-assistant/integrations/synology_dsm/index.md)
- [System Bridge](/home-assistant/integrations/system_bridge/index.md)
- [Tailwind](/home-assistant/integrations/tailwind/index.md)
- [TechnoVE](/home-assistant/integrations/technove/index.md)
- [Thread](/home-assistant/integrations/thread/index.md)
- [Vegetronix VegeHub](/home-assistant/integrations/vegehub/index.md)
- [VIZIO SmartCast](/home-assistant/integrations/vizio/index.md)
- [Vogel's MotionMount](/home-assistant/integrations/motionmount/index.md)
- [Volumio](/home-assistant/integrations/volumio/index.md)
- [WLED](/home-assistant/integrations/wled/index.md)
- [Wyoming 协议](/home-assistant/integrations/wyoming/index.md)
- [小米网关（Aqara）](/home-assistant/integrations/xiaomi_aqara/index.md)
- [小米 Home](/home-assistant/integrations/xiaomi_miio/index.md)
- [Yeelight](/home-assistant/integrations/yeelight/index.md)
- [Zigbee Home Automation](/home-assistant/integrations/zha/index.md)
- [Z-Wave](/home-assistant/integrations/zwave_js/index.md)
- [Z-Wave.Me](/home-assistant/integrations/zwave_me/index.md)
