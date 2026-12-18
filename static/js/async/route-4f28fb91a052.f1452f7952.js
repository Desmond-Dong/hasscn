"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["m3y"],{QnP(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function t(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"airthings",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airthings",children:"#"}),"Airthings"]}),`
`,(0,r.jsx)(e.p,{children:"将 Airthings 传感器集成到 Home Assistant 中。"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"https://www.airthings.com/",rel:"noopener noreferrer",target:"_blank",children:"Airthings"})," 提供多种用于测量空气质量的传感器，尤其专注于氡气传感器。"]}),`
`,(0,r.jsx)(e.p,{children:"虽然此集成在没有 Airthings SmartLink 网关的情况下也能工作，但使用网关可以为您的传感器数据提供实时更新。如果没有网关，您需要依靠 Airthings 移动应用通过蓝牙同步数据并上传到云端。"}),`
`,(0,r.jsx)(e.p,{children:"需要 Airthings 硬件和有效的 Airthings Dashboard 登录凭据。"}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"Airthings API 设置（用于获取 Home Assistant Airthings 集成所需的 ID 和 Secret）。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.a,{href:"https://dashboard.airthings.com/integrations/api-integration",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"登录以查找您的凭据。"]}),`
`,(0,r.jsxs)(e.li,{children:["从左侧边栏选择 ",(0,r.jsx)(e.a,{href:"https://dashboard.airthings.com/integrations/api-integration",rel:"noopener noreferrer",target:"_blank",children:"Integrations"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:'点击"Request API Client"以设置 API 连接。'}),`
`,(0,r.jsx)(e.li,{children:'为您的 API 连接命名（例如"Home Assistant"）。注意：名称字段有字符数限制，过长的名称将被截断。'}),`
`,(0,r.jsx)(e.li,{children:"为该连接填写准确的描述。"}),`
`,(0,r.jsx)(e.li,{children:"选择一个资源范围（Resource Scope）。"}),`
`,(0,r.jsx)(e.li,{children:"选择访问类型（Access Type），例如 Confidential。"}),`
`,(0,r.jsx)(e.li,{children:"选择一种流程类型（Flow Type）。"}),`
`,(0,r.jsx)(e.li,{children:'将启用设置为"on"。'}),`
`,(0,r.jsx)(e.li,{children:"保存设置。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"保存设置后，系统将显示生成的 ID 和 Secret。"}),`
`,(0,r.jsx)(e.p,{children:"现在可以使用刚生成的 ID 和 Secret 激活 Airthings 集成了。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Airthings hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airthings",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airthings",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Airthings"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"氡气传感器不显示",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#氡气传感器不显示",children:"#"}),"氡气传感器不显示"]}),`
`,(0,r.jsx)(e.p,{children:'最初，氡气传感器可能不会被 Airthings API 发布（在设备启动时，该值被视为"未知"），因此对于新设备，您可能需要等待氡气传感器出现。'})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairthings.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"氡气传感器不显示",text:"氡气传感器不显示",depth:3}],title:"Airthings",headingTitle:"Airthings",frontmatter:{title:"Airthings",ha_release:2021.1,ha_domain:"airthings",ha_integration_type:"hub",ha_category:["Air quality"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@danielhiversen","@LaStrada"],ha_platforms:["diagnostics","sensor"],description:"将 Airthings 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Airthings 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);