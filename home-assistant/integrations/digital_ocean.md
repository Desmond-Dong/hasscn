> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Digital Ocean

**Digital Ocean** 集成 集成允许您从 Home Assistant 访问您的 [Digital Ocean](https://www.digitalocean.com/) droplet 的信息。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](/home-assistant/integrations/digital_ocean/index.md#binary-sensor)
- [开关](/home-assistant/integrations/digital_ocean/index.md#switch)

## 设置

请从您的 [Digital Ocean 仪表盘](https://cloud.digitalocean.com/settings/api/tokens) 获取 API 密钥。

## 配置

要将您的 Digital Ocean droplet 与 Home Assistant 集成，请在您的 `configuration.yaml` 文件中添加以下部分。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
digital_ocean:
  access_token: YOUR_API_KEY
```

```yaml
access_token:
  description: 您的 Digital Ocean API 访问令牌。
  required: true
  type: string
```

## 二进制传感器

`digital_ocean` 二进制传感器平台允许您监控您的 Digital Ocean droplet。

### 配置

要使用您的 Digital Ocean droplet，您首先需要设置您的 [Digital Ocean hub](/home-assistant/integrations/digital_ocean/index.md)，然后在您的 `configuration.yaml` 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: digital_ocean
    droplets:
      - 'fedora-512mb-nyc3-01'
      - 'coreos-512mb-nyc3-01'
```

```yaml
droplets:
  description: 您想要监控的 droplet 列表。
  required: true
  type: list
```

## 开关

`digital_ocean` 开关平台允许您控制（启动/停止）您的 Digital Ocean droplet。

### 配置

要使用您的 Digital Ocean droplet，您首先需要设置您的 [Digital Ocean hub](/home-assistant/integrations/digital_ocean/index.md)，然后在您的 `configuration.yaml` 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
switch:
  - platform: digital_ocean
    droplets:
      - 'fedora-512mb-nyc3-01'
      - 'coreos-512mb-nyc3-01'
```

```yaml
droplets:
  description: 您想要控制的 droplet 列表。
  required: true
  type: list
```
