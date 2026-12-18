"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["u0t"],{sm(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l"),i=r.r("A");function a(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"peco-outage-counter",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#peco-outage-counter",children:"#"}),"PECO Outage Counter"]}),`
`,(0,n.jsx)(s.p,{children:"PECO 是一家为费城都会区提供电力的公共事业公司。"}),`
`,(0,n.jsxs)(s.p,{children:["要了解更多关于 PECO 的信息，请访问",(0,n.jsx)(s.a,{href:"https://www.peco.com/AboutUs/Pages/Default.aspx",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"他们的关于页面"})}),"。"]}),`
`,(0,n.jsxs)(i.P,{type:"note",title:"Note",children:[(0,n.jsxs)(s.p,{children:[`
此集成仅适用于 PECO 客户。要查看您所在的县是否受支持，请查看`,(0,n.jsx)(s.a,{href:"https://www.peco.com/Outages/CheckOutageStatus/Pages/OutageMap.aspx",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"他们的停电地图"})}),"。"]}),(0,n.jsx)(s.p,{children:"PECO 是 Exelon Business Services Co., LLC 的注册商标"})]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 PECO Outage Counter service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=peco",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=peco",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"PECO Outage Counter"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"可用实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用实体",children:"#"}),"可用实体"]}),`
`,(0,n.jsx)(s.p,{children:"PECO Outage Counter 集成允许您获取任意县当前的停电数量，以及整个运营区域的总数。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Outage Count（停电数量）"}),"：这将返回某个县或整个运营区域当前的停电数量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Smart Meter（智能电表）"}),"：这可以使用部分电表的智能电表功能来验证电力是否正在输送到您的家中。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"此集成将创建以下 6 个实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"一个显示您所在县有多少停电的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"一个显示断电客户总数的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"一个显示该县服务客户总数的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"一个显示断电客户百分比的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"一个显示当您打开在线停电地图时出现的警报的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"一个返回您电表状态的二进制传感器（binary sensor）。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-1",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 PECO Outage Counter service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=peco",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=peco",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"PECO Outage Counter"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpeco.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"可用实体",text:"可用实体",depth:2},{id:"配置-1",text:"配置",depth:2}],title:"PECO Outage Counter",headingTitle:"PECO Outage Counter",frontmatter:{title:"PECO Outage Counter",ha_release:2022.4,ha_domain:"peco",ha_integration_type:"service",ha_category:["Local services"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@IceBotYT"],ha_platforms:["binary_sensor","sensor"],description:"获取您所在县的停电数量 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"获取您所在县的停电数量 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);