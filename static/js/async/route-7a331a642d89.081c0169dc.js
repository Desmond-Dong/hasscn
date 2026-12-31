"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["w4"],{Rt0(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://www.netatmo.com/",rel:"noopener noreferrer",target:"_blank",children:"Netatmo"})," 是 Legrand 集团旗下的智能家居品牌，生产家用互联设备，包括气象站、室内外摄像头、可视门铃、智能恒温器和暖气阀、空气质量监测仪，以及 Legrand 和 BTicino 的电气产品，如开关、调光器和电源插头。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Netatmo"})," 集成 将这些设备连接到 Home Assistant，让您可以将 Netatmo 产品与智能家居的其他部分一起监控和控制。它与 Netatmo 的云服务通信，因此需要有效的互联网连接和 Netatmo 账户。"]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#button",children:"按钮"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#camera",children:"摄像头"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#climate",children:"温控"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#cover",children:"卷帘"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#fan",children:"风扇"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#light",children:"灯"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#switch",children:"开关"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#webhook-events",children:"Webhook 事件"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"在设置该集成之前，请确保您具备以下条件："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["一个 Netatmo 账户。如果您还没有，请在 Netatmo 应用或 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 网站"}),"上创建一个，并先在其中添加您的设备。"]}),`
`,(0,n.jsx)(s.li,{children:"至少一台已在 Netatmo 应用中设置并正常工作的 Netatmo 设备。"}),`
`,(0,n.jsx)(s.li,{children:"有效的互联网连接。该集成与 Netatmo 的云服务通信，因此您的设备需要能够通过您的 Netatmo 账户访问。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要通过 ",(0,n.jsx)(s.a,{href:"#webhook-events",children:"webhook 事件"}),"接收即时更新，您的 Home Assistant 实例需要能够从互联网访问。这是可选的，但为了获得最佳响应速度，建议进行此设置。有关设置要求和限制，请参阅 ",(0,n.jsx)(s.a,{href:"#webhook-events",children:"Webhook 事件"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Netatmo hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=netatmo",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=netatmo",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Netatmo"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"集成的额外配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成的额外配置",children:"#"}),"集成的额外配置"]}),`
`,(0,n.jsx)(s.p,{children:"Netatmo 公共气象站的配置可从前端进行。进入 Netatmo 集成并按下“CONFIGURE”，然后为新区域设置“Area name”。"}),`
`,(0,n.jsx)(s.p,{children:"在对话框中，可以创建、编辑和删除公共天气传感器。每个区域必须设置一个唯一的名称，以及要覆盖的区域，以及是否显示平均值、最大值或最小值。"}),`
`,(0,n.jsx)(s.p,{children:"要编辑现有区域，请输入其名称并按照对话框操作。"}),`
`,(0,n.jsxs)(s.p,{children:["默认情况下，开合实体（entity）的 ",(0,n.jsx)(s.em,{children:"device class"}),"（例如 ",(0,n.jsx)(s.code,{children:"door"}),"、",(0,n.jsx)(s.code,{children:"window"}),"）会显示为与 Netatmo 配置最匹配的选项。当 Home Assistant 中没有匹配的设备类别时，您可以手动更改其图标（例如为 ",(0,n.jsx)(s.code,{children:"furniture"})," 使用 ",(0,n.jsx)(s.code,{children:"mdi:cupboard"}),"），以更好地匹配实际设备。"]}),`
`,(0,n.jsxs)(s.h2,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["二进制传感器平台显示 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-weather-station",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能家居气象站"}),`的连接实体。
它还将 `,(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-door-and-window-sensors",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能门窗传感器"}),"暴露为 ",(0,n.jsx)(s.em,{children:"开合"}),"（opening）二进制传感器（打开/关闭），并提供额外的连接实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"netatmo"}),` 按钮平台支持将兼容的卷帘移动到首选位置。
并非所有卷帘都支持此功能，我们无法自动判断该能力，因此这些实体`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认被禁用"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"摄像头",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"netatmo"})," 摄像头平台使用 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-indoor-camera",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能室内摄像头"}),"、",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-outdoor-camera",rel:"noopener noreferrer",target:"_blank",children:"室外摄像头"}),"和 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-video-doorbell",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能可视门铃"}),"提供的信息。该集成允许您查看摄像头创建的当前实时画面（例外：可视门铃）。"]}),`
`,(0,n.jsxs)(s.p,{children:["门铃目前不支持 Home Assistant Link 模式（在集成中配置）。请使用 ",(0,n.jsx)(s.a,{href:"#development--testing-with-your-own-client-id",children:"Netatmo 开发者账户"}),"。请注意：如果您已经创建了 Netatmo 集成，则必须按照上一个链接中的说明将其删除，并使用 Netatmo 开发者账户重新配置。之后您将看到一个带有摄像头传感器的智能门铃设备。"]}),`
`,(0,n.jsxs)(s.h2,{id:"温控",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温控",children:"#"}),"温控"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"netatmo"})," 温控器平台使用 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/product/energy/thermostat",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能恒温器"}),"、",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-modulating-thermostat",rel:"noopener noreferrer",target:"_blank",children:"智能调节恒温器"}),"和 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/additional-smart-radiator-valve",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能暖气阀"}),"提供的信息。该集成允许您查看当前温度并控制设定点。"]}),`
`,(0,n.jsxs)(s.h2,{id:"卷帘",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卷帘",children:"#"}),"卷帘"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"netatmo"})," 卷帘平台支持 Bubendorff 卷帘。"]}),`
`,(0,n.jsxs)(s.h2,{id:"风扇",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"netatmo"})," 风扇平台支持 Legrand 集中通风控制。"]}),`
`,(0,n.jsxs)(s.h2,{id:"灯",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"netatmo"})," 灯平台使用 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-outdoor-camera",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能室外摄像头"}),`提供的信息，并且需要有效的 webhook。该集成允许您打开/关闭泛光灯。
它还支持 Legrand/BTicino 调光器。`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"netatmo"})," 传感器平台使用 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-weather-station",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能家居气象站"}),`、
`,(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-indoor-air-quality-monitor",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能室内空气质量监测仪"}),"设备或 ",(0,n.jsx)(s.a,{href:"https://weathermap.netatmo.com/",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 公共气象站"}),"提供的信息。"]}),`
`,(0,n.jsxs)(s.h2,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"netatmo"})," 开关平台支持 Legrand/BTicino 开关和电源插头。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"webhook-事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webhook-事件",children:"#"}),"Webhook 事件"]}),`
`,(0,n.jsxs)(s.p,{children:["Netatmo 后端通过 webhook 向 Home Assistant 发送即时事件，从而提升大多数设备的响应速度，但 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-weather-station",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能家居气象站"}),`、
`,(0,n.jsx)(s.a,{href:"https://www.netatmo.com/smart-indoor-air-quality-monitor",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 智能室内空气质量监测仪"}),"或 ",(0,n.jsx)(s.a,{href:"https://weathermap.netatmo.com/",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 公共气象站"}),"除外。"]}),`
`,(0,n.jsx)(t.P,{type:"warning",title:"Warning",children:(0,n.jsxs)(s.p,{children:[`
Netatmo webhook 事件在 Home Assistant Link 下存在已知问题。
因此建议使用`,(0,n.jsx)(s.a,{href:"#development--testing-with-your-own-client-id",children:"独立的开发者账户"}),"。"]})}),`
`,(0,n.jsxs)(s.p,{children:["为了能够接收来自 ",(0,n.jsx)(s.a,{href:"https://www.netatmo.com/",rel:"noopener noreferrer",target:"_blank",children:"Netatmo"})," 的事件，您的 Home Assistant 实例需要能够通过端口 ",(0,n.jsx)(s.code,{children:"443"})," 从网络访问。为此，您可以使用您的 Nabu Casa 账户，或例如 Duck DNS（",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/addons/duckdns/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 说明"}),"）。您还需要在 Home Assistant ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_urls",children:"配置"}),"中设置外部 URL。"]}),`
`,(0,n.jsxs)(s.p,{children:["来自 Netatmo 的事件将作为事件在 Home Assistant 中可用，并以 ",(0,n.jsx)(s.code,{children:"netatmo_event"})," 触发，同时附带其数据。您可以使用这些事件来触发自动化。"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以在 ",(0,n.jsx)(s.a,{href:"https://dev.netatmo.com/apidocumentation/security#events",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 官方 API 文档"}),"中找到可用的事件类型。"]}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example automation for webhooks based Netatmo events"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Netatmo event example"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Count all events pushed by the Netatmo API"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" netatmo_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" counter.increment"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" counter.event_counter"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example automation for Netatmo Welcome"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion at home"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion detected at home"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" netatmo_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" movement"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" persistent_notification.create"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          {{ trigger.event.data["data"]["message"] }}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          at {{ trigger.event.data["data"]["home_name"] }}'})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Netatmo event"'})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example automation for Netatmo Presence"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion at home"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion detected at home"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" netatmo_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" human"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # other possible types: animal, vehicle"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" persistent_notification.create"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          {{ trigger.event.data["data"]["message"] }}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          at {{ trigger.event.data["data"]["home_name"] }}'})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Netatmo event"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example automation"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Door or window open or movement"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notifies which door or window is open or was moved"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" netatmo_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tag_open"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" netatmo_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tag_big_move"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" netatmo_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tag_small_move"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" persistent_notification.create"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          {{ trigger.event.data["data"]["message"] }}'})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Netatmo event"'})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"设备触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备触发器",children:"#"}),"设备触发器"]}),`
`,(0,n.jsxs)(s.p,{children:["除了原始的 ",(0,n.jsx)(s.a,{href:"#webhook-events",children:"webhook 事件"}),`之外，Netatmo 集成还提供可在自动化编辑器中选择的设备触发器。
前往 `,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建或打开一个自动化，然后选择 ",(0,n.jsx)(s.strong,{children:"Add trigger"})," > ",(0,n.jsx)(s.strong,{children:"Device"}),`。
这些触发器封装了受支持设备的底层 `,(0,n.jsx)(s.code,{children:"netatmo_event"})," 类型。"]}),`
`,(0,n.jsx)(s.p,{children:"以下设备触发器可用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Smart Indoor Camera"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"检测到移动"}),`
`,(0,n.jsx)(s.li,{children:"检测到人"}),`
`,(0,n.jsx)(s.li,{children:"检测到有人离开"}),`
`,(0,n.jsx)(s.li,{children:"检测到警报"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Smart Outdoor Camera"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"检测到室外事件"}),`
`,(0,n.jsx)(s.li,{children:"检测到人"}),`
`,(0,n.jsx)(s.li,{children:"检测到动物"}),`
`,(0,n.jsx)(s.li,{children:"检测到车辆"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Smart Thermostat"})," 和 ",(0,n.jsx)(s.strong,{children:"Smart Valve"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"手动设置了目标温度"}),`
`,(0,n.jsx)(s.li,{children:"已恢复其日程"}),`
`,(0,n.jsx)(s.li,{children:"切换到“{subtype}”（subtype：Schedule、Frost guard 或 Away）"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"使用您自己的客户端-id-进行开发测试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用您自己的客户端-id-进行开发测试",children:"#"}),"使用您自己的客户端 ID 进行开发/测试"]}),`
`,(0,n.jsxs)(s.p,{children:["要使用您自己的开发凭据启用 Netatmo 集成，您必须在 ",(0,n.jsx)(s.a,{href:"https://dev.netatmo.com/",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 开发者页面"}),"上声明一个新应用。"]}),`
`,(0,n.jsx)(s.p,{children:"使用您常规 Netatmo 账户的用户名和密码登录。"}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
在您的 Netatmo 应用配置中，不要输入“redirect URI”或“webhook URI”。“webhook URI”会由该集成根据 Home Assistant `,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#editing-the-general-settings-in-yaml",children:"配置"}),"中设置的外部 URL 自动注册。"]})}),`
`,(0,n.jsxs)(s.p,{children:["有关如何配置 ",(0,n.jsx)(s.em,{children:"Client ID"})," 和 ",(0,n.jsx)(s.em,{children:"Client Secret"})," 的说明，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials.html",children:"应用凭据"}),"，然后通过集成页面启用 Netatmo。"]}),`
`,(0,n.jsxs)(s.p,{children:["菜单：",(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"Devices & services"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["点击 ",(0,n.jsx)(s.code,{children:"+"})," 号添加集成，然后点击 ",(0,n.jsx)(s.strong,{children:"Netatmo"}),`。
完成配置流程后，Netatmo 集成即可使用。`]}),`
`,(0,n.jsx)(s.p,{children:"在此过程中，您需要选择新的应用凭据名称。"}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"接收事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接收事件",children:"#"}),"接收事件"]}),`
`,(0,n.jsxs)(s.p,{children:["要确认您的 Home Assistant 实例正在通过 webhook 接收事件，您可以在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open Settings > Tools > Events in your Home Assistant instance."})})," 中监听 ",(0,n.jsx)(s.code,{children:"netatmo_event"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"灯-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯-1",children:"#"}),"灯"]}),`
`,(0,n.jsxs)(s.p,{children:["如果灯显示为不可用，则 webhook 很可能已被 Netatmo 封禁。要解决此问题，请前往 ",(0,n.jsx)(s.a,{href:"https://dev.netatmo.com/",rel:"noopener noreferrer",target:"_blank",children:"Netatmo 开发者页面"}),"解封您的 webhook，然后重新加载该集成。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"该集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnetatmo.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"集成的额外配置",text:"集成的额外配置",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"温控",text:"温控",depth:2},{id:"卷帘",text:"卷帘",depth:2},{id:"风扇",text:"风扇",depth:2},{id:"灯",text:"灯",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"webhook-事件",text:"Webhook 事件",depth:2},{id:"设备触发器",text:"设备触发器",depth:2},{id:"使用您自己的客户端-id-进行开发测试",text:"使用您自己的客户端 ID 进行开发/测试",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"接收事件",text:"接收事件",depth:3},{id:"灯-1",text:"灯",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Netatmo",headingTitle:"",frontmatter:{title:"Netatmo",ha_release:.2,ha_domain:"netatmo",ha_integration_type:"hub",ha_category:["Thermostats & heating","Cameras","Weather & alerts"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@cgtobi"],ha_platforms:["binary_sensor","button","camera","climate","cover","diagnostics","fan","light","select","sensor","switch"],description:"将 Netatmo 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Netatmo 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);