"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["58e"],{ku6(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function h(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3","iconify-icon":"iconify-icon",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components},i=s["iconify-icon"];return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"pi-hole",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pi-hole",children:"#"}),"Pi-hole"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Pi-hole"})," 集成 集成允许您获取统计数据并与 ",(0,r.jsx)(s.a,{href:"https://pi-hole.net/",rel:"noopener noreferrer",target:"_blank",children:"Pi-hole"})," 系统进行交互。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Pi-hole device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=pi_hole",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=pi_hole",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Pi-hole"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在设置过程中，它会询问以下内容："}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"项目"}),(0,r.jsx)(s.th,{children:"描述"}),(0,r.jsx)(s.th,{children:"示例"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Host"})}),(0,r.jsx)(s.td,{children:"您的 Pi-hole 的 IP 地址或域名。"}),(0,r.jsx)(s.td,{children:"192.168.1.1"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Port"})}),(0,r.jsxs)(s.td,{children:["访问管理页面所使用的端口，",(0,r.jsx)(s.code,{children:"http"})," 连接通常为 ",(0,r.jsx)(s.code,{children:"80"}),"，",(0,r.jsx)(s.code,{children:"https"})," 连接通常为 ",(0,r.jsx)(s.code,{children:"443"}),"。"]}),(0,r.jsx)(s.td,{children:"80"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Location"})}),(0,r.jsx)(s.td,{children:"管理页面的路径。Pi-hole 版本 6 API 会忽略此项。"}),(0,r.jsx)(s.td,{children:"/admin"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"App password or API key"})}),(0,r.jsx)(s.td,{children:"用于向 Pi-hole 进行身份验证的凭据。有关在 Pi-hole v6 及更早版本中如何找到它的详细信息，请参见下文。"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"585a2fe..."})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Uses an SSL certificate"})}),(0,r.jsxs)(s.td,{children:["您的 Pi-hole 是否使用证书，",(0,r.jsx)(s.code,{children:"https"})," 连接通常为 true，",(0,r.jsx)(s.code,{children:"http"})," 为 false。"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(i,{inline:"",title:"openmoji:check-mark",icon:"openmoji:check-mark"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Verify SSL certificate"})}),(0,r.jsx)(s.td,{children:"是否验证您的 Pi-hole 的证书。Pi-hole API 版本 5 中会忽略此项。"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(i,{inline:"",title:"openmoji:check-mark",icon:"openmoji:check-mark"})})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["主机、端口和路径组合起来应该能带您进入 Pi-hole 的登录页面。使用上面的示例，即为 ",(0,r.jsx)(s.code,{children:"http://192.168.1.1:80/admin"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"pi-hole-v6-及更高版本",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pi-hole-v6-及更高版本",children:"#"}),"Pi-hole v6 及更高版本"]}),`
`,(0,r.jsxs)(s.p,{children:["对于 Pi-hole v6 及更高版本，该集成使用应用密码。要找到它，请登录您的 Pi-hole，然后前往 ",(0,r.jsx)(s.strong,{children:"Settings"})," > ",(0,r.jsx)(s.strong,{children:"Web Interface/API"}),"。将模式从 ",(0,r.jsx)(s.strong,{children:"Basic"})," 切换为 ",(0,r.jsx)(s.strong,{children:"Expert"}),"，然后选择 ",(0,r.jsx)(s.strong,{children:"Configure app password"}),"。也可以使用您的管理员登录密码代替，但不建议这样做。"]}),`
`,(0,r.jsx)(s.p,{children:"对于 Pi-hole v5 及更早版本，请参见下文。"}),`
`,(0,r.jsxs)(s.h3,{id:"pi-hole-v5-及更早版本",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pi-hole-v5-及更早版本",children:"#"}),"Pi-hole v5 及更早版本"]}),`
`,(0,r.jsxs)(s.p,{children:["对于 v6 之前的 Pi-hole 版本，如果 Pi-hole 设置了密码保护，该集成将使用 ",(0,r.jsx)(s.em,{children:"API token"}),"。要找到它，请前往 ",(0,r.jsx)(s.strong,{children:"Settings"})," > ",(0,r.jsx)(s.strong,{children:"API"}),"，然后选择 ",(0,r.jsx)(s.strong,{children:"Show API token"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"开关",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsx)(s.p,{children:"该集成为 Pi-hole 创建一个开关，允许您开启和关闭广告拦截。"}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供九个传感器，提供有关 DNS 查询、被拦截域名和客户端的统计数据。部分传感器名称在 Pi-hole v5 和 v6 之间有所不同："}),`
`,`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Ads blocked today"}),"（v5）/ ",(0,r.jsx)(s.strong,{children:"Ads blocked"}),"（v6）：被拦截的 DNS 查询数量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Ads percentage blocked today"}),"（v5）/ ",(0,r.jsx)(s.strong,{children:"Ads percentage blocked"}),"（v6）：被拦截的 DNS 查询百分比。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Seen clients"}),"：Pi-hole 看到的客户端总数。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"DNS queries today"}),"（v5）/ ",(0,r.jsx)(s.strong,{children:"DNS queries"}),"（v6）：已处理的 DNS 查询数量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Domains blocked"}),"：拦截列表中的域名数量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"DNS queries cached"}),"：从缓存中应答的 DNS 查询数量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"DNS queries forwarded"}),"：转发到上游 DNS 服务器的 DNS 查询数量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"DNS unique clients"}),"：唯一客户端数量（v6 中为活跃客户端）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"DNS unique domains"}),"：查询过的唯一域名数量。"]}),`
`]}),`
`,`
`,(0,r.jsxs)(s.p,{children:["在 Pi-hole v5 中，带有 ",(0,r.jsx)(s.em,{children:"today"})," 标签的传感器报告每日统计数据。Pi-hole v6 使用不带每日区分的计数器。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpi_hole.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"pi-hole-v6-及更高版本",text:"Pi-hole v6 及更高版本",depth:3},{id:"pi-hole-v5-及更早版本",text:"Pi-hole v5 及更早版本",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"开关",text:"开关",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"Pi-hole",headingTitle:"Pi-hole",frontmatter:{title:"Pi-hole",ha_release:.28,ha_domain:"pi_hole",ha_integration_type:"device",ha_category:["Routers & network"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@shenxn"],ha_platforms:["binary_sensor","diagnostics","sensor","switch","update"],description:"将 Pi-hole 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Pi-hole 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);