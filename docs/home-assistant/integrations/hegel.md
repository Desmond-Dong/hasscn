---
title: Hegel Amplifier
ha_release: 2026.3
ha_domain: hegel
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@boazca'
ha_platforms:
  - media_player
description: 将 Hegel 功放集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Hegel Amplifier

**Hegel** 集成 集成允许您从 Home Assistant 控制 [Hegel Music Systems](https://www.hegel.com/) 功放。它通过 TCP 使用 Hegel 官方的 IP 控制协议，并支持实时推送更新，带来灵敏的体验。

该集成为您的 Hegel 功放提供完整的控制，包括电源管理、音量控制、输入选择和静音功能，当通过前面板或遥控器进行更改时，所有操作都能即时反馈。

## 配置

要将 Hegel Amplifier device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hegel)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hegel) 按钮。

- 搜索 **Hegel Amplifier** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Host`**：您的 Hegel 功放的主机名或 IP 地址。
- **`Model`**：您的具体 Hegel 功放型号，用于正确的输入映射。

## 前提条件

- 您的 Hegel 功放必须与 Home Assistant 连接到同一网络。
- 功放必须支持 IP 控制（型号 H95、H120、H190、H190V、H390、H590 和 Röst）。
- Home Assistant 与您的功放之间必须可以访问 TCP 端口 50001。
- 您的网络中应启用 UPnP/SSDP 以实现自动发现。

## 支持的型号

以下 Hegel 功放已确认可与该集成配合使用：

- **Röst**
- **H95**
- **H120**
- **H190**
- **H190V**
- **H390**
- **H590**

其他支持 IP 控制的 Hegel 型号也可能可以使用。如果您的型号未列出但支持网络控制，请尝试该集成，并通过 Home Assistant 社区论坛报告兼容性情况。

## 功能特性

### 实时控制

该集成提供与功放的即时双向通信：

- **电源控制**：打开或关闭您的功放
- **音量控制**：设置精确的音量级别（0-100%），并支持微调
- **静音切换**：快速静音和取消静音音频
- **音源选择**：根据您的具体型号在可用输入之间切换
- **实时状态更新**：通过前面板、遥控器或其他来源进行的更改会立即显示在 Home Assistant 中

### 连接可靠性

该集成具有强大的连接管理功能：

- **自动发现**：通过 SSDP/UPnP 在您的网络上查找兼容的功放
- **连接恢复**：如果网络连接暂时丢失，会自动重新连接
- **指数退避**：智能重试逻辑可防止在中断期间产生网络垃圾流量
- **连接验证**：在设置期间测试连接性，以防止配置问题

### 型号特定功能

每个 Hegel 型号都有特定的输入配置，会自动进行映射：

- **H95**：Analog 1、Analog 2、Coaxial、Optical 1-3、USB、Network
- **H190**：Balanced、Analog 1-2、Coaxial、Optical 1-3、USB、Network
- **H190V**：XLR、Analog 1-2、Coaxial、Optical 1-3、USB、Network、Phono
- **H390**：XLR、Analog 1-2、BNC、Coaxial、Optical 1-3、USB、Network
- **H590**：XLR 1-2、Analog 1-2、BNC、Coaxial、Optical 1-3、USB、Network
- **Röst**：Balanced、Analog 1-2、Coaxial、Optical 1-3、USB、Network

## 使用集成

### 自动化示例

**随电视打开功放：**
```yaml
automation:
  - alias: "Turn on Hegel with TV"
    trigger:
      platform: state
      entity_id: media_player.tv
      to: "on"
    action:
      - action: media_player.turn_on
        target:
          entity_id: media_player.hegel_amplifier
      - action: media_player.select_source
        target:
          entity_id: media_player.hegel_amplifier
        data:
          source: "Optical 1"
```

**针对不同音源的自动音量调节：**
```yaml
automation:
  - alias: "Adjust Hegel volume by source"
    trigger:
      platform: state
      entity_id: media_player.hegel_amplifier
      attribute: source
    action:
      choose:
        - conditions:
            - condition: state
              entity_id: media_player.hegel_amplifier
              attribute: source
              state: "Network"
          sequence:
            - action: media_player.volume_set
              target:
                entity_id: media_player.hegel_amplifier
              data:
                volume_level: 0.6
        - conditions:
            - condition: state
              entity_id: media_player.hegel_amplifier
              attribute: source
              state: "Phono"
          sequence:
            - action: media_player.volume_set
              target:
                entity_id: media_player.hegel_amplifier
              data:
                volume_level: 0.4
```

**深夜安静模式：**
```yaml
automation:
  - alias: "Hegel quiet mode at night"
    trigger:
      platform: time
      at: "22:00:00"
    condition:
      condition: state
      entity_id: media_player.hegel_amplifier
      state: "on"
    action:
      - action: media_player.volume_set
        target:
          entity_id: media_player.hegel_amplifier
        data:
          volume_level: 0.3
```

## 网络配置

### 防火墙要求

确保以下网络访问可用：

- **TCP 端口 50001**：Home Assistant → Hegel 功放（用于控制命令）
- **UDP 端口 1900**：用于 SSDP 发现（可选，用于自动设置）
- **组播流量**：用于 UPnP 发现（可选）

### 静态 IP 建议

为获得最佳可靠性，请为您的 Hegel 功放配置静态 IP 地址或 DHCP 保留，以防止 IP 地址变化导致连接问题。

## 故障排除

### 设置问题

**自动发现期间集成找不到功放：**

1. 确认功放已通电并连接到网络
2. 检查路由器上是否启用了 UPnP/SSDP
3. 确保 Home Assistant 和功放位于同一网段
4. 尝试使用功放的 IP 地址进行手动设置

**设置期间出现“无法连接到功放”错误：**

1. 确认 IP 地址正确
2. 测试连接性：`telnet <amplifier_ip> 50001` 应能连接
3. 检查路由器和 Home Assistant 主机上的防火墙设置
4. 确保功放型号支持 IP 控制
5. 尝试将功放断电重启

### 连接问题

**集成频繁失去连接：**

1. 检查 Home Assistant 与功放之间的网络稳定性
2. 确认功放具有静态 IP 或 DHCP 保留
3. 检查路由器日志中的连接中断记录
4. 考虑网络基础设施问题（Wi-Fi 覆盖范围、交换机问题）

**对手动更改的响应延迟：**

1. 该集成使用推送更新——出现延迟说明存在连接问题
2. 检查调试日志中的连接问题
3. 验证设备之间的网络延迟

### 控制问题

**输入名称错误或缺少输入：**

1. 确保您在设置期间选择了正确的 Hegel 型号
2. 不同型号具有不同的可用输入
3. 您可以重新配置集成以更改型号
4. 实体名称可以在 Home Assistant 的设备设置中自定义

**音量或静音命令不起作用：**

1. 确认功放已通电
2. 检查固件问题——尝试通过前面板手动控制
3. 某些型号可能设置了最大音量限制

### 调试日志

启用调试日志以诊断连接和控制问题：

```yaml
logger:
  logs:
    homeassistant.components.hegel: debug
```

调试日志显示：
- 连接尝试和状态
- 命令发送（TX）和响应（RX）
- 推送通知处理
- 带时间信息的重新连接尝试
- 错误情况和恢复

**关键日志消息：**
- `Opening connection to <ip>:50001` - 正常建立连接
- `Connected to Hegel at <ip>:50001` - 连接成功
- `TX: <command>` - 发送到功放的命令
- `RX (push): <response>` - 来自功放的实时更新
- `Connection attempt failed: <error> — retrying in X.Xs` - 连接暂时丢失并自动重试
