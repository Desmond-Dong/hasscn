"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9f"],{gMU(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function o(s){let e={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:["适用于 Home Assistant 的 ",(0,n.jsx)(e.a,{href:"http://www.ezcontrol.de/content/view/36/28/",rel:"noopener noreferrer",target:"_blank",children:"EZcontrol XS1"})," 集成允许您观察和控制 XS1 网关上配置的设备。有关使用此网关的更多信息，请参阅官方文档 ",(0,n.jsx)(e.a,{href:"http://www.ezcontrol.de/support/downloads/XS1/xs1manual/Bedienungsanleitung_EZcontrol_XS1_3.0.0.0-2.pdf",rel:"noopener noreferrer",target:"_blank",children:"Bedienungsanleitung v3.0.0.0"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"}),` 文件中添加以下条目。
更改 `,(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"xs1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "192.168.2.100"'})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["该 集成只会在",(0,n.jsx)(e.strong,{children:"初始化时"}),"自动检测 XS1 网关的配置，目前即 Home Assistant 启动时。如果您更改了 XS1 的配置，（目前）必须重启 Home Assistant 才能看到效果。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" XS1 网关的主机地址。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 如果您的网关运行在某种代理之后，请指定自定义端口。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"ssl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 定义 API 请求是否应使用 `https`（只能通过您自己的代理实现）。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"username"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于访问 XS1 web API 的用户名。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"password"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于访问 XS1 web API 的密码。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备类型",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备类型",children:"#"}),"支持的设备类型"]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
此 集成目前仅支持 XS1 网关所支持设备类型的一部分，不支持的类型将被直接忽略。`})}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"支持任何类型的传感器。"}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
如果您使用气候设备，“当前温度”传感器将被执行器（actuator）自动使用（前提是命名正确）。要实现此功能，请参阅下方的执行器说明。`})}),`
`,(0,n.jsxs)(e.h3,{id:"执行器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#执行器",children:"#"}),"执行器"]}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"类型"}),(0,n.jsx)(e.th,{children:"支持情况"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"switch"})}),(0,n.jsx)(e.td,{children:"是"}),(0,n.jsx)(e.td,{})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"dimmer"})}),(0,n.jsx)(e.td,{children:"部分支持"}),(0,n.jsx)(e.td,{children:"调光器目前被当作开关处理，因此不支持实际的调光功能 :("})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"temperature"})}),(0,n.jsx)(e.td,{children:"是"}),(0,n.jsx)(e.td,{})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"气候执行器传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候执行器传感器",children:"#"}),"气候执行器/传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 可以将温度传感器和气候执行器组合为单个设备。XS1 网关不支持此功能，但传感器和执行器可以分别配置。要让 Home Assistant 将它们注册到同一个气候设备中，只需在 XS1 网关配置中将",(0,n.jsx)(e.strong,{children:"传感器"}),"名称加上执行器名称作为前缀，例如："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:'执行器设备名称："Bedroom_Temp"'}),`
`,(0,n.jsx)(e.li,{children:'传感器设备名称："Bedroom_Temp_Sensor"'}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(e.p,{children:"在本节中，您可以找到一些关于如何使用此 集成的实际示例。"}),`
`,(0,n.jsxs)(e.h3,{id:"完整配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完整配置",children:"#"}),"完整配置"]}),`
`,(0,n.jsx)(e.p,{children:"此示例展示了如何使用可选的配置选项。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"xs1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "192.168.2.100"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  ssl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  username"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" myuser"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  password"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 123totallySecure"})]})]})})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fxs1.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的设备类型",text:"支持的设备类型",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"执行器",text:"执行器",depth:3},{id:"气候执行器传感器",text:"气候执行器/传感器",depth:3},{id:"示例",text:"示例",depth:2},{id:"完整配置",text:"完整配置",depth:3}],title:"EZcontrol XS1",headingTitle:"",frontmatter:{title:"EZcontrol XS1",ha_release:.88,ha_domain:"xs1",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Smart home hubs"],ha_iot_class:"Local Polling",ha_quality_scale:"legacy",ha_platforms:["climate","sensor","switch"],description:"如何在 Home Assistant 中集成 XS1 网关的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 XS1 网关的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);