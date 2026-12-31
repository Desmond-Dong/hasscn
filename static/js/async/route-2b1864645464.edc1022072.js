"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vic"],{SoS(s,e,t){t.N(e);var i=t.r("X1"),a=t.r("l");function n(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...a.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"tasmota",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tasmota",children:"#"}),"Tasmota"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成允许您通过 MQTT 控制 ",(0,i.jsx)(e.a,{href:"https://tasmota.github.io/docs/",rel:"noopener noreferrer",target:"_blank",children:"Tasmota"})," 设备。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 Home Assistant 中设置好 MQTT 代理（broker）和 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT 集成"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"Tasmota 设备的 MQTT 设置已配置为与 MQTT 代理通信。"}),`
`,(0,i.jsxs)(e.li,{children:["Tasmota 设备已刷入 9.2 或更高版本（",(0,i.jsx)(e.code,{children:"tasmota-lite.bin"})," 不支持此集成）。"]}),`
`,(0,i.jsxs)(e.li,{children:["Tasmota 设备已配置为原生发现（",(0,i.jsx)(e.code,{children:"SetOption19 0"}),"）。进入 Tasmota 设备的网页界面，选择 ",(0,i.jsx)(e.strong,{children:"Tools"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Console"}),"。在显示 ",(0,i.jsx)(e.strong,{children:"Enter command"})," 占位符的位置输入或粘贴 ",(0,i.jsx)(e.code,{children:"SetOption19 0"}),"，然后按 ",(0,i.jsx)(e.strong,{children:"Return"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["虽然 Tasmota 集成支持自定义 fulltopic，但强烈建议将 fulltopic 保持为默认值。Tasmota 并不阻止设置无效或不唯一的 fulltopic，例如缺少 ",(0,i.jsx)(e.code,{children:"%prefix%"})," 或 ",(0,i.jsx)(e.code,{children:"%topic%"})," 标记的 fulltopic。"]}),`
`,(0,i.jsxs)(e.li,{children:["基于 tasmota32-webcam 的设备的 ",(0,i.jsx)(e.code,{children:"Camera"})," 功能仅在 Tasmota 设备与 Home Assistant 服务器位于同一本地网络时才受支持。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"支持 Tasmota 的按钮、风扇、灯、继电器、传感器、窗帘、开关和摄像头。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["当启用 ",(0,i.jsx)(e.code,{children:"SetOption73"})," 时，Tasmota 按钮将作为 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"automation triggers"})," 添加。不会创建 ",(0,i.jsx)(e.code,{children:"binary_sensor"})," 实体。您可以在设备屏幕上找到可用的 ",(0,i.jsx)(e.code,{children:"automation triggers"}),"。",(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/tasmota/tasmota_button_automations.png",alt:"automation triggers"})]}),`
`,(0,i.jsxs)(e.li,{children:["Tasmota 灯将作为 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"light"})," 实体添加。支持单通道调光器、RGB 灯、带色温控制的 RGB 灯以及带白色控制的 RGB 灯。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果设置为 ",(0,i.jsx)(e.code,{children:"SetOption30 0"}),"，Tasmota 继电器将作为 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"switch"})," 实体添加。如果设置为 ",(0,i.jsx)(e.code,{children:"SetOption30 1"}),"，继电器将作为 ",(0,i.jsx)(e.code,{children:"light"})," 实体添加。"]}),`
`,(0,i.jsxs)(e.li,{children:["Tasmota 传感器将作为 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"sensor"})," 实体添加。"]}),`
`,(0,i.jsxs)(e.li,{children:["Tasmota 窗帘将作为 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"cover"})," 实体添加。目前仅支持 Shutter 模式 1 至 4。不支持 Shutter 模式 5 和 Tuya 窗帘。"]}),`
`,(0,i.jsxs)(e.li,{children:["当启用 ",(0,i.jsx)(e.code,{children:"SetOption114"})," 时，Tasmota 开关将根据所使用的 ",(0,i.jsx)(e.code,{children:"switchmode"})," 作为 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"binary_sensor"})," 实体或 ",(0,i.jsx)(e.code,{children:"automation triggers"})," 添加。"]}),`
`,(0,i.jsxs)(e.li,{children:["模块配置为 ",(0,i.jsx)(e.code,{children:"iFan02"})," 或 ",(0,i.jsx)(e.code,{children:"iFan03"})," 的 Tasmota 设备中的风扇功能将作为 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"fan"})," 实体添加。不支持 Tuya 风扇。"]}),`
`,(0,i.jsxs)(e.li,{children:["搭载 ",(0,i.jsx)(e.a,{href:"https://templates.blakadder.com/ai-thinker_ESP32-CAM.html",rel:"noopener noreferrer",target:"_blank",children:"tasmota32-webcam"})," 固件的 ESP32 Tasmota 设备中的摄像头功能将作为 Home Assistant 的 ",(0,i.jsx)(e.code,{children:"Camera"})," 实体添加。请注意，此功能仅在 Tasmota 设备与 Home Assistant 服务器位于同一网络时才受支持。"]}),`
`,(0,i.jsxs)(e.li,{children:["此集成还会创建最多八个状态传感器（Status Sensor），每个包含不同的信息。所有状态传感器默认",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"处于禁用状态"}),`。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/tasmota/tasmota_status_sensors.png",alt:"iot"})]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Tasmota integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tasmota",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tasmota",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Tasmota"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"您还必须配置每个 Tasmota 设备的 MQTT 设置，以与您所使用的 MQTT 代理通信。在 host 下输入代理地址，并输入允许访问该代理的用户名/密码组合。"}),`
`,(0,i.jsxs)(e.p,{children:["如果您使用的是 Home Assistant Mosquitto Broker 应用，请先在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/users/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/users.svg",alt:"Open Settings > People in your Home Assistant instance."})})," 下创建一个新的 Home Assistant 用户。然后，在 ",(0,i.jsx)(e.strong,{children:"Tasmota"})," > ",(0,i.jsx)(e.strong,{children:"Configure MQTT"}),' 中，在 "Host" 下输入您的 Home Assistant 实例的地址，并在 "User" 和 "Password" 下输入您刚创建的 Home Assistant 用户。']})]})}function r(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...a.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(n,{...s})}):n(s)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftasmota.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"配置",text:"配置",depth:2}],title:"Tasmota",headingTitle:"Tasmota",frontmatter:{title:"Tasmota",ha_release:.117,ha_domain:"tasmota",ha_category:["DIY & makers","Plugs & switches"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@emontnemery"],ha_platforms:["binary_sensor","camera","cover","diagnostics","fan","light","sensor","switch"],description:"将 Tasmota 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Tasmota 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(e,{},{default:r})}}]);