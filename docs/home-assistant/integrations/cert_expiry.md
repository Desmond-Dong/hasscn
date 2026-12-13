---
title: Certificate Expiry
ha_release: 0.44
ha_domain: cert_expiry
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@jjlawren'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置 HTTPS (SSL) 证书过期传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Certificate Expiry

**Certificate Expiry**（证书过期）集成 监控已配置主机的 SSL/TLS 证书的过期日期。这对于跟踪证书何时需要续期非常有用，例如，用于您自己的网站或 Home Assistant 的远程访问证书。

## 配置

要将 Certificate Expiry service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cert_expiry)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cert_expiry) 按钮。

- 搜索 **Certificate Expiry** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：要检查证书的主机名，例如 `home-assistant.io`。不要包含 `https://` 或计算机上文件的路径。
- **`Port`**：要连接的端口。默认值为 `443`。

## 支持的功能

### 传感器

该集成会为每个已配置的主机创建一个传感器。

- **证书过期**
  - **描述**：主机 SSL/TLS 证书的过期日期和时间。
  - **设备类**：时间戳。状态是一个 UTC 日期时间，而不是天数。Home Assistant 界面可能会将其显示为“X 天后”，但这只是一种显示格式。

该传感器还提供以下属性：

- **`is_valid`**：证书是否已通过验证（`true` 或 `false`）。
- **`error`**：如果证书被视为无效，则为人类可读的错误描述；如果证书有效，则为 `None`。

:::tip
要在模板或自动化中计算证书到期前的天数，请使用 `as_datetime()` 转换状态并减去 `now()`。例如：

```yaml
value_template: >
  {{
    (as_datetime(states('sensor.cert_expiry_timestamp_example_com'))
    - now()).days
  }}
```
:::

## 数据更新

该集成每 12 小时轮询一次证书。要触发立即检查，请使用 [`homeassistant.update_entity` 动作](/home-assistant/integrations/homeassistant/#action-update-entity)。

## 已知限制

该集成在读取证书过期日期之前会先验证服务器的证书。自签名证书和由私有证书颁发机构颁发的证书无法使用，除非 Home Assistant 信任它们。该集成没有禁用证书验证或配置自定义证书颁发机构的选项。

如果证书验证失败，您仍然可以完成集成的设置。传感器状态为 `unknown`，`is_valid` 属性为 `false`，`error` 属性描述验证失败的原因。

该集成仅提供证书过期日期。它不提供签发日期、证书有效期、续期窗口或任何 ACME 相关信息。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
