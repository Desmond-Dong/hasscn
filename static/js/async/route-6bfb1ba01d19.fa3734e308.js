"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["57c"],{Df(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),h=n.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"besen",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#besen",children:"#"}),"Besen"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Besen"})," 集成 通过低功耗蓝牙将 Home Assistant 连接到 Besen 电动汽车充电桩。"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成通过 Home Assistant 的 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"蓝牙"})," 协议栈直接与充电桩通信。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下设备已验证可与此集成配合使用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://www.besen-group.com/products/ev-charging-station/bs20/",rel:"noopener noreferrer",target:"_blank",children:"Besen BS20 电动汽车充电站"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["其他使用相同 ",(0,i.jsx)(s.code,{children:"ACP#"})," 蓝牙协议的 Besen 充电桩也可能可用。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["一个广播为 ",(0,i.jsx)(s.code,{children:"ACP#..."})," 的 Besen 充电桩。"]}),`
`,(0,i.jsx)(s.li,{children:"充电桩的 6 位 PIN 码。"}),`
`,(0,i.jsx)(s.li,{children:"一个支持主动 GATT 连接的蓝牙适配器或 ESPHome 蓝牙代理。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"ESPHome 蓝牙代理需要启用主动连接。每个已连接的充电桩会占用所选代理上的一个主动 GATT 连接槽位。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Besen device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=besen",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=besen",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Besen"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 可以发现广播为 ",(0,i.jsx)(s.code,{children:"ACP#..."})," 的充电桩。如果您的充电桩未被自动发现，请手动添加集成，并从当前通过蓝牙可见的 Besen 充电桩列表中选择它。如果未找到任何充电桩，请按照",(0,i.jsx)(s.a,{href:"#the-charger-is-not-discovered",children:"发现故障排除步骤"}),"操作。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Device"})}),"：要设置的已发现的 Besen 充电桩。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"PIN"})}),"：充电桩的 6 位蓝牙 PIN 码。许多设备的默认值为 123456。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.p,{children:["此 集成 提供一个 ",(0,i.jsx)(s.strong,{children:"充电"})," 开关，用于开始或停止充电。"]}),`
`,(0,i.jsxs)(s.p,{children:["开关状态跟随充电桩报告的充电状态。在计划启动待执行期间，开关保持关闭。要取消计划启动，请对 ",(0,i.jsx)(s.strong,{children:"充电"})," 开关使用",(0,i.jsx)(s.a,{href:"/home-assistant/actions/switch.turn_off/index.html",children:(0,i.jsx)(s.strong,{children:"关闭开关"})}),"动作。由于此时开关已经处于关闭状态，仪表盘上的开关切换无法发送该命令。"]}),`
`,(0,i.jsxs)(s.h3,{id:"数值",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数值",children:"#"}),"数值"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"充电电流"})," 数值用于设置充电桩可使用的最大电流。可用范围从 6 A 开始，到充电桩报告的最大值结束。如果充电桩未报告最大值，Home Assistant 使用 32 A。"]}),`
`,(0,i.jsxs)(s.h3,{id:"选择",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"温度单位"})," 选择用于将充电桩屏幕上的温度显示设置为 ",(0,i.jsx)(s.strong,{children:"摄氏度"})," 或 ",(0,i.jsx)(s.strong,{children:"华氏度"}),"。此设置不会更改 Home Assistant 中的单位制或温度传感器的显示单位。"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"以下传感器默认启用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电功率"}),"：充电桩报告的当前充电功率，单位为瓦特（W）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总电量"}),"：充电桩报告的累计电量，单位为千瓦时（kWh）。将充电桩添加到",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"时请使用此传感器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"本次充电电量"}),"：当前或最近一次完成的充电会话期间输送的电量，单位为千瓦时（kWh）。此值可能会在新会话开始时重置，因此不建议用于能源仪表盘。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"会话开始时间"}),"：充电桩开始当前或最近一次完成的充电会话的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"会话时长"}),"：充电桩报告的当前或最近一次完成的充电会话的已用时间，单位为秒（s）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"内部温度"}),"：充电桩内部测得的温度，单位为摄氏度（°C）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电状态"}),"：充电桩报告的高层级充电状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电消息"}),"：针对当前充电状态报告的附加指引。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["在计划启动待执行期间，",(0,i.jsx)(s.strong,{children:"充电状态"})," 传感器报告 ",(0,i.jsx)(s.strong,{children:"已计划"}),"（",(0,i.jsx)(s.code,{children:"scheduled"}),"）。如果您的自动化、脚本或模板为此状态使用了 ",(0,i.jsx)(s.code,{children:"canceled"}),"，请将其改为 ",(0,i.jsx)(s.code,{children:"scheduled"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"以下传感器默认禁用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"会话电流限制"}),"：为充电会话记录的电流限制，单位为安培（A）。通常与 ",(0,i.jsx)(s.strong,{children:"充电电流"})," 设置一致。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"计划开始时间"}),"：计划充电会话的开始时间。对于立即开始的会话（例如使用 ",(0,i.jsx)(s.strong,{children:"充电"})," 开关启动的会话），这是请求充电的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电时间限制"}),"：充电桩结束充电会话的时间阈值，单位为分钟（min）。未设置限制时该值未知，包括使用 ",(0,i.jsx)(s.strong,{children:"充电"})," 开关启动的会话。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"计划开始时间"})," 和 ",(0,i.jsx)(s.strong,{children:"充电时间限制"})," 传感器仅在计划启动待执行或充电会话进行中时报告值。其他情况下，其状态为未知。"]}),`
`,(0,i.jsxs)(s.p,{children:["要在 Home Assistant 中设置计划开始时间或充电时间限制，请使用",(0,i.jsxs)(s.a,{href:"/home-assistant/actions/besen.start_charging/index.html",children:[(0,i.jsx)(s.strong,{children:"开始充电"}),"动作"]}),"。这些传感器也会报告在其他位置设置的值，例如充电桩的手机应用中。"]}),`
`,(0,i.jsx)(s.p,{children:"以下诊断传感器默认禁用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"外部温度"}),"：充电桩报告的外部温度，单位为摄氏度（°C）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"错误状态"}),"：详细的充电桩故障状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"插头状态"}),"：充电插头报告的连接和锁定状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"输出状态"}),"：充电桩输出的底层状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电流状态"}),"：充电桩报告的底层运行状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"L1 电压"})," 和 ",(0,i.jsx)(s.strong,{children:"L1 电流"}),"：为 L1 相报告的电压和电流。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"L2 电压"}),"、",(0,i.jsx)(s.strong,{children:"L2 电流"}),"、",(0,i.jsx)(s.strong,{children:"L3 电压"})," 和 ",(0,i.jsx)(s.strong,{children:"L3 电流"}),"：为 L2 和 L3 相报告的电压和电流。这些传感器仅为三相充电桩创建。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["要使用默认禁用的实体，请从充电桩设备页面",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用该实体"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsx)(s.p,{children:"使用标准实体动作控制充电桩："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"switch.turn_on"})," 开始充电。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"switch.turn_off"})," 停止充电并取消计划启动。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"number.set_value"})," 设置充电电流。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"select.select_option"})," 更改充电桩屏幕上显示的温度单位。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"besen-自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#besen-自动化示例",children:"#"}),"Besen 自动化示例"]}),`
`,(0,i.jsxs)(s.p,{children:["在电价最低时充电是此集成的常见用法。以下是一些帮助您入门的思路。若要让充电桩自行启动和停止，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/besen.start_charging/index.html",children:(0,i.jsx)(s.strong,{children:"开始充电"})}),"动作的示例。"]}),`
`,(0,i.jsx)(h.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化在低谷电价开始时开始充电",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在低谷电价开始时开始充电",children:"#"}),"自动化：在低谷电价开始时开始充电"]}),`
`,(0,i.jsx)(s.p,{children:"每晚在您的低谷电价开始时开始充电。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),"：时间：23:00"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：打开开关
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：充电桩的充电开关（",(0,i.jsx)(s.code,{children:"switch.besen_charge"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"在低谷电价开始时开始充电的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Start EV charging off peak"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.besen_charge"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化在高峰电价开始前停止充电",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在高峰电价开始前停止充电",children:"#"}),"自动化：在高峰电价开始前停止充电"]}),`
`,(0,i.jsx)(s.p,{children:"每天下午在您的高峰电价开始前停止充电。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),"：时间：17:00"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：关闭开关
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：充电桩的充电开关（",(0,i.jsx)(s.code,{children:"switch.besen_charge"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"在高峰电价开始前停止充电的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Stop EV charging before peak tariff"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "17:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_off"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.besen_charge"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"登录后，充电桩会通过蓝牙通知发送状态更新。Home Assistant 保持一个活动的蓝牙连接打开，监听通知，并响应充电桩心跳。如果通知停止，集成会自动重新连接。"}),`
`,(0,i.jsxs)(s.p,{children:["传感器值会在充电桩发送状态和充电会话通知时更新。温度单位选择会在命令成功发送后以及充电桩报告该设置时更新。在充电桩报告相应值之前，实体显示 ",(0,i.jsx)(s.code,{children:"unknown"})," 值。当蓝牙连接不可用或身份验证未完成时，所有充电桩实体都会变为 ",(0,i.jsx)(s.code,{children:"unavailable"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"这是一个本地推送集成。不依赖云端。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(s.p,{children:"此集成不支持："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"更改充电桩设置，例如语言、LCD 亮度或设备名称。"}),`
`,(0,i.jsx)(s.li,{children:"将蓝牙信号强度作为实体报告。"}),`
`,(0,i.jsx)(s.li,{children:"Wi-Fi 配网。"}),`
`,(0,i.jsx)(s.li,{children:"密码重置。"}),`
`,(0,i.jsx)(s.li,{children:"设备重置。"}),`
`,(0,i.jsx)(s.li,{children:"充电历史记录下载。"}),`
`,(0,i.jsx)(s.li,{children:"通过 Home Assistant 进行固件更新。"}),`
`,(0,i.jsx)(s.li,{children:"经安全认证的负载均衡。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"未发现充电桩",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未发现充电桩",children:"#"}),"未发现充电桩"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状设置时缺少充电桩",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置时缺少充电桩",children:"#"}),"症状：设置时缺少充电桩"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 不会自动发现充电桩。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["确认充电桩在 ",(0,i.jsx)(s.strong,{children:"设置"})," > ",(0,i.jsx)(s.strong,{children:"连接性"})," > ",(0,i.jsx)(s.strong,{children:"蓝牙"})," > ",(0,i.jsx)(s.strong,{children:"广播监视器"})," 中显示为 ",(0,i.jsx)(s.code,{children:"ACP#..."}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"将 ESPHome 蓝牙代理移近充电桩。"}),`
`,(0,i.jsx)(s.li,{children:"确保代理已通过 ESPHome 集成添加到 Home Assistant。"}),`
`,(0,i.jsx)(s.li,{children:"运行主动扫描，或临时将本地蓝牙适配器放置在充电桩附近。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"没有可连接的蓝牙路径",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#没有可连接的蓝牙路径",children:"#"}),"没有可连接的蓝牙路径"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状no-connectable-bluetooth-path-is-available",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状no-connectable-bluetooth-path-is-available",children:"#"}),"症状：“No connectable Bluetooth path is available”"]}),`
`,(0,i.jsx)(s.p,{children:"在设置或加载集成时，Home Assistant 报告没有可连接的蓝牙路径。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"充电桩可能仅通过被动或不可连接的适配器可见。充电桩只能保持一个活动的蓝牙客户端连接。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"使用启用了主动连接的 ESPHome 蓝牙代理，或使用 Home Assistant 支持的本地蓝牙适配器。"}),`
`,(0,i.jsx)(s.li,{children:"停止任何可能已连接到充电桩的应用、桥接、容器、加载项或服务。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"充电桩变为不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电桩变为不可用",children:"#"}),"充电桩变为不可用"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状充电开关不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状充电开关不可用",children:"#"}),"症状：充电开关不可用"]}),`
`,(0,i.jsx)(s.p,{children:"集成设置完成后，充电开关变为不可用。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["检查 ",(0,i.jsx)(s.strong,{children:"设置"})," > ",(0,i.jsx)(s.strong,{children:"连接性"})," > ",(0,i.jsx)(s.strong,{children:"蓝牙"})," > ",(0,i.jsx)(s.strong,{children:"连接监视器"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"确认代理有可用的主动连接槽位。"}),`
`,(0,i.jsx)(s.li,{children:"停止任何可能仍占用充电桩蓝牙连接的旧 MQTT 桥接或配套进程。"}),`
`,(0,i.jsx)(s.li,{children:"尽可能优先使用以太网 ESPHome 蓝牙代理。"}),`
`,(0,i.jsx)(s.li,{children:"避免将代理放置在强 Wi-Fi 或 USB 3.0 干扰源附近。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"pin-被拒绝",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pin-被拒绝",children:"#"}),"PIN 被拒绝"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状充电桩拒绝了-pin",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状充电桩拒绝了-pin",children:"#"}),"症状：充电桩拒绝了 PIN"]}),`
`,(0,i.jsx)(s.p,{children:"在设置期间，Home Assistant 报告充电桩拒绝了 PIN。如果在设置后于充电桩上更改了 PIN，Home Assistant 会检测到被拒绝的 PIN 并启动重新认证流程。充电桩的实体将保持不可用，集成会停止重新连接，直到您输入当前 PIN。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在设置期间，输入当前的 6 位 PIN。"}),`
`,(0,i.jsx)(s.li,{children:"如果 Home Assistant 要求您重新认证，请按照重新认证通知操作并输入当前的 6 位 PIN。Home Assistant 会与充电桩核对 PIN，并重新加载集成，而不会移除您的实体或自动化。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbesen.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"开关",text:"开关",depth:3},{id:"数值",text:"数值",depth:3},{id:"选择",text:"选择",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"动作",text:"动作",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"besen-自动化示例",text:"Besen 自动化示例",depth:2},{id:"自动化在低谷电价开始时开始充电",text:"自动化：在低谷电价开始时开始充电",depth:3},{id:"自动化在高峰电价开始前停止充电",text:"自动化：在高峰电价开始前停止充电",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"未发现充电桩",text:"未发现充电桩",depth:3},{id:"症状设置时缺少充电桩",text:"症状：设置时缺少充电桩",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"没有可连接的蓝牙路径",text:"没有可连接的蓝牙路径",depth:3},{id:"症状no-connectable-bluetooth-path-is-available",text:"症状：“No connectable Bluetooth path is available”",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"充电桩变为不可用",text:"充电桩变为不可用",depth:3},{id:"症状充电开关不可用",text:"症状：充电开关不可用",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"pin-被拒绝",text:"PIN 被拒绝",depth:3},{id:"症状充电桩拒绝了-pin",text:"症状：充电桩拒绝了 PIN",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Besen",headingTitle:"Besen",frontmatter:{title:"Besen",ha_release:2026.9,ha_domain:"besen",ha_integration_type:"device",ha_category:["EV charging"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@moryoav"],ha_platforms:["diagnostics","number","select","sensor","switch"],description:"如何在 Home Assistant 中通过低功耗蓝牙集成 Besen 电动汽车充电桩的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中通过低功耗蓝牙集成 Besen 电动汽车充电桩的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);