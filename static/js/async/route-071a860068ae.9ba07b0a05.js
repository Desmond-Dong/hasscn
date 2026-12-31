"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qx6"],{SS(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"litejet",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#litejet",children:"#"}),"LiteJet"]}),`
`,(0,r.jsx)(s.p,{children:"LiteJet 是一种集中式照明系统，其诞生早于大多数家庭自动化技术。所有灯具和墙壁开关都连接到一个中央面板。该中央面板具有串口接口，允许计算机通过 LiteJet 的第三方协议控制系统。Home Assistant 集成了 LiteJet 第三方协议，让您能够获取已连接灯具的状态并对其进行控制。此集成还支持 Centralite Elegance 和 Centralite Jetstream。"}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["您的 LiteJet MCP 应配置为 19.2 K 波特率、8 个数据位、1 个停止位、无奇偶校验，并在每次响应后发送一个 'CR'。这些设置可以使用 ",(0,r.jsx)(s.a,{href:"https://www.dragontechinc.com/",rel:"noopener noreferrer",target:"_blank",children:"Dragon Technologies"})," 编程页面上的 LiteJet 编程软件进行配置。将 LiteJet 的 RS232-2 端口连接到您的计算机。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 LiteJet hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=litejet",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=litejet",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"LiteJet"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"默认情况下仅启用灯光实体。场景和开关实体可以在集成的实体列表页面中单独启用。"}),`
`,(0,r.jsxs)(s.h3,{id:"触发器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器",children:"#"}),"触发器"]}),`
`,(0,r.jsx)(s.p,{children:"LiteJet 开关可以用作触发器，让这些按钮根据按住的时间表现出不同的行为。例如，自动化可以区分快速点按和长按。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"platform"}),"（",(0,r.jsx)(s.em,{children:"必填"}),"）：必须为 'litejet'。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"number"}),"（",(0,r.jsx)(s.em,{children:"必填"}),"）：要监控的开关编号。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"held_more_than"}),"（",(0,r.jsx)(s.em,{children:"可选"}),"）：触发器激活前开关必须被按住的最短时间。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"held_less_than"}),"（",(0,r.jsx)(s.em,{children:"可选"}),"）：触发器激活时开关最多可被按住的时间。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["触发器将在已知 ",(0,r.jsx)(s.code,{children:"held_more_than"})," 和 ",(0,r.jsx)(s.code,{children:"held_less_than"})," 两个条件都满足的最早时刻激活。如果两者都未指定，触发器会在开关被按下的那一刻激活。如果只指定了 ",(0,r.jsx)(s.code,{children:"held_more_than"}),"，触发器会在开关被按住至少该时间的那一刻激活。如果指定了 ",(0,r.jsx)(s.code,{children:"held_less_than"}),"，则触发器只能在开关被释放时激活。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    platform"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" litejet"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    number"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 55"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    held_more_than"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      milliseconds"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    held_less_than"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      milliseconds"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2000"})]})]})})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flitejet.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"触发器",text:"触发器",depth:3}],title:"LiteJet",headingTitle:"LiteJet",frontmatter:{title:"LiteJet",ha_release:.32,ha_domain:"litejet",ha_integration_type:"hub",ha_category:["Lighting systems"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@joncar"],ha_platforms:["diagnostics","light","scene","switch"],description:"在 Home Assistant 中设置 LiteJet 主机、Centralite Elegance 或 Centralite Jetstream 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 LiteJet 主机、Centralite Elegance 或 Centralite Jetstream 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:l})}}]);