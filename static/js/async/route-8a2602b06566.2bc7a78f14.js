"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hv"],{n7K(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"watergate",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#watergate",children:"#"}),"Watergate"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Watergate"}),` 集成 集成（integration）将您的 Watergate 设备（目前为 Sonic Wi-Fi）与您的 Home Assistant 连接起来。
通过此集成，您可以：`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"控制您的阀门"}),`
`,(0,i.jsx)(s.li,{children:"监控实时遥测数据（水流、水压、水温）"}),`
`,(0,i.jsx)(s.li,{children:"监控用水量"}),`
`,(0,i.jsx)(s.li,{children:"当 Sonic 因检测到潜在漏水而关闭阀门时接收信息"}),`
`,(0,i.jsx)(s.li,{children:"开启或关闭自动漏水关闭功能"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您需要拥有一台 Sonic 设备。"}),`
`,(0,i.jsx)(s.li,{children:"必须在 Watergate 应用程序中启用本地 API 功能。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下设备已知受此集成支持："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Watergate Sonic Wi-Fi"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"不支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下设备不受此集成支持："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Watergate Sonic Pro"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsx)(s.p,{children:"Watergate 集成提供以下实体。"}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器binary-sensors",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器binary-sensors",children:"#"}),"二进制传感器（Binary sensors）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Water flowing"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：当前是否有水流经该设备。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：该状态在设备被轮询时更新（参见",(0,i.jsx)(s.a,{href:"#data-updates",children:"数据更新"}),"），因此可能比实际状态滞后最多 2 分钟。如需实时流量信息，请使用 ",(0,i.jsx)(s.strong,{children:"Water flow rate"})," 传感器。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"MQTT connected"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：设备是否已连接到其 MQTT 代理。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：这是一个诊断实体，",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Wi-Fi connected"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：设备是否已连接到 Wi-Fi。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：这是一个诊断实体，默认处于禁用状态。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"External power"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：设备是否由外部（市电）电源供电。当设备同时使用电池运行时，该状态保持开启。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：这是一个诊断实体。一旦设备报告其电源发生变化，该状态就会更新。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器sensors",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensors",children:"#"}),"传感器（Sensors）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Water meter volume"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：在 Sonic 设备的整个使用寿命期间，以正常流动方向流经该设备的水量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：可在能源仪表盘中使用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Water meter duration"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：在 Sonic 设备的整个使用寿命期间，水以正常流动方向流经该设备的时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Water meter negative volume"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：在 Sonic 设备的整个使用寿命期间，以反向流动方向流经该设备的水量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：在正常运行的安装中，反向流动并不常见，因此该值上升可能表明存在回流问题。需要支持报告方向性读数的 Sonic 固件版本。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Water meter negative duration"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：在 Sonic 设备的整个使用寿命期间，水以反向流动方向流经该设备的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：需要支持报告方向性读数的 Sonic 固件版本。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Water flow rate"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：当前流经设备的水流速率。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：可用于监控实时用水情况。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Water pressure"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：系统中的当前水压。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：可用于检测供水系统中的潜在问题。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Water temperature"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：当前的水温。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：可用于监控并确保水温安全。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Battery voltage"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：设备电池的电压。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：这是一个诊断实体。仅在设备装有电池时可用，对于仅由外部电源供电的设备不可用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"阀门valves",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#阀门valves",children:"#"}),"阀门（Valves）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Water valve state"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：水阀的当前状态（打开/关闭）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：当阀门状态发生变化时会自动更新。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关switches",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switches",children:"#"}),"开关（Switches）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auto shut-off"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：开启或关闭自动漏水关闭功能。启用后，如果 Sonic 检测到潜在漏水，会自动关闭阀门。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：这是一个配置开关。禁用后，Sonic 在检测到漏水时不再自动关闭阀门。漏水检测和监控不受影响。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字numbers",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字numbers",children:"#"}),"数字（Numbers）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Auto shut-off volume threshold"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：触发自动关闭的水量阈值（以升为单位）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：这是一个配置实体。在 ",(0,i.jsx)(s.strong,{children:"Auto shut-off"})," 开关关闭时不起作用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Auto shut-off duration threshold"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：触发自动关闭的持续水流时间阈值（以分钟为单位）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：这是一个配置实体。在 ",(0,i.jsx)(s.strong,{children:"Auto shut-off"})," 开关关闭时不起作用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"按钮buttons",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮buttons",children:"#"}),"按钮（Buttons）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Reboot"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：重启 Sonic 设备。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：这是一个配置实体。设备在重启期间无法访问，因此实体可能会短暂变为不可用状态，并在设备恢复在线后自行恢复。该按钮不会自动重试重启。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"事件events",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件events",children:"#"}),"事件（Events）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auto Shut-Off"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：当阀门因检测到漏水而自动关闭时触发的事件。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件类型"}),"：",(0,i.jsx)(s.code,{children:"volume_threshold"})," 或 ",(0,i.jsx)(s.code,{children:"duration_threshold"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件数据"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"volume"}),"：触发关闭的水量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"duration"}),"：触发关闭的漏水持续时间"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：历史事件不会在 Home Assistant 重启后保留。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:`Watergate 集成每 2 分钟从 Sonic 设备获取一次数据。
借助 webhook 选项，当有水流时，Sonic 会每秒将实时遥测数据直接发送到 Home Assistant。`}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(s.p,{children:"该集成不提供控制设备蜂鸣器或更改设备 Wi-Fi 配置的功能。"}),`
`,(0,i.jsxs)(s.p,{children:["Sonic 固件 2.11 及更早版本不会分别报告两个流动方向。在此类设备上，",(0,i.jsx)(s.strong,{children:"Water meter negative volume"})," 和 ",(0,i.jsx)(s.strong,{children:"Water meter negative duration"})," 实体保持不可用状态，而 ",(0,i.jsx)(s.strong,{children:"Water meter volume"})," 和 ",(0,i.jsx)(s.strong,{children:"Water meter duration"})," 报告的是正常方向与反向读数之间的差值，而非仅正常方向的读数。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Watergate device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=watergate",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=watergate",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Watergate"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"IP address"})}),"：您的 Sonic 设备的 IP 地址。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"重新配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的 Sonic 设备的 IP 地址发生变化，您无需移除并重新添加集成即可更新它："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Watergate"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在该条目旁边，选择 ",(0,i.jsx)(s.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入新的 IP 地址并选择 ",(0,i.jsx)(s.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["新地址必须属于最初设置的那台 Sonic 设备。如果它属于其他设备，重新配置将停止，并显示消息“此地址上的设备不是最初配置的设备。”要添加其他 Sonic 设备，请改为",(0,i.jsx)(s.a,{href:"#configuration",children:"设置新的集成条目"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"在能源仪表盘中监控用水量",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在能源仪表盘中监控用水量",children:"#"}),"在能源仪表盘中监控用水量"]}),`
`,(0,i.jsx)(s.p,{children:"水表体积实体可以添加到能源仪表盘中，让您能够监控用水量。"}),`
`,(0,i.jsxs)(s.h3,{id:"自动化创意",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化创意",children:"#"}),"自动化创意"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"当家中无人时关闭水源。"}),`
`,(0,i.jsx)(s.li,{children:"当有人到家时打开水源。"}),`
`,(0,i.jsx)(s.li,{children:"当水温过高时发送通知。"}),`
`,(0,i.jsx)(s.li,{children:"当水温过低时发送通知。"}),`
`,(0,i.jsx)(s.li,{children:"当水流持续时间过长时发送通知。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"能源仪表盘显示用水量出现一次性激增",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘显示用水量出现一次性激增",children:"#"}),"能源仪表盘显示用水量出现一次性激增"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状更新-home-assistant-或-sonic-固件后用水量出现一次性的大幅增加",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状更新-home-assistant-或-sonic-固件后用水量出现一次性的大幅增加",children:"#"}),"症状：更新 Home Assistant 或 Sonic 固件后，用水量出现一次性的大幅增加"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(s.p,{children:["自 Home Assistant 2026.11 起，",(0,i.jsx)(s.strong,{children:"Water meter volume"})," 和 ",(0,i.jsx)(s.strong,{children:"Water meter duration"})," 仅报告以正常方向流动的水。在此之前，它们报告的是正常读数减去反向读数。如果您的 Sonic 设备曾记录过反向流动，这两个数值会一次性上升该数量，而 Home Assistant 会将这一上升计为用水量。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["要消除该激增，请针对激增发生的那一小时",(0,i.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#adjusting-a-statistic",children:"调整统计信息"}),"中的 ",(0,i.jsx)(s.strong,{children:"Water meter volume"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"水表反向实体不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#水表反向实体不可用",children:"#"}),"水表反向实体不可用"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状water-meter-negative-volume-和-water-meter-negative-duration-实体不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状water-meter-negative-volume-和-water-meter-negative-duration-实体不可用",children:"#"}),"症状：",(0,i.jsx)(s.strong,{children:"Water meter negative volume"})," 和 ",(0,i.jsx)(s.strong,{children:"Water meter negative duration"})," 实体不可用"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"这些实体需要高于 2.11 的 Sonic 固件。连接到 Watergate 云端的 Sonic 由 Watergate 保持更新，因此它已经拥有此固件。曾处于离线状态的 Sonic 可能仍在运行较旧的版本。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"将 Sonic 连接到您的网络。设备会在 24 小时内自行更新。"}),`
`,(0,i.jsxs)(s.li,{children:["更新完成后，重新加载集成：前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(s.strong,{children:"Watergate"}),"，选择该条目旁边的三点菜单 [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(s.strong,{children:"重新加载"}),"。重启 Home Assistant 也可以。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您的 Sonic 曾记录过反向流动，",(0,i.jsx)(s.strong,{children:"Water meter volume"})," 和 ",(0,i.jsx)(s.strong,{children:"Water meter duration"})," 会在重新加载后一次性上升。要消除该激增，请参阅",(0,i.jsx)(s.a,{href:"#the-energy-dashboard-shows-a-one-time-spike-in-water-use",children:"能源仪表盘显示用水量出现一次性激增"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需执行任何额外步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwatergate.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"二进制传感器binary-sensors",text:"二进制传感器（Binary sensors）",depth:4},{id:"传感器sensors",text:"传感器（Sensors）",depth:4},{id:"阀门valves",text:"阀门（Valves）",depth:4},{id:"开关switches",text:"开关（Switches）",depth:4},{id:"数字numbers",text:"数字（Numbers）",depth:4},{id:"按钮buttons",text:"按钮（Buttons）",depth:4},{id:"事件events",text:"事件（Events）",depth:4},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"示例",text:"示例",depth:2},{id:"在能源仪表盘中监控用水量",text:"在能源仪表盘中监控用水量",depth:3},{id:"自动化创意",text:"自动化创意",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"能源仪表盘显示用水量出现一次性激增",text:"能源仪表盘显示用水量出现一次性激增",depth:3},{id:"症状更新-home-assistant-或-sonic-固件后用水量出现一次性的大幅增加",text:"症状：更新 Home Assistant 或 Sonic 固件后，用水量出现一次性的大幅增加",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"水表反向实体不可用",text:"水表反向实体不可用",depth:3},{id:"症状water-meter-negative-volume-和-water-meter-negative-duration-实体不可用",text:"症状：**Water meter negative volume** 和 **Water meter negative duration** 实体不可用",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Watergate",headingTitle:"Watergate",frontmatter:{title:"Watergate",ha_release:2025.1,ha_domain:"watergate",ha_integration_type:"device",ha_category:["Meters & leak detection"],ha_iot_class:"Local Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@adam-the-hero"],ha_platforms:["binary_sensor","button","diagnostics","event","number","sensor","switch","valve"],description:"如何将 Watergate 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Watergate 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);