---
title: Rheem EcoNet Products
ha_release: 0.61
ha_domain: econet
ha_integration_type: hub
ha_category:
  - Water heaters
  - Thermostats & heating
ha_iot_class: Cloud Push
ha_config_flow: true
ha_codeowners:
  - '@w1ll1am23'
ha_platforms:
  - binary_sensor
  - climate
  - select
  - sensor
  - switch
  - water_heater
description: 将 Rheem EcoNet 热水器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**EcoNet** 集成 集成会获取由 [支持 EcoNet 的 Rheem 热水器或恒温器](https://www.rheem.com/econet) 提供的信息。

## 配置

要将 Rheem EcoNet Products hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=econet)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=econet) 按钮。

- 搜索 **Rheem EcoNet Products** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 平台

EcoNet 设备可以由一个或多个平台表示。

- [二进制传感器](#binary-sensor)
- [气候](#climate)
- [传感器](#sensor)
- [开关](#switch)
- [热水器](#water-heater)

### 二进制传感器

EcoNet 二进制传感器平台让您可以查看与 EcoNet 恒温器或热水器关联的传感器的二进制状态。例如，设备当前是否正在运行。

### 气候

EcoNet 气候平台让您可以控制您的 EcoNet 恒温器。多区域 HVAC 系统的每个区域将有 1 个气候实体（entity）。

### 传感器

EcoNet 传感器平台让您可以查看与 EcoNet 恒温器或热水器关联的传感器。例如，警报数量或可用热水量。

### 开关

EcoNet 开关平台让您可以控制 EcoNet 恒温器的紧急加热。

### 热水器

EcoNet 热水器平台让您可以控制您的 EcoNet 热水器。热水器不会报告当前水温。

## 故障排除

### SSL 证书验证失败（Home Assistant Container 安装）

#### 症状：添加集成时失败并提示“发生未知错误”

添加集成时失败并提示“发生未知错误”。Home Assistant 日志显示：

```text
SSLCertVerificationError: [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify
failed: unable to get local issuer certificate
```

#### 原因

DigiCert Global Root CA (G1) 已于 2026-04-15 从 Mozilla/Linux 的 `ca-certificates` 信任包中移除。`rheem.clearblade.com` 仍然链接到此根证书。更新后的 Home Assistant Container 镜像附带移除后的信任包，因此 OpenSSL 无法验证证书链。这是一个服务端问题，有待 ClearBlade/Rheem 解决（[跟踪问题](https://github.com/home-assistant/core/issues/172228)）。

#### 解决方法

将 G1 根证书添加到 Home Assistant 容器的信任存储中。

在您的主机上运行以下命令（将 `<ha-config-dir>` 替换为挂载到 `/config` 的主机路径）：

```bash
# 1. Confirm the server still uses the G1 chain
#    (skip all steps if issuer is under G2/G3)
echo | openssl s_client \
  -connect rheem.clearblade.com:443 \
  -servername rheem.clearblade.com 2>/dev/null \
  | openssl x509 -noout -issuer

# 2. Fetch the G1 root and verify its fingerprint
mkdir -p <ha-config-dir>/ssl
curl -fsSL https://cacerts.digicert.com/DigiCertGlobalRootCA.crt.pem \
  -o <ha-config-dir>/ssl/digicert-global-root-ca-g1.pem
openssl x509 \
  -in <ha-config-dir>/ssl/digicert-global-root-ca-g1.pem \
  -noout -fingerprint -sha256
# Must equal:
# 43:48:A0:E9:44:4C:78:CB:26:5E:05:8D:5E:89:44:B4:D8:4F:96:62:
# BD:26:DB:25:7F:89:34:A4:43:C7:01:61

# 3. Build an augmented bundle
docker compose exec -T homeassistant \
  cat /etc/ssl/certs/ca-certificates.crt \
  > <ha-config-dir>/ssl/ca-bundle+g1.pem
cat <ha-config-dir>/ssl/digicert-global-root-ca-g1.pem \
  >> <ha-config-dir>/ssl/ca-bundle+g1.pem
```

添加到 `docker-compose.yml` 中的 `homeassistant` 服务（必须重新创建容器，而不仅仅是重启）：

```yaml
environment:
  - SSL_CERT_FILE=/config/ssl/ca-bundle+g1.pem
```

```bash
docker compose up -d homeassistant
```

#### 回滚

一旦 ClearBlade 在 G2/G3 层级下重新签发其证书，请移除 `SSL_CERT_FILE` 行和 `/config/ssl/` 文件。在 Home Assistant 进行重大升级后，请重新生成信任包（步骤 3），以使其与容器更新后的根证书保持同步。
