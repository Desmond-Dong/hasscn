"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3yw"],{Em7(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"simplefin",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simplefin",children:"#"}),"SimpleFin"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"http://simplefin.org",rel:"noopener noreferrer",target:"_blank",children:"SimpleFIN"})," 允许用户共享只读的财务数据。这是一项付费服务，不过价格相当实惠（每月 1.50 美元）。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 SimpleFin service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=simplefin",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=simplefin",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"SimpleFin"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"设置指南",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置指南",children:"#"}),"设置指南"]}),`
`,(0,n.jsxs)(s.p,{children:["在 SimpleFIN 界面中，你可以创建一个 ",(0,n.jsx)(s.strong,{children:"Claim Token"}),"（认领令牌），这是一种一次性令牌，可以兑换为 ",(0,n.jsx)(s.strong,{children:"Access URL"}),"（访问 URL）。你可以输入 ",(0,n.jsx)(s.strong,{children:"Claim Token"})," 或 ",(0,n.jsx)(s.strong,{children:"Access URL"})," 作为此集成的配置项。"]}),`
`,(0,n.jsxs)(s.h3,{id:"账户与设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#账户与设备",children:"#"}),"账户与设备"]}),`
`,(0,n.jsxs)(s.p,{children:["每个 ",(0,n.jsx)(s.code,{children:"account"})," 都会在 Home Assistant 中设置为一个设备（device），并包含以下传感器（sensor）："]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"传感器"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Age"}),(0,n.jsx)(s.td,{children:"此传感器显示 SimpleFin API 上次获取数据的时间"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Balance"}),(0,n.jsx)(s.td,{children:"账户余额"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Problem"}),(0,n.jsx)(s.td,{children:"二进制传感器，指示账户同步是否可能存在问题"})]})]})]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsimplefin.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"设置指南",text:"设置指南",depth:2},{id:"账户与设备",text:"账户与设备",depth:3}],title:"SimpleFin",headingTitle:"SimpleFin",frontmatter:{title:"SimpleFin",ha_release:2024.8,ha_domain:"simplefin",ha_integration_type:"service",ha_category:["Finance"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@scottg489","@jeeftor"],ha_platforms:["binary_sensor","sensor"],description:"SimpleFIN 集成（integration）的个人财务使用说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"SimpleFIN 集成（integration）的个人财务使用说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);