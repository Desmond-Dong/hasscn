> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Switchmate SimplySmart Home

**Switchmate SimplySmart Home** 集成 允许您控制 Switchmate [设备](https://www.mysimplysmarthome.com/products/switchmate-switches/)。

## 配置

要启用它，请将以下几行添加到您的 `configuration.yaml` 中：

```yaml
switch:
  - platform: switchmate
    mac: "cb:25:0b......"
```

```yaml
mac:
  description: 设备 MAC 地址。
  required: true
  type: string
name:
  description: 用于在前端显示该开关的名称。
  required: false
  type: string
flip_on_off:
  description: 用于翻转开/关状态的选项。
  required: false
  type: boolean
  default: false
```

该集成已通过 SwitchMate Lighting Control Rocker 和 SwitchMate Lighting Control Toggle 测试。
