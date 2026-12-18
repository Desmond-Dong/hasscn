> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# No-IP.com

通过 **No-IP.com** 集成，你可以将当前的 IP 地址与你的 [NO-IP.com](https://www.noip.com) 主机名或域名保持同步。

请注意，它不会确认你的主机名（免费域名需要定期确认）；你仍需手动完成此操作。

要在你的安装中使用该 集成，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
no_ip:
  domain: subdomain.domain.com
  username: YOUR_USERNAME
  password: YOUR_PASSWORD
```

```yaml
domain:
    description: 你的完全限定域名（FQDN）。
    required: true
    type: string
  username:
    description: 为此 DDNS 记录生成的用户名。
    required: true
    type: string
  password:
    description: 为此 DDNS 记录生成的密码。
    required: true
    type: string
  timeout:
    description: API 调用的超时时间（秒）。
    required: false
    type: integer
    default: 10
```
