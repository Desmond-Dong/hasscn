> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# hddtemp

**hddtemp** 集成 使用 [HDDTemp](https://savannah.nongnu.org/projects/hddtemp) 提供的数据。

## 设置

需要 `hddtemp` 在本地或远程系统上以守护进程模式启动或运行。

```bash
hddtemp -dF
```

## 配置

要在您的安装中设置 HDDTemp，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: hddtemp
    disks:
      - /dev/sda1
```

```yaml
name:
  description: 在前端使用的友好名称。
  required: false
  default: HD Temperature
  type: string
host:
  description: "`hddtemp` 运行的主机。"
  required: false
  default: localhost
  type: string
port:
  description: "`hddtemp` 使用的端口。"
  required: false
  default: 7634
  type: integer
disks:
  description: "要监控的磁盘。例如：`/dev/sda1`。"
  required: false
  type: list
```
