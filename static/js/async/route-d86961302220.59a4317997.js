"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["k5v"],{GOw(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function h(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"hikvision",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hikvision",children:"#"}),"Hikvision"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Hikvision"})," 集成 集成将您的 ",(0,n.jsxs)(s.a,{href:"https://www.hikvision.com/",rel:"noopener noreferrer",target:"_blank",children:["Hikvision 网络摄像头或 ",(0,n.jsx)(s.abbr,{title:"Network Video Recorder",children:"NVR"}),"（网络视频录像机）"]})," 连接到 Home Assistant，提供："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:'二进制传感器，用于解析事件流，并将摄像头/NVR 事件以"关"或"开"状态的传感器形式呈现；当事件流断开时，这些传感器将变为不可用'}),`
`,(0,n.jsxs)(s.li,{children:["支持 ",(0,n.jsx)(s.abbr,{title:"Real Time Streaming Protocol",children:"RTSP"}),"（实时流传输协议）流媒体和 ",(0,n.jsx)(s.abbr,{title:"Hypertext Transfer Protocol",children:"HTTP"})," 快照功能的摄像头实体"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:'该平台会自动将摄像头/NVR 界面中配置为"通知监控中心"（Notify the surveillance center）作为触发器的所有传感器添加到 Home Assistant。如果您想隐藏某种传感器类型，可以在摄像头配置中取消勾选"通知监控中心"。'}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
为了使传感器正常工作，hikvision 用户必须拥有"Remote: Notify Surveillance Center/Trigger Alarm Output"（远程：通知监控中心/触发报警输出）权限，该权限可以在 Web 界面的用户管理部分启用。如果在验证权限后仍然存在身份验证问题，请尝试使用管理员用户访问。某些设备即使权限设置正确，也只接受管理员账户的身份验证。
此外，在安全/身份验证部分，需要将"WEB Authentication"（Web 身份验证）设置为"digest/basic"。如果使用 NVR，请确保对每台摄像头单独应用此设置。`})}),`
`,(0,n.jsx)(s.p,{children:'例如，如果您配置了一台名为"Front Porch"的摄像头，启用了移动侦测和越线侦测事件并通知监控中心，则以下二进制传感器将被添加到 Home Assistant：'}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"binary_sensor.front_porch_motion"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"binary_sensor.front_port_line_crossing"})})]})})}),`
`,(0,n.jsx)(s.p,{children:'当与 NVR 设备一起使用时，传感器名称将附加其所代表的通道编号。例如，如果您配置了一台名为"Home"的 NVR，支持 2 台摄像头，并启用了移动侦测和越线侦测事件以通知监控中心，则以下二进制传感器将被添加到 Home Assistant：'}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"binary_sensor.home_motion_1"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"binary_sensor.home_motion_2"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"binary_sensor.home_line_crossing_1"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"binary_sensor.home_line_crossing_2"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"此平台应适用于所有 Hikvision 摄像头和 NVR，并已确认可与以下型号配合使用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"DS-2CD2032-I"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD2042WD-I"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD2043G0-I"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD2142FWD-I"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD2155FWD-IS"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD2232-I5"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD2385G1"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD2387G2-LU"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD2686G2"}),`
`,(0,n.jsx)(s.li,{children:"DS-2CD3132-I"}),`
`,(0,n.jsx)(s.li,{children:"DS-7616NI-K2 (NVR)"}),`
`,(0,n.jsx)(s.li,{children:"ERI-K104-PR (NVR)"}),`
`,(0,n.jsx)(s.li,{children:"IPC-D140H(-M)"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"此平台也已确认可与以下基于 Hikvision 的 NVR 配合使用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"N46PCK (Annke H800 4K NVR)"}),`
`,(0,n.jsx)(s.li,{children:"N48PAW (Annke 4K NVR)"}),`
`,(0,n.jsx)(s.li,{children:"Luma NVRs"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Hikvision device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hikvision",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hikvision",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Hikvision"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：您的 Hikvision 设备的主机名或 IP 地址。例如，",(0,n.jsx)(s.code,{children:"192.168.1.100"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Port"})}),"：设备 Web 界面的端口号。默认为 ",(0,n.jsx)(s.code,{children:"80"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：设备上某个用户的用户名。该用户需要具有本页前面所述的权限。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：该用户的密码。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Use SSL"})}),"：如果您的设备使用 HTTPS，请开启此选项。默认关闭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Verify SSL certificate"})}),"：如果您的设备使用自签名证书（Hikvision 设备出厂即附带自签名证书），请关闭此选项。此选项仅在 ",(0,n.jsx)(s.strong,{children:"Use SSL"})," 开启时生效。默认开启。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"添加设备后，您无法更改这些设置。要使用不同的设置，请移除该集成并重新添加。"}),`
`,(0,n.jsxs)(s.h2,{id:"摄像头",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,n.jsx)(s.p,{children:"该集成会为 Hikvision 设备上的每个视频通道创建摄像头实体。这些摄像头实体支持："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"RTSP 流媒体：使用 RTSP 协议进行实时视频流传输"}),`
`,(0,n.jsx)(s.li,{children:"HTTP 快照：通过摄像头的 HTTP API 捕获静态图像"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"nvr-视频通道发现",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nvr-视频通道发现",children:"#"}),"NVR 视频通道发现"]}),`
`,(0,n.jsx)(s.p,{children:"当连接到管理多台摄像头的 NVR（网络视频录像机）时，该集成会自动发现所有视频通道。系统会为每个通道创建一个单独的摄像头实体，让您可以单独查看和管理每台已连接的摄像头。"}),`
`,(0,n.jsx)(s.p,{children:'例如，如果您配置了一台名为"Home"的 NVR，连接了 4 台摄像头，则会创建以下摄像头实体：'}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"camera.home_channel_1"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"camera.home_channel_2"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"camera.home_channel_3"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"camera.home_channel_4"})})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.h3,{id:"事件通知方式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件通知方式",children:"#"}),"事件通知方式"]}),`
`,(0,n.jsx)(s.p,{children:'该集成通过摄像头的事件流检测事件。对于独立摄像头，配置为"通知监控中心"的事件会被自动检测。'}),`
`,(0,n.jsx)(s.p,{children:'对于 NVR 设备，除了标准的"center"和"HTTP"通知方式外，该集成还支持通过其他通知方式进行扩展事件检测。支持以下通知触发器：'}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Center：通知监控中心（标准方式）"}),`
`,(0,n.jsx)(s.li,{children:"HTTP：HTTP 通知"}),`
`,(0,n.jsx)(s.li,{children:"Record：录像触发"}),`
`,(0,n.jsx)(s.li,{children:"Email：电子邮件通知触发"}),`
`,(0,n.jsx)(s.li,{children:"Beep：蜂鸣声通知"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"这种扩展支持可以检测 NVR 上可能配置了非标准通知方式的事件，某些设备默认使用这些方式。"}),`
`,(0,n.jsxs)(s.h3,{id:"支持的事件类型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的事件类型",children:"#"}),"支持的事件类型"]}),`
`,(0,n.jsx)(s.p,{children:"支持的事件类型有："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"移动侦测（Motion）"}),`
`,(0,n.jsx)(s.li,{children:"越线侦测（Line Crossing）"}),`
`,(0,n.jsx)(s.li,{children:"区域入侵侦测（Field Detection）"}),`
`,(0,n.jsx)(s.li,{children:"防破坏侦测（Tamper Detection）"}),`
`,(0,n.jsx)(s.li,{children:"遮挡报警（Shelter Alarm）"}),`
`,(0,n.jsx)(s.li,{children:"磁盘已满（Disk Full）"}),`
`,(0,n.jsx)(s.li,{children:"磁盘错误（Disk Error）"}),`
`,(0,n.jsx)(s.li,{children:"网络接口断开（Net Interface Broken）"}),`
`,(0,n.jsx)(s.li,{children:"IP 冲突（IP Conflict）"}),`
`,(0,n.jsx)(s.li,{children:"非法访问（Illegal Access）"}),`
`,(0,n.jsx)(s.li,{children:"视频不匹配（Video Mismatch）"}),`
`,(0,n.jsx)(s.li,{children:"视频异常（Bad Video）"}),`
`,(0,n.jsx)(s.li,{children:"PIR 报警（PIR Alarm）"}),`
`,(0,n.jsx)(s.li,{children:"人脸侦测（Face Detection）"}),`
`,(0,n.jsx)(s.li,{children:"场景变更侦测（Scene Change Detection）"}),`
`,(0,n.jsx)(s.li,{children:"I/O"}),`
`,(0,n.jsx)(s.li,{children:"遗留物品（Unattended Baggage）"}),`
`,(0,n.jsx)(s.li,{children:"拿走物品（Attended Baggage）"}),`
`,(0,n.jsx)(s.li,{children:"录像失败（Recording Failure）"}),`
`,(0,n.jsx)(s.li,{children:"离开区域（Exiting Region）"}),`
`,(0,n.jsx)(s.li,{children:"进入区域（Entering Region）"}),`
`,(0,n.jsxs)(s.li,{children:["测温（Thermometry，热成像摄像头，作为",(0,n.jsx)(s.strong,{children:"温度报警"}),"热传感器）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"可用性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用性",children:"#"}),"可用性"]}),`
`,(0,n.jsx)(s.p,{children:'二进制传感器会跟随与设备事件流的连接状态。当事件流中断时（例如设备断电或在您的网络中不可达），传感器将显示为不可用，而不是保持其最后的状态。一旦连接恢复，它们将重新报告"关"或"开"。'}),`
`,(0,n.jsxs)(s.h2,{id:"事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsx)(s.p,{children:"某些 Hikvision 设备会对触发智能事件的对象进行分类，从而让您能够区分人和驶过的车辆。该集成会为每个通道上的每类此类事件创建一个事件（event）实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"移动侦测"}),`
`,(0,n.jsx)(s.li,{children:"越线侦测"}),`
`,(0,n.jsx)(s.li,{children:"区域入侵侦测"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"每个事件实体在触发时会报告以下事件类型之一："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"human"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"pet"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"vehicle"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"triggered"}),"，当设备未说明事件原因时"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["您的设备是否对事件进行分类，以及使用其中哪些值，取决于型号和固件。不进行分类的设备每次都会报告 ",(0,n.jsx)(s.code,{children:"triggered"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"当您希望自动化只对特定类型的触发器做出反应时，请使用这些实体，例如只为跨越警戒线的人发送通知，而不为车辆发送通知。当您想知道某个事件当前是否处于活动状态时，请改用二进制传感器。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhikvision.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"nvr-视频通道发现",text:"NVR 视频通道发现",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"事件通知方式",text:"事件通知方式",depth:3},{id:"支持的事件类型",text:"支持的事件类型",depth:3},{id:"可用性",text:"可用性",depth:3},{id:"事件",text:"事件",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Hikvision",headingTitle:"Hikvision",frontmatter:{title:"Hikvision",ha_release:.35,ha_domain:"hikvision",ha_integration_type:"device",ha_category:["Cameras"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@mezz64","@ptarjan"],ha_platforms:["binary_sensor","camera","event"],description:"在 Home Assistant 中设置 Hikvision 摄像头和 NVR 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Hikvision 摄像头和 NVR 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);