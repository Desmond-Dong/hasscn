> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Danfoss Air

**Danfoss Air** 集成 集成允许您访问 Danfoss Air HRV 设备的信息。

_注意_：Danfoss Air CCM 一次只接受一个 TCP 连接。因此，当您打开 HRV PC-Tool 时，该集成将无法工作。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [开关](#switch)

要启用 Danfoss Air，请将以下行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
danfoss_air:
  host: IP_ADDRESS_OF_CCM
```

```yaml
host:
  description: Danfoss Air CCM 的 IP 地址。
  required: true
  type: string
```

## 二进制传感器

支持以下二进制传感器。

- **旁通激活（Bypass active）：**&#x6307;示热回收当前是否被旁通。

## 传感器

支持以下传感器。

- **室外温度：**&#x5BA4;外空气温度。
- **送风温度：**&#x9001;入房屋的空气温度。
- **回风温度：**&#x4ECE;房屋中抽取的空气温度。
- **排风温度：**&#x6392;出的空气温度。
- **滤网剩余寿命：**&#x4EE5;百分比表示的滤网剩余寿命。
- **湿度：**&#x4EE5;百分比表示的相对湿度。
- **风扇档位：**&#x98CE;扇档位。
- **排风扇速度：**&#x6392;风扇速度。
- **送风扇速度：**&#x9001;风扇速度。
- **控制面板电池：**&#x4EE5;百分比表示的控制面板电池电量。

## 开关

支持以下开关。

- **Boost（增强）：**&#x624B;动激活增强模式的开关。
- **Bypass（旁通）：**&#x624B;动激活旁通的开关。
- **自动旁通：**&#x542F;用自动旁通的开关。
