> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Sony Projector

**Sony Projector** 集成 允许您控制来自 [Sony](https://www.sony.com/) 的兼容 SDCP 的网络连接投影仪的状态。

## 配置

要在您的安装中使用 Sony 投影仪，请将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: sony_projector
    host: "192.168.1.47"
    name: "Projector"
```

```yaml
host:
  description: 投影仪的主机名或 IP 地址。
  required: true
  type: string
name:
  description: 显示此开关时使用的名称。
  required: false
  type: string
```

在投影仪的网页界面 **Advanced Menu**（高级菜单）中，您可能需要：

- 启用/启动 **PJ Talk** 服务。
- 将 Home Assistant 服务器的 IP 添加到 **Host Address**（主机地址）字段中。
