"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mah"],{wl(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"ness-alarm",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ness-alarm",children:"#"}),"Ness Alarm"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Ness Alarm"})," 集成 集成让拥有 Ness D8x/D16x 报警系统的 Home Assistant 用户能够利用其报警系统及其传感器，为 Home Assistant 提供有关家庭的信息。Home Assistant 与报警系统之间的连接通过一个必须连接到报警系统的 IP232 模块来实现。"]}),`
`,(0,n.jsx)(e.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"二进制传感器（binary sensor）：报告区域（zone）状态"}),`
`,(0,n.jsx)(e.li,{children:"报警控制面板：报告报警状态，并可用于布防/撤防系统"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["该模块通过 ",(0,n.jsx)(e.a,{href:"https://ia802202.us.archive.org/16/items/ness-d-8x-d-16x-serial-interface.-ascii-protocol/Ness%20D8x%20D16x%20Serial%20Interface.%20ASCII%20Protocol.pdf",rel:"noopener noreferrer",target:"_blank",children:"Ness D8x/D16x ASCII 协议"}),"进行通信。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:["在安装 IP232 模块的过程中，需要为设备配置正确的设置。根据 ",(0,n.jsx)(e.a,{href:"https://ness.zendesk.com/hc/en-us/articles/360021989074-iComms-Manual",rel:"noopener noreferrer",target:"_blank",children:"iComms Manual"}),"，有 3 个关键步骤："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"为 IP232 模块设置正确的波特率（9600）。"}),`
`,(0,n.jsx)(e.li,{children:"确保设备通过 DHCP 分配的 IP 地址或静态 IP 地址保持连接。"}),`
`,(0,n.jsxs)(e.li,{children:["设置报警面板以允许串口控制。在 D8x/D16x 面板上，需要将 ",(0,n.jsx)(e.code,{children:"P 199 E"})," ",(0,n.jsx)(e.code,{children:"1E"})," 设置为 ",(0,n.jsx)(e.code,{children:"6E"})," 并设为 ",(0,n.jsx)(e.code,{children:"ON"}),"（仅 v6 及更新版本的面板支持 6E）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果步骤 1 和 2 中的设置不正确，该集成将无法与设备正常通信。如果步骤 3 中的 ",(0,n.jsx)(e.code,{children:"P 199 E"})," 配置不当，事件发生时数据将不会发送到该集成。"]}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsx)(e.p,{children:`
这些设置配置错误将导致该集成无法正常运行。`})}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Ness Alarm integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ness_alarm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ness_alarm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Ness Alarm"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Host"})}),"：IP232 模块在您家庭网络中的主机名或 IP 地址。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Port"})}),"：IP232 模块监听客户端的端口。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Infer arming state"})}),"：仅通过系统状态事件推断撤防状态。这可以解决某些面板（",(0,n.jsx)(e.code,{children:"<v5.8"}),"）在布防时会发出 ",(0,n.jsx)(e.code,{children:"update.status = []"})," 的缺陷。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"管理区域",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理区域",children:"#"}),"管理区域"]}),`
`,(0,n.jsx)(e.p,{children:"添加区域（zone）可以让您监控家中的各个独立区域，例如门、窗和移动传感器。每个区域在 Home Assistant 中都会显示为一个二进制传感器。"}),`
`,(0,n.jsx)(e.p,{children:"设置好集成后，您可以通过 UI 添加区域："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["找到 ",(0,n.jsx)(e.strong,{children:"Ness Alarm"})," 集成并选择 ",(0,n.jsx)(e.strong,{children:"Configure"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add zone"})," 以添加新区域。"]}),`
`,(0,n.jsx)(e.li,{children:"输入区域编号（1-32）并选择区域类型（设备类别）。"}),`
`,(0,n.jsx)(e.li,{children:"该区域将作为独立设备显示在 Home Assistant 中。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"您随时可以通过选择区域的配置按钮来重新配置区域的设备类别。"}),`
`,(0,n.jsxs)(e.h2,{id:"选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(e.p,{children:"要为 Ness Alarm 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"如果配置了多个 Ness Alarm 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(e.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Show arm home mode"})}),"：在报警面板上显示 ",(0,n.jsx)(e.strong,{children:"Arm home"})," 选项。默认开启。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fness_alarm.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"管理区域",text:"管理区域",depth:3},{id:"选项",text:"选项",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Ness Alarm",headingTitle:"Ness Alarm",frontmatter:{title:"Ness Alarm",ha_release:.85,ha_domain:"ness_alarm",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Alarm systems"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@nickw444","@poshy163"],ha_platforms:["alarm_control_panel","binary_sensor"],description:"将 Ness D8x/D16x 报警系统与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Ness D8x/D16x 报警系统与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);