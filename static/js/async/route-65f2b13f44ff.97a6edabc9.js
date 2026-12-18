"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2s"],{Kz(e,r,s){s.N(r);var n=s.r("X1"),i=s.r("l"),c=s.r("A");function a(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"traccar-server",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#traccar-server",children:"#"}),"Traccar Server"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar 使用 GPS 进行追踪，支持超过 1500 种不同类型的设备。您可以使用 Traccar Server 集成与您自己的 ",(0,n.jsx)(r.a,{href:"https://www.traccar.org/server/",rel:"noopener noreferrer",target:"_blank",children:"Traccar Server"})," 通信，该服务器也可以作为 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=a0d7b954_traccar",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 附加组件"}),"使用。"]}),`
`,(0,n.jsx)(c.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(r.p,{children:[`
正在寻找如何在 Home Assistant 中通过 webhook 设置 Traccar Client 的文档？请参阅 `,(0,n.jsx)(r.a,{href:"/home-assistant/integrations/traccar/index.html",children:"Traccar Client"})," 集成文档。"]})}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Traccar Server integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=traccar_server",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=traccar_server",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Traccar Server"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"事件",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成的选项允许您定义想要监听的事件列表。这些事件将作为",(0,n.jsx)(r.a,{href:"/home-assistant/docs/configuration/events/index.html",children:"事件"}),"发送到 Home Assistant。"]}),`
`,(0,n.jsxs)(r.p,{children:["所有事件都会以 ",(0,n.jsx)(r.code,{children:"traccar_"}),` 为前缀，后跟事件名称的 snake_case 形式。
例如：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"deviceMoving"})," 在 Home Assistant 中将作为 ",(0,n.jsx)(r.code,{children:"traccar_device_moving"})," 触发。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"geofenceExit"})," 在 Home Assistant 中将作为 ",(0,n.jsx)(r.code,{children:"traccar_geofence_exit"})," 触发。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"alarm"})," 在 Home Assistant 中将作为 ",(0,n.jsx)(r.code,{children:"traccar_alarm"})," 触发。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"所有事件还将包含以下数据："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Device ID"})}),"：（",(0,n.jsx)(r.code,{children:"device_traccar_id"}),"）这是事件所关联的设备 ID。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Device name"})}),"：（",(0,n.jsx)(r.code,{children:"device_name"}),"）这是事件所关联的设备名称。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Type"})}),"：（",(0,n.jsx)(r.code,{children:"type"}),"）这是事件的类型。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Server time"})}),"：（",(0,n.jsx)(r.code,{children:"serverTime"}),"）这是 Traccar Server 接收到事件的时间。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Attributes"})}),"：（",(0,n.jsx)(r.code,{children:"attributes"}),"）这是与事件相关的属性字典。"]}),`
`]}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"Example"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(r.code,{children:[(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_traccar_id"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" 24"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "device_name"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "My Device"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "type"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "alarm"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "serverTime"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1970-01-01T00:00:00.000Z"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "attributes"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "custom_attribute"'}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "value"'})]}),`
`,(0,n.jsxs)(r.span,{className:"line",children:[(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,n.jsx)(r.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(r.span,{className:"line",children:(0,n.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"设备",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备",children:"#"}),"设备"]}),`
`,(0,n.jsx)(r.p,{children:"Traccar Server 集成会为 Traccar Server 中注册的每个至少有过一次位置更新的设备创建设备。"}),`
`,(0,n.jsxs)(r.p,{children:["这些设备在 Home Assistant 中的表示将关联",(0,n.jsx)(r.a,{href:"#entities",children:"实体（entity）"}),"，您可以在",(0,n.jsx)(r.a,{href:"/home-assistant/docs/automation.html",children:"自动化"}),"、",(0,n.jsx)(r.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"中使用它们，并在您的",(0,n.jsx)(r.a,{href:"/home-assistant/dashboards.html",children:"仪表盘"}),"上显示。"]}),`
`,(0,n.jsxs)(r.h2,{id:"实体",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsx)(r.p,{children:"Traccar Server 集成将创建以下域的实体："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"/home-assistant/integrations/binary_sensor.html",children:"Binary Sensor"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"/home-assistant/integrations/device_tracker.html",children:"Device Tracker"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"/home-assistant/integrations/sensor.html",children:"Sensor"})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"有关每个实体的更多详细信息，请参阅以下章节。"}),`
`,(0,n.jsxs)(r.h3,{id:"binary-sensor---motion",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#binary-sensor---motion",children:"#"}),"Binary Sensor - Motion"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/binary_sensor.html",children:"binary_sensor"})," 实体，以显示 Traccar Server 报告的运动状态。"]}),`
`,(0,n.jsxs)(r.p,{children:["此实体",(0,n.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Name"})}),"：传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟“Motion”。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Motion”。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Entity ID"})}),"：这将是名称的 slug 化版本。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Unique ID"})}),"：这将是设备在 Traccar Server 中的唯一 ID，后跟 ",(0,n.jsx)(r.code,{children:"position_attributes_motion"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"State"})}),"：如果 Traccar Server 报告设备正在移动，则此状态为 ",(0,n.jsx)(r.code,{children:"Moving"}),"，否则为 ",(0,n.jsx)(r.code,{children:"Stopped"}),"。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"此实体没有任何属性。"}),`
`,(0,n.jsxs)(r.h3,{id:"binary-sensor---status",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#binary-sensor---status",children:"#"}),"Binary Sensor - Status"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/binary_sensor.html",children:"binary_sensor"})," 实体，以显示 Traccar Server 报告的状态。"]}),`
`,(0,n.jsx)(r.p,{children:"此实体默认禁用。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Name"})}),"：传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟“Status”。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Status”。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Entity ID"})}),"：这将是名称的 slug 化版本。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Unique ID"})}),"：这将是设备在 Traccar Server 中的唯一 ID，后跟 ",(0,n.jsx)(r.code,{children:"device_status"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"State"})}),"：如果 Traccar Server 报告设备在线，则此状态为 ",(0,n.jsx)(r.code,{children:"Online"}),"；如果报告设备离线，则为 ",(0,n.jsx)(r.code,{children:"Offline"}),"；如果不确定，则为 ",(0,n.jsx)(r.code,{children:"Unknown"}),"。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"此实体没有任何属性。"}),`
`,(0,n.jsxs)(r.h3,{id:"device-tracker",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#device-tracker",children:"#"}),"Device Tracker"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/device_tracker.html",children:"device tracker"})," 实体。"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Name"})}),"：设备追踪器的名称将设置为您在 Traccar Server 中为其命名的名称。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Entity ID"})}),"：这将是设备追踪器名称的 slug 化版本。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Unique ID"})}),"：这将是设备追踪器在 Traccar Server 中的唯一 ID。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"State"})}),"：作为设备追踪器，其状态将为 ",(0,n.jsx)(r.code,{children:"home"})," 或 ",(0,n.jsx)(r.code,{children:"not_home"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"Attributes"}),`
`,(0,n.jsx)(r.p,{children:"除了您可以在 Traccar Server 集成选项中定义的自定义属性之外，设备追踪器实体还将具有以下属性："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Category"})}),"：设备在 Traccar 中的类别（如果已定义）。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Traccar ID"})}),"：设备在 Traccar 中的 ID。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Tracker"})}),"：只是一个值为 ",(0,n.jsx)(r.code,{children:"traccar_server"})," 的字符串。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:"sensor---address",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor---address",children:"#"}),"Sensor - Address"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/sensor.html",children:"sensor"})," 实体，以显示 Traccar Server 报告的地址。"]}),`
`,(0,n.jsx)(r.p,{children:"此实体默认禁用。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Name"})}),"：传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Address。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Address”。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Entity ID"})}),"：这将是名称的 slug 化版本。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Unique ID"})}),"：这将是设备在 Traccar Server 中的唯一 ID，后跟 ",(0,n.jsx)(r.code,{children:"position_address"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"State"})}),"：这将是 Traccar Server 报告的地址，如果未配置地理检测，则此状态为 unknown`。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"此实体没有任何属性。"}),`
`,(0,n.jsxs)(r.h3,{id:"sensor---altitude",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor---altitude",children:"#"}),"Sensor - Altitude"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/sensor.html",children:"sensor"})," 实体，以显示 Traccar Server 报告的海拔高度。"]}),`
`,(0,n.jsx)(r.p,{children:"此实体默认禁用。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Name"})}),"：传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Altitude。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Altitude”。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Entity ID"})}),"：这将是名称的 slug 化版本。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Unique ID"})}),"：这将是设备在 Traccar Server 中的唯一 ID，后跟 ",(0,n.jsx)(r.code,{children:"position_altitude"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"State"})}),"：这将是以米为单位的海拔高度。如果需要，您可以在实体选项中选择其他单位。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"此实体没有任何属性。"}),`
`,(0,n.jsxs)(r.h3,{id:"sensor---battery",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor---battery",children:"#"}),"Sensor - Battery"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/sensor.html",children:"sensor"})," 实体，以显示 Traccar Server 报告的剩余电池电量百分比。"]}),`
`,(0,n.jsx)(r.p,{children:"此实体默认禁用。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Name"})}),"：传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Battery。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Battery”。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Entity ID"})}),"：这将是名称的 slug 化版本。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Unique ID"})}),"：这将是设备在 Traccar Server 中的唯一 ID，后跟 ",(0,n.jsx)(r.code,{children:"position_attributes.batteryLevel"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"State"})}),"：这将是被追踪设备报告的电池电量百分比（电量），如果设备没有电池，则此状态为 unknown。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"此实体没有任何属性。"}),`
`,(0,n.jsxs)(r.h3,{id:"sensor---geofence",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor---geofence",children:"#"}),"Sensor - Geofence"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/sensor.html",children:"sensor"})," 实体，以显示 Traccar Server 报告的地理围栏。"]}),`
`,(0,n.jsx)(r.p,{children:"此实体默认禁用。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Name"})}),"：传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Geofence。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Geofence”。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Entity ID"})}),"：这将是名称的 slug 化版本。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Unique ID"})}),"：这将是设备在 Traccar Server 中的唯一 ID，后跟 ",(0,n.jsx)(r.code,{children:"geofence_geofence"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"State"})}),"：这将是设备所在的地理围栏，如果您有重叠的地理围栏，它将显示 Traccar Server 报告的第一个地理围栏。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"此实体没有任何属性。"}),`
`,(0,n.jsxs)(r.h3,{id:"sensor---speed",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor---speed",children:"#"}),"Sensor - Speed"]}),`
`,(0,n.jsxs)(r.p,{children:["Traccar Server 集成会为 Traccar Server 中注册的每个设备创建一个 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/sensor.html",children:"sensor"})," 实体，以显示 Traccar Server 报告的速度。"]}),`
`,(0,n.jsx)(r.p,{children:"此实体默认禁用。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Name"})}),"：传感器的名称将设置为您在 Traccar Server 中为其命名的名称，后跟 Speed。如果您的设备名为“Millennium Falcon”，则此实体将命名为“Millennium Falcon Speed”。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Entity ID"})}),"：这将是名称的 slug 化版本。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"Unique ID"})}),"：这将是设备在 Traccar Server 中的唯一 ID，后跟 ",(0,n.jsx)(r.code,{children:"position_speed"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"State"})}),"：这将是设备的速度，单位为节。如果需要，您可以在实体选项中选择其他单位。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"此实体没有任何属性。"}),`
`,(0,n.jsxs)(r.h2,{id:"示例",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(r.p,{children:"您已经设置了集成，并且它已导入您的所有设备。接下来该做什么？以下是一些示例，展示了您可以使用 Traccar Server 集成提供的数据做些什么。"}),`
`,(0,n.jsxs)(r.h3,{id:"自动化",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,n.jsx)(r.p,{children:"在本节中，您将找到一些示例自动化，帮助您开始使用 Traccar Server 集成。"}),`
`,(0,n.jsxs)(r.h4,{id:"当设备进入地理围栏时执行某些操作",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当设备进入地理围栏时执行某些操作",children:"#"}),"当设备进入地理围栏时执行某些操作"]}),`
`,(0,n.jsx)(r.p,{children:"此自动化允许您在设备“Millennium Falcon”进入定义的地理围栏时执行某些操作。"}),`
`,(0,n.jsxs)(r.h4,{id:"当设备超速时执行某些操作",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当设备超速时执行某些操作",children:"#"}),"当设备超速时执行某些操作"]}),`
`,(0,n.jsx)(r.p,{children:"此自动化允许您在设备“Millennium Falcon”超过定义的速度时执行某些操作。"})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftraccar_server.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"事件",text:"事件",depth:2},{id:"设备",text:"设备",depth:2},{id:"实体",text:"实体",depth:2},{id:"binary-sensor---motion",text:"Binary Sensor - Motion",depth:3},{id:"binary-sensor---status",text:"Binary Sensor - Status",depth:3},{id:"device-tracker",text:"Device Tracker",depth:3},{id:"sensor---address",text:"Sensor - Address",depth:3},{id:"sensor---altitude",text:"Sensor - Altitude",depth:3},{id:"sensor---battery",text:"Sensor - Battery",depth:3},{id:"sensor---geofence",text:"Sensor - Geofence",depth:3},{id:"sensor---speed",text:"Sensor - Speed",depth:3},{id:"示例",text:"示例",depth:2},{id:"自动化",text:"自动化",depth:3},{id:"当设备进入地理围栏时执行某些操作",text:"当设备进入地理围栏时执行某些操作",depth:4},{id:"当设备超速时执行某些操作",text:"当设备超速时执行某些操作",depth:4}],title:"Traccar Server",headingTitle:"Traccar Server",frontmatter:{title:"Traccar Server",ha_release:2024.2,ha_domain:"traccar_server",ha_category:["Trackers"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_platforms:["binary_sensor","device_tracker","diagnostics","sensor"],description:"Traccar Server 集成的文档。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Traccar Server 集成的文档。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:d})}}]);