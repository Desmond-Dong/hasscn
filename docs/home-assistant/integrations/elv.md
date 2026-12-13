---
title: ELV PCA
ha_release: 0.95
ha_domain: elv
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@majuss'
ha_platforms:
  - switch
description: 将 ELV PCA 301 开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**ELV PCA** 集成 允许您控制 [ELV PCA 301 智能开关](https://www.elv.de/funkschaltsteckdose-fuer-energiekostenmonitor-pca-301.html) 的状态。您需要一个 868 MHz 接口，例如刷入了 [pca-hex 固件](https://github.com/mhop/fhem-mirror/blob/master/fhem/FHEM/firmware/JeeLink_PCA301.hex) 的 [JeeLink](https://www.digitalsmarties.net/products/jeelink)。

## 配置

要在您的安装中使用 PCA 301 开关或插座，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
elv:
  device: SERIAL_PORT
```

此 集成 将添加范围内所有的 PCA 301 开关。您可以读取以 kWh 为单位的总用电量以及以瓦特为单位的当前功率。

```yaml
device:
  description: "串行控制台的路径。可通过以下命令获取：`ls /dev/tty*`。"
  required: true
  type: string
name:
  description: 插座的默认名称。
  required: false
  type: string
```
