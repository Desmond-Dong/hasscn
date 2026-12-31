"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8yc"],{wQ(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"amber-electric",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#amber-electric",children:"#"}),"Amber Electric"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.amber.com.au/",rel:"noopener noreferrer",target:"_blank",children:"Amber"})," 是一家澳大利亚电力零售商，提供批发电价访问。客户可以监控批发价格，并将能源使用转移到更便宜、更环保的时段。这能为他们节省开支，并支持澳大利亚向更多可再生能源转型。客户还可以按波动的价格出售未使用的电力。这与其他批发供应商不同，后者的售电价格会根据电网需求而变化。"]}),`
`,(0,i.jsxs)(s.p,{children:["使用 ",(0,i.jsx)(s.strong,{children:"Amber Electric"})," 集成，客户可以更进一步——根据实时电价和预测，设置设备自动将能源使用转移到更便宜、更环保的时段。"]}),`
`,(0,i.jsxs)(s.h2,{id:"获取-api-密钥",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取-api-密钥",children:"#"}),"获取 API 密钥"]}),`
`,(0,i.jsx)(s.p,{children:"要使用此 集成，您需要生成一个 API 密钥。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["登录您的 ",(0,i.jsx)(s.a,{href:"https://app.amber.com.au",rel:"noopener noreferrer",target:"_blank",children:"Amber 账户"})]}),`
`,(0,i.jsxs)(s.li,{children:["点击 ",(0,i.jsx)(s.em,{children:"Settings"})]}),`
`,(0,i.jsxs)(s.li,{children:["启用 ",(0,i.jsx)(s.em,{children:"Developer Mode"})]}),`
`,(0,i.jsxs)(s.li,{children:["点击 ",(0,i.jsx)(s.em,{children:"Generate API Key"})]}),`
`,(0,i.jsx)(s.li,{children:"为您的 API 密钥取一个容易记住的名称（例如 Home Assistant）"}),`
`,(0,i.jsx)(s.li,{children:"复制生成的代码。注意：重新加载页面后它就会消失，因此请务必记下来！"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Amber Electric service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=amberelectric",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=amberelectric",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Amber Electric"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"集成的工作方式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成的工作方式",children:"#"}),"集成的工作方式"]}),`
`,(0,i.jsx)(s.p,{children:"价格分为三种通道类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"General"})," - 这是记录您灯光和电器所有用电量的通道"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Controlled Load"})," - 一种特殊通道，仅在非高峰时段激活。电热水系统通常连接到受控负载通道。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Feed In"})," - 记录太阳能板和电池输出电力的通道。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"它为每种通道类型公开以下 传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Price"})," - 您当前的电价，单位为 $/kWh"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Forecast"})," - 未来 12 小时的预测价格"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Descriptor"})," - 价格的描述。如果您想创建一个与应用程序匹配的 Amber 灯，这会很有用。可能的值：",(0,i.jsx)(s.code,{children:"extremely_low"}),"、",(0,i.jsx)(s.code,{children:"very_low"}),"、",(0,i.jsx)(s.code,{children:"low"}),"、",(0,i.jsx)(s.code,{children:"neutral"}),"、",(0,i.jsx)(s.code,{children:"high"})," 和 ",(0,i.jsx)(s.code,{children:"spike"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"还有两个额外的传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Price Spike"})," - 一个二进制传感器，指示当前价格是否超过 $3/kWh。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Renewables"})," - 当前电网中可再生能源的百分比。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Famberelectric.md"]={toc:[{id:"获取-api-密钥",text:"获取 API 密钥",depth:2},{id:"配置",text:"配置",depth:2},{id:"集成的工作方式",text:"集成的工作方式",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Amber Electric",headingTitle:"Amber Electric",frontmatter:{title:"Amber Electric",ha_release:2021.1,ha_domain:"amberelectric",ha_integration_type:"service",ha_category:["Energy prices"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@madpilot"],ha_platforms:["binary_sensor","sensor"],description:"如何在 Home Assistant 中集成 Amber Electric 实时电价的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Amber Electric 实时电价的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);