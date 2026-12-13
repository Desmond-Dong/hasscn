---
title: One-Time Password (OTP)
ha_release: 0.49
ha_domain: otp
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: helper
ha_category:
  - Helpers
ha_iot_class: Local Polling
ha_quality_scale: internal
ha_config_flow: true
ha_platforms:
  - sensor
description: 关于如何将一次性密码（OTP）传感器添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# One-Time Password (OTP)

**一次性密码（One-Time Password, OTP）**集成集成根据 [RFC6238](https://tools.ietf.org/html/rfc6238) 生成一次性密码，与大多数现有的 OTP 生成器兼容，包括 Google Authenticator。在构建自定义安全方案并希望使用每 30 秒变化一次的“滚动码”时，可以使用此集成。

## 配置

要将 One-Time Password (OTP) helper 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=otp)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在屏幕顶部，选择标签页：[![Open **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/)。
- 在右下角，选择
  [![Open Create helper in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=otp) 按钮。

- 搜索 **One-Time Password (OTP)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 生成令牌

为新传感器生成 `token` 的一种简单方法是在 Home Assistant 虚拟环境中运行以下 Python 代码片段：

```shell
$ pip3 install pyotp
$ python3 -c 'import pyotp; print("Token:", pyotp.random_base32())'
Token: IHEDPEBEVA2WVHB7
```

在 Docker 容器中运行：

```shell
$ docker exec -it home-assistant python -c 'import pyotp; print("Token:", pyotp.random_base32())'
Token: IHEDPEBEVA2WVHB7
```

将令牌复制并粘贴到你的 Home Assistant 配置中，并将其添加到你的 OTP 生成器中。确认两者生成相同的代码。

:::important
Home Assistant 实例和 OTP 生成器设备（例如你的手机）上的系统时钟都必须准确，这一点至关重要。否则，生成的代码将无法匹配！在提交问题之前，请确保 NTP 正在运行并正确同步时间。
:::
