"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vm"],{Dy7(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l");function a(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"sensoterra",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensoterra",children:"#"}),"Sensoterra"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成通过 HTTPS 使用公开的 ",(0,n.jsx)(s.a,{href:"https://monitor.sensoterra.com/api/v3/",rel:"noopener noreferrer",target:"_blank",children:"Sensoterra Customer API"})," 与您的 ",(0,n.jsx)(s.a,{href:"https://sensoterra.com",rel:"noopener noreferrer",target:"_blank",children:"Sensoterra"})," 土壤湿度探针通信。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"土壤湿度探针可在 Sensoterra.com 购买。在 Sensoterra 应用中创建一个免费账户并注册您的探针。Sensoterra Home Assistant 集成需要您的凭据来获取访问令牌（token），以访问您的探针数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Sensoterra hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sensoterra",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sensoterra",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Sensoterra"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"该集成为每个探针提供以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"土壤湿度（以体积百分比或 SI 单位表示）"}),`
`,(0,n.jsx)(s.li,{children:"温度（摄氏度）"}),`
`,(0,n.jsx)(s.li,{children:"LoRaWAN 信号强度（RSSI 电平）"}),`
`,(0,n.jsx)(s.li,{children:"电池电量（100%、50% 或 10% 的近似值）"}),`
`,(0,n.jsx)(s.li,{children:"最后在线时间戳"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"通常，土壤湿度探针每小时测量一次。Home Assistant 集成每 15 分钟轮询一次此数据。"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsensoterra.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"Sensoterra",headingTitle:"Sensoterra",frontmatter:{title:"Sensoterra",ha_release:2024.1,ha_domain:"sensoterra",ha_integration_type:"hub",ha_category:["Garden & plants"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@SanderBakkumCuriousInc","@curious-florian","@markruys"],ha_platforms:["sensor"],description:"关于如何将您的 Sensoterra 探针与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将您的 Sensoterra 探针与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:i})}}]);