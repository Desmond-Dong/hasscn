"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[40],{mid(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function o(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"keyboard-remote",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#keyboard-remote",children:"#"}),"Keyboard Remote"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Keyboard Remote"})," 集成（键盘遥控器）集成允许您使用 USB 或蓝牙键盘、遥控器，或任何兼容 Linux ",(0,r.jsx)(e.code,{children:"evdev"})," 的输入设备来触发 Home Assistant 中的自动化。该集成不会创建实体，而是在按键被按下、释放或长按时触发事件。您可以在自动化中监听这些事件，以控制灯光、媒体播放器或智能家居中的其他任何设备。"]}),`
`,(0,r.jsx)(e.p,{children:"每个输入设备都会作为一个单独的集成条目添加，因此您可以连接多个键盘或遥控器，并分别进行配置。"}),`
`,(0,r.jsxs)(e.p,{children:["由于该集成使用 Linux ",(0,r.jsx)(e.code,{children:"evdev"})," 接口，因此只能在基于 Linux 的 Home Assistant 安装上运行。默认情况下，该集成会以独占方式捕获设备。这意味着您在此处添加的键盘将无法再用于常规打字。如果其他程序需要继续接收该设备的事件，例如同时用于玩游戏的游戏手柄，请在",(0,r.jsx)(e.a,{href:"#configuration-options",children:"配置选项"}),"中关闭",(0,r.jsx)(e.strong,{children:"独占访问"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"在设置该集成之前，请确保满足以下要求："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您的 Home Assistant 实例运行在基于 Linux 的系统上（Home Assistant OS，或 Linux 上的 Home Assistant Container）。"}),`
`,(0,r.jsx)(e.li,{children:"您要使用的输入设备已连接到系统并被 Linux 识别。对于蓝牙设备，请先使用操作系统的蓝牙设置进行配对。"}),`
`,(0,r.jsxs)(e.li,{children:["Home Assistant 进程对 ",(0,r.jsx)(e.code,{children:"/dev/input/"})," 下的设备文件具有读写权限。在 ",(0,r.jsx)(e.a,{href:"#running-on-home-assistant-operating-system",children:"Home Assistant Operating System"})," 上，这已自动处理。对于 ",(0,r.jsx)(e.a,{href:"#running-in-a-container",children:"Home Assistant Container"}),"，您需要自行传入设备。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Keyboard Remote hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=keyboard_remote",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=keyboard_remote",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Keyboard Remote"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"输入设备"})}),"：要使用的输入设备。下拉列表中列出的是已连接、可以发送按键事件且尚未设置的设备。具有 ",(0,r.jsx)(e.code,{children:"/dev/input/by-id/"})," 链接的设备显示为 ",(0,r.jsx)(e.code,{children:"Device Name (link-name)"}),"，并通过该链接进行标识。没有此类链接的设备（例如蓝牙遥控器或 PS/2 键盘）显示为 ",(0,r.jsx)(e.code,{children:"Device Name (address)"}),"，并通过其地址和名称进行标识。如果设备未报告地址，则显示为 ",(0,r.jsx)(e.code,{children:"Device Name (eventN)"}),"，仅通过名称进行标识。如果您的设备未列出，请参阅",(0,r.jsx)(e.a,{href:"#device-not-listed-during-setup",children:"设置期间设备未列出"}),"。为您要使用的每个设备添加一个单独的集成条目。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsxs)(e.p,{children:["设置完成后，您可以为每个设备调整以下选项。要访问这些选项，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，找到您的 ",(0,r.jsx)(e.strong,{children:"Keyboard Remote"})," 条目，然后选择",(0,r.jsx)(e.strong,{children:"配置"}),"。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"按键事件类型"})}),"：集成监听哪些按键事件。您可以选择以下一项或多项：",(0,r.jsx)(e.code,{children:"key_up"}),"（按键释放）、",(0,r.jsx)(e.code,{children:"key_down"}),"（按键按下）和 ",(0,r.jsx)(e.code,{children:"key_hold"}),"（按键长按）。默认仅启用 ",(0,r.jsx)(e.code,{children:"key_up"}),"。请注意，",(0,r.jsx)(e.code,{children:"key_hold"})," 可能会在极短时间内产生大量事件。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"独占访问"})}),"：启用后，集成将独占该设备，使其他任何程序（包括操作系统）都无法接收其按键。默认启用。关闭此选项可与其他程序共享该设备，例如同时用于玩游戏的游戏手柄。此时 Home Assistant 将与其他程序一同接收事件。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"模拟按键长按"})}),"：启用后，对于本身不发送 ",(0,r.jsx)(e.code,{children:"key_hold"})," 事件的设备，集成将在软件中模拟这些事件。默认禁用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"按键长按延迟"})}),"：触发第一个模拟按键长按事件之前等待的秒数（0.01 到 5.0 秒）。仅在启用",(0,r.jsx)(e.strong,{children:"模拟按键长按"}),"时适用。默认值：0.250 秒。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"按键长按重复间隔"})}),"：后续模拟按键长按事件之间等待的秒数（0.001 到 1.0 秒）。仅在启用",(0,r.jsx)(e.strong,{children:"模拟按键长按"}),"时适用。默认值：0.033 秒。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"事件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,r.jsx)(e.p,{children:"该集成不会创建任何实体。相反，它会在 Home Assistant 事件总线上触发事件，您可以将这些事件用作自动化中的触发器。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
要查找您设备的按键代码，请前往 `,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/developer_events/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/developer_events.svg",alt:"Open Settings > Tools > Events in your Home Assistant instance."})}),"。在 ",(0,r.jsx)(e.strong,{children:"Listen to events"})," 部分中，输入 ",(0,r.jsx)(e.code,{children:"keyboard_remote_command_received"})," 并选择 ",(0,r.jsx)(e.strong,{children:"Start listening"}),"。然后按下设备上的一个按键，即可查看其按键代码和其他事件数据。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"收到键盘遥控器命令",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#收到键盘遥控器命令",children:"#"}),"收到键盘遥控器命令"]}),`
`,(0,r.jsxs)(e.p,{children:["每当发生与您所配置事件类型匹配的按键事件时，就会触发 ",(0,r.jsx)(e.code,{children:"keyboard_remote_command_received"})," 事件。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"key_code"})," — 事件中涉及的按键的数字按键代码（evdev）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"type"})," — 事件类型：",(0,r.jsx)(e.code,{children:"key_up"}),"、",(0,r.jsx)(e.code,{children:"key_down"})," 或 ",(0,r.jsx)(e.code,{children:"key_hold"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"device_descriptor"})," — 设备的已配置路径"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"device_name"})," — 设备的人类可读名称"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["对于通过 UI 设置且具有 ",(0,r.jsx)(e.code,{children:"/dev/input/by-id/"})," 链接的设备，",(0,r.jsx)(e.code,{children:"device_descriptor"})," 就是该链接。对于没有此类链接的设备，它是设备所连接的 ",(0,r.jsx)(e.code,{children:"/dev/input/event*"})," 节点，该节点在设备重新连接时可能会变化，因此请改为按 ",(0,r.jsx)(e.code,{children:"device_name"})," 匹配。从 YAML 导入的条目会报告您 YAML 配置中的 ",(0,r.jsx)(e.code,{children:"device_descriptor"}),"，如果它是通过 ",(0,r.jsx)(e.code,{children:"device_name"})," 配置的，则报告设备所连接的节点。在自动化中按其匹配时，请从 ",(0,r.jsx)(e.strong,{children:"Settings"})," > ",(0,r.jsx)(e.strong,{children:"Tools"})," > ",(0,r.jsx)(e.strong,{children:"Events"})," 复制确切的值。"]}),`
`,(0,r.jsxs)(e.h3,{id:"键盘遥控器已连接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#键盘遥控器已连接",children:"#"}),"键盘遥控器已连接"]}),`
`,(0,r.jsxs)(e.p,{children:["当检测到或重新连接已配置的设备时，会触发 ",(0,r.jsx)(e.code,{children:"keyboard_remote_connected"})," 事件。这对于会自动关机以节省电量的蓝牙设备非常有用。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"device_descriptor"})," — 设备的已配置路径"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"device_name"})," — 设备的人类可读名称"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"键盘遥控器已断开连接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#键盘遥控器已断开连接",children:"#"}),"键盘遥控器已断开连接"]}),`
`,(0,r.jsxs)(e.p,{children:["当已配置的设备断开连接或被移除时，会触发 ",(0,r.jsx)(e.code,{children:"keyboard_remote_disconnected"})," 事件。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"device_descriptor"})," — 设备的已配置路径"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"device_name"})," — 设备的人类可读名称"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化使用按键打开所有灯光",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化使用按键打开所有灯光",children:"#"}),"自动化：使用按键打开所有灯光"]}),`
`,(0,r.jsx)(e.p,{children:"以下示例在特定设备上的特定按键被释放时打开所有灯光："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Keyboard all lights on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" keyboard_remote_command_received"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"          # Target a specific device by its path, as shown in the event data"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          device_descriptor"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/dev/input/by-id/usb-Example_Keyboard-event-kbd"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"          # Find your key code in Settings > Tools > Events"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          key_code"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 107"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"          # Only trigger on key released events"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" key_up"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" all"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["您可以在事件数据中包含 ",(0,r.jsx)(e.code,{children:"device_descriptor"})," 或 ",(0,r.jsx)(e.code,{children:"device_name"}),"，以针对特定键盘。当您有多个控制不同设备的蓝牙遥控器时，这尤其有用。如果两者都省略，则任何已连接的键盘都会触发该自动化。"]}),`
`,(0,r.jsxs)(e.p,{children:["您还可以包含 ",(0,r.jsx)(e.code,{children:"type"}),"，将触发器限制为特定的事件类型，例如 ",(0,r.jsx)(e.code,{children:"key_down"}),"、",(0,r.jsx)(e.code,{children:"key_up"})," 或 ",(0,r.jsx)(e.code,{children:"key_hold"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化响应设备的连接与断开",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化响应设备的连接与断开",children:"#"}),"自动化：响应设备的连接与断开"]}),`
`,(0,r.jsx)(e.p,{children:"该集成会自动处理重新连接，无需重启。以下示例在键盘连接或断开时通过媒体播放器播放声音，这对于为节省电量而关机的蓝牙设备非常有用："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Keyboard connected"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" keyboard_remote_connected"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.speaker"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          media_content_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "keyboard_connected.wav"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          media_content_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" music"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bluetooth keyboard disconnected"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" keyboard_remote_disconnected"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          device_name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "00:58:56:4C:C0:91"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.speaker"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          media_content_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "keyboard_disconnected.wav"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          media_content_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" music"})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"从-yaml-配置迁移",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-yaml-配置迁移",children:"#"}),"从 YAML 配置迁移"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsxs)(e.p,{children:[`
`,(0,r.jsx)(e.strong,{children:"Keyboard Remote"})," 集成的 YAML 配置已被弃用，并将在 Home Assistant 2027.4.0 中移除。升级时，您现有的 YAML 配置会自动导入，每个设备对应一个集成条目。确认导入成功后，请从您的 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 中移除 ",(0,r.jsx)(e.code,{children:"keyboard_remote"})," 键。"]})}),`
`,(0,r.jsx)(e.p,{children:"要完成迁移："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"重启 Home Assistant 以触发自动导入。"}),`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，确认您的 Keyboard Remote 条目已创建。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开您的 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 文件并移除 ",(0,r.jsx)(e.code,{children:"keyboard_remote:"})," 块。"]}),`
`,(0,r.jsx)(e.li,{children:"再次重启 Home Assistant。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"您的自动化无需更改，因为该集成触发的事件保持不变。"}),`
`,(0,r.jsxs)(e.p,{children:["如果 YAML 配置中的长按时间设置超出了选项可接受的范围，它将被调整到范围内；空的 ",(0,r.jsx)(e.code,{children:"type"})," 列表将使用 ",(0,r.jsx)(e.code,{children:"key_up"}),"。Home Assistant 在执行这两种调整时都会记录一条警告。"]}),`
`,(0,r.jsx)(e.p,{children:"以下参考显示了之前的 YAML 配置选项："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"device_descriptor"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "与键盘对应的本地事件输入设备文件的路径。与 `device_name` 互斥。"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"device_name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "键盘设备的名称。与 `device_descriptor` 互斥。"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "要监听的按键事件类型。可能的值为 `key_up`、`key_down` 和 `key_hold`。可以是单个值或列表。"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"string"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" key_up"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"emulate_key_hold"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "在按键被长按时模拟按键长按事件。某些输入设备本身不发送这些事件。"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"emulate_key_hold_delay"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "触发第一个模拟按键长按事件之前等待的秒数。"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.250"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"emulate_key_hold_repeat"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "后续模拟按键长按事件之间等待的秒数。"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.033"})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"设置期间设备未列出",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置期间设备未列出",children:"#"}),"设置期间设备未列出"]}),`
`,(0,r.jsx)(e.p,{children:"如果设置期间的设备下拉列表为空或不包含您的设备，请尝试以下操作："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"确保设备已物理连接到您的系统。对于蓝牙设备，请确保它们已配对并处于活动状态。"}),`
`,(0,r.jsx)(e.li,{children:"确保设备可以发送按键事件。仅报告移动或开关状态的设备（例如鼠标或合盖开关）不会被列出。"}),`
`,(0,r.jsx)(e.li,{children:"连接设备后重新启动设置流程。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"系统自身总线上的设备（例如电源按钮、合盖开关、GPIO 按钮和红外接收器）也不会被列出，因为接管它们会导致它们无法为系统正常工作。此类设备的 YAML 配置仍会被导入。"}),`
`,(0,r.jsxs)(e.h3,{id:"相同的-usb-设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相同的-usb-设备",children:"#"}),"相同的 USB 设备"]}),`
`,(0,r.jsxs)(e.p,{children:["没有序列号的 USB 设备（例如两台相同型号的键盘）共享一个 ",(0,r.jsx)(e.code,{children:"/dev/input/by-id/"})," 链接，该链接指向最后连接的那台设备。另一台设备则按其名称列出。您可以同时设置两者，但当它们重新连接时，每个条目所使用的物理设备可能会互换。蓝牙设备通过其地址进行区分，因此不受此影响。"]}),`
`,(0,r.jsxs)(e.h3,{id:"权限被拒绝错误",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#权限被拒绝错误",children:"#"}),"权限被拒绝错误"]}),`
`,(0,r.jsx)(e.p,{children:"如果集成无法访问设备，可能是 Home Assistant 进程对输入设备文件没有读写权限。您可以使用以下命令授予权限："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" setfacl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -m"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" u:HASS_USER:rw"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/input/event*"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["将 ",(0,r.jsx)(e.code,{children:"HASS_USER"})," 替换为运行 Home Assistant 的用户。"]}),`
`,(0,r.jsxs)(e.p,{children:["要使此设置永久生效，请创建一个为所有事件输入设备应用权限的 udev 规则。添加一个文件 ",(0,r.jsx)(e.code,{children:"/etc/udev/rules.d/99-userdev-input.rules"}),"，内容如下："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"KERNEL"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"event*"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" SUBSYSTEM"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"input"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" RUN"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"+="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/usr/bin/setfacl -m u:HASS_USER:rw $env{DEVNAME}"'})]})})})}),`
`,(0,r.jsx)(e.p,{children:"您可以使用以下命令验证当前权限："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"getfacl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/input/event*"})]})})})}),`
`,(0,r.jsxs)(e.h3,{id:"在-home-assistant-operating-system-上运行",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-operating-system-上运行",children:"#"}),"在 Home Assistant Operating System 上运行"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant Operating System 无需额外配置。主机的 ",(0,r.jsx)(e.code,{children:"/dev"})," 已可供 Home Assistant 使用，包括本集成使用的 ",(0,r.jsx)(e.code,{children:"/dev/input/by-id/"})," 符号链接，并且在 Home Assistant 运行期间连接或断开的设备无需重启即可被识别。"]}),`
`,(0,r.jsxs)(e.h3,{id:"在容器中运行",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在容器中运行",children:"#"}),"在容器中运行"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您运行的是 Home Assistant Container，则需要将输入设备传入容器。您可以使用 ",(0,r.jsx)(e.code,{children:"--device"})," 标志传入特定设备（可以重复使用此标志以传入多个设备）。但是，重启容器或拔出键盘会中断连接，因为容器内只有容器启动时已存在的设备实例可用。"]}),`
`,(0,r.jsxs)(e.p,{children:["以下不完整的 ",(0,r.jsx)(e.code,{children:"docker-compose.yml"})," 示例展示了如何在容器中为 Home Assistant 提供对输入设备的持久访问："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"version"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '3.7'"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"services"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  homeassistant"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    image"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ghcr.io/homeassistant/home-assistant:stable"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    volumes"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"config:/config/"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/dev/input:/dev/input/"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" # This is needed to read input events."})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    restart"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" unless-stopped"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    device_cgroup_rules"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Allow creation of /dev/input/* with mknod"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'c 13:* rmw'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    devices"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Since input IDs may change, pass them all in"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/dev/input/"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"    ..."})}),`
`,(0,r.jsx)(e.span,{className:"line"})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。您配置的每个设备都会显示为一个单独的集成条目，因此如果您想停止使用所有键盘遥控器，需要逐个移除。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fkeyboard_remote.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"事件",text:"事件",depth:2},{id:"收到键盘遥控器命令",text:"收到键盘遥控器命令",depth:3},{id:"键盘遥控器已连接",text:"键盘遥控器已连接",depth:3},{id:"键盘遥控器已断开连接",text:"键盘遥控器已断开连接",depth:3},{id:"自动化示例",text:"自动化示例",depth:2},{id:"自动化使用按键打开所有灯光",text:"自动化：使用按键打开所有灯光",depth:3},{id:"自动化响应设备的连接与断开",text:"自动化：响应设备的连接与断开",depth:3},{id:"从-yaml-配置迁移",text:"从 YAML 配置迁移",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设置期间设备未列出",text:"设置期间设备未列出",depth:3},{id:"相同的-usb-设备",text:"相同的 USB 设备",depth:3},{id:"权限被拒绝错误",text:"权限被拒绝错误",depth:3},{id:"在-home-assistant-operating-system-上运行",text:"在 Home Assistant Operating System 上运行",depth:3},{id:"在容器中运行",text:"在容器中运行",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Keyboard Remote",headingTitle:"Keyboard Remote",frontmatter:{title:"Keyboard Remote",ha_release:.29,ha_domain:"keyboard_remote",ha_integration_type:"hub",ha_category:["Buttons & remotes"],ha_iot_class:"Local Push",ha_quality_scale:"legacy",ha_config_flow:!0,ha_codeowners:["@bendavid","@lanrat"],description:"有关如何在 Home Assistant 中将键盘或遥控器用作自动化输入设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中将键盘或遥控器用作自动化输入设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);