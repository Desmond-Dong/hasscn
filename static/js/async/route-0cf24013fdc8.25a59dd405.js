"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qf8"],{zP3(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Ecovacs"})," 集成 集成 ",(0,r.jsx)(s.a,{href:"https://www.ecovacs.com",rel:"noopener noreferrer",target:"_blank",children:"Ecovacs"})," 扫地机器人和割草机。"]}),`
`,(0,r.jsx)(s.p,{children:'本集成适用于 Ecovacs 的 "Deebot" 系列扫地机器人和 "GOAT" 系列机器人割草机。'}),`
`,(0,r.jsx)(s.p,{children:"请注意，Ecovacs 还有其他类型的清洁机器人，本集成不支持这些设备。"}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"你需要 Ecovacs 账户信息（用户名和密码）来发现和控制你账户中的扫地机器人和割草机。你的用户名与你的电子邮件地址相同。"}),`
`,(0,r.jsxs)(s.p,{children:["补充说明：密码编码存在一些问题。在密码中使用某些特殊字符（例如 ",(0,r.jsx)(s.code,{children:"-"})," 和 ",(0,r.jsx)(s.code,{children:"?"}),"）可能无法正常工作。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Ecovacs hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ecovacs",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ecovacs",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Ecovacs"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["在设置过程中，你可以选择使用自托管实例而非云服务器。自托管有一些要求和限制。详见",(0,r.jsx)(s.a,{href:"#self-hosted-configuration",children:"自托管配置"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"提供的实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提供的实体",children:"#"}),"提供的实体"]}),`
`,(0,r.jsx)(s.p,{children:"Ecovacs 集成为连接到你的 Ecovacs 账户的每个设备提供一个扫地机器人 实体。"}),`
`,(0,r.jsx)(s.p,{children:"通过该扫地机器人实体，你可以监控和控制你的 Ecovacs Deebot 扫地机器人。"}),`
`,(0,r.jsxs)(s.p,{children:["此外，",(0,r.jsx)(s.strong,{children:"取决于你的型号"}),"，本集成提供以下实体："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"二元传感器"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Mop attached"}),"：如果安装了拖布则为开。注意：如果你在 Home Assistant 中没有看到 ",(0,r.jsx)(s.code,{children:"Mop attached"})," 的状态变化，你可能需要唤醒机器人以推送状态变化。某些型号仅在扫地机器人的整体状态发生变化时才报告实体状态变化。例如，当整体状态从 ",(0,r.jsx)(s.code,{children:"docked"})," 变为 ",(0,r.jsx)(s.code,{children:"cleaning"})," 时。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"按钮"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Reset lifespan"}),"：对于每个受支持的部件，将创建一个用于重置寿命的按钮实体。所有均",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Relocate"}),"：用于触发手动重定位的按钮实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Station actions"}),"：对于每个受支持的基站动作，将创建一个按钮实体：",(0,r.jsx)(s.code,{children:"Clean base"}),"、",(0,r.jsx)(s.code,{children:"Dry mop"}),"、",(0,r.jsx)(s.code,{children:"Empty dustbin"})," 和 ",(0,r.jsx)(s.code,{children:"Wash mop"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Last job"}),"：以 event_type 的形式提供停止原因"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"图像"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Map"}),"：SVG 格式的平面图/地图图像。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"数字"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Clean count"}),"：设置清扫该区域的次数。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Cut direction"}),"：设置割草机的切割方向（0 到 180 度）。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Mop wash interval"}),"：设置清扫多少分钟后基站清洗拖布。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Volume"}),"：设置音量。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Water flow level"}),"：设置使用拖布清扫时的精确水流量等级。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"选择"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Active map"}),"：选择活动地图。当地图没有名称时将显示其 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Auto-empty frequency"}),"：设置基站清空机器人尘盒的频率。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Efficiency mode"}),"：在 ",(0,r.jsx)(s.code,{children:"Standard"})," 和 ",(0,r.jsx)(s.code,{children:"Energy efficient"})," 清扫模式之间选择。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Water flow level"}),"：从使用拖布清扫时的预定义水流量等级中选择。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Work mode"}),"：指定机器人的清扫模式。默认禁用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"传感器"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Error"}),"：错误代码及错误说明。",(0,r.jsx)(s.code,{children:"0"})," 表示无错误。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Lifespan"}),"：对于每个受支持的部件，将创建一个显示剩余寿命的实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Network"}),`：将创建以下与网络相关的实体。所有均默认禁用。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"IP address"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"Wi-Fi RSSI"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"Wi-Fi SSID"})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Cleaning cycle"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Area cleaned"}),"（割草机为 ",(0,r.jsx)(s.code,{children:"Area mowed"}),"）：上一次循环的面积"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Cleaning duration"}),"（割草机为 ",(0,r.jsx)(s.code,{children:"Mowing duration"}),"）：上一次循环的时长"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Station state"}),"：基站状态枚举传感器。查看选项以了解所有可能的状态"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Total statistics"}),`：在每次清扫循环后更新：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Total area cleaned"}),"（割草机为 ",(0,r.jsx)(s.code,{children:"Total area mowed"}),"）：总清扫面积"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Total cleanings"}),"（割草机为 ",(0,r.jsx)(s.code,{children:"Total mowings"}),"）：清扫次数"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Total cleaning duration"}),"（割草机为 ",(0,r.jsx)(s.code,{children:"Total mowing duration"}),"）：总清扫时长"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"开关"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Advanced mode"}),"：启用高级模式。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Auto-empty"}),"：使基站能够自动清空机器人的尘盒。通过 ",(0,r.jsx)(s.code,{children:"Auto-empty frequency"})," 选择设置频率。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Border spin"}),"：启用边角旋转，即机器人在拖地时会倾斜以触及角落。出现在没有可伸缩拖布的机器人上。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Border switch"}),"：启用边角开关。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Carpet auto-boost suction"}),"：如果检测到地毯，则启用最大吸力。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Child lock"}),"：启用童锁。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Clean preference"}),"：使用你在 Ecovacs 应用中为每个房间自定义的清扫设置。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Move up warning"}),"：启用设备移动警告。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Cross map border warning"}),"：启用跨越地图边界的警告。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Continuous cleaning"}),"：启用连续清扫，即如果机器人需要中途充电，则会继续清扫任务。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Safe protect"}),'：启用 "Safe protect" 功能。默认禁用。']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"True detect"}),'：启用 "True detect" 功能。默认禁用。']}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"割草机",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#割草机",children:"#"}),"割草机"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"ecovacs"})," 割草机平台允许你启动、暂停和停止 Ecovacs GOAT 割草机的割草工作，并让它返回基站。"]}),`
`,(0,r.jsxs)(s.h2,{id:"扫地机器人",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扫地机器人",children:"#"}),"扫地机器人"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"ecovacs"})," 扫地机器人平台允许你监控和控制你的 Ecovacs Deebot 扫地机器人。"]}),`
`,(0,r.jsxs)(s.h3,{id:"集成寿命",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成寿命",children:"#"}),"集成寿命"]}),`
`,(0,r.jsx)(s.p,{children:"你的 Deebot 扫地机器人上各部件剩余寿命将作为属性报告在扫地机器人实体上。该值将是表示剩余寿命百分比的整数。"}),`
`,(0,r.jsxs)(s.p,{children:["以下是使用",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/template.html",children:"模板传感器"}),"将滤网寿命提取到其独立传感器的示例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Vacuum Filter Remaining Lifespan"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unit_of_measurement"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "%"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ state_attr('vacuum.my_vacuum_id', 'component_filter') }}\""})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["或者，如果你想要一个简单的二元传感器，在滤网需要更换时（5% 或更低）变为 ",(0,r.jsx)(s.code,{children:"On"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"binary_sensor"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Vacuum Filter"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device_class"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" problem"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ state_attr('vacuum.my_vacuum_id', 'component_filter') <= 5 }}\""})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"处理错误",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#处理错误",children:"#"}),"处理错误"]}),`
`,(0,r.jsxs)(s.p,{children:["扫地机器人实体有一个 ",(0,r.jsx)(s.code,{children:"error"})," 属性，其中包含来自扫地机器人的_最近_错误消息。由于没有所有错误消息的完整列表，你可能需要进行一些尝试以确定你的扫地机器人能够发送哪些错误消息。"]}),`
`,(0,r.jsxs)(s.p,{children:['如果扫地机器人触发了 "no error" 事件，',(0,r.jsx)(s.code,{children:"error"})," 属性将变回 ",(0,r.jsx)(s.code,{children:"None"}),"。但请注意，这并非对所有类型的错误都会发生。"]}),`
`,(0,r.jsxs)(s.p,{children:["或者，你可以使用 ",(0,r.jsx)(s.code,{children:"ecovacs_error"})," 事件来监视错误。该事件将包含如下所示的数据负载："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "entity_id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "vacuum.deebot_m80"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "error"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "an_error_name"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["最后，如果扫地机器人变为不可用（通常是由于闲置且离开充电座时间足够长以至完全断电），扫地机器人的 ",(0,r.jsx)(s.code,{children:"status"})," 属性将变为 ",(0,r.jsx)(s.code,{children:"offline"}),"，直到其重新开启。"]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"自托管配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自托管配置",children:"#"}),"自托管配置"]}),`
`,(0,r.jsx)(s.p,{children:"根据你自托管实例的设置，你可以使用以下设置连接到服务器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Username"}),"：输入你实例中配置的电子邮件地址。如果已禁用身份验证，你可以输入任意有效的电子邮件地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Password"}),"：输入你实例中配置的密码。如果已禁用身份验证，你可以输入任意字符串（字符序列）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"REST URL"}),"：http://",(0,r.jsx)(s.code,{children:"SELF_HOSTED_INSTANCE"}),":8007"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"MQTT URL"}),"：mqtts://",(0,r.jsx)(s.code,{children:"SELF_HOSTED_INSTANCE"}),":8883"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Verify MQTT SSL certificate"}),"：disabled"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["将 ",(0,r.jsx)(s.code,{children:"SELF_HOSTED_INSTANCE"})," 替换为你实例的 IP 地址或主机名。"]}),`
`,(0,r.jsxs)(s.p,{children:["上述配置基于 ",(0,r.jsx)(s.a,{href:"https://bumper.readthedocs.io",rel:"noopener noreferrer",target:"_blank",children:"Bumper 的文档"}),"中的信息。"]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.p,{children:["无论如何，在报告问题时，请启用",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，重启集成，并在问题再次出现时立即再次停止调试日志（",(0,r.jsx)(s.em,{children:"调试日志文件的下载将自动开始"}),"）。此外，",(0,r.jsx)(s.em,{children:"如果仍然可行"}),"，请同时下载",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断"}),"数据。如果你已收集调试日志和诊断数据，请在问题报告中一并提供。"]}),`
`,(0,r.jsxs)(s.h3,{id:"你的设备不受支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#你的设备不受支持",children:"#"}),"你的设备不受支持？"]}),`
`,(0,r.jsxs)(s.p,{children:[`由于 Ecovacs 未提供有关其 API 的公开文档，设备支持基于对设备通信的逆向工程。这种逆向工程只能由拥有此类设备且具备逆向工程知识的人员完成。因此，设备支持很大程度上依赖于社区的贡献。
如果你的设备不受支持，请寻求帮助，或直接向 `,(0,r.jsx)(s.a,{href:"https://github.com/DeebotUniverse/client.py",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.code,{children:"deebot_client"})})," 库贡献对你自己设备的支持。"]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"本集成遵循标准的集成移除流程。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fecovacs.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"提供的实体",text:"提供的实体",depth:2},{id:"割草机",text:"割草机",depth:2},{id:"扫地机器人",text:"扫地机器人",depth:2},{id:"集成寿命",text:"集成寿命",depth:3},{id:"处理错误",text:"处理错误",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"自托管配置",text:"自托管配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"你的设备不受支持",text:"你的设备不受支持？",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Ecovacs",headingTitle:"",frontmatter:{title:"Ecovacs",ha_release:.77,ha_domain:"ecovacs",ha_integration_type:"hub",ha_category:["Cleaning","Garden & plants"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@mib1185","@edenhaus","@Augar"],ha_platforms:["binary_sensor","button","diagnostics","event","image","lawn_mower","number","select","sensor","switch","vacuum"],description:"有关如何在 Home Assistant 中集成 Ecovacs 扫地机器人和割草机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Ecovacs 扫地机器人和割草机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:c})}}]);