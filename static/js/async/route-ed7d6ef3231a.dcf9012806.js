"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["08d"],{yxD(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),a=r.r("A");function o(s){let e={a:"a",br:"br",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"rachio",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rachio",children:"#"}),"Rachio"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Rachio"})," 集成 集成允许您控制您的 ",(0,n.jsx)(e.a,{href:"https://rachio.com/",rel:"noopener noreferrer",target:"_blank",children:"Rachio 灌溉系统"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"二进制传感器（Binary sensor）"})," - 允许您查看 ",(0,n.jsx)(e.a,{href:"https://rachio.com/",rel:"noopener noreferrer",target:"_blank",children:"Rachio 灌溉系统"})," 的状态。"]}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#switch",children:(0,n.jsx)(e.strong,{children:"开关（Switch）"})})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#calendar",children:(0,n.jsx)(e.strong,{children:"日历（Calendar）"})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果加载了 Rachio 集成，它们将被自动添加。"}),`
`,(0,n.jsxs)(e.h2,{id:"获取您的-rachio-api-密钥",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取您的-rachio-api-密钥",children:"#"}),"获取您的 Rachio API 密钥"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["登录 ",(0,n.jsx)(e.a,{href:"https://app.rach.io/",rel:"noopener noreferrer",target:"_blank",children:"https://app.rach.io/"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.strong,{children:"Settings"}),"（设置）。"]}),`
`,(0,n.jsxs)(e.li,{children:["点击 ",(0,n.jsx)(e.strong,{children:"Get API Key"}),"（获取 API 密钥）。"]}),`
`,(0,n.jsx)(e.li,{children:"从打开的对话框中复制 API 密钥。"}),`
`]}),`
`,(0,n.jsx)(a.P,{type:"important",title:"Important",children:(0,n.jsxs)(e.p,{children:[`
为了让 Rachio 的开关和传感器能够更新，您的 Home Assistant 实例必须可以从互联网访问，无论是通过 Home Assistant Link 还是其他方式。更多信息请参阅`,(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/remote/index.html",children:"远程访问文档"}),"。智能浇水定时器（smart hose timers）使用轮询，不需要设置外部访问。"]})}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Rachio hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rachio",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rachio",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Rachio"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"节水建议："}),(0,n.jsx)(e.br,{}),`
设置好集成后，更改选项，将激活区域开关时运行的持续时间（以分钟为单位）设置为一个最大的保险值，以便在使用脚本控制区域时使用。如果您的脚本、Home Assistant 出现问题，或者您达到了 Rachio 每天 1700 次调用的 API 速率限制，控制器仍会在这段时间后关闭该区域。`]}),`

`,(0,n.jsxs)(e.h3,{id:"智能浇水定时器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#智能浇水定时器",children:"#"}),"智能浇水定时器"]}),`
`,(0,n.jsx)(e.p,{children:"Rachio 智能浇水定时器目前无法接收实时更新。相反，它们依赖于轮询。因此，从计划或物理按钮启动的阀门的当前状态不会立即显示。当使用一个基站时，每 2 分钟进行一次轮询，每增加一个基站就增加一分钟，以保持在 API 速率限制之内。一个基站最多可以配对 4 个阀门。"}),`
`,(0,n.jsxs)(e.h2,{id:"开关",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"rachio"})," 开关平台允许您打开和关闭连接到 ",(0,n.jsx)(e.a,{href:"https://rachio.com/",rel:"noopener noreferrer",target:"_blank",children:"Rachio 灌溉系统"})," 的区域、阀门和计划。"]}),`
`,(0,n.jsx)(e.p,{children:"配置完成后，将为所提供账户中每个控制器上启用的每个区域添加一个开关，为每个智能浇水定时器阀门添加一个开关，以及为控制器上的每个计划添加一个用于启动或停止的开关。还会有一个开关用于切换每个控制器的待机模式，以及一个用于在设备上激活 24 小时降雨延迟的开关。"}),`
`,(0,n.jsxs)(e.h2,{id:"日历",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,n.jsx)(e.p,{children:"将为账户中的每个智能浇水定时器基站添加一个 日历 实体，它将显示所有已启用计划的过去和未来事件。可以从日历中删除即将到来的事件，这将触发跳过该事件。"}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(e.p,{children:"在本节中，您可以找到一些如何使用此开关的实际示例。"}),`
`,(0,n.jsxs)(e.h3,{id:"groupsyaml-示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#groupsyaml-示例",children:"#"}),(0,n.jsx)(e.code,{children:"groups.yaml"})," 示例"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"irrigation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Irrigation"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  icon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mdi:water-pump"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  view"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"group.zones_front"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"group.zones_back"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.side_yard"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.every_day_6am"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"zones_front"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Front Yard"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  view"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.front_bushes"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.front_yard"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"zones_back"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Back Yard"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  view"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.back_garden"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.back_porch"})]})]})})})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frachio.md"]={toc:[{id:"获取您的-rachio-api-密钥",text:"获取您的 Rachio API 密钥",depth:2},{id:"配置",text:"配置",depth:2},{id:"智能浇水定时器",text:"智能浇水定时器",depth:3},{id:"开关",text:"开关",depth:2},{id:"日历",text:"日历",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"groupsyaml-示例",text:"`groups.yaml` 示例",depth:3}],title:"Rachio",headingTitle:"Rachio",frontmatter:{title:"Rachio",ha_release:.73,ha_domain:"rachio",ha_integration_type:"hub",ha_category:["Garden & plants"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@bdraco","@rfverbruggen"],ha_platforms:["binary_sensor","calendar","diagnostics","switch"],description:"在 Home Assistant 中使用 Rachio 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 Rachio 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);