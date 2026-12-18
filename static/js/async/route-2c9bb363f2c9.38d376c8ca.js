"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ktv"],{PP(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"laundrify",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#laundrify",children:"#"}),"laundrify"]}),`
`,(0,i.jsxs)(s.p,{children:["使用 ",(0,i.jsx)(s.a,{href:"https://laundrify.de/",rel:"noopener noreferrer",target:"_blank",children:"laundrify"})," WiFi 智能插座在 Home Assistant 中监控您的洗衣机或烘干机的状态。"]}),`
`,(0,i.jsx)(s.p,{children:"该集成目前支持以下平台/实体（entity）："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`二进制传感器
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["洗涤周期（",(0,i.jsx)(s.em,{children:"运行中"}),"/",(0,i.jsx)(s.em,{children:"未运行"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`传感器
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"功率（最新测量值，单位为_瓦特_）"}),`
`,(0,i.jsx)(s.li,{children:"能耗（总消耗量，单位为_千瓦时_）"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"生成授权码auth-code",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生成授权码auth-code",children:"#"}),"生成授权码（Auth Code）"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:"需要 laundrify App v1.12.0 才能激活 Home Assistant 集成。"})}),`
`,(0,i.jsxs)(s.p,{children:["该集成需要授权码（Auth Code）才能完成账户关联。打开 laundrify App，点击 ",(0,i.jsx)(s.code,{children:"Home Assistant -> Integration aktivieren"})," 以生成您的授权码。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/laundrify/generate-code.png",alt:"Screenshot: generate an Auth Code in the laundrify App"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"您的授权码将在激活后 60 分钟内过期。请确保及时配置您的集成。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 laundrify hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=laundrify",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=laundrify",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"laundrify"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Code"})}),"：可在 laundrify App 中获取的授权码（Auth Code）（见上文），例如 ",(0,i.jsx)(s.code,{children:"123-456"}),"。"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flaundrify.md"]={toc:[{id:"生成授权码auth-code",text:"生成授权码（Auth Code）",depth:2},{id:"配置",text:"配置",depth:2}],title:"laundrify",headingTitle:"laundrify",frontmatter:{title:"laundrify",ha_release:2022.6,ha_domain:"laundrify",ha_integration_type:"hub",ha_category:["Laundry"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@xLarry"],ha_platforms:["binary_sensor","sensor"],description:"在 Home Assistant 中集成 laundrify 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 laundrify 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);