"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["afo"],{noA(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"venstar",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#venstar",children:"#"}),"Venstar"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Venstar"})," 集成 允许您在 Home Assistant 中控制 ",(0,n.jsx)(s.a,{href:"https://www.venstar.com/",rel:"noopener noreferrer",target:"_blank",children:"Venstar"}),` 温控器。
Venstar 温控器具有本地 API，无需依赖其 Skyport 云服务即可实现自动化。`]}),`
`,(0,n.jsx)(s.p,{children:"目前支持并经过测试的温控器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"ColorTouch T7900"}),`
`,(0,n.jsx)(s.li,{children:"ColorTouch T7850（不支持湿度控制）"}),`
`,(0,n.jsx)(s.li,{children:"Explorer Mini T2000"}),`
`,(0,n.jsx)(s.li,{children:"Explorer IAQ T3950"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"目前支持的功能："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"当温控器处于相应模式时，设置制热/制冷温度。"}),`
`,(0,n.jsx)(s.li,{children:"更改温控器的运行模式（制热/制冷/关闭/自动）"}),`
`,(0,n.jsx)(s.li,{children:"打开/关闭风扇"}),`
`,(0,n.jsx)(s.li,{children:"读取和设置湿度水平及限制（仅限 T7900）"}),`
`,(0,n.jsx)(s.li,{children:"开启离家预设"}),`
`,(0,n.jsx)(s.li,{children:"开启保持模式预设"}),`
`,(0,n.jsx)(s.li,{children:"远程温度传感器"}),`
`,(0,n.jsx)(s.li,{children:"温控器警报（滤网更换等）"}),`
`,(0,n.jsx)(s.li,{children:"读取 IAQ 和 CO2 水平（仅限支持的设备，例如 T3950）"}),`
`,(0,n.jsx)(s.li,{children:"读取当前日程状态（早晨/白天/傍晚/夜间/未激活）"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"preset_mode 状态属性支持以下值："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"none"}),"：",(0,n.jsx)(s.em,{children:"启用"}),"日程功能。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"temperature"}),"：",(0,n.jsx)(s.em,{children:"禁用"}),"日程并无限期保持设定温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"away"}),"：将温控器置于离家模式"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"注意 - 请确保将您的温控器更新到最新固件。最初在固件 5.10 上测试，目前为 VH6.79。"}),`
`,(0,n.jsxs)(s.h3,{id:"启用本地-api",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用本地-api",children:"#"}),"启用本地 API"]}),`
`,(0,n.jsxs)(s.p,{children:["需要在温控器本身上启用本地 API 模式。无法通过 Venstar 移动应用或 Skyport 云服务启用。不同",(0,n.jsx)(s.a,{href:"https://venstar.com/thermostats/",rel:"noopener noreferrer",target:"_blank",children:"系列"}),"的温控器具体步骤有所不同："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://venstar.com/thermostats/colortouch/",rel:"noopener noreferrer",target:"_blank",children:"ColorTouch"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Menu"})," > ",(0,n.jsx)(s.strong,{children:"WiFi"})," > ",(0,n.jsx)(s.strong,{children:"Local API Option"})," > ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://www.youtube.com/watch?v=kB_HcJ3kqCg&t=51s",rel:"noopener noreferrer",target:"_blank",children:"Local API - ON"})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://venstar.com/thermostats/explorer/",rel:"noopener noreferrer",target:"_blank",children:"EXPLORER"})," / ",(0,n.jsx)(s.a,{href:"https://venstar.com/thermostats/explorer-iaq/",rel:"noopener noreferrer",target:"_blank",children:"EXPLORER IAQ"})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["按 ",(0,n.jsx)(s.strong,{children:"SETUP"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["反复按 ",(0,n.jsx)(s.strong,{children:"MODE"}),"，直到看到 ",(0,n.jsx)(s.a,{href:"https://www.youtube.com/watch?v=HRmWFwfQAhU&t=276s",rel:"noopener noreferrer",target:"_blank",children:"LOCAL API"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["按 ",(0,n.jsx)(s.strong,{children:"WARMER"}),' 切换为 "ON"。']}),`
`,(0,n.jsxs)(s.li,{children:["按 ",(0,n.jsx)(s.strong,{children:"SETUP"})," 退出。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://venstar.com/thermostats/explorermini/",rel:"noopener noreferrer",target:"_blank",children:"EXPLORER Mini"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["同时按住 ",(0,n.jsx)(s.strong,{children:"MODE"})," + ",(0,n.jsx)(s.strong,{children:"FAN"})," 5 秒钟。"]}),`
`,(0,n.jsxs)(s.li,{children:["反复按 ",(0,n.jsx)(s.strong,{children:"MODE"}),'，直到看到 "API"。']}),`
`,(0,n.jsxs)(s.li,{children:["按 ",(0,n.jsx)(s.strong,{children:"WARMER"}),' 切换为 "ON"。']}),`
`,(0,n.jsxs)(s.li,{children:["同时按 ",(0,n.jsx)(s.strong,{children:"MODE"})," + ",(0,n.jsx)(s.strong,{children:"FAN"})," 退出。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果本地 API 在温控器上成功启用，当您在网页浏览器中访问其 IP 地址时，应该会看到一些基本的 API 信息："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"api_ver"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"7"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"type"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"commercial"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"VYG-4800"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"firmware"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2.22.19"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})})})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Venstar device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=venstar",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=venstar",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Venstar"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：您的温控器的 IP 地址，例如 ",(0,n.jsx)(s.code,{children:"192.168.1.32"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：温控器的用户名。仅 ColorTouch 型号支持。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：温控器的密码。仅 ColorTouch 型号支持。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"PIN"})}),"：锁屏 PIN 码（如果您在温控器上启用了锁屏）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"SSL"})}),"：与温控器通信时是否使用 HTTPS。仅 ColorTouch 型号支持。"]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
HTTPS、用户名和密码验证仅在 ColorTouch 温控器上可用。其他型号（如 Explorer Mini 和 Explorer IAQ）仅支持无验证的未加密 HTTP 连接。`})})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvenstar.md"]={toc:[{id:"启用本地-api",text:"启用本地 API",depth:3},{id:"配置",text:"配置",depth:2}],title:"Venstar",headingTitle:"Venstar",frontmatter:{title:"Venstar",ha_release:.62,ha_domain:"venstar",ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@garbled1","@jhollowe"],ha_platforms:["binary_sensor","climate","sensor"],description:"关于如何在 Home Assistant 中集成 Venstar WiFi 温控器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 Venstar WiFi 温控器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);