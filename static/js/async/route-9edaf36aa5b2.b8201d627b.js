"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bfa"],{OpS(e,s,n){n.N(s);var i=n.r("X1"),h=n.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...h.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"möhlenhoff-alpha-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#möhlenhoff-alpha-2",children:"#"}),"Möhlenhoff Alpha 2"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Möhlenhoff Alpha 2"})," 集成 集成允许您控制 ",(0,i.jsx)(s.a,{href:"https://dev.moehlenhoff.de/en/products/room-by-room-control/oem-alpha-2-system",rel:"noopener noreferrer",target:"_blank",children:"Möhlenhoff Alpha 2"})]}),`
`,(0,i.jsx)(s.p,{children:"温度控制系统。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"请确保基站已开启并连接到您的本地网络。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Möhlenhoff Alpha 2 hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=moehlenhoff_alpha2",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=moehlenhoff_alpha2",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Möhlenhoff Alpha 2"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"恒温器climate",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恒温器climate",children:"#"}),"恒温器（Climate）"]}),`
`,(0,i.jsx)(s.p,{children:"恒温器（climate）平台提供当前温度和目标温度信息、HVAC 模式和预设模式。"}),`
`,(0,i.jsx)(s.p,{children:"系统会为每个区域创建一个恒温器实体（entity）。实体名称取自 Alpha 2 基站中定义的供暖区域名称。"}),`
`,(0,i.jsx)(s.p,{children:"状态每 60 秒从基站轮询一次。"}),`
`,(0,i.jsx)(s.p,{children:"在 Home Assistant 中更改温度后，您的房间控制单元可能需要长达 10 分钟才能显示这些更改。"}),`
`,(0,i.jsxs)(s.h3,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成支持以下动作（参见 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html",children:"Climate"}),"）。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-temperature",children:(0,i.jsx)(s.code,{children:"set_temperature"})})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-hvac-mode",children:(0,i.jsx)(s.code,{children:"set_hvac_mode"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"heat"})," 为制热模式"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"cool"})," 为制冷模式"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#action-set-preset-mode",children:(0,i.jsx)(s.code,{children:"set_preset_mode"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"auto"})," 启用基于日程的运行方式"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"day"})," 启用白天模式"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"night"})," 启用夜间模式"]}),`
`]}),`
`]}),`
`]})]})}function r(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...h.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmoehlenhoff_alpha2.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"恒温器climate",text:"恒温器（Climate）",depth:2},{id:"动作",text:"动作",depth:3}],title:"Möhlenhoff Alpha 2",headingTitle:"Möhlenhoff Alpha 2",frontmatter:{title:"Möhlenhoff Alpha 2",ha_release:2022.3,ha_domain:"moehlenhoff_alpha2",ha_integration_type:"hub",ha_category:["Thermostats & heating"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@j-a-n"],ha_platforms:["binary_sensor","button","climate","sensor"],description:"将 Möhlenhoff Alpha 2 温度控制系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Möhlenhoff Alpha 2 温度控制系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:r})}}]);