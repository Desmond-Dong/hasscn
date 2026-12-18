"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zlk"],{cC(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"velux",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#velux",children:"#"}),"Velux"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 的 ",(0,r.jsx)(s.a,{href:"https://www.velux.com/",rel:"noopener noreferrer",target:"_blank",children:"Velux"})," 集成 允许您连接 Velux KLF 200 接口，从而控制 ",(0,r.jsx)(s.a,{href:"http://www.io-homecontrol.com",rel:"noopener noreferrer",target:"_blank",children:"io-homecontrol"})," 设备，例如窗户、百叶窗、灯具和开关。该集成还可以启动在 KLF 200 上配置的场景。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["KLF 200 设备需要至少 2.0.0.0 以上的固件版本。固件镜像可从",(0,r.jsx)(s.a,{href:"https://www.velux.com/klf200",rel:"noopener noreferrer",target:"_blank",children:"厂商网站"}),"获取，并通过 KLF 200 的网页界面导入。"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`确保您拥有网关无线接入点的密码。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"您可以在 KLF 200 设备底部找到印在上面的密码。"}),`
`,(0,r.jsx)(s.li,{children:"它不是网页登录密码。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`重启或重新上电 KLF 200 设备。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"您必须在设备重启后的 5 分钟内、且其 Wi-Fi 接入点仍然可见时完成配置。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`配置期间，请让 Home Assistant 保持连接到您的常规网络。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"不要连接到设备的无线接入点。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Velux hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=velux",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=velux",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Velux"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"配置过程中，系统会要求您输入主机名和密码："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Hostname"})}),"：KLF 200 网关的 IP 地址或主机名。您可以在路由器中找到它。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Password"})}),"：网关无线接入点的密码。您可以在设备底部找到印在上面的密码。它不是网页登录密码。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"请记住：您必须在重启 KLF 200 网关后的 5 分钟内完成配置。如果未能及时完成导致设置失败，请重新上电设备并重试。"}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(s.p,{children:"目前支持以下实体（entity）平台："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#button",children:"按钮"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#cover",children:"卷帘"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#light",children:"灯"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#number",children:"数字"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#scene",children:"场景"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#switch",children:"开关"})}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsx)(s.p,{children:"配备雨量传感器的 Velux 窗户会提供一个湿度二进制传感器。"}),`
`,(0,r.jsx)(s.p,{children:"雨量传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"仅为报告雨量传感器的窗户创建。"}),`
`,(0,r.jsx)(s.li,{children:"默认处于禁用状态。"}),`
`,(0,r.jsx)(s.li,{children:"每 5 分钟轮询一次，因为 KLF 200 不会自动报告雨量状态变化。"}),`
`,(0,r.jsxs)(s.li,{children:["当窗户的开度限制表明防雨保护已激活时，可能会报告 ",(0,r.jsx)(s.code,{children:"on"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"雨量传感器和开度位置限制实体使用相同的网关数据。因此，将开度限制设置为 11% 或更低，可能导致雨量传感器在没有检测到雨水时也报告为潮湿。"}),`
`,(0,r.jsxs)(s.h3,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供以下按钮："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Identify（识别）"}),"：识别按钮向选定的 Velux 设备发送 ",(0,r.jsx)(s.code,{children:"wink"})," 命令。设备会短暂移动或以其他方式指示其位置，让您能够将 Home Assistant 实体与实际的窗户、百叶窗、卷帘或其他产品对应起来。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Restart gateway（重启网关）"}),"：重启 KLF 200 网关。这是一个配置实体。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"卷帘",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卷帘",children:"#"}),"卷帘"]}),`
`,(0,r.jsx)(s.p,{children:"该集成为受支持的 KLF 200 开合设备创建卷帘（cover）实体，包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"窗户"}),`
`,(0,r.jsx)(s.li,{children:"遮阳篷"}),`
`,(0,r.jsx)(s.li,{children:"车库门"}),`
`,(0,r.jsx)(s.li,{children:"大门"}),`
`,(0,r.jsx)(s.li,{children:"卷帘门"}),`
`,(0,r.jsx)(s.li,{children:"百叶窗"}),`
`,(0,r.jsxs)(s.li,{children:[`双层卷帘门。双层卷帘门会创建三个卷帘实体：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"同时控制两层帘布的组合实体"}),`
`,(0,r.jsx)(s.li,{children:"上层帘布实体"}),`
`,(0,r.jsx)(s.li,{children:"下层帘布实体"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"所有 Velux 卷帘实体都支持："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"打开"}),`
`,(0,r.jsx)(s.li,{children:"关闭"}),`
`,(0,r.jsx)(s.li,{children:"停止"}),`
`,(0,r.jsx)(s.li,{children:"设置位置"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Open cover（打开卷帘）"}),"、",(0,r.jsx)(s.strong,{children:"Close cover（关闭卷帘）"}),"和 ",(0,r.jsx)(s.strong,{children:"Set cover position（设置卷帘位置）"}),"动作支持可选的 ",(0,r.jsx)(s.code,{children:"speed"})," 选项。可以使用 ",(0,r.jsx)(s.code,{children:"slow"})," 或 ",(0,r.jsx)(s.code,{children:"fast"}),"，或省略 ",(0,r.jsx)(s.code,{children:"speed"})," 以使用设备的默认速度。"]}),`
`,(0,r.jsx)(s.p,{children:"百叶窗还额外支持："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"打开倾斜"}),`
`,(0,r.jsx)(s.li,{children:"关闭倾斜"}),`
`,(0,r.jsx)(s.li,{children:"停止倾斜"}),`
`,(0,r.jsx)(s.li,{children:"设置倾斜位置"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"灯",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,r.jsx)(s.p,{children:"该集成支持两种类型的灯实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"开/关灯"}),"：支持打开和关闭灯。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"可调光灯"}),"：支持打开和关闭灯以及设置亮度。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"不支持色温、RGB 颜色和效果。"}),`
`,(0,r.jsxs)(s.h3,{id:"数字",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供以下数字（number）实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Exterior heating intensity（外部加热强度）"}),"：0 到 100% 的百分比，步长为 1%。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Open position limitation（开度位置限制）"}),"：卷帘设备允许的最小开度位置。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Closed position limitation（关闭位置限制）"}),"：卷帘设备允许的最大关闭位置。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["开度和关闭位置限制实体是配置实体，并且",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"。请注意，某些卷帘设备可能会拒绝设置开度或关闭限制，尝试设置时会导致错误。"]}),`
`,(0,r.jsxs)(s.h3,{id:"场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景",children:"#"}),"场景"]}),`
`,(0,r.jsx)(s.p,{children:"在 KLF 200 上配置的场景会作为 Home Assistant 场景公开，并可以从 Home Assistant 中激活。"}),`
`,(0,r.jsx)(s.p,{children:"场景在集成设置时加载。在 KLF 200 上对场景列表所做的更改，在重新加载或重启集成之前不会自动反映到 Home Assistant 中。"}),`
`,(0,r.jsxs)(s.h3,{id:"开关",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsx)(s.p,{children:"连接到 KLF 200 的开/关开关会作为开关实体公开。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(s.p,{children:"窗户开度限制的数字实体和雨量传感器二进制传感器使用来自网关的相同数据。如果您将开度限制设置为 11% 或更低，即使没有检测到雨水，雨量传感器也可能显示为潮湿。"}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]}),`
`,(0,r.jsxs)(s.h2,{id:"不支持的硬件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的硬件",children:"#"}),"不支持的硬件"]}),`
`,(0,r.jsxs)(s.h3,{id:"velux-klf-150",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#velux-klf-150",children:"#"}),"Velux KLF 150"]}),`
`,(0,r.jsx)(s.p,{children:"Velux KLF 150 不受此 集成 支持，尽管 Velux 将其宣传为已停产的 KLF 200 的替代品。与 KLF 200 不同，KLF 150 不提供 Home Assistant 可以直接通信的本地 API。"}),`
`,(0,r.jsxs)(s.p,{children:["不过，社区有一个",(0,r.jsx)(s.a,{href:"https://github.com/uncaught/gpio-shutter-bridge",rel:"noopener noreferrer",target:"_blank",children:"项目"}),"可以将 KLF 150 的 GPIO 接口与 MQTT 桥接。将此项目与额外的硬件配合使用，您可以通过 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/cover.mqtt/index.html",children:"MQTT Cover 集成"}),"控制您的 KLF 150。"]}),`
`,(0,r.jsxs)(s.h3,{id:"velux-kig-300包含在-velux-active-kix-300-套件中",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#velux-kig-300包含在-velux-active-kix-300-套件中",children:"#"}),"Velux KIG 300（包含在 Velux Active (KIX 300) 套件中）"]}),`
`,(0,r.jsxs)(s.p,{children:["Velux KIG 300 不受此 集成 支持。要将 Velux KIG 300 与 Home Assistant 集成，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller/index.html",children:"HomeKit Controller"})," 集成 来控制您的窗户和卷帘，包括窗帘。如果您是通过 Velux Active (KIX 300) 套件获得的 KIG 300，随附的 KLA 300 空气质量传感器也将受到 HomeKit Controller 集成的支持。"]}),`
`,(0,r.jsx)(s.p,{children:"使用 HomeKit 配对添加 Velux KIG 300 网关（配对码位于设备底部的贴纸上）。连接到网关的设备（包括传感器）将被自动发现并添加到 Home Assistant。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvelux.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"卷帘",text:"卷帘",depth:3},{id:"灯",text:"灯",depth:3},{id:"数字",text:"数字",depth:3},{id:"场景",text:"场景",depth:3},{id:"开关",text:"开关",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"不支持的硬件",text:"不支持的硬件",depth:2},{id:"velux-klf-150",text:"Velux KLF 150",depth:3},{id:"velux-kig-300包含在-velux-active-kix-300-套件中",text:"Velux KIG 300（包含在 Velux Active (KIX 300) 套件中）",depth:3}],title:"Velux",headingTitle:"Velux",frontmatter:{title:"Velux",ha_release:.49,ha_domain:"velux",ha_integration_type:"hub",ha_category:["Blinds & curtains"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Julius2342","@pawlizio","@wollew"],ha_platforms:["binary_sensor","button","cover","diagnostics","light","number","scene","switch"],description:"将 Velux KLF 200 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Velux KLF 200 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);