---
title: Kankun
ha_release: 0.36
ha_domain: kankun
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - switch
description: Kankun SP3 Wi-Fi 开关的使用说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Kankun** 集成 集成允许您控制定制版的 Kankun SP3 Wi-Fi 开关。这些开关经过修改，加入了 [json.cgi](https://github.com/homedash/kankun-json/blob/master/cgi-bin/json.cgi) 脚本以提供 HTTP API。
所需修改的详细信息曾发布在现已关闭的 HomeAutomationForGeeks 网站上，但幸运的是我们仍可以通过
[archive.org 链接](https://web.archive.org/web/20170628063659/http://www.homeautomationforgeeks.com/openhab_http.shtml) 访问这些信息
（请务必按照上面的链接安装 JSON 版本的脚本）。

## 配置

要启用该集成，请在您的 `configuration.yaml` 文件中添加以下几行代码。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
switch:
  platform: kankun
  switches:
    bedroom_heating:
      host: hostname_or_ipaddr
```

```yaml
switches:
  description: 包含所有 Kankun 开关的数组。
  required: true
  type: map
  keys:
    identifier:
      description: Kankun 开关的名称（slug 格式）。可以添加多个条目。
      required: true
      type: map
      keys:
        host:
          description: 开关在本地网络中的主机名或 IP 地址。
          required: true
          type: string
        name:
          description: 开关的友好名称。
          required: false
          type: string
        port:
          description: HTTP 连接端口。
          required: false
          default: 80
          type: integer
        path:
          description: CGI 脚本的路径。
          required: false
          default: "/cgi-bin/json.cgi"
          type: string
        username:
          description: 用于基本认证（basic authentication）的用户名。
          required: false
          type: string
        password:
          description: 用于基本认证（basic authentication）的密码。
          required: false
          type: string
```
