"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7r"],{HPn(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Toon"})," 集成 平台可用于控制您的 Quby Toon 温控器，目前该产品以下列品牌销售："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Eneco Toon"}),`
`,(0,n.jsx)(s.li,{children:"Engie Electrabel Boxx"}),`
`,(0,n.jsx)(s.li,{children:"Viesgo Toon"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"此集成为您的 Toon 温控器添加一个气候（climate）设备，还提供一些开关，让您可以控制温控器的程序和度假模式。"}),`
`,(0,n.jsx)(s.p,{children:"此外还提供能耗、电力和燃气用量的传感器、太阳能产电的传感器，以及多个二进制传感器，例如锅炉燃烧器开/关、生活热水和锅炉健康状态等。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"拥有受支持提供商（Eneco、Engie Electrabel 或 Viesgo）之一的有效付费 Toon 订阅。该集成与 Toon 云服务通信，需要有效的订阅。"}),`
`,(0,n.jsx)(s.li,{children:"一个免费的 Toon API 开发者账户（参见以下步骤）。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"设置开发者账户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置开发者账户",children:"#"}),"设置开发者账户"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["访问 ",(0,n.jsx)(s.a,{href:"https://developer.toon.eu/",rel:"noopener noreferrer",target:"_blank",children:"Toon API 开发者网站"}),"，并",(0,n.jsx)(s.a,{href:"https://developer.toon.eu/user/login",rel:"noopener noreferrer",target:"_blank",children:"登录"}),"。如果您还没有账户，请",(0,n.jsx)(s.a,{href:"https://developer.toon.eu/user/register",rel:"noopener noreferrer",target:"_blank",children:"创建一个账户"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开“",(0,n.jsx)(s.a,{href:"https://developer.toon.eu/user/me/apps",rel:"noopener noreferrer",target:"_blank",children:"My Apps"}),"”页面，点击右上角的“Add a new App”按钮。"]}),`
`,(0,n.jsxs)(s.li,{children:[`“Add App”页面显示一个包含两个字段的表单：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"App Name"}),"：可以是任何您喜欢的名称，例如“Home Assistant”即可。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Callback URL"}),"：",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"点击“Create App”完成创建过程。"}),`
`,(0,n.jsxs)(s.li,{children:["再次打开“",(0,n.jsx)(s.a,{href:"https://developer.toon.eu/user/me/apps",rel:"noopener noreferrer",target:"_blank",children:"My Apps"}),"”页面，点击您刚刚创建的应用。"]}),`
`,(0,n.jsx)(s.li,{children:"您需要记下此时显示的代码：“Consumer Key”和“Consumer Secret”。"}),`
`,(0,n.jsxs)(s.li,{children:["将以下 Toon 配置添加到您的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中，并重启 Home Assistant。"]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"toon"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  client_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CONSUMER_KEY"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  client_secret"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CONSUMER_SECRET"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"client_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Toon API Consumer Key。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"client_secret"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Toon API Consumer Secret。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Toon device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=toon",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=toon",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Toon"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"我已手动禁用 My Home Assistant"}),`
`,(0,n.jsxs)(s.p,{children:["如果您的安装中没有 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),`，
您可以改用 `,(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"})," 作为回调 URL。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>"})," 必须与配置/身份验证过程中使用的地址相同。"]}),`
`,(0,n.jsxs)(s.p,{children:["内部示例：",(0,n.jsx)(s.code,{children:"http://192.168.0.2:8123/auth/external/callback"}),"、",(0,n.jsx)(s.code,{children:"http://homeassistant.local:8123/auth/external/callback"}),'。"']}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsx)(s.p,{children:"Toon 集成提供以下二进制传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Boiler Burner（仅限 OpenTherm）"}),`
`,(0,n.jsx)(s.li,{children:"Boiler Heating*（仅限 OpenTherm）"}),`
`,(0,n.jsx)(s.li,{children:"Boiler Module Connection*"}),`
`,(0,n.jsx)(s.li,{children:"Boiler Preheating*（仅限 OpenTherm）"}),`
`,(0,n.jsx)(s.li,{children:"Boiler Status（仅限 OpenTherm）"}),`
`,(0,n.jsx)(s.li,{children:"Hot Tap Water（仅限 OpenTherm）"}),`
`,(0,n.jsx)(s.li,{children:"OpenTherm Connection*（仅限 OpenTherm）"}),`
`,(0,n.jsx)(s.li,{children:"Thermostat Program Override*"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["标记为 ",(0,n.jsx)(s.code,{children:"*"})," 的二进制传感器",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认已禁用"}),"，但可以在 UI 中通过点击设备并启用特定实体来启用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"气候",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,n.jsx)(s.p,{children:"Toon 气候平台允许您与 Toon 温控器交互。"}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 支持 Toon 的四种预设模式：",(0,n.jsx)(s.code,{children:"Comfort"}),"、",(0,n.jsx)(s.code,{children:"Home"}),"、",(0,n.jsx)(s.code,{children:"Away"})," 和 ",(0,n.jsx)(s.code,{children:"Sleep"}),`。
它还支持手动设置温度。`]}),`
`,(0,n.jsx)(s.p,{children:"Toon 没有禁用预设的选项。当温控器的值发生更改时，预设会自动取消。"}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"Toon 集成提供以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Average Daily Energy Usage*"}),`
`,(0,n.jsx)(s.li,{children:"Average Daily Gas Usage*"}),`
`,(0,n.jsx)(s.li,{children:"Average Daily Water Usage*"}),`
`,(0,n.jsx)(s.li,{children:"Average Gas Usage"}),`
`,(0,n.jsx)(s.li,{children:"Average Power Usage*"}),`
`,(0,n.jsx)(s.li,{children:"Average Water Usage*"}),`
`,(0,n.jsx)(s.li,{children:"Average Solar Power Production to Grid*（仅限太阳能模块）"}),`
`,(0,n.jsx)(s.li,{children:"Boiler Modulation Level*（仅限 OpenTherm）"}),`
`,(0,n.jsx)(s.li,{children:"Current Gas Usage"}),`
`,(0,n.jsx)(s.li,{children:"Current Power Usage"}),`
`,(0,n.jsx)(s.li,{children:"Current Power Usage Covered By Solar（仅限太阳能模块）"}),`
`,(0,n.jsx)(s.li,{children:"Current Solar Power Production（仅限太阳能模块）"}),`
`,(0,n.jsx)(s.li,{children:"Current Water Usage*"}),`
`,(0,n.jsx)(s.li,{children:"Electricity Meter Feed IN Tariff 1*"}),`
`,(0,n.jsx)(s.li,{children:"Electricity Meter Feed IN Tariff 2*"}),`
`,(0,n.jsx)(s.li,{children:"Electricity Meter Feed OUT Tariff 1*"}),`
`,(0,n.jsx)(s.li,{children:"Electricity Meter Feed OUT Tariff 2*"}),`
`,(0,n.jsx)(s.li,{children:"Energy Cost Today"}),`
`,(0,n.jsx)(s.li,{children:"Energy Produced To Grid Today*（仅限太阳能模块）"}),`
`,(0,n.jsx)(s.li,{children:"Energy Usage From Grid Today*（仅限太阳能模块）"}),`
`,(0,n.jsx)(s.li,{children:"Energy Usage Today"}),`
`,(0,n.jsx)(s.li,{children:"Gas Cost Today"}),`
`,(0,n.jsx)(s.li,{children:"Gas Meter"}),`
`,(0,n.jsx)(s.li,{children:"Gas Usage Today"}),`
`,(0,n.jsx)(s.li,{children:"Humidity*"}),`
`,(0,n.jsx)(s.li,{children:"Max Solar Power Production Today（仅限太阳能模块）"}),`
`,(0,n.jsx)(s.li,{children:"Solar Energy Produced Today（仅限太阳能模块）"}),`
`,(0,n.jsx)(s.li,{children:"Solar Power Production to Grid（仅限太阳能模块）"}),`
`,(0,n.jsx)(s.li,{children:"Temperature"}),`
`,(0,n.jsx)(s.li,{children:"Water Meter*"}),`
`,(0,n.jsx)(s.li,{children:"Water Usage Today*"}),`
`,(0,n.jsx)(s.li,{children:"Water Cost Today*"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["标记为 ",(0,n.jsx)(s.code,{children:"*"})," 的传感器默认已禁用，但可以在 UI 中通过点击设备并启用特定实体来启用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsx)(s.p,{children:"Toon 集成提供以下开关："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Thermostat Holiday Mode"}),`
`,(0,n.jsx)(s.li,{children:"Thermostat Program"}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftoon.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"设置开发者账户",text:"设置开发者账户",depth:2},{id:"配置",text:"配置",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"气候",text:"气候",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2}],title:"Toon",headingTitle:"",frontmatter:{title:"Toon",ha_release:.56,ha_domain:"toon",ha_integration_type:"device",ha_category:["Thermostats & heating","Meters & monitoring"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_platforms:["binary_sensor","climate","sensor","switch"],description:"关于如何在 Home Assistant 中集成 Eneco Toon/Engie Electrabel Boxx/Viesgo 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Eneco Toon/Engie Electrabel Boxx/Viesgo 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);