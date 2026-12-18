"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zct"],{xgl(s,e,t){t.N(e);var n=t.r("X1"),r=t.r("l"),i=t.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"fastcom",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fastcom",children:"#"}),"Fast.com"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Fast.com"})," 集成 使用 ",(0,n.jsx)(e.a,{href:"https://fast.com/",rel:"noopener noreferrer",target:"_blank",children:"Fast.com"})," 网络服务来测量网络带宽性能。"]}),`
`,(0,n.jsx)(i.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
目前，Fast.com 集成仅支持测量下载带宽。
如果您想测量下载以外的带宽指标（例如 ping 和上传），请使用 `,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/speedtestdotnet.html",children:"Speedtest.net"})," 集成。"]})}),`
`,(0,n.jsx)(e.p,{children:"启用此集成后将自动创建 Fast.com 传感器。"}),`
`,(0,n.jsxs)(e.p,{children:["默认情况下，每小时会运行一次测速。用户可以通过 ",(0,n.jsx)(e.code,{children:"homeassistant.update_entity"})," 动作手动运行测速。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Fast.com service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fastdotcom",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fastdotcom",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Fast.com"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"注意事项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在 Raspberry Pi 3 或更旧的设备上运行时，最大速度会受到其 100 Mbit/s 网卡的限制。"}),`
`,(0,n.jsx)(e.li,{children:"传感器将返回 15 秒测试期间测得的最大速度。"}),`
`,(0,n.jsx)(e.li,{children:"测速会根据您的网速消耗数据流量。如果您的互联网连接带宽有限，请务必考虑这一点。"}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffastdotcom.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"注意事项",text:"注意事项",depth:2}],title:"Fast.com",headingTitle:"Fast.com",frontmatter:{title:"Fast.com",ha_release:.88,ha_domain:"fastdotcom",ha_integration_type:"service",ha_category:["Monitoring"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@rohankapoorcom","@erwindouna"],ha_platforms:["diagnostics","sensor"],description:"如何在 Home Assistant 中集成 Fast.com。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Fast.com。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(e,{},{default:o})}}]);