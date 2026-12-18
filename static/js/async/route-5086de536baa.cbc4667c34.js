"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["y5s"],{Vm(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"gpslogger",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gpslogger",children:"#"}),"GPSLogger"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成用于设置与 ",(0,i.jsx)(s.a,{href:"https://gpslogger.app/",rel:"noopener noreferrer",target:"_blank",children:"GPSLogger"})," 的集成。GPSLogger 是一款开源的 Android 应用，允许用户在 Home Assistant 中更新您的位置。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要配置 GPSLogger，您必须通过配置界面中的集成面板进行设置。这将为您提供在移动设备配置（见下文）期间使用的 webhook URL。"}),`
`,(0,i.jsxs)(s.h2,{id:"在智能手机上设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在智能手机上设置",children:"#"}),"在智能手机上设置"]}),`
`,(0,i.jsxs)(s.p,{children:["在您的设备上从 ",(0,i.jsx)(s.a,{href:"https://github.com/mendhak/gpslogger/releases",rel:"noopener noreferrer",target:"_blank",children:"GitHub"})," 或 ",(0,i.jsx)(s.a,{href:"https://f-droid.org/packages/com.mendhak.gpslogger/",rel:"noopener noreferrer",target:"_blank",children:"F-Droid"})," 安装适用于 Android 的 GPSLogger。"]}),`
`,(0,i.jsxs)(s.p,{children:["启动后，进入 ",(0,i.jsx)(s.strong,{children:"General Options"}),"（常规选项）。启用 ",(0,i.jsx)(s.strong,{children:"Start on bootup"}),"（开机启动）和 ",(0,i.jsx)(s.strong,{children:"Start on app launch"}),"（应用启动时开始）。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{width:"300",src:"/home-assistant/images/integrations/gpslogger/settings.png"}),`
  GPSLogger 设置
`]}),`
`,(0,i.jsxs)(s.p,{children:["进入 ",(0,i.jsx)(s.strong,{children:"Logging details"}),"（日志详情），禁用 ",(0,i.jsx)(s.strong,{children:"Log to GPX"}),"（记录到 GPX）。启用 ",(0,i.jsx)(s.strong,{children:"Log to custom URL"}),"（记录到自定义 URL）。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{width:"300",src:"/home-assistant/images/integrations/gpslogger/logging-details.png"}),`
  日志详情
`]}),`
`,(0,i.jsxs)(s.p,{children:["启用后，应用会立即带您进入 ",(0,i.jsx)(s.strong,{children:"Log to custom URL"}),"（记录到自定义 URL）设置。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{width:"300",src:"/home-assistant/images/integrations/gpslogger/custom-url.png"}),`
  记录到自定义 URL 详情
`]}),`
`,(0,i.jsxs)(s.p,{children:["相关端点以 ",(0,i.jsx)(s.code,{children:"/api/webhook/"})," 开头，并以一串唯一的字符结尾。这由配置界面中的集成面板（已在上面配置）提供。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"https://YOUR.DNS.HOSTNAME:PORT/api/webhook/WEBHOOK_ID"})})})})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["将上述 URL（将 YOUR.DNS.HOSTNAME:PORT 更新为您的详细信息）添加到 ",(0,i.jsx)(s.strong,{children:"URL"})," 字段中。"]}),`
`,(0,i.jsx)(s.li,{children:"强烈建议使用 SSL/TLS。"}),`
`,(0,i.jsx)(s.li,{children:"使用 Home Assistant 在互联网上可访问的域名（如果您有静态 IP 地址，则使用公共 IP 地址）。如果您使用从移动设备到家庭网络的常开 VPN，也可以使用本地 IP 地址。"}),`
`,(0,i.jsxs)(s.li,{children:["仅当您的 Home Assistant 实例使用 443 端口时才移除 ",(0,i.jsx)(s.code,{children:"PORT"}),"。否则请将其设置为您正在使用的端口。"]}),`
`,(0,i.jsxs)(s.li,{children:["将以下内容添加到 ",(0,i.jsx)(s.strong,{children:"HTTP Body"}),"（HTTP 请求体）中："]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"latitude=%LAT&longitude=%LON&device=%SER&accuracy=%ACC"})})})})}),`
`,(0,i.jsxs)(s.p,{children:["您可以通过将 ",(0,i.jsx)(s.code,{children:"device=%SER"})," 替换为 ",(0,i.jsx)(s.code,{children:"device=my_phone"})," 来更改设备标识符。否则，将使用您手机的序列号。"]}),`
`,(0,i.jsxs)(l.P,{type:"tip",title:"Tip",children:[(0,i.jsx)(s.p,{children:`
如果 GPSLogger 提供了可选参数，您可以将它们附加到 HTTP 请求体中。只添加您的设备实际报告的参数：`}),(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"&battery=%BATT"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"&speed=%SPD"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"&direction=%DIR"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"&altitude=%ALT"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"&provider=%PROV"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"&activity=%ACT"})}),`
`]}),(0,i.jsxs)(s.p,{children:["如果 GPSLogger 为数值参数（如 ",(0,i.jsx)(s.code,{children:"battery"}),"、",(0,i.jsx)(s.code,{children:"speed"}),"、",(0,i.jsx)(s.code,{children:"direction"})," 或 ",(0,i.jsx)(s.code,{children:"altitude"}),"）发送了空值，webhook 将返回 422 错误。"]})]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["检查 ",(0,i.jsx)(s.strong,{children:"HTTP Headers"}),"（HTTP 请求头）设置是否包含"]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"Content-Type: application/x-www-form-urlencoded"})})})})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["确保将 ",(0,i.jsx)(s.strong,{children:"HTTP Method"}),"（HTTP 方法）更改为 ",(0,i.jsx)(s.code,{children:"POST"})]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的电池电量消耗过快，您可以在 ",(0,i.jsx)(s.strong,{children:"Performance"}),"（性能）下调整 GPSLogger 的性能。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{width:"300",src:"/home-assistant/images/integrations/gpslogger/performance.png"}),`
  性能
`]}),`
`,(0,i.jsx)(s.p,{children:"可以从应用中强制发送一个请求，以测试一切是否正常工作。"})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgpslogger.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"在智能手机上设置",text:"在智能手机上设置",depth:2}],title:"GPSLogger",headingTitle:"GPSLogger",frontmatter:{title:"GPSLogger",ha_release:.34,ha_domain:"gpslogger",ha_category:["Phones & companion apps"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_platforms:["device_tracker"],description:"有关如何在 Home Assistant 中使用 GPSLogger 追踪设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中使用 GPSLogger 追踪设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);