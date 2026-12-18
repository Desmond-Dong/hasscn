"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zl"],{PR(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"universal-powerline-bus-upb",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#universal-powerline-bus-upb",children:"#"}),"Universal Powerline Bus (UPB)"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Universal Powerline Bus (UPB)"})," 集成允许 Home Assistant 连接到 Universal Powerline Bus 电力线接口模块（UPB PIM），以获取 UPB 设备和 UPB 链路的状态并进行控制。UPB PIM 可以通过串口或 TCP 连接。该集成实现了以下平台："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"灯光"}),`
`,(0,i.jsx)(e.li,{children:"场景"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.p,{children:["UPB 集成需要从 ",(0,i.jsx)(e.code,{children:"UPStart"})," UPB 配置程序导出文件。要创建导出文件，请在 ",(0,i.jsx)(e.code,{children:"UPStart"})," 中点击左上角的 UPB 按钮，然后选择 ",(0,i.jsx)(e.strong,{children:"Export to File"}),"。这将创建一个扩展名为 ",(0,i.jsx)(e.code,{children:".upe"})," 的文件。该文件必须放置在 Home Assistant 安装的配置目录中。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Universal Powerline Bus (UPB) integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=upb",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=upb",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Universal Powerline Bus (UPB)"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"设备配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备配置",children:"#"}),"设备配置"]}),`
`,(0,i.jsxs)(e.p,{children:["使用 UPStart，将每个 UPB 调光开关配置为在手动操作时报告其状态。如果省略此步骤，手动更改调光开关的状态（开/关/亮度）将",(0,i.jsx)(e.em,{children:"不会"}),"报告给 Home Assistant。"]}),`
`,(0,i.jsxs)(e.h2,{id:"事件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsx)(e.p,{children:"每当 UPB 链路发生以下情况时，都会生成一个事件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"被激活"}),`
`,(0,i.jsx)(e.li,{children:"被停用"}),`
`,(0,i.jsx)(e.li,{children:"变更到新级别"}),`
`,(0,i.jsx)(e.li,{children:"渐变开始"}),`
`,(0,i.jsx)(e.li,{children:"渐变停止"}),`
`,(0,i.jsx)(e.li,{children:"闪烁开始"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["该事件为 ",(0,i.jsx)(e.code,{children:"upb.scene_changed"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"event_data"})," 包含以下内容："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"command"}),"：",(0,i.jsx)(e.code,{children:"activated"}),"、",(0,i.jsx)(e.code,{children:"blink"}),"、",(0,i.jsx)(e.code,{children:"deactivated"}),"、",(0,i.jsx)(e.code,{children:"fade_started"}),`、
`,(0,i.jsx)(e.code,{children:"fade_stopped"})," 或 ",(0,i.jsx)(e.code,{children:"goto"})," 之一。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"address"}),"：报告事件的链路地址。",(0,i.jsx)(e.code,{children:"address"}),`
由 UPB 网络号和 UPB 链路号组成。
例如，对于 UPB 网络号 42 和 UPB 链路号 24，
`,(0,i.jsx)(e.code,{children:"address"})," 将为 42_24。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"brightness_pct"}),"：以百分比表示的亮度级别。如果亮度为默认级别或不适用于该链路变更，则 ",(0,i.jsx)(e.code,{children:"brightness_pct"})," 报告为 -1。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"rate"}),"：链路过渡到新级别的速率。默认过渡速率时 ",(0,i.jsx)(e.code,{children:"rate"})," 为 -1。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["除了这些动作之外，UPB 灯光和场景还支持 Home Assistant ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/light/index.html",children:"Light"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/scene/index.html",children:"Scene"})," 集成提供的标准动作。"]}),`
`,(0,i.jsxs)(e.h2,{id:"速率过渡时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#速率过渡时间",children:"#"}),"速率过渡时间"]}),`
`,(0,i.jsxs)(e.p,{children:["所有接受 ",(0,i.jsx)(e.code,{children:"transition"})," 或 ",(0,i.jsx)(e.code,{children:"rate"})," 参数以更改亮度级别的标准动作和 UPB 动作都使用以秒为单位的时间。UPB 系统仅提供一组离散的过渡时间，因此请求的时间会根据下面的列表四舍五入到最接近的支持值。此舍入不适用于闪烁速率，仅适用于亮度过渡时间。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"最多 0.4 秒：0 秒"}),`
`,(0,i.jsx)(e.li,{children:"0.4 至 1.2 秒：0.8 秒"}),`
`,(0,i.jsx)(e.li,{children:"1.2 至 2.45 秒：1.6 秒"}),`
`,(0,i.jsx)(e.li,{children:"2.45 至 4.15 秒：3.3 秒"}),`
`,(0,i.jsx)(e.li,{children:"4.15 至 5.8 秒：5 秒"}),`
`,(0,i.jsx)(e.li,{children:"5.8 至 8.3 秒：6.6 秒"}),`
`,(0,i.jsx)(e.li,{children:"8.3 至 15 秒：10 秒"}),`
`,(0,i.jsx)(e.li,{children:"15 至 25 秒：20 秒"}),`
`,(0,i.jsx)(e.li,{children:"25 至 45 秒：30 秒"}),`
`,(0,i.jsx)(e.li,{children:"45 至 90 秒：60 秒"}),`
`,(0,i.jsx)(e.li,{children:"1.5 至 3.5 分钟：2 分钟"}),`
`,(0,i.jsx)(e.li,{children:"3.5 至 7.5 分钟：5 分钟"}),`
`,(0,i.jsx)(e.li,{children:"7.5 至 12.5 分钟：10 分钟"}),`
`,(0,i.jsx)(e.li,{children:"12.5 至 22.5 分钟：15 分钟"}),`
`,(0,i.jsx)(e.li,{children:"22.5 至 45 分钟：30 分钟"}),`
`,(0,i.jsx)(e.li,{children:"45 分钟或更长：1 小时"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"#automation:"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Specific scene activated"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Trigger when scene 9 on network 42 is activated"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" upb.scene_changed"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        command"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" activated"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        address"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "42_9"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" persistent_notification.create"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Scene Activated"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Activated scene 9 on network 42: {{trigger.event.data.command}}, {{trigger.event.data.address}}"})}),`
`,(0,i.jsx)(e.span,{className:"line"})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"#script:"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"all_lights_on"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "All Lights On"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Activate two UPB scenes named interior_lights and exterior_lights"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.turn_on"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"scene.interior_lights"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"scene.exterior_lights"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"all_lights_off"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "All Lights Off"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Deactivate two UPB scenes named interior_lights and exterior_lights"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" upb.link_deactivate"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"scene.interior_lights"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"scene.exterior_lights"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"kitchen_fade_on"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen Fade to On"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Turn on kitchen light to 75% over a period of 10 seconds"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" upb.light_fade_start"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.kitchen"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        brightness_pct"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 75"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        rate"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"注意事项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["UPB 设备并不总是报告其当前状态。例如，如果您调用 ",(0,i.jsx)(e.code,{children:"upb.light_fade_start"}),"，然后在几秒钟后调用 ",(0,i.jsx)(e.code,{children:"upb.light_fade_stop"}),"，所选的 UPB 设备将不会报告其新的亮度级别。但是，如果您随后调用 ",(0,i.jsx)(e.code,{children:"homeassistant.update_entity"}),"，它将使 UPB 设备向 Home Assistant 报告其当前状态。"]}),`
`,(0,i.jsxs)(e.li,{children:["使用 UpStart 对 UPB 配置所做的更改必须重新导出。导出的 UPE 文件在 Home Assistant ",(0,i.jsx)(e.code,{children:"config"})," 目录中必须具有相同的文件名。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"调试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试",children:"#"}),"调试"]}),`
`,(0,i.jsxs)(e.p,{children:["调试日志通常是解决问题所必需的。要启用 UPB 调试日志，请在 Home Assistant ",(0,i.jsx)(e.code,{children:"config"})," 目录中的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中添加以下内容："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    upb_lib"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.upb"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["更新配置文件后，重启 Home Assistant。调试日志将位于 ",(0,i.jsx)(e.code,{children:"config"})," 目录中的 ",(0,i.jsx)(e.code,{children:"homeassistant.log"})," 文件中。"]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fupb.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"设备配置",text:"设备配置",depth:2},{id:"事件",text:"事件",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"速率过渡时间",text:"速率过渡时间",depth:2},{id:"示例",text:"示例",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"调试",text:"调试",depth:2}],title:"Universal Powerline Bus (UPB)",headingTitle:"Universal Powerline Bus (UPB)",frontmatter:{title:"Universal Powerline Bus (UPB)",ha_release:.11,ha_domain:"upb",ha_category:["Lighting systems","Plugs & switches"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@gwww"],ha_platforms:["light","scene"],description:"设置 Universal Powerline Bus 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"设置 Universal Powerline Bus 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);