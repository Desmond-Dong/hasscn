"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bqi"],{MG(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function o(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components},r=e["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Emulated Roku"}),` 集成 集成将一个模拟的 Roku API 集成到 Home Assistant 中，
这样 Harmony 遥控器和 Android 应用等就可以通过 Wi-Fi 连接到它，就像它是一台 Roku 播放器一样。
Home Assistant 会将按键和应用启动视为事件（Event），你可以将其用作自动化的触发器。
如果按键不够用，可以通过指定多个服务器条目来启动多个 Roku 服务器。`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
不支持 Windows，因为 Home Assistant 使用的 `,(0,n.jsx)(e.code,{children:"ProactorEventLoop"})," 不支持 UDP 套接字。"]})}),`
`,(0,n.jsx)(l.P,{type:"caution",title:"Caution",children:(0,n.jsxs)(e.p,{children:[`
此 集成 会在主机上打开一个未经身份验证的 API，允许本地网络上的任何设备
通过你创建的以模拟 Roku 作为触发器的自动化来访问你的 Home Assistant 实例。
建议使用带有 IP 白名单的代理。（将 `,(0,n.jsx)(e.code,{children:"advertise_ip"})," 设置为代理的 IP 或 DNS 名称）"]})}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Emulated Roku integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=emulated_roku",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=emulated_roku",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Emulated Roku"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"手动配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动配置",children:"#"}),"手动配置"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你想配置其他选项，可以在你的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"}),` 文件中添加以下条目。
更改 `,(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"emulated_roku"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  servers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Home Assistant"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      listen_port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 8060"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 将在 Harmony 中显示为序列号的 Roku 名称。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"listen_port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Roku API 将运行的端口。可以是系统上任何空闲端口。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"host_ip"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 你的 Home Assistant 安装所运行的 IP 地址。如果不指定此选项，集成将尝试自行确定 IP 地址。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"advertise_ip"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 如果你需要覆盖用于 UPnP 发现的 IP 地址或 DNS 名称。（例如，在 Docker 中使用网络隔离或使用代理时）"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"advertise_port"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 如果你需要覆盖通告的 UPnP 端口。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"upnp_bind_multicast"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 是否将 UPnP (SSDP) 监听器绑定到多播地址 (239.255.255.250)，还是绑定到上面指定的（单播）host_ip 地址（或自动确定的地址）。默认值为 true，这在大多数情况下都可以正常工作。在特殊情况下，例如在 FreeBSD 或 FreeNAS jail 中运行时，你可能需要禁用此选项。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["启动后，你可以检查模拟的 Roku 是否可以在 Home Assistant 实例的指定端口上访问（例如：",(0,n.jsx)(e.code,{children:"http://192.168.1.101:8060/"}),"）。"]}),`
`,(0,n.jsxs)(e.h2,{id:"事件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(e.h3,{id:"事件-roku_command",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件-roku_command",children:"#"}),"事件 ",(0,n.jsx)(e.code,{children:"roku_command"})]}),`
`,(0,n.jsxs)(e.p,{children:["所有 Roku 命令都作为 ",(0,n.jsx)(e.code,{children:"roku_command"})," 事件发送。"]}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"字段"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"source_name"})}),(0,n.jsx)(e.td,{children:"发送该事件的模拟 Roku 实例的名称。仅在使用多个实例过滤事件来源时需要。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"type"})}),(0,n.jsx)(e.td,{children:"在 API 上调用的事件类型。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"key"})}),(0,n.jsxs)(e.td,{children:["当命令 ",(0,n.jsx)(e.code,{children:"type"})," 为 ",(0,n.jsx)(e.code,{children:"keypress"}),"、",(0,n.jsx)(e.code,{children:"keyup"})," 或 ",(0,n.jsx)(e.code,{children:"keydown"})," 时，表示被按下按键的代码。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"app_id"})}),(0,n.jsxs)(e.td,{children:["当命令 ",(0,n.jsx)(e.code,{children:"type"})," 为 ",(0,n.jsx)(e.code,{children:"launch"})," 时，表示被启动应用的 id。"]})]})]})]}),`
























































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.th,{children:"可用的按键代码"})})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Home"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Rev"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Fwd"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Play"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Select"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Left"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Right"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Down"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Up"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Back"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"InstantReplay"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Info"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"BackSpace"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Search"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"Enter"})})}),(0,n.jsx)(e.tr,{children:(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"PowerOff"})})})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,n.jsx)(e.p,{children:"以下是一个自动化示例实现："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example automation"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" amp_volume_up"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Increase amplifier volume"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" roku_command"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      source_name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Home Assistant"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" keypress"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Fwd"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.volume_up"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.amplifier"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"视频教程",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频教程",children:"#"}),"视频教程"]}),`
`,(0,n.jsx)(e.p,{children:"这个全面的视频教程解释了事件在 Home Assistant 中是如何工作的，以及如何设置 Emulated Roku 以使用物理遥控器控制媒体播放器。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(r,{videoid:"nDHh1OjyuMA",videotitle:"Event Triggers Unveiled: Control the Home Assistant Media Player with Your Remote Control!",posterquality:"maxresdefault"})}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.p,{children:[`如果你更改了通告的 IP 或端口，则必须在你的应用中重新添加模拟的 Roku。
使用 Harmony 时，一旦检测到设备不可达，应用应通过 UPnP 发现自动发现任何更改（如果 `,(0,n.jsx)(e.code,{children:"name"}),` 未更改）。
或者，你可以在应用中按下不可达设备遥控器上的某个按钮来触发“修复”页面，等待约 10 秒，然后点击“修复它”。`]}),`
`,(0,n.jsx)(e.p,{children:"已知限制："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一些 Android 遥控器发送按键抬起/按下事件而不是按键事件。"}),`
`,(0,n.jsx)(e.li,{children:"除按键和应用启动之外的功能尚未实现。"}),`
`,(0,n.jsx)(e.li,{children:"应用 id 限制在 1-10 之间。（模拟的 API 会报告 10 个虚拟应用）"}),`
`,(0,n.jsxs)(e.li,{children:[`Harmony 使用 UPnP 发现（配对后不再需要 UPnP），这在 Docker 中可能无法工作。你可以：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"临时将 Docker 更改为 host 网络模式，配对后再改回。"}),`
`,(0,n.jsxs)(e.li,{children:["在其他地方直接运行 emulated_roku 库中的 ",(0,n.jsx)(e.code,{children:"advertise.py"})," 辅助脚本，并将其指向模拟的 Roku API。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"Harmony 无法启动应用，因为它使用红外（IR）而不是 Wi-Fi API，并且不会显示自定义的虚拟应用列表。"}),`
`,(0,n.jsx)(e.li,{children:"在 Harmony Hub Companion 遥控器上，无法将家庭控制按钮分配给模拟的 Roku，因为在 Harmony 中它们仅限于 Hue（可能还有其他 API）。"}),`
`,(0,n.jsxs)(e.li,{children:["Harmony 不会将添加的模拟 Roku 设备的名称设置为指定的 ",(0,n.jsx)(e.code,{children:"name"}),"。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Femulated_roku.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"手动配置",text:"手动配置",depth:2},{id:"事件",text:"事件",depth:2},{id:"事件-roku_command",text:"事件 `roku_command`",depth:3},{id:"自动化",text:"自动化",depth:2},{id:"视频教程",text:"视频教程",depth:3},{id:"故障排除",text:"故障排除",depth:2}],title:"Emulated Roku",headingTitle:"",frontmatter:{title:"Emulated Roku",ha_release:.86,ha_domain:"emulated_roku",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Other ecosystems","Buttons & remotes"],ha_iot_class:"Local Push",ha_config_flow:!0,description:"在 Home Assistant 中设置 Emulated Roku 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Emulated Roku 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);