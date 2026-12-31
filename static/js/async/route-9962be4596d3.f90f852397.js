"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1nk"],{NY3(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"sky-remote-control",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sky-remote-control",children:"#"}),"Sky Remote Control"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Sky Remote Control"})," 集成 集成让您可以使用 Home Assistant 控制 ",(0,r.jsx)(s.a,{href:"https://www.sky.com/",rel:"noopener noreferrer",target:"_blank",children:"Sky"})," 机顶盒。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的型号",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的型号",children:"#"}),"支持的型号"]}),`
`,(0,r.jsx)(s.p,{children:"此集成用于控制带有 LAN 端口的 Sky+ HD 和 Sky Q 卫星接收机顶盒。它无法控制 Sky stream pucks。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Sky Remote Control device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sky_remote",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sky_remote",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Sky Remote Control"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"host"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：您的 Sky 设备的主机名或 IP 地址（例如 192.168.1.250）。通常可以在 Sky 机顶盒的网络设置或路由器的 DHCP 客户端列表中找到。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"遥控器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,r.jsxs)(s.p,{children:["Sky Remote 平台会为该设备创建一个 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/remote/index.html",children:"Remote"})," 实体（entity）。此实体允许您通过 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/remote.send_command/index.html",children:(0,r.jsx)(s.strong,{children:"发送遥控命令"})})," 动作（action）发送命令。它还支持 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/remote.turn_on/index.html",children:(0,r.jsx)(s.strong,{children:"通过遥控器打开"})})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/remote.turn_off/index.html",children:(0,r.jsx)(s.strong,{children:"通过遥控器关闭"})})," 动作。"]}),`
`,(0,r.jsxs)(s.h3,{id:"在自动化中发送遥控命令",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中发送遥控命令",children:"#"}),"在自动化中发送遥控命令"]}),`
`,(0,r.jsx)(s.p,{children:"要从自动化（automation）或脚本（script）发送遥控命令："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,r.jsx)(s.strong,{children:"创建自动化"})," > ",(0,r.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,r.jsx)(s.strong,{children:"当"})," 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择您想要控制的设备。在 ",(0,r.jsx)(s.strong,{children:"按目标"})," 下，选择您的 Sky 遥控实体。"]}),`
`,(0,r.jsxs)(s.li,{children:["在该目标显示的动作中，选择 ",(0,r.jsx)(s.strong,{children:"发送遥控命令"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入要发送的 ",(0,r.jsx)(s.strong,{children:"命令"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"支持的命令包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["电源和导航：",(0,r.jsx)(s.code,{children:"power"}),"、",(0,r.jsx)(s.code,{children:"up"}),"、",(0,r.jsx)(s.code,{children:"down"}),"、",(0,r.jsx)(s.code,{children:"left"}),"、",(0,r.jsx)(s.code,{children:"right"}),"、",(0,r.jsx)(s.code,{children:"select"}),"、",(0,r.jsx)(s.code,{children:"backup"})]}),`
`,(0,r.jsxs)(s.li,{children:["菜单访问：",(0,r.jsx)(s.code,{children:"sky"}),"、",(0,r.jsx)(s.code,{children:"tvguide"}),"、",(0,r.jsx)(s.code,{children:"boxoffice"}),"、",(0,r.jsx)(s.code,{children:"services"}),"、",(0,r.jsx)(s.code,{children:"interactive"})]}),`
`,(0,r.jsxs)(s.li,{children:["频道控制：",(0,r.jsx)(s.code,{children:"channelup"}),"、",(0,r.jsx)(s.code,{children:"channeldown"})]}),`
`,(0,r.jsxs)(s.li,{children:["信息和帮助：",(0,r.jsx)(s.code,{children:"i"}),"、",(0,r.jsx)(s.code,{children:"text"}),"、",(0,r.jsx)(s.code,{children:"help"})]}),`
`,(0,r.jsxs)(s.li,{children:["彩色按钮：",(0,r.jsx)(s.code,{children:"red"}),"、",(0,r.jsx)(s.code,{children:"green"}),"、",(0,r.jsx)(s.code,{children:"yellow"}),"、",(0,r.jsx)(s.code,{children:"blue"})]}),`
`,(0,r.jsxs)(s.li,{children:["数字：",(0,r.jsx)(s.code,{children:"0"}),"、",(0,r.jsx)(s.code,{children:"1"}),"、",(0,r.jsx)(s.code,{children:"2"}),"、",(0,r.jsx)(s.code,{children:"3"}),"、",(0,r.jsx)(s.code,{children:"4"}),"、",(0,r.jsx)(s.code,{children:"5"}),"、",(0,r.jsx)(s.code,{children:"6"}),"、",(0,r.jsx)(s.code,{children:"7"}),"、",(0,r.jsx)(s.code,{children:"8"}),"、",(0,r.jsx)(s.code,{children:"9"})]}),`
`,(0,r.jsxs)(s.li,{children:["播放控制：",(0,r.jsx)(s.code,{children:"play"}),"、",(0,r.jsx)(s.code,{children:"pause"}),"、",(0,r.jsx)(s.code,{children:"stop"}),"、",(0,r.jsx)(s.code,{children:"record"}),"、",(0,r.jsx)(s.code,{children:"fastforward"}),"、",(0,r.jsx)(s.code,{children:"rewind"})]}),`
`,(0,r.jsxs)(s.li,{children:["仅限 Sky Q：",(0,r.jsx)(s.code,{children:"sidebar"}),"、",(0,r.jsx)(s.code,{children:"dismiss"}),"、",(0,r.jsx)(s.code,{children:"search"}),"、",(0,r.jsx)(s.code,{children:"home"})]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在 YAML 中，一个基本示例如下所示："}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: remote.send_command"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: remote.192_168_1_250"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    command:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - sky"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - tvguide"})})]})})}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsky_remote.md"]={toc:[{id:"支持的型号",text:"支持的型号",depth:2},{id:"配置",text:"配置",depth:2},{id:"遥控器",text:"遥控器",depth:2},{id:"在自动化中发送遥控命令",text:"在自动化中发送遥控命令",depth:3}],title:"Sky Remote Control",headingTitle:"Sky Remote Control",frontmatter:{title:"Sky Remote Control",ha_release:2024.12,ha_domain:"sky_remote",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"device",ha_category:["TV & streaming"],ha_iot_class:"Assumed State",ha_config_flow:!0,ha_codeowners:["@dunnmj","@saty9"],ha_platforms:["remote"],description:"Sky Remote 集成允许您通过 Home Assistant 控制 Sky 机顶盒。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Sky Remote 集成允许您通过 Home Assistant 控制 Sky 机顶盒。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);