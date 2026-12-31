"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["eja"],{qQg(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"universal-devices-isyiox",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#universal-devices-isyiox",children:"#"}),"Universal Devices ISY/IoX"]}),`
`,(0,i.jsxs)(e.p,{children:["ISY 是一款家庭自动化控制器，能够控制连接到 ",(0,i.jsx)(e.a,{href:"https://www.universal-devices.com/",rel:"noopener noreferrer",target:"_blank",children:"Universal Devices, Inc."})," 所制造受支持硬件上的 Insteon、X10、Z-Wave 和 Zigbee/Matter 设备。"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成支持旧版 ISY994 硬件系列，以及当前的 ISY-on-Anything（IoX）硬件，例如 ",(0,i.jsx)(e.a,{href:"https://www.universal-devices.com/product/eisy-home/",rel:"noopener noreferrer",target:"_blank",children:"eisy"})," 或 ",(0,i.jsx)(e.a,{href:"https://www.universal-devices.com/polisy/",rel:"noopener noreferrer",target:"_blank",children:"Polisy"})," 设备。"]}),`
`,(0,i.jsx)(e.p,{children:"目前 Home Assistant 中支持以下平台："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"二进制传感器"}),`
`,(0,i.jsx)(e.li,{children:"按钮"}),`
`,(0,i.jsx)(e.li,{children:"气候"}),`
`,(0,i.jsx)(e.li,{children:"卷帘"}),`
`,(0,i.jsx)(e.li,{children:"事件"}),`
`,(0,i.jsx)(e.li,{children:"灯"}),`
`,(0,i.jsx)(e.li,{children:"风扇"}),`
`,(0,i.jsx)(e.li,{children:"锁"}),`
`,(0,i.jsx)(e.li,{children:"数字"}),`
`,(0,i.jsx)(e.li,{children:"选择"}),`
`,(0,i.jsx)(e.li,{children:"传感器"}),`
`,(0,i.jsx)(e.li,{children:"开关"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 能够与控制器上配置的任何二进制传感器、卷帘、风扇、灯、锁、传感器和开关进行通信。使用控制器上的程序，还可以创建自定义的二进制传感器、卷帘、风扇、锁和开关。每个设备以及 ISY 集线器都包含一个 Query（查询）按钮，用于查询设备。"}),`
`,(0,i.jsx)(e.p,{children:"可以使用创建的按钮来执行 ISY 网络模块资源（ISY Networking Module Resources）。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Universal Devices ISY/IoX hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=isy994",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=isy994",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Universal Devices ISY/IoX"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"一旦配置了 ISY 控制器，它将自动导入其能找到的所有二进制传感器、卷帘、风扇、灯、锁、传感器和开关。"}),`
`,(0,i.jsxs)(e.h3,{id:"配置选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,i.jsx)(e.p,{children:"有多个选项可用于进一步自定义从 ISY 控制器导入的内容以及实体行为。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Sensor String（传感器字符串）：此字符串用于标识哪些设备应被视为传感器而不是灯或开关。如果在该设备名称或文件夹中找到此字符串，Home Assistant 会将其视为传感器或二进制传感器（如果设备具有开/关或真/假状态）。仅对于未被 Home Assistant 自动检测为传感器的节点才需要此设置。Insteon 门窗、运动和漏水传感器都应能被自动检测。"}),`
`,(0,i.jsxs)(e.li,{children:["Variable Sensor String（变量传感器字符串）：此字符串用于标识哪些整数（Integer）或状态（State）变量默认启用为 ",(0,i.jsx)(e.code,{children:"number"})," 实体。如果在设备名称中找到此字符串，Home Assistant 会将其视为传感器。默认值为 ",(0,i.jsx)(e.code,{children:'"HA."'}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["Ignore String（忽略字符串）：名称（或文件夹路径）中包含此字符串的任何设备都会被 Home Assistant 忽略。它们不会成为实体，也不会触发 ",(0,i.jsx)(e.code,{children:"control_events"}),"。默认值为 ",(0,i.jsx)(e.code,{children:'"{IGNORE ME}"'}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["Restore Light State（恢复灯状态）：如果禁用（默认行为），从 Home Assistant 打开且未设置 ",(0,i.jsx)(e.code,{children:"brightness"})," 参数的灯将以物理设备内设置的 ",(0,i.jsx)(e.code,{children:"on_level"})," 亮度打开。例如，在 Insteon 设备上，这与手动打开开关/设备时的亮度相同。如果启用此设置，从 Home Assistant 打开的灯将恢复到最后已知的亮度值。",(0,i.jsx)(e.code,{children:"on_level"})," 和 ",(0,i.jsx)(e.code,{children:"last_brightness"})," 两个值都可作为属性使用，以便进行设备特定的自定义。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"Insteon 门窗传感器将显示为单个二进制传感器，而不是像 ISY Admin Console 中那样显示为两个独立的设备。请注意，在“Two Nodes”（双节点）模式下，自上次 Home Assistant 重启以来，在传感器第一次变化之前，其状态将为 UNKNOWN（未知）。如果您不使用直接从门窗传感器控制的 Insteon 场景，您可能更愿意在 ISY Admin Panel 中将传感器设置为“One Node”（单节点）模式。"}),`
`,(0,i.jsxs)(e.p,{children:["每个 Insteon 漏水传感器也将显示为单个二进制传感器，而不是 ISY Admin Console 中看到的两个节点。设备名称将基于其在 ISY 中父节点的名称，通常是名称末尾带有“-Dry”的那个节点。这可能会令人困惑，因为在 Home Assistant 中“On”（开）表示有水。您可以在 Home Assistant 中重命名此节点以使其更清晰，请参阅配置中的",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html",children:"自定义部分"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"如果您的漏水或门窗传感器支持心跳（heartbeat），Home Assistant 中将添加一个新的 binary_sensor 设备来表示电池状态。只要每日心跳正常发生，该传感器将保持“Off”（关）。如果错过心跳，传感器将切换为“On”（开）。此设备的名称将基于 ISY 中的心跳节点。"}),`
`,(0,i.jsxs)(e.h3,{id:"isyiox-变量",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#isyiox-变量",children:"#"}),"ISY/IoX 变量"]}),`
`,(0,i.jsxs)(e.p,{children:["ISY 中的整数（Integer）和状态（State）变量将作为 ",(0,i.jsx)(e.code,{children:"number"})," 实体导入。您可以通过设置“Variable Sensor String”配置选项并在 ISY Admin Console 中将其用作变量名称的一部分（例如，选项中为 ",(0,i.jsx)(e.code,{children:"HA."}),"，ISY 上为 ",(0,i.jsx)(e.code,{children:"HA.Variable Name"}),"）来选择默认启用哪些变量，也可以在 Home Assistant 中从 ISY Variables 设备手动启用所需的实体。"]}),`
`,(0,i.jsxs)(e.h3,{id:"按钮事件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮事件",children:"#"}),"按钮事件"]}),`
`,(0,i.jsxs)(e.p,{children:["Insteon 开关和调光器（例如 SwitchLinc 和 KeypadLinc）以及 KeypadLinc 的辅助按钮将作为设备类为 ",(0,i.jsx)(e.code,{children:"button"})," 的 ",(0,i.jsx)(e.code,{children:"event"})," 实体公开。每个实体代表一个物理按钮，并在 ISY 报告该按钮的控制事件时触发。支持的事件类型为 ",(0,i.jsx)(e.code,{children:"single_press"}),"、",(0,i.jsx)(e.code,{children:"multi_press"}),"、",(0,i.jsx)(e.code,{children:"long_press_start"})," 和 ",(0,i.jsx)(e.code,{children:"long_press_end"}),"。",(0,i.jsx)(e.code,{children:"direction"})," 属性（",(0,i.jsx)(e.code,{children:"up"})," 或 ",(0,i.jsx)(e.code,{children:"down"}),"）告诉您是翘板开关的哪一侧触发了事件，双击事件还包含 ",(0,i.jsx)(e.code,{children:"press_count"})," 属性。"]}),`
`,(0,i.jsxs)(e.p,{children:["主负载按钮默认启用。KeypadLinc 辅助按钮",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，以避免创建未使用的实体。要使用它们，请从设备页面启用该实体。"]}),`
`,(0,i.jsxs)(e.p,{children:["您可以直接将这些实体用作自动化中的触发器，而无需编写事件监听器。有关基于事件实体进行自动化以及匹配特定事件类型的详细信息，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/event/index.html",children:"事件实体文档"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"处理-insteon-或其他-isy-控制事件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#处理-insteon-或其他-isy-控制事件",children:"#"}),"处理 Insteon 或其他 ISY 控制事件"]}),`
`,(0,i.jsxs)(e.p,{children:["对于 ISY 设备网络中的每个“control”事件（只要该设备未在 Home Assistant 中被忽略或禁用），Home Assistant 都会发出一个 ",(0,i.jsx)(e.code,{children:"isy994_control"})," 事件。这使您可以编写基于诸如 Insteon 按钮按下等事件触发的自动化。您还可以基于独特的 Insteon/Zigbee/Z-Wave 事件（例如双击或长按）触发。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn off living room on double tap lightswitch"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" isy994_control"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.lr_track_lights_front"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          control"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "DFON"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          value"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 255"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          formatted"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "On"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          uom"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "100"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          prec"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_off"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.lr_track_lights_rear"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["所有 ",(0,i.jsx)(e.code,{children:"isy994_control"})," 事件的 ",(0,i.jsx)(e.code,{children:"event_data"})," 中都会包含 ",(0,i.jsx)(e.code,{children:"entity_id"})," 和 ",(0,i.jsx)(e.code,{children:"control"})," 参数。您需要查阅 ISY 文档以获取所有可能的控制类型列表，但常见的有："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"DON"}),"：开按钮。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"DOF"}),"：关按钮。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"DFON"}),"：“Fast On”（快速开），通常来自双击开按钮。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"DFOF"}),"：“Fast Off”（快速关），通常来自双击关按钮。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"FDUP"}),"：“Fade Up”（渐亮），通常在按住开按钮时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"FDDOWN"}),"：“Fade Down”（渐暗），通常在按住关按钮时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"FDSTOP"}),"：“Fade Stop”（渐变停止），在松开长按的按钮时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"BRT"}),"：“Brighten”（调亮），来自发出单个命令以稍微调亮灯光的控制器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"DIM"}),"：“Dim”（调暗），来自发出单个命令以稍微调暗灯光的控制器。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"insteon-场景与键盘遥控器按钮",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#insteon-场景与键盘遥控器按钮",children:"#"}),"Insteon 场景与键盘/遥控器按钮"]}),`
`,(0,i.jsxs)(e.p,{children:["在 ISY Admin Console 中配置的所有 Insteon 场景都将在 Home Assistant 中显示为 ",(0,i.jsx)(e.code,{children:"switch"}),"，因为它们不支持像 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"light"})," 集成那样进行调光或设置特定亮度。"]}),`
`,(0,i.jsxs)(e.p,{children:["Insteon 辅助键盘按钮和遥控器按钮会被添加到 Home Assistant 中，以支持在自动化中使用控制事件。这些设备被添加为 ",(0,i.jsx)(e.code,{children:"sensors"}),"（传感器），因为它们无法被直接控制（打开/关闭）；它们的状态是它们发送的最后一条 ON 亮度命令，范围从 ",(0,i.jsx)(e.code,{children:"0"}),"（关）到 ",(0,i.jsx)(e.code,{children:"255"}),"（100% 开）。注意：在 ISY 重启后首次使用之前，这些设备可能会报告错误的状态。可以使用 ISY 场景来打开或关闭辅助键盘按钮（更多详情请参阅 ISY 文档）。"]}),`
`,(0,i.jsxs)(e.h3,{id:"insteon-设备配置支持",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#insteon-设备配置支持",children:"#"}),"Insteon 设备配置支持"]}),`
`,(0,i.jsxs)(e.p,{children:["Insteon 设备将包含用于设置设备 On Level（开启亮度）、Ramp Rate（渐变速率）和 Backlight Level（背光亮度）的实体（如果支持）；以及用于 ",(0,i.jsx)(e.code,{children:"Beep"})," 和 ",(0,i.jsx)(e.code,{children:"Query"})," 操作的 ",(0,i.jsx)(e.code,{children:"button"})," 实体。注意：无法从设备读取背光亮度，因此使用的是假定状态。如果背光是从 Home Assistant 更改的，Home Assistant 中的当前状态将是有效的；如果在 Home Assistant 运行期间从 ISY Admin Console 或 REST 命令更改，该状态也会被更新。其他配置更改仍需要 ISY Admin Console。"]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"使用-isy-程序创建自定义设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-isy-程序创建自定义设备",children:"#"}),"使用 ISY 程序创建自定义设备"]}),`
`,(0,i.jsx)(e.p,{children:"使用控制器管理控制台中的 Programs（程序）选项卡，可以创建将原生显示在 Home Assistant 中的自定义设备。Home Assistant 将扫描以下文件夹并构建对应域的设备："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"My Programs"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── HA.binary_sensor"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Movement In House"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   └── Garage Open"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── HA.cover"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Left Garage Door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   ├── actions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Living Room Blinds"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   ├── actions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── HA.fan"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Desk Fan"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   ├── actions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Living Room Fan"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   ├── actions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── HA.lock"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Front Door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   ├── actions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Back Door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   ├── actions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── HA.switch"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Dining Lights"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   ├── actions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   ├── Sleep Mode"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   ├── actions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"|   |   └── status"})})]})})}),`
`,(0,i.jsx)(e.p,{children:"通过在以下任一根目录下创建一个以设备名称命名的目录来创建设备："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"HA.binary_sensor"})," 将创建一个二进制传感器（要设置传感器类，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/homeassistant/index.html#device-class",children:"设备类"}),"）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"HA.cover"})," 将创建一个卷帘。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"HA.fan"})," 将创建一个风扇。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"HA.lock"})," 将创建一个锁。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"HA.switch"})," 将创建一个开关。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["在程序设备目录下需要一个名为 ",(0,i.jsx)(e.em,{children:"status"})," 的程序。除 binary_sensor 外，所有程序设备都需要一个名为 ",(0,i.jsx)(e.em,{children:"actions"})," 的程序。这些设备目录中的任何其他程序都将被忽略。"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/isy994/isy994_CoverExample.png"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.em,{children:"status"})," 程序要求您创建一个名称任选的状态变量。请注意，必须使用状态变量，而不是整数变量。此变量将存储新设备的实际状态，并由 ",(0,i.jsx)(e.em,{children:"action"})," 程序更新。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/isy994/isy994_switch_variable_example.png",alt:"Screenshot of switch variable"})}),`
`,(0,i.jsxs)(e.p,{children:["设备目录中 ",(0,i.jsx)(e.em,{children:"status"})," 程序的 IF 子句决定了设备的状态："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"binary_sensor"}),"：如果子句返回 true 则为开，否则为关。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"cover"}),"：如果子句返回 true 则为关闭，否则为打开。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"fan"}),"：如果子句返回 true 则为开，否则为关。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"lock"}),"：如果子句返回 true 则为已上锁，否则为未上锁。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"switch"}),"：如果子句返回 true 则为开，否则为关。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/isy994/isy994_SwitchStatusExample.png"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.em,{children:"actions"})," 程序指示以下设备操作应执行的内容："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"cover"}),"：THEN 子句为 ",(0,i.jsx)(e.code,{children:"open_cover"})," 动作求值，ELSE 子句为 ",(0,i.jsx)(e.code,{children:"close_cover"})," 动作求值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"fan"}),"：THEN 子句为 ",(0,i.jsx)(e.code,{children:"turn_on"})," 动作求值，ELSE 子句为 ",(0,i.jsx)(e.code,{children:"turn_off"})," 动作求值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"lock"}),"：THEN 子句为 ",(0,i.jsx)(e.code,{children:"lock"})," 动作求值，ELSE 子句为 ",(0,i.jsx)(e.code,{children:"unlock"})," 动作求值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"switch"}),"：THEN 子句为 ",(0,i.jsx)(e.code,{children:"turn_on"})," 动作求值，ELSE 子句为 ",(0,i.jsx)(e.code,{children:"turn_off"})," 动作求值。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/isy994/isy994_SwitchActionsExample.png"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"上面的示例程序展示了如何使用 ISY 控制器从 Home Assistant 控制旧版 X10 设备。"})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fisy994.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"isyiox-变量",text:"ISY/IoX 变量",depth:3},{id:"按钮事件",text:"按钮事件",depth:3},{id:"处理-insteon-或其他-isy-控制事件",text:"处理 Insteon 或其他 ISY 控制事件",depth:3},{id:"insteon-场景与键盘遥控器按钮",text:"Insteon 场景与键盘/遥控器按钮",depth:3},{id:"insteon-设备配置支持",text:"Insteon 设备配置支持",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"使用-isy-程序创建自定义设备",text:"使用 ISY 程序创建自定义设备",depth:3}],title:"Universal Devices ISY/IoX",headingTitle:"Universal Devices ISY/IoX",frontmatter:{title:"Universal Devices ISY/IoX",ha_release:.28,ha_domain:"isy994",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@bdraco","@shbatm"],ha_platforms:["binary_sensor","button","climate","cover","event","fan","light","lock","number","select","sensor","switch"],description:"在 Home Assistant 中设置 ISY 控制器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 ISY 控制器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);