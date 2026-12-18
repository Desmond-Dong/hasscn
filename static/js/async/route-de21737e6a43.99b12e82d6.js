"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bfw"],{gM(e,r,s){s.N(r);var n=s.r("X1"),a=s.r("l");function t(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...a.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"aurora-abb-powerone-solar-pv",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#aurora-abb-powerone-solar-pv",children:"#"}),"Aurora ABB PowerOne Solar PV"]}),`
`,(0,n.jsx)(r.p,{children:`此 集成 实现了与 PVI-3.0/3.6/4.2-TL-OUTD ABB 系列太阳能逆变器的直接 RS485 连接，也可能适用于其他型号。
该逆变器此前由 PowerOne 制造，后来被 ABB 收购。`}),`
`,(0,n.jsx)(r.p,{children:"Python 库支持通过 TCP/IP 方式与逆变器通信，但此集成中的实现并不支持该方式。"}),`
`,(0,n.jsx)(r.p,{children:"此集成会将逆变器创建为一个设备（device），包含三个传感器，分别报告以瓦特为单位的实时输出功率、以千瓦时为单位的发电量以及设备温度。"}),`
`,(0,n.jsx)(r.p,{children:`请注意，光伏逆变器在黑暗中无法响应通信，
因此传感器在夜间会显示“不可用”。`}),`
`,(0,n.jsx)(r.p,{children:"RS485 连接可以使用低成本的 USB-RS485 转换器来实现。它可以通过两线接口工作，但使用带有独立接地参考的接口可能更可靠。"}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Aurora ABB PowerOne Solar PV device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora_abb_powerone",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora_abb_powerone",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Aurora ABB PowerOne Solar PV"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["首次设置时，逆变器需要处于开启状态（即白天）并正确连接。通常只需选择正确的串口并保留默认地址 ",(0,n.jsx)(r.code,{children:"2"})," 即可。"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...a.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Faurora_abb_powerone.md"]={toc:[{id:"配置",text:"配置",depth:2}],title:"Aurora ABB PowerOne Solar PV",headingTitle:"Aurora ABB PowerOne Solar PV",frontmatter:{title:"Aurora ABB PowerOne Solar PV",ha_release:.96,ha_domain:"aurora_abb_powerone",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@davet2001"],ha_platforms:["sensor"],description:"关于如何在 Home Assistant 中集成 Aurora ABB PowerOne 太阳能逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Aurora ABB PowerOne 太阳能逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:i})}}]);