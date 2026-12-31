> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# DHCP discovery

**DHCP 发现**集成会监视网络中对受支持设备和服务的 DHCP 请求。发现的集成将显示在配置面板的集成页面中的“已发现”部分。

## 配置

默认情况下，此集成是启用的，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/index.md) 行。如果是这种情况，以下示例展示了如何在 `configuration.yaml` 文件中手动启用此集成：

```yaml
# Example configuration.yaml entry
dhcp:
```

## 故障排除

### DHCP 浏览器

**DHCP 浏览器**显示 Home Assistant 通过各种网络方法发现的设备，例如 DHCP、ARP + PTR 查找以及基于路由器的设备追踪器。当设备连接到网络并通过 DHCP（动态主机配置协议）请求 IP 地址时，Home Assistant 可以自动检测到它。通过这些方法发现的所有设备都将显示在 DHCP 浏览器中。

要打开 DHCP 浏览器，请前往：
[![Open Settings > System > Network > DHCP Browser in your Home Assistant instance.](https://my.home-assistant.io/badges/config_dhcp.svg)](https://my.home-assistant.io/redirect/config_dhcp/)
