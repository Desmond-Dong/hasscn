"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rnv"],{ALu(e,r,n){n.N(r);var i=n.r("X1"),s=n.r("l");function t(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...s.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"spain-electricity-hourly-pricing-pvpc",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#spain-electricity-hourly-pricing-pvpc",children:"#"}),"Spain electricity hourly pricing (PVPC)"]}),`
`,(0,i.jsxs)(r.p,{children:["此集成使用官方 API 从 ",(0,i.jsx)(r.a,{href:"https://www.esios.ree.es/en/pvpc",rel:"noopener noreferrer",target:"_blank",children:"https://www.esios.ree.es/en/pvpc"})," 获取西班牙的分时电价。"]}),`
`,(0,i.jsx)(r.p,{children:"具体来说，它显示当前的__有效能源计费价格（FEU）__（单位为 €/kWh），这是适用于合同功率不超过 15 kW 且处于 PVPC（小型消费者自愿价格，Voluntary Price for Small Consumer）机制下的消费者电费账单中的能源分时价格。"}),`
`,(0,i.jsxs)(r.p,{children:["它包含接入费中的能源部分、各种收费以及生产成本。不包含税费。除休达（Ceuta）和梅利利亚（Melilla）两座城市的价格略有不同外，无论时区如何，整个西班牙境内的分时电价和能源时段都是相同的。请在",(0,i.jsx)(r.a,{href:"https://www.esios.ree.es/en/embed/active-energy-invoicing-price-pvpc",rel:"noopener noreferrer",target:"_blank",children:"有效能源计费价格"}),"页面查看数据。"]}),`
`,(0,i.jsxs)(r.p,{children:["更多信息请访问 ",(0,i.jsx)(r.a,{href:"https://www.cnmc.es/en/",rel:"noopener noreferrer",target:"_blank",children:"https://www.cnmc.es/en/"})," 和 ",(0,i.jsx)(r.a,{href:"https://www.omie.es/en/",rel:"noopener noreferrer",target:"_blank",children:"https://www.omie.es/en/"})]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要配置 PVPC Hourly Pricing，请通过配置界面中的集成面板进行设置。"}),`
`,(0,i.jsx)(r.p,{children:"在设置过程中，请根据您在西班牙的地理位置，选择两种可用电价之一："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"2.0TD"}),"，适用于半岛、巴利阿里群岛和加那利群岛。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.code,{children:"2.0TD (Ceuta/Melilla)"}),"，适用于休达和梅利利亚两座城市。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"同时请设置新 2.0TD 电价下适用的两个功率时段的合同功率（单位为 kW）（一个对应 P1/P2，另一个对应谷时段 P3），以便将您的可用电力功率显示为传感器属性。"}),`
`,(0,i.jsx)(r.p,{children:"如果您在 2021-06-01 电价变更后未做任何更改，则两个功率值相同，且与您现有合同中的功率一致。"}),`
`,(0,i.jsxs)(r.p,{children:["要从 ESIOS API 访问额外的价格传感器，例如",(0,i.jsx)(r.strong,{children:"自发自用余电"}),`的价格，或开放市场的电价（如果您的供电商会以此作为其定价的参考，这会很有用），
您必须通过`,(0,i.jsx)(r.a,{href:"https://www.esios.ree.es/en/token",rel:"noopener noreferrer",target:"_blank",children:"访问令牌申请表单"}),(0,i.jsx)(r.strong,{children:"申请个人令牌"}),`。
然后，为此集成启用 API Token 选项。`]}),`
`,(0,i.jsxs)(r.p,{children:["您可以设置该集成 2 次；每个地理区域各一次。为此，请在",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > **Devices & services in your Home Assistant instance."})}),`下的集成面板中重新添加它们。
您可以随时在集成选项中更改配置。`]}),`
`,(0,i.jsx)(r.p,{children:`:::note
该传感器提供的是所消耗能源的分时价格，但能源的可变成本只是构成电费账单的因素之一：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"合同功率的固定成本"}),`
`,(0,i.jsx)(r.li,{children:"所消耗能源的固定成本"}),`
`,(0,i.jsx)(r.li,{children:"所消耗能源的可变成本（即传感器的数值）"}),`
`,(0,i.jsx)(r.li,{children:"其他固定费用，例如电表的租金"}),`
`,(0,i.jsx)(r.li,{children:`应用的多种税费
:::`}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpvpc_hourly_pricing.md"]={toc:[{id:"配置",text:"配置",depth:2}],title:"Spain electricity hourly pricing (PVPC)",headingTitle:"Spain electricity hourly pricing (PVPC)",frontmatter:{title:"Spain electricity hourly pricing (PVPC)",ha_release:.108,ha_domain:"pvpc_hourly_pricing",ha_integration_type:"service",ha_category:["Energy prices"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@azogue","@chiro79"],ha_platforms:["sensor"],description:"在 Home Assistant 中设置 PVPC Hourly Pricing 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 PVPC Hourly Pricing 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(r,{},{default:c})}}]);