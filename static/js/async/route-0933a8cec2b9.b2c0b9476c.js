"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7hls"],{a7(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function o(e){let s={a:"a",br:"br",code:"code",details:"details",em:"em",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://www.lutron.com/",rel:"noopener noreferrer",target:"_blank",children:"Lutron"})," 是一家美国的照明控制公司。他们拥有多条家居自动化产品线，用于管理灯光开关、调光器、占用传感器和 HVAC 控制。Home Assistant 中的 ",(0,n.jsx)(s.code,{children:"lutron_caseta"})," 集成负责与 Lutron Caseta Smart Bridge 通信，以支持 ",(0,n.jsx)(s.a,{href:"https://www.casetawireless.com/",rel:"noopener noreferrer",target:"_blank",children:"Caseta"})," 产品线中的调光器、开关、窗帘和传感器。它还可以与 Lutron Radio RA2 Main Repeater 通信，以支持 ",(0,n.jsx)(s.a,{href:"https://www.lutron.com/controls/systems/ra2select",rel:"noopener noreferrer",target:"_blank",children:"RA2 Select"})," 产品线中的调光器、开关、窗帘和传感器。"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成支持 ",(0,n.jsx)(s.a,{href:"https://www.casetawireless.com/",rel:"noopener noreferrer",target:"_blank",children:"Caséta"}),"、",(0,n.jsx)(s.a,{href:"https://www.lutron.com/controls/systems/ra2select",rel:"noopener noreferrer",target:"_blank",children:"RA2 Select"}),"、",(0,n.jsx)(s.a,{href:"https://radiora3.lutron.com/",rel:"noopener noreferrer",target:"_blank",children:"RadioRA 3"}),"、",(0,n.jsx)(s.a,{href:"https://residential.lutron.com/homeworks",rel:"noopener noreferrer",target:"_blank",children:"Homeworks QSX"})," ",(0,n.jsx)(s.strong,{children:"（不支持 QS）"})," 以及 ",(0,n.jsx)(s.a,{href:"https://www.lutron.com/athena",rel:"noopener noreferrer",target:"_blank",children:"Athena"})," 产品线。"]}),`
`,(0,n.jsx)(s.p,{children:"支持的网桥（Bridge）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Lutron Caséta Smart Hub (L-BDG2-WH)"}),`
`,(0,n.jsx)(s.li,{children:"Lutron Caséta Smart Bridge PRO (L-BDGPRO2-WH)"}),`
`,(0,n.jsx)(s.li,{children:"RA2 Select Main Repeaters (RR-SEL-REP2-BL)"}),`
`,(0,n.jsx)(s.li,{children:"QSX Processor (HQP7)"}),`
`,(0,n.jsx)(s.li,{children:"RadioRA 3 All-in-One Processor (RR-PROC3)"}),`
`,(0,n.jsx)(s.li,{children:"Athena Processor (REP-QP-2L)"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["对于 RadioRA 2 和 HomeWorks QS 产品线，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/lutron/index.html",children:"Lutron 集成"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"目前支持的设备包括："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["墙面和插电式调光器，作为",(0,n.jsx)(s.a,{href:"#light",children:"灯"})]}),`
`,(0,n.jsxs)(s.li,{children:["墙面开关，作为",(0,n.jsx)(s.a,{href:"#switch",children:"开关"})]}),`
`,(0,n.jsxs)(s.li,{children:["场景，作为",(0,n.jsx)(s.a,{href:"#scene",children:"场景"})]}),`
`,(0,n.jsxs)(s.li,{children:["Lutron 窗帘，作为",(0,n.jsx)(s.a,{href:"#cover",children:"窗帘"})]}),`
`,(0,n.jsxs)(s.li,{children:["Lutron 智能",(0,n.jsx)(s.a,{href:"#fan",children:"风扇"}),"速度控制"]}),`
`,(0,n.jsxs)(s.li,{children:["Lutron 占用/空闲",(0,n.jsx)(s.a,{href:"#sensor",children:"传感器"})]}),`
`,(0,n.jsxs)(s.li,{children:["Pico 遥控器和键盘按钮，作为",(0,n.jsx)(s.a,{href:"#event",children:"事件"})]}),`
`,(0,n.jsxs)(s.li,{children:["Pico 遥控器，作为",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/device_automation/index.html",children:"设备触发器"})]}),`
`,(0,n.jsxs)(s.li,{children:["窗帘遥控器，作为",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/device_automation/index.html",children:"设备触发器"})]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["配置完成后，Lutron Caséta 集成会自动发现在 Lutron Smart Bridge 中设置的当前受支持设备。在 Lutron 移动应用中分配的名称将用于构成 Home Assistant 中使用的 ",(0,n.jsx)(s.code,{children:"entity_id"}),"。例如，在名为 'Bedroom' 的房间中名为 'Lamp' 的调光器，在 Home Assistant 中将变为 ",(0,n.jsx)(s.code,{children:"light.bedroom_lamp"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Lutron Caséta hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lutron_caseta",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lutron_caseta",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Lutron Caséta"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"手动配置网桥",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动配置网桥",children:"#"}),"手动配置网桥"]}),`
`,(0,n.jsxs)(s.p,{children:["要在您的安装中使用 Lutron Caséta 设备，您必须先登录您的 Lutron 账户并生成一个证书，使 Home Assistant 能够连接到您的网桥。这可以通过遵循",(0,n.jsx)(s.a,{href:"https://github.com/gurumitts/pylutron-caseta/tree/master#getting-started",rel:"noopener noreferrer",target:"_blank",children:"此处的步骤"}),"来完成，运行后会生成三个文件：caseta.key、caseta.crt、caseta-bridge.crt。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您已经拥有 ",(0,n.jsx)(s.code,{children:"caseta.key"}),"、",(0,n.jsx)(s.code,{children:"caseta.crt"}),"、",(0,n.jsx)(s.code,{children:"caseta-bridge.crt"}),"，并且无法物理接触网桥来按下按钮，则可以利用这些现有文件完成配对。"]}),`
`,(0,n.jsxs)(s.p,{children:["获得这三个必需的文件后，请将它们放入您的配置目录，并在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中添加以下内容："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"lutron_caseta"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"host"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" IP_ADDRESS"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    keyfile"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" caseta.key"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    certfile"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" caseta.crt"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    ca_certs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" caseta-bridge.crt"})]})]})})}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
请注意，可以通过使用多个配置块来指定多个网桥，但每个网桥都需要生成并指定各自的 `,(0,n.jsx)(s.code,{children:"keyfile"}),"、",(0,n.jsx)(s.code,{children:"certfile"})," 和 ",(0,n.jsx)(s.code,{children:"ca_certs"}),"。"]})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"host"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Lutron Smart Bridge 的 IP 地址。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keyfile"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Home Assistant 用于向网桥进行身份验证的私钥。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  certfile"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Home Assistant 用于向网桥进行身份验证的证书链。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  ca_certs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Home Assistant 连接网桥时所期望的证书颁发机构列表（通常只有一个）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
建议为您的 Lutron Smart Bridge 分配一个静态 IP 地址。这可以确保其 IP 地址不会改变，因此即使它重启后获得了不同的 IP 地址，您也无需更改 `,(0,n.jsx)(s.code,{children:"host"}),`。
`,(0,n.jsx)(s.br,{}),`
在路由器上使用 DHCP 保留来保留该地址；对于 Smart Bridge 的 PRO 型号，可以在移动应用的“高级/集成”菜单中的“网络设置”下设置 IP 地址。`]})}),`
`,(0,n.jsx)(s.p,{children:"要让 Lutron Caséta 卷帘、蜂窝帘、木质百叶窗、灯、场景和开关在 Home Assistant 中正常工作，请先按照上述通用 Lutron Caséta 集成的说明进行操作。"}),`
`,(0,n.jsxs)(s.h2,{id:"窗帘cover",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘cover",children:"#"}),"窗帘（Cover）"]}),`
`,(0,n.jsxs)(s.p,{children:["设置完成后，窗帘将使用基于 Lutron 移动应用中所用名称的 ",(0,n.jsx)(s.code,{children:"entity_id"})," 出现在 Home Assistant 中。例如，名为 'Living Room Window' 的窗帘将在 Home Assistant 中显示为 ",(0,n.jsx)(s.code,{children:"cover.living_room_window"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["有关在 Home Assistant 中使用窗帘的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/cover/index.html",children:"窗帘集成"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["可用动作：",(0,n.jsx)(s.code,{children:"cover.open_cover"}),"、",(0,n.jsx)(s.code,{children:"cover.close_cover"}),"、",(0,n.jsx)(s.code,{children:"cover.stop_cover"})," 和 ",(0,n.jsx)(s.code,{children:"cover.set_cover_position"}),"。窗帘的 ",(0,n.jsx)(s.code,{children:"position"})," 范围从 ",(0,n.jsx)(s.code,{children:"0"}),"（完全关闭）到 ",(0,n.jsx)(s.code,{children:"100"}),"（完全打开）。"]}),`
`,(0,n.jsxs)(s.p,{children:["仅支持倾斜调节的木质百叶窗的可用动作：",(0,n.jsx)(s.code,{children:"cover.open_cover_tilt"}),"、",(0,n.jsx)(s.code,{children:"cover.close_cover_tilt"}),"、",(0,n.jsx)(s.code,{children:"cover.set_cover_tilt_position"})," 和 ",(0,n.jsx)(s.code,{children:"cover.toggle_cover_tilt"}),"。倾斜位置为 ",(0,n.jsx)(s.code,{children:"0"})," 或 ",(0,n.jsx)(s.code,{children:"100"})," 表示完全关闭，",(0,n.jsx)(s.code,{children:"50"})," 表示完全打开。",(0,n.jsx)(s.code,{children:"cover.toggle_cover_tilt"})," 会从两个关闭位置打开百叶叶片。",(0,n.jsx)(s.code,{children:"cover.close_cover_tilt"})," 会将百叶叶片移动到 ",(0,n.jsx)(s.code,{children:"0"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"灯light",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯light",children:"#"}),"灯（Light）"]}),`
`,(0,n.jsxs)(s.p,{children:["设置完成后，包括墙面和插电式调光器在内的可调光灯将使用基于 Lutron 移动应用中所用名称的 ",(0,n.jsx)(s.code,{children:"entity_id"})," 出现在 Home Assistant 中。例如，名为 'Bedroom Lamp' 的灯将在 Home Assistant 中显示为 ",(0,n.jsx)(s.code,{children:"light.bedroom_lamp"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"对于不可调光的灯或开关负载，请参阅本页的开关部分。"}),`
`,(0,n.jsxs)(s.p,{children:["有关在 Home Assistant 中使用灯的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/light/index.html",children:"灯集成"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"场景scene",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景scene",children:"#"}),"场景（Scene）"]}),`
`,(0,n.jsx)(s.p,{children:"Lutron Caséta 场景平台允许您控制在 Lutron 移动应用中创建的 Smart Bridge 场景。"}),`
`,(0,n.jsxs)(s.p,{children:["设置完成后，场景将使用基于 Lutron 移动应用中所用名称的 ",(0,n.jsx)(s.code,{children:"entity_id"})," 出现在 Home Assistant 中。例如，名为 'Entertain' 的场景将在 Home Assistant 中显示为 ",(0,n.jsx)(s.code,{children:"scene.entertain"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["有关在 Home Assistant 中使用场景的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/scene/index.html",children:"场景集成"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"RA3、QSX 和 Athena 型号不直接支持场景，但可以使用按钮平台（见下文）来激活这些系统中的场景。"}),`
`,(0,n.jsxs)(s.h2,{id:"开关switch",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,n.jsxs)(s.p,{children:["设置完成后，开关将使用基于 Lutron 移动应用中所用名称的 ",(0,n.jsx)(s.code,{children:"entity_id"})," 出现在 Home Assistant 中。例如，名为 'Master Bathroom Vanity' 的灯开关将在 Home Assistant 中显示为 ",(0,n.jsx)(s.code,{children:"switch.master_bathroom_vanity"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"对于包括墙面和插电式调光器在内的可调光灯，请参阅本页的灯部分。"}),`
`,(0,n.jsxs)(s.p,{children:["有关在 Home Assistant 中使用开关的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/switch/index.html",children:"开关集成"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"风扇fan",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇fan",children:"#"}),"风扇（Fan）"]}),`
`,(0,n.jsxs)(s.p,{children:["设置完成后，风扇将使用基于 Lutron 移动应用中所用名称的 ",(0,n.jsx)(s.code,{children:"entity_id"})," 出现在 Home Assistant 中。例如，名为 'Master Bedroom Ceiling Fan' 的灯开关将在 Home Assistant 中显示为 ",(0,n.jsx)(s.code,{children:"fan.master_bedroom_ceiling_fan"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["有关在 Home Assistant 中使用风扇的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/fan/index.html",children:"风扇集成"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"对于受支持的网桥，将在智能网桥下创建一个名为 Smart Away 的开关实体。此开关用于开启/关闭 Smart Away 功能。"}),`
`,(0,n.jsxs)(s.h2,{id:"传感器sensor",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,n.jsxs)(s.p,{children:["占用传感器可以添加到 Lutron Caséta 系统中，以便在区域变为空闲以及（可选）被占用时触发事件。但是，Lutron 系统仅在",(0,n.jsx)(s.em,{children:"占用组"}),"中报告占用和空闲状态——即由一个或多个传感器组成的组。"]}),`
`,(0,n.jsxs)(s.p,{children:["占用组将使用基于该组第一个传感器所在区域名称的 ",(0,n.jsx)(s.code,{children:"entity_id"})," 出现在 Home Assistant 中。例如，主浴室中的一个或多个传感器将在 Home Assistant 中显示为 ",(0,n.jsx)(s.code,{children:"binary_sensor.master_bathroom_occupancy"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"如果组中的任何传感器当前处于“占用”状态，则该占用组被视为已占用。具体来说，这意味着检测到运动的时间比该传感器特定的超时设置更近。只有当占用组中的所有传感器都报告为空闲时，占用组本身才会报告为空闲。"}),`
`,(0,n.jsx)(s.p,{children:"Lutron Caséta 占用传感器支持 4 种不同的超时设置和 3 种不同的灵敏度级别，但这些只能在设备本身上进行控制，无法从 Home Assistant 甚至 Caséta 移动应用中设置。"}),`
`,(0,n.jsx)(s.p,{children:"由于 Lutron Caséta 设备会自动向 Home Assistant 报告状态（而不是依赖轮询），因此占用状态的更新几乎是即时发生的。"}),`
`,(0,n.jsxs)(s.p,{children:["有关在 Home Assistant 中使用二进制传感器（binary sensor）的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/binary_sensor/index.html",children:"二进制传感器集成"})]}),`
`,(0,n.jsxs)(s.h2,{id:"按钮button",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮button",children:"#"}),"按钮（Button）"]}),`
`,(0,n.jsx)(s.p,{children:`系统中的每个键盘按钮和 Pico 遥控器按钮都会创建一个按钮实体。
Radio RA3、HomeWorks QSX 和 Athena 系统可以使用这些按钮实体来激活 Lutron 系统中定义的场景。`}),`
`,(0,n.jsx)(s.p,{children:"这些按钮实体让 Home Assistant 能够按下 Lutron 按钮。当有人按下物理按钮时它们不会发生变化，因此无法用于通过按钮按下触发自动化。为此请使用下方的事件实体。"}),`
`,(0,n.jsxs)(s.p,{children:["有关在 Home Assistant 中使用按钮的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/button/index.html",children:"按钮集成"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"事件event",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件event",children:"#"}),"事件（Event）"]}),`
`,(0,n.jsxs)(s.p,{children:["系统中的每个键盘按钮和 Pico 遥控器按钮都会创建一个事件实体。当有人按下物理按钮时它会触发，因此您可以使用它来触发自动化，例如使用 ",(0,n.jsx)(s.strong,{children:"Event received"})," 触发器。"]}),`
`,(0,n.jsx)(s.p,{children:"事件类型取决于设备："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Pico 遥控器"}),"：按钮按下时为 ",(0,n.jsx)(s.code,{children:"press_start"}),"，释放时为 ",(0,n.jsx)(s.code,{children:"press_end"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"键盘"}),"（Palladiom、SeeTouch、Sunnata 等）：按钮按下时为 ",(0,n.jsx)(s.code,{children:"press_start"}),"。键盘无法可靠地报告按钮何时被释放，因此没有 ",(0,n.jsx)(s.code,{children:"press_end"})," 事件。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"多次点按和长按操作不作为事件类型提供。对于这些操作，请使用下一节中描述的设备触发器。"}),`
`,(0,n.jsxs)(s.p,{children:["有关在 Home Assistant 中使用事件的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/event/index.html",children:"事件集成"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"键盘和遥控器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#键盘和遥控器",children:"#"}),"键盘和遥控器"]}),`
`,(0,n.jsx)(s.p,{children:"Pico 遥控器、窗帘遥控器和键盘（Palladiom、SeeTouch、Sunnata、HomeOwner 等）上的每个按钮都有可用的设备触发器。自动化可以在以下操作上触发："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"press"}),"：按钮被按下。所有硬件均支持。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"release"}),"：按钮被释放。所有硬件均支持。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"multi_tap"}),"：按钮被快速连续点按多次。所有硬件均支持。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"long_press"}),"：按钮被长时间按住。仅支持 HomeWorks QSX 和 Athena 处理器。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["这些在自动化编辑器中作为设备触发器公开，并且还会以以下格式触发 ",(0,n.jsx)(s.code,{children:"lutron_caseta_button_event"})," 事件："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "serial"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 28786608"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "type"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "FourGroupRemote"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "button_number"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_name"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Shade Remote"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "area_name"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Upstairs Hall"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "action"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "press"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.code,{children:"long_press"})," 操作依赖于 Lutron LEAP 协议发送的原生 ",(0,n.jsx)(s.code,{children:"LongHold"})," 事件。目前仅确认在 ",(0,n.jsx)(s.em,{children:"HomeWorks QSX"})," 处理器（例如 HQP7）和 ",(0,n.jsx)(s.em,{children:"Athena"})," 处理器（例如 REP-QP-2L）上有效。Caséta 和 RadioRA 3 网桥不会发出此事件，因此对于这些系统，",(0,n.jsx)(s.code,{children:"long_press"})," 触发器不会出现在自动化编辑器中。"]})})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flutron_caseta.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"手动配置网桥",text:"手动配置网桥",depth:2},{id:"窗帘cover",text:"窗帘（Cover）",depth:2},{id:"灯light",text:"灯（Light）",depth:2},{id:"场景scene",text:"场景（Scene）",depth:2},{id:"开关switch",text:"开关（Switch）",depth:2},{id:"风扇fan",text:"风扇（Fan）",depth:2},{id:"传感器sensor",text:"传感器（Sensor）",depth:2},{id:"按钮button",text:"按钮（Button）",depth:2},{id:"事件event",text:"事件（Event）",depth:2},{id:"键盘和遥控器",text:"键盘和遥控器",depth:2}],title:"Lutron Caséta",headingTitle:"",frontmatter:{title:"Lutron Caséta",featured:!0,ha_release:.41,ha_domain:"lutron_caseta",ha_integration_type:"hub",ha_category:["Lighting systems","Plugs & switches","Blinds & curtains"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@swails","@danaues","@eclair4151"],ha_platforms:["binary_sensor","button","cover","diagnostics","event","fan","light","scene","switch"],description:"在 Home Assistant 中使用 Lutron Caseta 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 Lutron Caseta 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);