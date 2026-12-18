"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q3"],{gvW(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"cloudflare",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cloudflare",children:"#"}),"Cloudflare"]}),`
`,(0,n.jsxs)(s.p,{children:["通过 ",(0,n.jsx)(s.strong,{children:"Cloudflare"})," 集成，您可以让您的 Cloudflare DNS 记录保持最新。"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成每小时运行一次，也可以通过运行 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open cloudflare.update_records action in your Home Assistant instance."})})," 来手动触发。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:["设置需要一个 API 令牌（Token），该令牌需为账户中的所有区域（Zone）授予 ",(0,n.jsx)(s.code,{children:"Zone:Zone:Read"})," 和 ",(0,n.jsx)(s.code,{children:"Zone:DNS:Edit"})," 权限。"]}),`
`,(0,n.jsxs)(s.p,{children:["创建此令牌的简便方法是使用“Edit zone DNS”模板，然后在权限中添加 ",(0,n.jsx)(s.code,{children:"Zone:Zone:Read"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://developers.cloudflare.com/fundamentals/api/get-started/create-token/",rel:"noopener noreferrer",target:"_blank",children:"Cloudflare API 令牌指南"})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Cloudflare service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=cloudflare",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=cloudflare",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Cloudflare"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"更多信息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多信息",children:"#"}),"更多信息"]}),`
`,(0,n.jsxs)(s.h3,{id:"使用外部服务",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用外部服务",children:"#"}),"使用外部服务"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成使用来自 ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/services.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"home-assistant/services.home-assistant.io"})," 的 whoami 服务来获取公网 IP 地址。"]}),`
`,(0,n.jsxs)(s.h3,{id:"限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制",children:"#"}),"限制"]}),`
`,(0,n.jsxs)(s.h4,{id:"不可用的顶级域名tld",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不可用的顶级域名tld",children:"#"}),"不可用的顶级域名（TLD）"]}),`
`,(0,n.jsx)(s.p,{children:"由于 Cloudflare API 的限制，您无法将此集成用于以下任何顶级域名（TLD）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:".cf"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:".ga"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:".gq"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:".ml"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:".tk"})}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"记录类型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#记录类型",children:"#"}),"记录类型"]}),`
`,(0,n.jsx)(s.p,{children:"此集成只能更新 A 记录。"}),`
`,(0,n.jsxs)(s.h4,{id:"区域zone",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域zone",children:"#"}),"区域（Zone）"]}),`
`,(0,n.jsx)(s.p,{children:"此集成只能有 1 个实例，并且只能管理 1 个区域/顶级域名（Zone/TLD）。"}),`
`,(0,n.jsxs)(s.h4,{id:"重新配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,n.jsx)(s.p,{children:`如需更改区域和 A 记录的选择，必须删除并重新添加此集成。
集成配置完成后，您无法查看选择了哪些记录，也无法查看 API 令牌。`})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcloudflare.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"更多信息",text:"更多信息",depth:2},{id:"使用外部服务",text:"使用外部服务",depth:3},{id:"限制",text:"限制",depth:3},{id:"不可用的顶级域名tld",text:"不可用的顶级域名（TLD）",depth:4},{id:"记录类型",text:"记录类型",depth:4},{id:"区域zone",text:"区域（Zone）",depth:4},{id:"重新配置",text:"重新配置",depth:4}],title:"Cloudflare",headingTitle:"Cloudflare",frontmatter:{title:"Cloudflare",ha_release:.74,ha_domain:"cloudflare",ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@ludeeus","@ctalkington"],ha_platforms:["diagnostics"],description:"自动更新您的 Cloudflare DNS 记录。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"自动更新您的 Cloudflare DNS 记录。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);