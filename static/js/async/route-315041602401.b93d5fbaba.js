"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hbu"],{N89(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),t=i.r("A");function h(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"philips-hue",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#philips-hue",children:"#"}),"Philips Hue"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Philips Hue"})," 集成 集成允许您控制和监控连接到 Hue 网桥的灯具和传感器。该集成支持："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"灯具"}),`
`,(0,n.jsx)(s.li,{children:"运动传感器（包括温度和光照传感器）"}),`
`,(0,n.jsx)(s.li,{children:"遥控器和开关（作为自动化的设备触发器，电池供电时也会作为电池传感器呈现）"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Philips Hue hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hue",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hue",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Philips Hue"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"hue-区域和房间的灯具",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hue-区域和房间的灯具",children:"#"}),"Hue 区域和房间的灯具"]}),`
`,(0,n.jsxs)(s.p,{children:["Hue 的概念基于房间（Room）和区域（Zone）。虽然底层的 Hue 灯具会直接呈现给 Home Assistant，但与 Hue 生态系统中的 ",(0,n.jsx)(s.code,{children:"grouped lights"})," 交互有时也很有用，例如同时打开/关闭一个 Hue 组中的所有灯具。"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 会自动为每个 Hue 区域和房间创建灯具，但默认情况下是禁用的。要启用它们，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"Philips Hue"})," 集成，然后启用您想要使用的分组灯具实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"渐变灯具",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#渐变灯具",children:"#"}),"渐变灯具"]}),`
`,(0,n.jsxs)(s.p,{children:["Hue 渐变灯具（例如渐变灯带）可以同时显示多种颜色。在 V2 网桥（方形）上，Home Assistant 会为渐变的每个色彩点创建一个额外的灯具实体，命名为 ",(0,n.jsx)(s.strong,{children:"Segment 1"}),"、",(0,n.jsx)(s.strong,{children:"Segment 2"})," 等。分段数量取决于灯具支持多少个色彩点。借助这些实体，您可以分别设置灯具每个部分的颜色，例如在自动化或场景中。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"每个分段只设置自己的颜色。它支持颜色，但不支持色温。打开或关闭分段以及调整其亮度会作用于整个灯具，因为 Hue 网桥无法对每个分段单独控制这些功能。"}),`
`,(0,n.jsxs)(s.li,{children:["分段实体默认是",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#hidden-entities",children:"隐藏的"}),"。针对灯具所在区域或设备的命令只会作用于主灯具，而不会作用于每个分段。要设置分段的颜色，请直接选择该分段实体，例如作为",(0,n.jsx)(s.strong,{children:"打开灯"}),"动作的目标。"]}),`
`,(0,n.jsx)(s.li,{children:"如果您同时设置多个分段的颜色，Home Assistant 会将它们一起发送到网桥。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景",children:"#"}),"场景"]}),`
`,(0,n.jsx)(s.p,{children:"您可以在 iOS 和 Android 上的官方 Hue 应用中创建、编辑和删除 Hue 场景。每个房间和区域都可以有自己的场景，并且有一个庞大的预设场景库，适用于特定氛围。这些 Hue 场景会自动导入 Home Assistant，并作为场景实体提供。不支持在 Home Assistant 中创建或编辑 Hue 场景。"}),`
`,(0,n.jsx)(s.p,{children:"当您想同时控制多个灯具时，推荐使用 Hue 场景。如果您单独控制多个灯具或使用 Home Assistant 场景，每条命令都会逐个发送到每个灯具。而 Hue 场景会以优化的方式一次性向所有灯具发送命令，带来更流畅的体验。"}),`
`,(0,n.jsxs)(s.h3,{id:"场景选择",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景选择",children:"#"}),"场景选择"]}),`
`,(0,n.jsxs)(s.p,{children:["在 V2 Hue 网桥（方形）上，每个房间和区域都有一个",(0,n.jsx)(s.strong,{children:"场景"}),"下拉菜单。它显示当前活动的场景，并允许您选择普通场景或智能场景。"]}),`
`,(0,n.jsx)(s.p,{children:"要选择场景："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(s.strong,{children:"Philips Hue"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"打开您想要控制的房间或区域的设备。"}),`
`,(0,n.jsxs)(s.li,{children:["使用",(0,n.jsx)(s.strong,{children:"场景"}),`下拉菜单选择一个场景。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"场景"}),"下拉菜单是一个选择实体，因此您可以将其添加到仪表盘中，直接从那里选择场景。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsxs)(s.p,{children:["设置集成后，可以通过前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"Philips Hue"})," 集成，然后选择",(0,n.jsx)(s.strong,{children:"配置"}),"来配置以下选项。"]}),`
`,(0,n.jsxs)(s.h3,{id:"v2-网桥方形",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#v2-网桥方形",children:"#"}),"V2 网桥（方形）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"忽略指定设备的连接状态"})}),"：选择需要忽略其连接（可用性）状态的设备。这对于电池供电的设备（如遥控器）很有用，因为它们进入休眠时会被报告为不可用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"v1-网桥圆形",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#v1-网桥圆形",children:"#"}),"V1 网桥（圆形）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"允许 Hue 组"})}),"：启用后，会为 Hue 房间创建灯具实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"允许无法连接的灯泡正确报告其状态"})}),"：启用后，允许被网桥报告为无法连接的灯泡仍然报告其最后已知的状态。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"hue-遥控器和开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hue-遥控器和开关",children:"#"}),"Hue 遥控器和开关"]}),`
`,(0,n.jsxs)(s.p,{children:["Hue 遥控器（如调光开关）是无状态设备，也就是说它们不像 Home Assistant 中的普通实体那样具有开/关状态。相反，这些设备在按下按钮时会发出 ",(0,n.jsx)(s.code,{children:"hue_event"})," 事件。您可以前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open 设置 > 工具 > 事件 in your Home Assistant instance."})})," 并订阅 ",(0,n.jsx)(s.code,{children:"hue_event"})," 来测试会收到哪些事件。了解事件数据的格式后，您就可以用它来创建自动化。"]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
Hue API 限制每个设备每秒只能产生一个事件。这意味着按钮事件被限制为每秒一个。`})}),`
`,(0,n.jsxs)(s.h2,{id:"对旧版v1hue-网桥的支持",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#对旧版v1hue-网桥的支持",children:"#"}),"对旧版（V1）Hue 网桥的支持"]}),`
`,(0,n.jsx)(s.p,{children:"Signify 发布了较新版本的 Hue 网桥（方形），旧版 V1 网桥（圆形）现已停产，不再受 Signify 支持。Home Assistant 将在技术上可行的前提下继续支持 V1 Hue 网桥，但有以下限制："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["V1 网桥不会自动创建场景实体。要在 Home Assistant 中激活 V1 网桥上的 Hue 场景，请使用 ",(0,n.jsxs)(s.a,{href:"/home-assistant/actions/hue.hue_activate_scene/index.html",children:[(0,n.jsx)(s.strong,{children:"Philips Hue: Activate scene"})," 动作"]}),"，并通过其组和场景名称来引用该场景。"]}),`
`,(0,n.jsx)(s.li,{children:"V1 网桥上设备的状态更新不是即时接收的，而是按间隔轮询。"}),`
`,(0,n.jsx)(s.li,{children:"V1 网桥不会自动为 Hue 房间创建灯具实体。您可以在集成选项中选择启用创建房间实体。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"要在 V1 网桥上激活场景："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往",(0,n.jsx)(s.strong,{children:"脚本"}),"，选择",(0,n.jsx)(s.strong,{children:"添加新脚本"})," > ",(0,n.jsx)(s.strong,{children:"添加动作"})," > ",(0,n.jsx)(s.strong,{children:"Philips Hue: Activate Scene"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"组"}),"字段中选择房间名称，在",(0,n.jsx)(s.strong,{children:"场景"}),"字段中选择场景名称。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"迁移到-hue-bridge-pro",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#迁移到-hue-bridge-pro",children:"#"}),"迁移到 Hue Bridge Pro"]}),`
`,(0,n.jsx)(s.p,{children:"Hue 应用可以将您现有的 V2 网桥（方形）迁移到 Hue Bridge Pro，包括其灯具、配件、房间、场景和自动化。Home Assistant 会自动检测此迁移。一旦 Home Assistant 在您的网络上发现新的 Hue Bridge Pro 并能够使用现有凭据连接到它，它就会将现有的集成条目移动到新网桥。您的设备、实体和自动化将继续正常工作。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在 Hue 应用中完成迁移，包括重置旧网桥。"}),`
`,(0,n.jsxs)(s.li,{children:["不要在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 下添加新发现的 Hue 网桥，也不要忽略它。添加它会创建一个包含新设备和实体的第二个集成条目。忽略它会阻止 Home Assistant 将现有条目移动到新网桥。"]}),`
`,(0,n.jsx)(s.li,{children:"如果迁移完成几分钟后您的 Hue 设备仍然不可用，请重启 Home Assistant。启动时，Home Assistant 会重新发现新网桥并完成迁移。"}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
如果您不小心忽略了新网桥，请前往 `,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，显示被忽略的集成，删除被忽略的 Philips Hue 条目，然后重启 Home Assistant。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"不通过迁移更换网桥",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不通过迁移更换网桥",children:"#"}),"不通过迁移更换网桥"]}),`
`,(0,n.jsx)(s.p,{children:"如果您在没有使用 Hue 应用迁移的情况下更换到新网桥，例如从 V1 网桥（圆形）更换到 V2 网桥，或从一个 V2 网桥更换到另一个，Home Assistant 无法检测到这一变化。现有的集成条目会继续尝试连接旧网桥。要迁移到新网桥："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["删除旧网桥的 ",(0,n.jsx)(s.strong,{children:"Philips Hue"})," 集成条目。"]}),`
`,(0,n.jsx)(s.li,{children:"添加新网桥。它通常会被自动发现，或者您可以通过其 IP 地址添加。"}),`
`,(0,n.jsx)(s.li,{children:"检查引用了 Hue 设备的自动化、脚本和仪表盘，例如 Hue 遥控器的设备触发器，因为设备 ID 会发生变化。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"V2 Hue 网桥（方形）通过其本地事件流即时向 Home Assistant 推送状态变化。V1 Hue 网桥（圆形）则按间隔轮询，因为 V1 API 不支持推送更新。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhue.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"hue-区域和房间的灯具",text:"Hue 区域和房间的灯具",depth:2},{id:"渐变灯具",text:"渐变灯具",depth:2},{id:"场景",text:"场景",depth:2},{id:"场景选择",text:"场景选择",depth:3},{id:"配置选项",text:"配置选项",depth:2},{id:"v2-网桥方形",text:"V2 网桥（方形）",depth:3},{id:"v1-网桥圆形",text:"V1 网桥（圆形）",depth:3},{id:"hue-遥控器和开关",text:"Hue 遥控器和开关",depth:2},{id:"对旧版v1hue-网桥的支持",text:"对旧版（V1）Hue 网桥的支持",depth:2},{id:"迁移到-hue-bridge-pro",text:"迁移到 Hue Bridge Pro",depth:2},{id:"不通过迁移更换网桥",text:"不通过迁移更换网桥",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Philips Hue",headingTitle:"Philips Hue",frontmatter:{title:"Philips Hue",featured:!0,ha_release:.6,ha_domain:"hue",ha_integration_type:"hub",ha_category:["Lighting systems"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@marcelveldt"],ha_platforms:["binary_sensor","diagnostics","event","light","scene","select","sensor","switch"],description:"在 Home Assistant 中设置 Philips Hue 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Philips Hue 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);