"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wkt"],{flf(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"gree-infrared",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gree-infrared",children:"#"}),"Gree Infrared"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Gree Infrared"})," 集成 集成让您可以使用 Home Assistant 中先前配置的任意红外发射器来控制兼容的 Gree 空调。如果您还配置了红外接收器，它还可以保持实体同步，使实体跟随您使用实体 Gree 遥控器所做的更改。"]}),`
`,(0,i.jsx)(s.p,{children:"由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到空调，但没有反馈通道来确认当前状态。因此该集成使用假定状态。它会记住最后已知的状态，并在重启后恢复该状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"集成的使用方式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成的使用方式",children:"#"}),"集成的使用方式"]}),`
`,(0,i.jsx)(s.p,{children:"设置完成后，您可以像使用遥控器一样从 Home Assistant 控制 Gree 空调，并将其纳入您的自动化中。例如，您可以："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在睡前提前为卧室制冷。"}),`
`,(0,i.jsx)(s.li,{children:"当所有人离家时关闭空调，避免为空房子制冷。"}),`
`,(0,i.jsx)(s.li,{children:"当窗户打开时关闭空调。"}),`
`,(0,i.jsx)(s.li,{children:"继续使用实体遥控器。有了红外接收器，气候（climate）实体会跟随您用遥控器所做的更改。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"该集成支持可通过标准 Gree 空调红外协议控制的兼容 Gree 空调。"}),`
`,(0,i.jsx)(s.p,{children:"Gree 生产以许多品牌名称销售的空调。以 Onida、Sinclair 等品牌销售的产品使用相同的红外协议，可与该集成配合使用。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Gree Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=gree_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=gree_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Gree Infrared"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared emitter"})}),"：用于向空调发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外发射器的实体。此项为必填。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared receiver"})}),"：用于接收来自 Gree 遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已配置红外接收器的实体。此项为可选，可使实体与实体遥控器保持同步。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Supported modes"})}),"：您的空调支持的运行模式。至少选择 ",(0,i.jsx)(s.strong,{children:"Cool"}),"、",(0,i.jsx)(s.strong,{children:"Heat"}),"、",(0,i.jsx)(s.strong,{children:"Dry"}),"、",(0,i.jsx)(s.strong,{children:"Fan only"})," 和 ",(0,i.jsx)(s.strong,{children:"Auto"})," 中的一项。请查看您的遥控器或设备手册以了解支持哪些模式。并非所有 Gree 型号都支持制热。选择设备不具备的模式不会造成任何问题，空调只是不会响应它。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"重新配置集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置集成",children:"#"}),"重新配置集成"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更换了红外发射器、稍后添加了接收器，或者想更改空调的模式，您可以在不删除并重新添加集成的情况下更新设备。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["找到 ",(0,i.jsx)(s.strong,{children:"Gree Infrared"})," 集成并选择它。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要更改的设备旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["更改选项并选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["与设置时相同的规则适用：必须提供红外发射器和至少一种支持的模式。如果您移除了接收器，实体将不再跟随实体遥控器。如果您移除了空调当前所处的模式，其气候实体将显示 ",(0,i.jsx)(s.strong,{children:"Off"}),"，直到您选择另一种模式。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"您设置的每个 Gree 空调设备都会创建一个气候实体和三个开关实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Gree AC"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：代表 Gree 空调，允许您使用红外命令控制它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：打开、关闭、设置 HVAC 模式、设置目标温度和设置风扇模式。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Turbo"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：启用或禁用强力模式（turbo mode），该模式以最大输出运行设备。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Panel light"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：打开或关闭前面板灯。显示在设备页面的 ",(0,i.jsx)(s.strong,{children:"Configuration"})," 下。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Xtra fan"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：启用或禁用额外风扇模式，以帮助去除盘管上的水分。Gree 遥控器将此按钮标记为 ",(0,i.jsx)(s.strong,{children:"X-Fan"})," 或 ",(0,i.jsx)(s.strong,{children:"Blow"}),"。显示在设备页面的 ",(0,i.jsx)(s.strong,{children:"Configuration"})," 下。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["这些开关的命名与 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/gree/index.html",children:"Gree"})," 集成保持一致，后者通过 Wi-Fi 控制相同的功能。"]}),`
`,(0,i.jsxs)(s.h3,{id:"支持的模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的模式",children:"#"}),"支持的模式"]}),`
`,(0,i.jsxs)(s.p,{children:["气候实体除了 ",(0,i.jsx)(s.strong,{children:"Off"})," 之外，还提供您在设置期间选择的模式。打开空调会恢复其上次所处的模式。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Cool"}),"：制冷至设定温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Heat"}),"：制热至设定温度。并非所有 Gree 空调型号都具备此功能。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Dry"}),"：除湿模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Fan only"}),"：仅送风，不制热或制冷。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auto"}),"：设备自动在制热和制冷之间选择。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"风扇速度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇速度",children:"#"}),"风扇速度"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auto"}),"：设备自动选择速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Low"}),"：低风扇速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Medium"}),"：中风扇速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"High"}),"：高风扇速度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"温度范围",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度范围",children:"#"}),"温度范围"]}),`
`,(0,i.jsx)(s.p,{children:"支持的范围：16 °C 至 30 °C，步长 1 °C。"}),`
`,(0,i.jsxs)(s.h3,{id:"实体遥控器状态跟踪",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体遥控器状态跟踪",children:"#"}),"实体遥控器状态跟踪"]}),`
`,(0,i.jsx)(s.p,{children:"如果您还有红外接收器实体（来自也能接收信号的 IR 发射器），您可以在设置期间选择它。选择后，该集成会解码来自实体 Gree 空调遥控器的信号并更新实体以保持一致，从而使模式、风扇速度、目标温度以及强力、面板灯和额外风扇开关保持同步。"}),`
`,(0,i.jsxs)(s.h2,{id:"gree-infrared-自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gree-infrared-自动化示例",children:"#"}),"Gree Infrared 自动化示例"]}),`
`,(0,i.jsxs)(s.p,{children:["以下示例展示了如何自动化 Gree 空调。更多想法请参阅气候平台的",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html#list-of-actions",children:"动作参考"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化睡前为卧室制冷",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化睡前为卧室制冷",children:"#"}),"自动化：睡前为卧室制冷"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),"：时间：21:30"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"条件"}),"：数值状态：",(0,i.jsx)(s.strong,{children:"Home"})," 地理位置区域大于 0"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：设置恒温器目标温度
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Gree AC (",(0,i.jsx)(s.code,{children:"climate.gree_ac"}),")"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度"}),"：24"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HVAC 模式"}),"：Cool"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"睡前给卧室降温的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Cool the bedroom before bedtime"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "21:30:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: numeric_state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: zone.home"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 0"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.set_temperature"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.gree_ac"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        # Use 75 instead if Home Assistant uses Fahrenheit."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        temperature: 24"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        hvac_mode: cool"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化窗户打开时关闭空调",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化窗户打开时关闭空调",children:"#"}),"自动化：窗户打开时关闭空调"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：窗户打开
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：卧室窗户 (",(0,i.jsx)(s.code,{children:"binary_sensor.bedroom_window"}),")"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：设置恒温器 HVAC 模式
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Gree AC (",(0,i.jsx)(s.code,{children:"climate.gree_ac"}),")"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HVAC 模式"}),"：Off"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"窗户打开时关闭空调的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the air conditioner when the window opens"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: window.opened"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: binary_sensor.bedroom_window"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.set_hvac_mode"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.gree_ac"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        hvac_mode: "off"'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"空调的气候实体和开关使用假定状态。Home Assistant 无法验证设备的实际状态，而是跟踪最后已知的状态。"}),`
`,(0,i.jsx)(s.li,{children:"即使启用了实体遥控器状态跟踪，接收器报告的也是遥控器发送的内容，而不是设备实际执行的操作，因此两者仍可能出现偏差，例如有东西遮挡了视线时。"}),`
`,(0,i.jsx)(s.li,{children:"在空调关闭时更改目标温度或风扇速度会被记住而不是发送。它将在下一个打开设备的命令中应用。"}),`
`,(0,i.jsx)(s.li,{children:"使用实体遥控器状态跟踪时，来自遥控器的、针对您在设置期间未选择的模式的命令会被忽略，因此实体不会切换到它无法控制的模式。"}),`
`,(0,i.jsx)(s.li,{children:"每个 Gree 命令都携带设备的完整状态，因此操作一个实体也会重新发送其他实体的设置。打开或关闭开关会重新发送当前模式、目标温度和风扇速度，而更改气候实体会重新发送强力、面板灯和额外风扇设置。"}),`
`,(0,i.jsx)(s.li,{children:"在空调关闭时切换开关不会打开设备。发送的帧携带您更改的开关以及关闭状态。"}),`
`,(0,i.jsx)(s.li,{children:"已禁用的实体不会在重启后记住其对应的状态部分。如果您禁用气候实体，切换开关会以默认模式、目标温度和风扇速度发送关闭状态，这可能会关闭正在运行的设备。使用实体遥控器状态跟踪时，这种情况会持续到接收器接收到遥控器的下一个命令为止。如果您使用这些开关，请保持气候实体处于启用状态。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"使用实体遥控器时气候实体不更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用实体遥控器时气候实体不更新",children:"#"}),"使用实体遥控器时气候实体不更新"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您使用 ESPHome ",(0,i.jsx)(s.code,{children:"remote_receiver"})," 作为红外接收器，而按下实体 Gree 遥控器上的按钮时气候状态没有更新，则接收器可能正在将每个命令拆分为两个无法解码的信号。"]}),`
`,(0,i.jsxs)(s.p,{children:["Gree 协议将每个命令作为两个 IR 帧发送，帧之间有约 20.1 ms 的间隔。ESPHome ",(0,i.jsx)(s.code,{children:"remote_receiver"})," 组件默认的 ",(0,i.jsx)(s.code,{children:"idle"})," 超时为 10 ms，这会将该间隔视为传输结束，从而将命令拆分为两个单独的信号。"]}),`
`,(0,i.jsxs)(s.p,{children:["要解决此问题，请在您现有的 ESPHome ",(0,i.jsx)(s.code,{children:"remote_receiver"})," 配置中，将 ",(0,i.jsx)(s.code,{children:"idle"})," 设置为约 ",(0,i.jsx)(s.code,{children:"25ms"}),"，以便两个帧被捕获为单个信号："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"remote_receiver"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  idle"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 25ms"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"空调不响应命令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调不响应命令",children:"#"}),"空调不响应命令"]}),`
`,(0,i.jsxs)(s.p,{children:["如果气候实体在 Home Assistant 中发生了变化，但您的空调没有反应，则红外信号可能没有到达设备。请确保红外发射器对准设备的接收窗口，并且两者之间没有任何东西阻挡。更多步骤请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#the-device-does-not-respond-to-commands",children:"设备不响应命令"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"如果设备对大多数命令有反应，但对某一种模式没有反应，则您的型号可能不具备该模式。请查看您的遥控器或设备手册。"}),`
`,(0,i.jsxs)(s.h3,{id:"报告问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您需要报告问题，请启用",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，然后重新加载集成。重现问题，禁用调试日志，并将自动下载的调试日志附加到您的报告中。"]}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgree_infrared.md"]={toc:[{id:"集成的使用方式",text:"集成的使用方式",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置集成",text:"重新配置集成",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"支持的模式",text:"支持的模式",depth:3},{id:"风扇速度",text:"风扇速度",depth:3},{id:"温度范围",text:"温度范围",depth:3},{id:"实体遥控器状态跟踪",text:"实体遥控器状态跟踪",depth:3},{id:"gree-infrared-自动化示例",text:"Gree Infrared 自动化示例",depth:2},{id:"自动化睡前为卧室制冷",text:"自动化：睡前为卧室制冷",depth:3},{id:"自动化窗户打开时关闭空调",text:"自动化：窗户打开时关闭空调",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"使用实体遥控器时气候实体不更新",text:"使用实体遥控器时气候实体不更新",depth:3},{id:"空调不响应命令",text:"空调不响应命令",depth:3},{id:"报告问题",text:"报告问题",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Gree Infrared",headingTitle:"Gree Infrared",frontmatter:{title:"Gree Infrared",ha_release:2026.1,ha_domain:"gree_infrared",ha_integration_type:"device",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Assumed State",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Dr-Blank"],ha_platforms:["climate","diagnostics","switch"],description:"通过红外发射器控制 Gree 空调，并使用红外接收器接收来自 Gree 遥控器的命令的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 Gree 空调，并使用红外接收器接收来自 Gree 遥控器的命令的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);