> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# eSterownik eCoal.pl Boiler

**eSterownik eCoal.pl Boiler** 集成 是由 [esterownik.pl eCoal 锅炉控制器](https://esterownik.pl/nasze-produkty/ecoal) 管理的泵和传感器的基础。

## 配置

要在您的安装中使用 eCoal 泵或传感器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
ecoal_boiler:
  host: YOUR_IP_ADDRESS
  username: YOUR_USERNAME
  password: YOUR_PASSWORD
  switches:
    monitored_conditions:
      - central_heating_pump
      - central_heating_pump2
  sensors:
    monitored_conditions:
      - outdoor_temp
      - indoor_temp
```

```yaml
host:
  description: eCoal 控制器的 IP 地址或主机名。
  required: true
  type: string
username:
  description: 用于连接控制器的登录名。
  required: false
  default: admin
  type: string
password:
  description: 用户名的密码。
  required: false
  default: admin
  type: string
switches:
  description: 与开关（switch）相关的配置选项
  required: false
  type: map
  keys:
    monitored_conditions:
      description: 控制器可用的开关来源
      required: false
      type: list
      default: all (`central_heating_pump`, `central_heating_pump2`, `domestic_hot_water_pump`)
sensors:
  description: 与传感器相关的配置选项
  required: false
  type: map
  keys:
    monitored_conditions:
      description: 控制器可用的传感器来源
      required: false
      type: list
      default: all (`outdoor_temp`, `indoor_temp`, `indoor2_temp`, `domestic_hot_water_temp`, `target_domestic_hot_water_temp`,
                    `feedwater_in_temp`, `feedwater_out_temp`, `target_feedwater_temp`,
                    `fuel_feeder_temp`, `exhaust_temp`)
```
