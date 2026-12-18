"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hk"],{xEM(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Belkin WeMo"})," 集成 是用于将各种 ",(0,n.jsx)(s.a,{href:"https://www.belkin.com/products/wemo-smart-home/",rel:"noopener noreferrer",target:"_blank",children:"Belkin WeMo"})," 设备与 Home Assistant 集成的主要 集成。"]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"二进制传感器（Belkin WeMo 运动传感器）"}),`
`,(0,n.jsx)(s.li,{children:"风扇（Belkin WeMo (Holmes) 智能加湿器）"}),`
`,(0,n.jsx)(s.li,{children:"灯（Belkin WeMo LED 灯和智能调光开关）"}),`
`,(0,n.jsxs)(s.li,{children:["开关（",(0,n.jsx)(s.a,{href:"https://www.belkin.com/products/wemo-smart-home/",rel:"noopener noreferrer",target:"_blank",children:"Belkin WeMo 开关"}),"，并支持支持 WeMo 的 ",(0,n.jsx)(s.a,{href:"https://www.mrcoffee.com/",rel:"noopener noreferrer",target:"_blank",children:"Mr. Coffee"})," 智能咖啡机。）"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"discovery"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 将此值设置为 false 将阻止 WeMo 平台和 discovery 平台自动发现 WeMo 设备（静态设备仍会被发现）"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  static"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 供 WeMo 使用的一个或多个静态 IP 地址"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["如果省略可选的 ",(0,n.jsx)(s.code,{children:"discovery"})," 配置项或将其设置为 true，或者启用了 ",(0,n.jsx)(s.code,{children:"discovery"})," 集成，则支持的设备将被自动发现。如果 ",(0,n.jsx)(s.code,{children:"discovery"})," 配置项设置为 false，则 ",(0,n.jsx)(s.code,{children:"wemo"})," 集成和 ",(0,n.jsx)(s.code,{children:"discovery"})," 集成的 WeMo 设备自动发现功能都将被禁用。在省略 ",(0,n.jsx)(s.code,{children:"discovery"})," 配置项或将其设置为 true 的情况下加载 ",(0,n.jsx)(s.code,{children:"wemo"})," 集成时，将扫描本地网络以查找 WeMo 设备，即使您没有使用 ",(0,n.jsx)(s.code,{children:"discovery"})," 集成。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry with automatic discovery enabled (by omitting the discovery configuration item)"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"wemo"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry with automatic discovery enabled (by explicitly setting the discovery configuration item)"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"wemo"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  discovery"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"另外，无法被发现的 WeMo 设备可以通过静态方式进行配置。如果您的 WeMo 设备位于 Home Assistant 所在子网之外的其他子网，或者设备位于可通过 VPN 访问的远程位置，则需要手动配置它们。静态配置的设备可以在启用或不启用自动发现的情况下使用。静态配置示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry with automatic discovery disabled, and 2 statically configured devices"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"wemo"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  discovery"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  static"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"192.168.1.23"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"192.168.52.172"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"请注意，如果您使用静态设备条目，可能需要设置路由器（或任何运行 DHCP 服务器的主机）以强制您的 WeMo 设备使用静态 IP 地址。请检查路由器配置中的 DHCP 部分以使用此功能。"}),`
`,(0,n.jsx)(s.p,{children:"如果设备似乎无法工作，而您在仪表盘上只看到“不可用”（unavailable）状态，请检查您的防火墙是否阻止了端口 8989 上的传入请求，因为这是 WeMo 设备发送其更新的端口。"}),`
`,(0,n.jsxs)(s.h3,{id:"设备选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备选项",children:"#"}),"设备选项"]}),`
`,(0,n.jsxs)(s.p,{children:["在 WeMo 集成 上选择 ",(0,n.jsx)(s.strong,{children:"Configure"}),"（配置）按钮，将会显示一些可为 WeMo 设备配置的附加选项。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/wemo/device_options.png",alt:"Device Options"})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Subscribe to device local push updates"}),"（订阅设备本地推送更新）：WeMo 设备同时支持 ",(0,n.jsx)(s.em,{children:"Local Push"}),"（本地推送）和 ",(0,n.jsx)(s.em,{children:"Local Polling"}),"（本地轮询）",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/blog/2016-02-12-classifying-the-internet-of-things/#classifiers",rel:"noopener noreferrer",target:"_blank",children:"IoT 类别"}),"。Home Assistant 默认会订阅来自 WeMo 设备的事件通知，并使用 Local Push IoT 类别。如果 Local Push 不起作用，Home Assistant 将回退使用 Local Polling。已知某些设备与 Local Push 配合不佳。WeMo 设备要求与 Home Assistant 处于同一子网，否则将无法使用 Local Push。对于已知无法与 Local Push 配合的设备，可以禁用 ",(0,n.jsx)(s.strong,{children:"Subscribe to local push updates"}),"（订阅本地推送更新）选项，以强制仅使用 Local Polling。"]}),`
`,(0,n.jsxs)(s.p,{children:["禁用 ",(0,n.jsx)(s.strong,{children:"Subscribe to device local push updates"})," 有一些缺点："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["当 ",(0,n.jsx)(s.strong,{children:"Subscribe to device local push updates"})," 被禁用时，WeMo 运动检测器在 Home Assistant 中将无法工作。WeMo Maker 设备上的传感器也是如此。没有推送订阅，Home Assistant 将无法感知运动事件。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["长按事件（即按下墙壁开关/调光器上的按钮时）在 ",(0,n.jsx)(s.strong,{children:"Subscribe to device local push updates"})," 被禁用时将无法工作。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"基于设备在本地被打开或关闭的自动化将至少延迟一个轮询间隔（见下文）。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Register for device long-press events"}),"（注册设备长按事件）：当设备上的按钮被按住超过 2 秒时，WeMo 墙壁开关和调光器会通知 Home Assistant。此功能在 Home Assistant 中默认启用（见",(0,n.jsx)(s.a,{href:"#long-press-events-and-triggers",children:"下文"}),"）。如果此功能给您的设备带来问题，可以通过取消选择 ",(0,n.jsx)(s.strong,{children:"Register for device long-press events"})," 选项来禁用它。"]}),`
`,(0,n.jsxs)(s.h2,{id:"模拟设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模拟设备",children:"#"}),"模拟设备"]}),`
`,(0,n.jsx)(s.p,{children:"各种模拟 WeMo 设备的软件通常使用替代端口。静态配置应包含端口值："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry with static device entries that include non-standard port numbers"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"wemo"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  static"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"192.168.1.23:52001"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"192.168.52.172:52002"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"风扇",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"wemo"})," 平台允许您在 Home Assistant 中控制您的 Belkin WeMo 加湿器。这包括对 Holmes 智能加湿器的支持。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果启用了 ",(0,n.jsx)(s.code,{children:"discovery"})," 集成，WeMo 设备将被自动发现。"]}),`
`,(0,n.jsxs)(s.h3,{id:"属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`
`,(0,n.jsx)(s.p,{children:"有几个属性可用于自动化和模板："}),`

































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"属性"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"current_humidity"})}),(0,n.jsx)(s.td,{children:"一个整数，表示由设备内置湿度传感器测得的房间当前相对湿度百分比。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"fan_mode"})}),(0,n.jsx)(s.td,{children:"一个字符串，表示 WeMo 加湿器报告的当前风扇速度设置。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"filter_expired"})}),(0,n.jsx)(s.td,{children:"一个布尔值，表示滤芯是否已过期并需要更换。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"filter_life"})}),(0,n.jsx)(s.td,{children:"滤芯已使用的寿命（以百分比表示）。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"target_humidity"})}),(0,n.jsx)(s.td,{children:"一个整数，表示所需的相对湿度百分比（受限于设备的湿度设置，即 45、50、55、60 和 100）。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"water level"})}),(0,n.jsx)(s.td,{children:"一个字符串，表示水位是 Good（良好）、Low（低）还是 Empty（空）。"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["您可以使用标准的风扇动作来控制加湿器，例如打开或关闭它以及设置其速度。当您设置风扇速度时，速度 ",(0,n.jsx)(s.code,{children:"low"})," 映射到 WeMo 加湿器的最低速度，",(0,n.jsx)(s.code,{children:"high"})," 映射到最高速度。WeMo 加湿器的低速和高速设置未被使用，这是由 Home Assistant 支持的风扇速度决定的。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"长按事件和触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#长按事件和触发器",children:"#"}),"长按事件和触发器"]}),`
`,(0,n.jsxs)(s.p,{children:["对于 WeMo 灯开关和调光器，按住设备上的按钮两秒钟将激活一个长按事件。长按可以通过使用 ",(0,n.jsx)(s.code,{children:"event"})," 触发器或 ",(0,n.jsx)(s.code,{children:"device"})," 触发器来触发自动化。对于 ",(0,n.jsx)(s.code,{children:"event"})," 触发器，",(0,n.jsx)(s.code,{children:"event_type"})," 将为 ",(0,n.jsx)(s.code,{children:"wemo_subscription_event"}),"。事件数据将包含一个设置为 ",(0,n.jsx)(s.code,{children:"LongPress"})," 值的 ",(0,n.jsx)(s.code,{children:"type"})," 参数，以及一个指示被触发的调光器或灯开关的 ",(0,n.jsx)(s.code,{children:"name"})," 参数。"]}),`
`,(0,n.jsx)(s.p,{children:"以下是一个自动化实现示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example automation"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" long_press_living_room"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Toggle amplifier power"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" wemo_subscription_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" LongPress"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Living Room"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.toggle"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.amplifier"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["也可以通过自动化编辑器使用 ",(0,n.jsx)(s.code,{children:"device"})," 自动化。在调光器或灯开关设备中查找 ",(0,n.jsx)(s.code,{children:"Wemo button was pressed for 2 seconds"})," 触发器。"]}),`
`,(0,n.jsx)(s.p,{children:"注意：由于 Home Assistant 接收长按事件的方式，通过 WeMo 应用修改任何规则可能导致长按事件停止工作，直到 Home Assistant 重启。Home Assistant 会修改本地设备的规则数据库以启用长按事件支持。此本地修改不会与云服务同步。来自云服务（通过应用）的任何规则更改很可能会覆盖 Home Assistant 所做的本地更改。"})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwemo.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"设备选项",text:"设备选项",depth:3},{id:"模拟设备",text:"模拟设备",depth:2},{id:"风扇",text:"风扇",depth:2},{id:"属性",text:"属性",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"长按事件和触发器",text:"长按事件和触发器",depth:2}],title:"Belkin WeMo",headingTitle:"",frontmatter:{title:"Belkin WeMo",ha_release:"pre 0.7",ha_domain:"wemo",ha_category:["Plugs & switches","Bulbs & lamps"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@esev"],ha_platforms:["binary_sensor","diagnostics","fan","light","sensor","switch"],description:"关于如何将 Belkin WeMo 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Belkin WeMo 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);