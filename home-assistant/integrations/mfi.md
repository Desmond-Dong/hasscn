> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Ubiquiti mFi mPort

Home Assistant 目前支持以下设备类型：

- [传感器](#sensor)
- [开关](#switch)

## 传感器

`mfi` 传感器 集成 允许您监控 [mFi mPort 接口和传感器](https://www.ubnt.com/mfi/mport/)。

要将此 集成 添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: mfi
    host: IP_ADDRESS_OF_CONTROLLER
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

```yaml
host:
  description: mFi 控制器的 IP 地址或主机名。
  required: true
  type: string
port:
  description: mFi 控制器的端口。
  required: false
  default: 6080 (6443 for TLS)
  type: integer
username:
  description: mFi 管理员用户名。
  required: true
  type: string
password:
  description: mFi 管理员用户的密码。
  required: true
  type: string
ssl:
  description: 如果为 `true`，则使用 SSL/TLS 连接 mFi 控制器。
  required: false
  default: true
  type: boolean
verify_ssl:
  description: 如果您的 mFi 控制器使用自签名证书，请将此项设置为 `false`。
  required: false
  default: true
  type: boolean
```

## 开关

`mfi` 开关平台允许您控制 [mFi 可控电源插座](https://www.ubnt.com/mfi/mpower/)。

要将此平台添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: mfi
    host: IP_ADDRESS_OF_CONTROLLER
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

```yaml
host:
  description: mFi 控制器的 IP 地址或主机名。
  required: true
  type: string
port:
  description: mFi 控制器的端口。
  required: false
  default: 6443
  type: integer
username:
  description: mFi 管理员用户名。
  required: true
  type: string
password:
  description: mFi 管理员密码。
  required: true
  type: string
ssl:
  description: 如果为 `true`，则使用 SSL/TLS 连接 mFi 控制器。
  required: false
  default: true
  type: boolean
verify_ssl:
  description: 如果您的 mFi 控制器使用自签名证书，请将此项设置为 `false`。
  required: false
  default: true
  type: boolean
```
