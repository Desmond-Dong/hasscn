"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["sru"],{Fpu(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"flic",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#flic",children:"#"}),"Flic"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Flic"})," 集成 允许你通过低功耗蓝牙（BLE）将 ",(0,n.jsx)(e.a,{href:"https://flic.io/",rel:"noopener noreferrer",target:"_blank",children:"Flic"})," 智能按钮连接到 Home Assistant。Flic 按钮是无线按钮，可通过按下、双击、长按、滑动手势和旋转来触发自动化。"]}),`
`,(0,n.jsx)(e.p,{children:"例如，你可以将 Flic 按钮放在床头柜上，按一下即可关闭所有灯光；在前门旁贴一个按钮来启动你的“离家”例程；或者使用 Flic Twist 通过转动旋钮来调暗客厅灯光。"}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"支持以下 Flic 设备："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Flic 2：由 CR2032 纽扣电池供电的单按钮设备。它支持按下、双击和长按动作。"}),`
`,(0,n.jsx)(e.li,{children:"Flic Duo：由 CR2032 纽扣电池供电的双按钮设备（一个大按钮和一个小按钮）。它支持按下、双击、长按、滑动手势（向左、向右、向上和向下），以及按住按钮时旋转。"}),`
`,(0,n.jsx)(e.li,{children:"Flic Twist：由两节 AAA 电池供电的旋转旋钮，具有 12 个物理档位位置。它支持按下、双击、长按和旋转。旋转行为可通过按下旋转模式选项进行配置。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"先决条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["运行 Home Assistant 的设备上有一个可用的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/bluetooth.html",children:"蓝牙"}),"适配器。"]}),`
`,(0,n.jsx)(e.li,{children:"Flic 按钮必须处于配对模式。要进入配对模式，请确保按钮当前未连接到任何设备，然后按住按钮 6 秒；如果按钮是全新的或已恢复出厂设置，则按住 1.5 秒。按钮最多可在配对模式中保持 30 秒。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Flic device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=flic_button",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=flic_button",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Flic"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsxs)(e.p,{children:["配置选项仅适用于 Flic Twist 设备。要访问这些选项，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择你的 Twist 设备对应的 Flic 条目，然后选择 ",(0,n.jsx)(e.strong,{children:"配置"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Push twist mode"})}),"：控制按住按钮并旋转旋钮时会发生什么。",(0,n.jsx)(e.strong,{children:"Default"})," 会触发 twist 和 push-twist 增加及减少事件，这些事件会在边界处停止。",(0,n.jsx)(e.strong,{children:"Continuous"})," 的行为与 ",(0,n.jsx)(e.strong,{children:"Default"})," 类似，但数值会循环环绕而不是停止。",(0,n.jsx)(e.strong,{children:"Selector mode"})," 会触发旋转和选择器变化事件，因此旋钮的行为类似于具有不同位置的选择器。更改此选项会重新加载集成，这会改变 Twist 提供的实体和事件类型。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Flic"})," 集成提供以下实体。"]}),`
`,(0,n.jsxs)(e.h3,{id:"事件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Button"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：为按钮上的每个动作触发一个事件。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"适用于"}),"：Flic 2 和 Flic Twist。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"事件类型"}),"：",(0,n.jsx)(e.strong,{children:"Single push"}),"、",(0,n.jsx)(e.strong,{children:"Double push"}),"、",(0,n.jsx)(e.strong,{children:"Hold"}),"、",(0,n.jsx)(e.strong,{children:"Down"})," 和 ",(0,n.jsx)(e.strong,{children:"Up"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：Flic Twist 会根据按下旋转模式添加事件类型。",(0,n.jsx)(e.strong,{children:"Default"})," 和 ",(0,n.jsx)(e.strong,{children:"Continuous"})," 会添加 ",(0,n.jsx)(e.strong,{children:"Twist incremented"}),"、",(0,n.jsx)(e.strong,{children:"Twist decremented"}),"、",(0,n.jsx)(e.strong,{children:"Push-twist incremented"})," 和 ",(0,n.jsx)(e.strong,{children:"Push-twist decremented"}),"。",(0,n.jsx)(e.strong,{children:"Selector mode"})," 会添加 ",(0,n.jsx)(e.strong,{children:"Rotated clockwise"}),"、",(0,n.jsx)(e.strong,{children:"Rotated counter-clockwise"})," 和 ",(0,n.jsx)(e.strong,{children:"Selector changed"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Big button"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：为大按钮上的每个动作触发一个事件。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"适用于"}),"：Flic Duo。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"事件类型"}),"：",(0,n.jsx)(e.strong,{children:"Single push"}),"、",(0,n.jsx)(e.strong,{children:"Double push"}),"、",(0,n.jsx)(e.strong,{children:"Hold"}),"、",(0,n.jsx)(e.strong,{children:"Down"}),"、",(0,n.jsx)(e.strong,{children:"Up"}),"、",(0,n.jsx)(e.strong,{children:"Swipe left"}),"、",(0,n.jsx)(e.strong,{children:"Swipe right"}),"、",(0,n.jsx)(e.strong,{children:"Swipe up"}),"、",(0,n.jsx)(e.strong,{children:"Swipe down"}),"、",(0,n.jsx)(e.strong,{children:"Rotated clockwise"})," 和 ",(0,n.jsx)(e.strong,{children:"Rotated counter-clockwise"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Small button"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：为小按钮上的每个动作触发一个事件。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"适用于"}),"：Flic Duo。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"事件类型"}),"：与 ",(0,n.jsx)(e.strong,{children:"Big button"})," 相同的事件类型。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"数值",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数值",children:"#"}),"数值"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Twist position"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：旋钮的旋转位置，范围为 0 到 100%。设置该值会更改 Twist 跟踪的位置，其 LED 环会在你下次转动旋钮时显示该位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"适用于"}),"：处于 ",(0,n.jsx)(e.strong,{children:"Default"})," 模式的 Flic Twist。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Push-twist position"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：按住按钮期间累计的旋转位置，范围为 0 到 100%。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"适用于"}),"：处于 ",(0,n.jsx)(e.strong,{children:"Default"})," 模式的 Flic Twist。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：与 ",(0,n.jsx)(e.strong,{children:"Twist position"})," 分开跟踪，因此两者不会相互影响。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Slot 1"})," 到 ",(0,n.jsx)(e.strong,{children:"Slot 12"})]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：十二个档位位置各自的旋转位置，范围为 0 到 100%。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"适用于"}),"：处于 ",(0,n.jsx)(e.strong,{children:"Selector mode"})," 的 Flic Twist。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：每个槽位保留自己的值，因此转动旋钮只会更改当前选中的槽位。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"Continuous"})," 模式下，Twist 没有数值实体。在此模式下，其 LED 环显示旋钮的原始旋转，因此从 Home Assistant 设置的位置不会在设备上显示。"]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"Flic 按钮在事件发生时通过蓝牙立即将其推送到 Home Assistant，因此按下、长按和旋转都会立即报告。没有可配置的 轮询 间隔。"}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsx)(e.p,{children:"Flic Twist 本身不存储其旋转位置。Home Assistant 保存该位置，并在每次连接时将其发送回按钮。如果你在按钮断开连接时转动旋钮，该移动不会被报告，并且按钮重新连接后，位置会恢复为 Home Assistant 最后一次看到的值。"}),`
`,(0,n.jsx)(e.p,{children:"电池电量和固件更新尚未公开。未来版本可能会添加更多功能。"}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.h3,{id:"未发现按钮",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未发现按钮",children:"#"}),"未发现按钮"]}),`
`,(0,n.jsx)(e.p,{children:"在开始发现之前，请确保按钮处于配对模式。如果它已连接到其他设备，请先断开连接，然后按住按钮 6 秒；如果按钮是全新的或已恢复出厂设置，则按住 1.5 秒。将按钮靠近你的蓝牙适配器，然后重试。"}),`
`,(0,n.jsxs)(e.h3,{id:"配对失败",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配对失败",children:"#"}),"配对失败"]}),`
`,(0,n.jsx)(e.p,{children:"如果配对失败，请尝试以下操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"确保按钮未连接到任何设备。"}),`
`,(0,n.jsx)(e.li,{children:"确保按钮仍处于配对模式。它会在 30 秒后退出配对模式，因此在重试之前请立即将其重新置于配对模式。"}),`
`,(0,n.jsx)(e.li,{children:"将按钮移近蓝牙适配器。"}),`
`,(0,n.jsx)(e.li,{children:"如果你看到“invalid signature”错误，该按钮可能不是正品 Flic 设备。"}),`
`,(0,n.jsx)(e.li,{children:"如果仍然遇到问题，请尝试恢复出厂设置。取出并重新插入电池，然后在 5 秒内按住按钮 10 秒（Flic Duo 上的小按钮）。恢复出厂设置会移除所有配对。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"按钮频繁断开连接",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮频繁断开连接",children:"#"}),"按钮频繁断开连接"]}),`
`,(0,n.jsx)(e.p,{children:"Flic 按钮使用 BLE，可能会在空闲时断开连接以节省电量。当按钮通过蓝牙进行广播时，集成会自动重新连接。如果断开连接频繁发生，请检查按钮是否在范围内，以及是否存在蓝牙干扰。"}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准集成移除流程。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fflic_button.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"事件",text:"事件",depth:3},{id:"数值",text:"数值",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"未发现按钮",text:"未发现按钮",depth:3},{id:"配对失败",text:"配对失败",depth:3},{id:"按钮频繁断开连接",text:"按钮频繁断开连接",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Flic",headingTitle:"Flic",frontmatter:{title:"Flic",ha_categories:["buttons_remotes"],ha_release:2026.11,ha_iot_class:"Local Push",ha_config_flow:!0,ha_domain:"flic_button",ha_platforms:["event","number"],ha_integration_type:"device",ha_quality_scale:"bronze",ha_codeowners:["@50ButtonsEach"],ha_bluetooth:!0,ha_category:["Buttons & remotes"],description:"通过蓝牙将 Flic 智能按钮连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过蓝牙将 Flic 智能按钮连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);