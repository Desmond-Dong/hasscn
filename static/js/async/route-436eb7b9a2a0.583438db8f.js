"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["e6m"],{bJ(s,e,r){r.N(e);var n=r.r("X1"),a=r.r("l");function i(s){let e={a:"a",code:"code",h1:"h1",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",...a.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"使用-docker-搭建-influxdb-和-grafana",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-docker-搭建-influxdb-和-grafana",children:"#"}),"使用 Docker 搭建 InfluxDB 和 Grafana"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 会收集大量的（时间序列）数据，非常适合用来绘制精美的图表。虽然",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/history/index.html",children:"历史"}),"组件已经提供了一些不错的图表，但我相信你一定一直想要那些精美的 ",(0,n.jsx)(e.a,{href:"https://grafana.com/",rel:"noopener noreferrer",target:"_blank",children:"Grafana"})," 图表。然而问题在于，我们大多数人用来运行 Home Assistant 的低功耗设备（如 Raspberry Pi）并不太适合执行这类操作。"]}),`
`,(0,n.jsxs)(e.p,{children:["与其在 Raspberry Pi 或其他系统上运行 ",(0,n.jsx)(e.a,{href:"https://www.influxdata.com/",rel:"noopener noreferrer",target:"_blank",children:"InfluxDB"})," 和 Grafana，并经历",(0,n.jsx)(e.a,{href:"/home-assistant/blog/2015-12-07-influxdb-and-grafana/index.html",children:"分别安装这两个工具的经典方法"}),"，你可以在另一台机器上的 Docker 容器中运行它们。在本教程中，我使用的是 Synology NAS，但这些步骤应该也适用于其他可以运行 Docker 的设备。只需按照以下步骤操作："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["通过 SSH 连接到你的 NAS。如果遇到权限错误，可能需要运行 ",(0,n.jsx)(e.code,{children:"sudo su"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["使用以下命令下载 ",(0,n.jsx)(e.a,{href:"https://hub.docker.com/r/samuelebistoletti/docker-statsd-influxdb-grafana/",rel:"noopener noreferrer",target:"_blank",children:"docker-statsd-influxdb-grafana"}),` 镜像：
`,(0,n.jsx)(e.code,{children:"docker pull samuelebistoletti/docker-statsd-influxdb-grafana"})]}),`
`,(0,n.jsxs)(e.li,{children:[`首次启动时，运行以下命令来启动容器：
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" docker-statsd-influxdb-grafana"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -p"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 3003:3003"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -p"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 3004:8083"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -p"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 8086:8086"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -p"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 22022:22"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -p"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 8125:8125/udp"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  samuelebistoletti/docker-statsd-influxdb-grafana:latest"})})]})})}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"此时镜像应该已经在运行，InfluxDB 和 Grafana 也应该已经启动并运行了。"}),`
`,(0,n.jsx)(e.li,{children:"你可以通过 http://NAS_IP_ADDRESS:3004/ 访问 InfluxDB，通过 http://NAS_IP_ADDRESS:3003/ 访问 Grafana。"}),`
`,(0,n.jsxs)(e.li,{children:["导航到 http://NAS_IP_ADDRESS:3004/，使用命令 ",(0,n.jsx)(e.code,{children:"CREATE DATABASE home_assistant"})," 创建数据库 ",(0,n.jsx)(e.code,{children:"home_assistant"}),`。
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/blog/2017-04-influxdb-grafana/create_HA_database.png"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`现在，你需要配置 Home Assistant 以使用 InfluxDB。由于我们没有为数据库添加任何用户名/密码，只需在 configuration.yaml 中添加以下内容（将 IP 地址替换为运行 Docker 的设备的 IP 地址），然后重启 Home Assistant 即可完成 InfluxDB 的设置（你需要根据自己的偏好进行微调）：
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"influxdb"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.2.113"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["接下来，我们需要配置 Grafana 以使用 InfluxDB。导航到 http://NAS_IP_ADDRESS:3003/ 访问 Grafana（使用用户名和密码 ",(0,n.jsx)(e.code,{children:"root"}),` 登录），并添加你的第一个数据源。以下是配置 Grafana 使用 InfluxDB 数据库的方法。请注意，192.168.2.113 是我的 NAS 的 IP 地址。
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/blog/2017-04-influxdb-grafana/add_data_source.png"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果一切配置正确，你应该会看到 ",(0,n.jsx)(e.code,{children:"Data source is working"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"完成所有配置后，你就可以开始享受有趣的部分了。你可以创建任意数量的仪表盘（dashboard），然后将它们导入 Home Assistant。"}),`
`,(0,n.jsxs)(e.li,{children:[`要在 HA 中添加 Grafana 仪表盘，请使用以下配置：
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"panel_iframe"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  router"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Temperature"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    url"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://192.168.2.113:3003/dashboard/db/temperature?edit&tab=time%20range"'})]})]})})}),`
该 URL 可以通过点击仪表盘上的 Share Dashboard 链接获取：
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/blog/2017-04-influxdb-grafana/share_dashboard.png"}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...a.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(i,{...s})}):i(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2017-04-25-influxdb-grafana-docker.md"]={toc:[],title:"使用 Docker 搭建 InfluxDB 和 Grafana",headingTitle:"使用 Docker 搭建 InfluxDB 和 Grafana",frontmatter:{title:"使用 Docker 搭建 InfluxDB 和 Grafana",description:"使用本教程在 Docker 容器中搭建 InfluxDB 和 Grafana，并将其与 Home Assistant 配合使用。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"使用本教程在 Docker 容器中搭建 InfluxDB 和 Grafana，并将其与 Home Assistant 配合使用。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:l})}}]);