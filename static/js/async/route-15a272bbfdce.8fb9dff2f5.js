"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ln"],{Xew(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"fujitsu-infrared",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fujitsu-infrared",children:"#"}),"Fujitsu Infrared"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Fujitsu Infrared"})," 集成允许您使用 Home Assistant 中已配置的任意红外发射器来控制兼容的 Fujitsu General 空调。如果您还设置了红外接收器，它还可以保持气候（climate）实体同步，因此当您使用实体 Fujitsu General 遥控器时，实体会随之更新。"]}),`
`,(0,i.jsx)(s.p,{children:"由于该集成通过红外通信，它以单向、“发送即忘”的方式工作：命令会发送到空调，但没有反馈通道来确认当前状态。因此该集成使用假定状态。它会记住最后发送的状态，并在重启后恢复该状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"该集成支持可通过标准 Fujitsu General 空调红外协议控制的兼容 Fujitsu General 空调。这是大多数 Fujitsu General 分体式空调所使用的协议，包括以 General 和 AirStage 名称销售的机型。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"要发送命令，您需要一个位置能够覆盖空调的红外发射器。例如，您可以使用带有红外 LED 的 ESPHome 设备。此外，您还可以选择设置一个红外接收器，以捕获来自 Fujitsu General 遥控器的命令并保持气候实体同步。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Fujitsu Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fujitsu_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fujitsu_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Fujitsu Infrared"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared emitter"})}),"：用于向空调发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好红外发射器的实体。此项为必填。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared receiver"})}),"：用于接收来自 Fujitsu General 遥控器命令的红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好红外接收器的实体。此项为可选，可使气候实体与实体遥控器保持同步。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Supported modes"})}),"：您的空调支持的运行模式。请至少选择 ",(0,i.jsx)(s.strong,{children:"Cool"}),"（制冷）、",(0,i.jsx)(s.strong,{children:"Heat"}),"（制热）、",(0,i.jsx)(s.strong,{children:"Dry"}),"（除湿）、",(0,i.jsx)(s.strong,{children:"Fan only"}),"（仅送风）和 ",(0,i.jsx)(s.strong,{children:"Heat/Cool"}),"（制热/制冷）中的一项。请查看您的遥控器或设备手册以了解其支持哪些模式。仅制冷机型没有制热功能。选择设备不支持的模式不会造成任何问题，空调只是不会响应它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Temperature steps"})}),"：仅当您的遥控器显示屏显示半度（例如 24.5）时才选择 ",(0,i.jsx)(s.strong,{children:"Half degrees"}),"（半度）。",(0,i.jsx)(s.strong,{children:"Whole degrees"}),"（整度）适用于所有机型，也是默认值。半度需要空调足够新，出厂时附带支持半度的遥控器；在较旧的机型上，这些命令会被完全忽略。无论哪种设置都能达到正确的温度，因为空调会从接收到的每条命令中读取格式。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"您设置的每台 Fujitsu General 空调设备都会创建一个气候实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Fujitsu AC"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：代表 Fujitsu General 空调，允许您使用红外命令对其进行控制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：设置 HVAC 模式、设置目标温度、设置风扇模式和设置摆风模式。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"支持的模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的模式",children:"#"}),"支持的模式"]}),`
`,(0,i.jsxs)(s.p,{children:["气候实体提供您在设置期间选择的模式，以及 ",(0,i.jsx)(s.strong,{children:"Off"}),"（关闭）。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Cool"}),"（制冷）：制冷到设定温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Heat"}),"（制热）：制热到设定温度。仅制冷机型没有此功能。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Dry"}),"（除湿）：除湿模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Fan only"}),"（仅送风）：不制热也不制冷的风扇循环。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Heat/Cool"}),"（制热/制冷）：设备自动在制热和制冷之间选择，以达到目标温度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"风扇速度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇速度",children:"#"}),"风扇速度"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auto"}),"（自动）：设备自动选择速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Quiet"}),"（安静）：最低、最安静的风扇速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Low"}),"（低）：低风扇速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Medium"}),"（中）：中风扇速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"High"}),"（高）：高风扇速度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"摆风",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摆风",children:"#"}),"摆风"]}),`
`,(0,i.jsxs)(s.p,{children:["一个设置同时控制两个导风板，有四个选项：",(0,i.jsx)(s.strong,{children:"Off"}),"（关闭）、",(0,i.jsx)(s.strong,{children:"Vertical"}),"（垂直）、",(0,i.jsx)(s.strong,{children:"Horizontal"}),"（水平）和 ",(0,i.jsx)(s.strong,{children:"Both"}),"（两者）。没有水平导风板的机型会忽略使用它的选项。"]}),`
`,(0,i.jsx)(s.p,{children:"关闭摆风会停止导风板，但停在哪个位置由空调决定，而不是由命令决定。"}),`
`,(0,i.jsxs)(s.h3,{id:"温度范围",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度范围",children:"#"}),"温度范围"]}),`
`,(0,i.jsx)(s.p,{children:"支持的范围：16 °C 到 30 °C，以 1 °C 为步进；如果您在设置期间选择了半度，则以 0.5 °C 为步进。"}),`
`,(0,i.jsx)(s.p,{children:"并非每种模式都接受整个范围。某些机型在制冷和除湿时只能降到 18 °C，但在制热时可以达到 16 °C。设备不接受的温度会被忽略，设备保持原状。"}),`
`,(0,i.jsx)(s.p,{children:"如果您的遥控器设置为华氏度，气候实体仍以 Home Assistant 配置的单位工作。来自遥控器的命令会被转换，因此实体会跟随设置为任一温标的遥控器。"}),`
`,(0,i.jsxs)(s.h3,{id:"实体遥控器状态跟踪",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体遥控器状态跟踪",children:"#"}),"实体遥控器状态跟踪"]}),`
`,(0,i.jsx)(s.p,{children:"如果您还有红外接收器实体（来自也能监听的红外发射器），您可以在设置期间选择它。选择后，该集成会解码来自实体 Fujitsu General 空调遥控器的信号并更新气候实体以保持一致，因此模式、目标温度、风扇速度和摆风设置都会保持同步。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"空调的气候实体使用假定状态。Home Assistant 无法验证设备的实际状态，而是记住它发送的最后一条命令。"}),`
`,(0,i.jsx)(s.li,{children:"即使启用了实体遥控器状态跟踪，接收器报告的也是遥控器发送的内容，而不是设备实际正在执行的操作，因此两者仍可能出现偏差，例如有东西遮挡了视线时。"}),`
`,(0,i.jsx)(s.li,{children:"在空调关闭时更改目标温度、风扇速度或摆风设置会被记住而不是发送。它会在下一条打开设备的命令中生效。"}),`
`,(0,i.jsx)(s.li,{children:"使用实体遥控器状态跟踪时，来自遥控器的、针对您在设置期间未选择的模式的命令会被忽略，因此实体不会切换到它无法控制的模式。"}),`
`,(0,i.jsx)(s.li,{children:"遥控器的其余功能，例如节能（economy）和强力（powerful）模式、导风板位置步进、定时器、室外机低噪音设置以及 10 °C 最低制热模式，均未开放。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"空调无法开启"}),`
`,(0,i.jsxs)(s.h3,{id:"症状实体已设置为某种模式但空调保持关闭",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状实体已设置为某种模式但空调保持关闭",children:"#"}),"症状：实体已设置为某种模式，但空调保持关闭"]}),`
`,(0,i.jsx)(s.p,{children:"您在 Home Assistant 中选择了一种模式，但空调没有启动。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(s.p,{children:["Fujitsu General 协议只有在命令携带专用的开机标志时才会启动处于关闭状态的设备，该集成在将实体从 ",(0,i.jsx)(s.strong,{children:"Off"})," 切换出去时会发送此标志。如果空调在 Home Assistant 未跟踪它时被实体遥控器打开或关闭，实体和设备对设备是否正在运行的认识就会不一致，下一条命令可能不包含该标志。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["将实体设置为 ",(0,i.jsx)(s.strong,{children:"Off"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"将实体重新设置为您想要的模式。这会发送一条带有开机标志的命令，使实体和设备重新同步。"}),`
`,(0,i.jsx)(s.li,{children:"为避免此问题，请设置一个红外接收器，使实体跟随实体遥控器。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"命令被忽略或仅偶尔生效"}),`
`,(0,i.jsxs)(s.h3,{id:"症状空调对来自-home-assistant-的部分或全部命令没有反应",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状空调对来自-home-assistant-的部分或全部命令没有反应",children:"#"}),"症状：空调对来自 Home Assistant 的部分或全部命令没有反应"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"红外信号无法可靠地到达室内机。红外需要发射器与室内机的接收窗口之间有清晰的视线。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保红外发射器对准室内机的接收窗口，并且路径上没有遮挡物。"}),`
`,(0,i.jsx)(s.li,{children:"发送一条命令并聆听提示音。Fujitsu General 设备在接受命令时会发出提示音，这可以确认发射器瞄准得足够好。"}),`
`,(0,i.jsxs)(s.li,{children:["有关更多步骤，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#the-device-does-not-respond-to-commands",children:"设备不响应命令"}),"。"]}),`
`]}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffujitsu_infrared.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"支持的模式",text:"支持的模式",depth:3},{id:"风扇速度",text:"风扇速度",depth:3},{id:"摆风",text:"摆风",depth:3},{id:"温度范围",text:"温度范围",depth:3},{id:"实体遥控器状态跟踪",text:"实体遥控器状态跟踪",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状实体已设置为某种模式但空调保持关闭",text:"症状：实体已设置为某种模式，但空调保持关闭",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状空调对来自-home-assistant-的部分或全部命令没有反应",text:"症状：空调对来自 Home Assistant 的部分或全部命令没有反应",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Fujitsu Infrared",headingTitle:"Fujitsu Infrared",frontmatter:{title:"Fujitsu Infrared",ha_release:2026.12,ha_domain:"fujitsu_infrared",ha_integration_type:"device",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Assumed State",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Dr-Blank"],ha_platforms:["climate"],description:"通过红外发射器控制 Fujitsu General 空调，并使用红外接收器接收来自 Fujitsu General 遥控器的命令的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 Fujitsu General 空调，并使用红外接收器接收来自 Fujitsu General 遥控器的命令的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);