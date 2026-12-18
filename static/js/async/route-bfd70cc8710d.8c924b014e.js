"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5pd"],{Uwn(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"alpha-bidet-infrared",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alpha-bidet-infrared",children:"#"}),"Alpha Bidet Infrared"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Alpha Bidet Infrared"})," 集成 集成允许您使用之前在 Home Assistant 中配置的任意红外发射器来控制 Alpha Bidet 智能马桶盖。它发送的红外命令与智能马桶盖的无线遥控器相同。"]}),`
`,(0,i.jsx)(e.p,{children:"由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到智能马桶盖，但没有反馈通道来确认当前状态。因此该集成使用假定状态，并在重启后恢复其最后发送的水温和座圈温度。"}),`
`,(0,i.jsxs)(e.h2,{id:"集成的使用方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成的使用方式",children:"#"}),"集成的使用方式"]}),`
`,(0,i.jsx)(e.p,{children:"设置完成后，您可以从 Home Assistant 启动和停止清洗、运行烘干、调节水压、烘干温度和喷嘴位置，以及设置水温和座圈温度。例如，您可以使用自动化在浴室门关闭时启动预清洗、在夜间关闭座圈加热，或将清洗按钮添加到仪表盘。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"该集成支持以下 Alpha Bidet 型号："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"JX2"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["JX2 的座圈形状和颜色变体（EW、EB、RW 和 RB 后缀）使用相同的遥控器，可与 JX2 选项配合使用。红外命令是从 JX2 自带的遥控器采集的，因此在其他 Alpha Bidet 型号的代码经过验证之前，不会列出这些型号。如果您希望支持其他型号，请",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant-libs/infrared-protocols/issues",rel:"noopener noreferrer",target:"_blank",children:"在 infrared-protocols 仓库中提交 issue"}),"，并附上从您的遥控器采集的红外信号。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"例如，您可以使用带有红外 LED 的 ESPHome 设备，将其对准您的智能马桶盖。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Alpha Bidet Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=alpha_bidet_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=alpha_bidet_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Alpha Bidet Infrared"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Infrared transmitter"})}),"：用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外发射器的实体。每个红外发射器可以控制一个智能马桶盖。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Bidet model"})}),"：要控制的 Alpha Bidet 型号，它决定了集成使用的红外命令集。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"重新配置集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置集成",children:"#"}),"重新配置集成"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更换了红外发射器，或者希望由另一个发射器控制智能马桶盖，您可以在不删除并重新添加集成的情况下更新设备。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["找到 ",(0,i.jsx)(e.strong,{children:"Alpha Bidet Infrared"})," 集成并选择它。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要更改的智能马桶盖旁边，选择三个点 [mdi:dots-vertical] 菜单并选择 ",(0,i.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择新的红外发射器并选择 ",(0,i.jsx)(e.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["适用与设置时相同的规则：每个红外发射器只能控制一个智能马桶盖。更换发射器会保留智能马桶盖的实体及其实体 ID，因此您的仪表盘和自动化可以继续正常工作。智能马桶盖型号无法更改。要切换型号，请",(0,i.jsx)(e.a,{href:"#removing-the-integration",children:"移除集成"}),"并重新添加。"]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Alpha Bidet Infrared"})," 集成为每个智能马桶盖创建一个设备，包含以下实体。"]}),`
`,(0,i.jsxs)(e.h3,{id:"按钮",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(e.p,{children:"每个按钮发送遥控器上某个按键的代码："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Rear"}),"：与 ",(0,i.jsx)(e.strong,{children:"REAR"})," 键相同，用于启动后部清洗。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Front"}),"：与 ",(0,i.jsx)(e.strong,{children:"FRONT"})," 键相同，用于启动前部清洗。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Dry"}),"：与 ",(0,i.jsx)(e.strong,{children:"DRY"})," 键相同，用于启动烘干。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Wash and dry"}),"：与 ",(0,i.jsx)(e.strong,{children:"WASH+DRY"})," 键相同。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Easy wash"}),"：与 ",(0,i.jsx)(e.strong,{children:"EASY WASH"})," 键相同。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Stop"}),"：与 ",(0,i.jsx)(e.strong,{children:"STOP"})," 键相同。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Stop (hold)"}),"：与长按 ",(0,i.jsx)(e.strong,{children:"STOP"})," 键约 3 秒相同。遥控器会为此发送一个单独的代码，因此它是一个独立的按钮。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Water/dry up"})," 和 ",(0,i.jsx)(e.strong,{children:"Water/dry down"}),"：与 ",(0,i.jsx)(e.strong,{children:"HI"})," 和 ",(0,i.jsx)(e.strong,{children:"LO"})," 键相同。在清洗过程中，它们用于升高或降低水压；在烘干过程中，它们用于升高或降低烘干温度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Nozzle up"})," 和 ",(0,i.jsx)(e.strong,{children:"Nozzle down"}),"：将喷嘴向任一方向移动一个位置。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"选择器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Water temperature"}),"：将清洗水温设置为 ",(0,i.jsx)(e.strong,{children:"Off"}),"、",(0,i.jsx)(e.strong,{children:"Low"}),"、",(0,i.jsx)(e.strong,{children:"Medium"})," 或 ",(0,i.jsx)(e.strong,{children:"High"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Seat temperature"}),"：将座圈温度设置为 ",(0,i.jsx)(e.strong,{children:"Off"}),"、",(0,i.jsx)(e.strong,{children:"Low"}),"、",(0,i.jsx)(e.strong,{children:"Medium"})," 或 ",(0,i.jsx)(e.strong,{children:"High"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"遥控器以绝对档位发送这些温度，因此选择某个选项会直接将智能马桶盖设置为该档位，无论之前是什么档位。"}),`
`,(0,i.jsxs)(e.h2,{id:"alpha-bidet-infrared-自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alpha-bidet-infrared-自动化示例",children:"#"}),"Alpha Bidet Infrared 自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"按钮和选择器可以像任何其他实体一样在自动化中使用。以下是一些入门示例。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化浴室门关闭时进行预清洗",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化浴室门关闭时进行预清洗",children:"#"}),"自动化：浴室门关闭时进行预清洗"]}),`
`,(0,i.jsx)(e.p,{children:"只要有人关闭浴室门就立即启动预清洗，这样在使用时马桶便已准备就绪。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：浴室门传感器（",(0,i.jsx)(e.code,{children:"binary_sensor.bathroom_door"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"从"}),"：",(0,i.jsx)(e.code,{children:"on"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：",(0,i.jsx)(e.code,{children:"off"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：按下按钮
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：Alpha Bidet JX2 Stop (hold)（",(0,i.jsx)(e.code,{children:"button.alpha_bidet_jx2_stop_hold"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"关门时预洗的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Pre-wash the bidet when the bathroom door closes"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.bathroom_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "off"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: button.press"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: button.alpha_bidet_jx2_stop_hold"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化夜间关闭座圈加热",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间关闭座圈加热",children:"#"}),"自动化：夜间关闭座圈加热"]}),`
`,(0,i.jsx)(e.p,{children:"通过在夜间关闭座圈加热并在早上重新开启来节省电力。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"At"}),"：",(0,i.jsx)(e.code,{children:"23:00:00"}),"，触发器 ID 为 ",(0,i.jsx)(e.code,{children:"night"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"At"}),"：",(0,i.jsx)(e.code,{children:"06:00:00"}),"，触发器 ID 为 ",(0,i.jsx)(e.code,{children:"morning"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：选择选项
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：Alpha Bidet JX2 Seat temperature（",(0,i.jsx)(e.code,{children:"select.alpha_bidet_jx2_seat_temperature"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"选项"}),"：",(0,i.jsx)(e.code,{children:"night"})," 触发器使用 ",(0,i.jsx)(e.code,{children:"off"}),"，",(0,i.jsx)(e.code,{children:"morning"})," 触发器使用 ",(0,i.jsx)(e.code,{children:"medium"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"夜间关闭座椅加热的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Bidet seat heating off overnight"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      id: night"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "06:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      id: morning"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: select.select_option"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: select.alpha_bidet_jx2_seat_temperature"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        option: \"{{ 'off' if trigger.id == 'night' else 'medium' }}\""})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.h3,{id:"假定状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#假定状态",children:"#"}),"假定状态"]}),`
`,(0,i.jsx)(e.p,{children:"该集成使用假定状态，这意味着 Home Assistant 无法读取智能马桶盖的实际状态。水温和座圈温度选择器显示的是 Home Assistant 最后发送的档位。"}),`
`,(0,i.jsx)(e.p,{children:"使用物理遥控器或智能马桶盖控制面板所做的更改不会被跟踪，因此选择器可能会与智能马桶盖的实际设置产生偏差。重新选择某个选项可以使它们重新同步。"}),`
`,(0,i.jsxs)(e.h3,{id:"相对调节",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相对调节",children:"#"}),"相对调节"]}),`
`,(0,i.jsx)(e.p,{children:"水压、烘干温度和喷嘴位置只能逐级升高或降低，因为遥控器将这些按键作为相对步进发送。Home Assistant 无法将它们设置为特定档位，也无法判断当前处于哪个档位。"}),`
`,(0,i.jsxs)(e.h3,{id:"不支持的控制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的控制",children:"#"}),"不支持的控制"]}),`
`,(0,i.jsx)(e.p,{children:"仅在智能马桶盖控制面板上提供的功能，如电源、夜灯、节能、静音模式和喷嘴清洁，没有红外代码，无法控制。"}),`
`,(0,i.jsxs)(e.h3,{id:"红外传输",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#红外传输",children:"#"}),"红外传输"]}),`
`,(0,i.jsx)(e.p,{children:"红外发射器需要与智能马桶盖的接收器保持清晰的视线。被阻挡或丢失的命令不会被报告。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Falpha_bidet_infrared.md"]={toc:[{id:"集成的使用方式",text:"集成的使用方式",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置集成",text:"重新配置集成",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"按钮",text:"按钮",depth:3},{id:"选择器",text:"选择器",depth:3},{id:"alpha-bidet-infrared-自动化示例",text:"Alpha Bidet Infrared 自动化示例",depth:2},{id:"自动化浴室门关闭时进行预清洗",text:"自动化：浴室门关闭时进行预清洗",depth:3},{id:"自动化夜间关闭座圈加热",text:"自动化：夜间关闭座圈加热",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"假定状态",text:"假定状态",depth:3},{id:"相对调节",text:"相对调节",depth:3},{id:"不支持的控制",text:"不支持的控制",depth:3},{id:"红外传输",text:"红外传输",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Alpha Bidet Infrared",headingTitle:"Alpha Bidet Infrared",frontmatter:{title:"Alpha Bidet Infrared",ha_release:2026.11,ha_domain:"alpha_bidet_infrared",ha_integration_type:"device",ha_category:["Health & wellbeing"],ha_iot_class:"Assumed State",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@eseverson"],ha_platforms:["button","select"],description:"通过红外发射器控制 Alpha Bidet 智能马桶盖的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 Alpha Bidet 智能马桶盖的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);