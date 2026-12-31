"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xza"],{tO(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l");function t(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"epion",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#epion",children:"#"}),"Epion"]}),`
`,(0,i.jsx)(s.p,{children:"将 Epion Air 传感器集成到 Home Assistant 中。"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.epion.nl/",rel:"noopener noreferrer",target:"_blank",children:"Epion"})," 帮助您了解空气质量，人人都能轻松使用。"]}),`
`,(0,i.jsx)(s.p,{children:"需要已配置的 Epion Air 设备，以及一个有权访问该设备的 Epion 账户。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"Epion API 令牌（token）设置。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["登录 ",(0,i.jsx)(s.a,{href:"https://www.epion.nl/",rel:"noopener noreferrer",target:"_blank",children:"Epion"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在左侧菜单中选择 ",(0,i.jsx)(s.a,{href:"https://epion.nl/dashboard/integrations",rel:"noopener noreferrer",target:"_blank",children:"Integrations"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果尚未看到令牌，请选择 ",(0,i.jsx)(s.strong,{children:"Generate new Token"})," 以创建新令牌。"]}),`
`,(0,i.jsx)(s.li,{children:'复制生成的令牌。该令牌是由连字符分隔的一组字母数字字符，以 "a/" 开头。'}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"现在可以使用此 API 令牌激活 Epion 集成。"}),`
`,(0,i.jsx)(s.p,{children:"所有已连接的设备都将显示二氧化碳（CO2）浓度、温度、相对湿度和气压的实体（entity）。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Epion hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=epion",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=epion",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Epion"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fepion.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2}],title:"Epion",headingTitle:"Epion",frontmatter:{title:"Epion",ha_release:2024.2,ha_domain:"epion",ha_integration_type:"hub",ha_category:["Air quality"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@lhgravendeel"],ha_platforms:["sensor"],description:"将 Epion Air CO2 传感器与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Epion Air CO2 传感器与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);