"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["sqg"],{dY(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"apple-weatherkit",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apple-weatherkit",children:"#"}),"Apple WeatherKit"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Apple WeatherKit"})," 集成 从 Apple Weather 获取当前天气和预报（逐小时和每日）。由于 Apple 收购了 Dark Sky 并将其技术整合到了自己的天气服务中，对于之前使用 Dark Sky API 的用户来说，它是最直接的替代品。"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"天气"}),`
`,(0,i.jsx)(s.li,{children:"传感器"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["使用此 集成 需要一个",(0,i.jsx)(s.a,{href:"https://developer.apple.com/support/compare-memberships/",rel:"noopener noreferrer",target:"_blank",children:"付费的 Apple Developer Program 账户"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Apple WeatherKit service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=weatherkit",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=weatherkit",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Apple WeatherKit"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"凭据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#凭据",children:"#"}),"凭据"]}),`
`,(0,i.jsx)(s.p,{children:"您需要获取相应的凭据，用于连接 Apple WeatherKit。我们需要在您的 Apple Developer 账户中注册一些内容："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在您的 Apple Developer 账户中，前往",(0,i.jsx)(s.a,{href:"https://developer.apple.com/account/resources/certificates/list",rel:"noopener noreferrer",target:"_blank",children:"证书、标识符与描述文件"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.a,{href:"https://developer.apple.com/account/resources/authkeys/list",rel:"noopener noreferrer",target:"_blank",children:"密钥"}),`部分，添加一个新密钥。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"随意命名即可。"}),`
`,(0,i.jsx)(s.li,{children:'从列表中选择"WeatherKit"。'}),`
`,(0,i.jsxs)(s.li,{children:["下载提供的 ",(0,i.jsx)(s.code,{children:".p8"})," 文件。这就是您的",(0,i.jsx)(s.strong,{children:"私钥"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["记下",(0,i.jsx)(s.strong,{children:"密钥 ID"}),"。稍后需要用到。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.a,{href:"https://developer.apple.com/account/resources/identifiers/list",rel:"noopener noreferrer",target:"_blank",children:"标识符"}),`部分，添加一个新标识符。
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:'从右上角的下拉菜单中选择"Services IDs"。'}),`
`,(0,i.jsx)(s.li,{children:"描述可随意填写。"}),`
`,(0,i.jsxs)(s.li,{children:["对于标识符，Apple 建议使用反向 DNS 风格的名称，例如 ",(0,i.jsx)(s.code,{children:"com.example.homeassistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["保存您所使用的标识符。这就是您的",(0,i.jsx)(s.strong,{children:"服务 ID"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"既然您已经拥有全部凭据，现在就可以添加一个新的 WeatherKit 集成 条目了。使用之前的详细信息，其内容应类似于如下："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"密钥 ID"}),"：",(0,i.jsx)(s.code,{children:"ABC123DEFG"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"服务 ID"}),"：",(0,i.jsx)(s.code,{children:"com.example.homeassistant"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Apple 团队 ID"}),"：",(0,i.jsx)(s.code,{children:"ABC123DEFG"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"此值可在 Apple Developer 网站的右上角找到。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"私钥"}),"：",(0,i.jsx)(s.code,{children:"-----BEGIN PRIVATE KEY----- [...]"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在文本编辑器中打开您之前下载的 ",(0,i.jsx)(s.code,{children:".p8"})," 文件，并将_全部_内容复制到此字段中，包括首尾的标记行。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsx)(s.p,{children:"如果您在设置 集成 时遇到问题，请确保满足以下条件："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["您输入的密钥与 ",(0,i.jsx)(s.code,{children:".p8"})," 文件中显示的完全一致，包括首尾的标记行。"]}),`
`,(0,i.jsx)(s.li,{children:"其他配置值中没有前导或尾随空格。"}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fweatherkit.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"凭据",text:"凭据",depth:3},{id:"故障排除",text:"故障排除",depth:3}],title:"Apple WeatherKit",headingTitle:"Apple WeatherKit",frontmatter:{title:"Apple WeatherKit",ha_release:2023.1,ha_domain:"weatherkit",ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@tjhorner"],ha_platforms:["sensor","weather"],description:"如何在 Home Assistant 中设置 Apple WeatherKit 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中设置 Apple WeatherKit 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);