"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uo"],{bBY(i,e,s){s.N(e);var r=s.r("X1"),n=s.r("l");function t(i){let e={a:"a",br:"br",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...i.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"zimi",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zimi",children:"#"}),"zimi"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Zimi Cloud Controller"})," 集成 允许您将 Zimi Cloud Controller 连接到 Home Assistant，并通过此集成控制连接到 Zimi 网状网络的本地设备。"]}),`
`,(0,r.jsxs)(e.p,{children:["有关 Zimi 产品组合的详细说明，请参阅 ",(0,r.jsx)(e.a,{href:"https://zimi.life/",rel:"noopener noreferrer",target:"_blank",children:"Zimi 官网"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"此集成支持以下 Zimi 设备："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["Zimi Cloud Connect（",(0,r.jsx)(e.a,{href:"https://zimi.life/product/cloud-connect/",rel:"noopener noreferrer",target:"_blank",children:"规格链接"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"不支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"以下 Zimi 设备尚不支持："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["Zimi Matter Connect（",(0,r.jsx)(e.a,{href:"https://zimi.life/product/matter-connect/",rel:"noopener noreferrer",target:"_blank",children:"规格链接"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"此集成需要已配置的 Zimi Cloud Connect 和互联网连接才能工作。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"打开应用商店并安装 Zimi 应用。"}),`
`,(0,r.jsx)(e.li,{children:"打开 Zimi 应用，通过添加并命名所有 Zimi 设备来配置 Zimi 网络。"}),`
`,(0,r.jsx)(e.li,{children:"打开 Zimi 应用并配置一个 Zimi Cloud Connect 设备。"}),`
`,(0,r.jsx)(e.li,{children:"记下 Zimi Cloud Connect 的 IP 地址和 MAC 地址。"}),`
`,(0,r.jsx)(e.li,{children:"使用标准配置流程配置 Zimi 集成。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 zimi hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zimi",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zimi",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"zimi"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"系统将提示您通过 Home Assistant 界面配置 Zimi Cloud Connect。"}),`
`,(0,r.jsx)(e.p,{children:"如果 Zimi 发现过程成功且只有一个 Zimi Cloud Connect，则集成将在无需用户进一步输入的情况下完成配置。"}),`
`,(0,r.jsx)(e.p,{children:"如果 Zimi 发现过程成功且存在多个 Zimi Cloud Connect，则系统将提示您选择所需的 Zimi Cloud Connect。"}),`
`,(0,r.jsx)(e.p,{children:"如果 Zimi 发现过程失败（即 Zimi Cloud Connect 在本地局域网上不可达），则系统将提示您输入以下参数："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"host"})}),"：您的 Zimi Cloud Connect 的 IP 地址。您可以在路由器管理界面中找到它。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"port"})}),"：用于连接到您的 Zimi Cloud Connect 的端口号。如果未输入端口号，集成将使用默认端口。（在几乎所有部署场景中，默认端口都是正确的）"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"可以添加多个 Zimi Cloud Connect 设备。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"该集成将支持所有 Zimi 设备。请注意，命名约定和默认集成类型可能与您的预期不同。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["属于通用开关的 Zimi 设备将在 UI 中显示为开关（switch）而不是灯（light）。",(0,r.jsx)(e.strong,{children:"Identify as light for voice control"}),"（识别为灯以进行语音控制）这一信息无法通过 API 传递给 Home Assistant 以进行正确分类。有关此概念的更多详细信息，以及如何在初始集成后将设备更改为正确的类型，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/switch_as_x/index.html",children:"将开关更改为其他设备类型"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["Zimi 设备和名称将按照 HA 指南映射，如下表所示。用户可以将这些名称更改为更友好的名称——请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html",children:"自定义实体"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"添加受支持的设备时，将创建以下实体："}),`













































































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"Zimi 产品"}),(0,r.jsx)(e.th,{children:"HA 设备名称"}),(0,r.jsx)(e.th,{children:"HA 实体"}),(0,r.jsx)(e.th,{children:"HA 默认友好名称"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Blind Controller"}),(0,r.jsx)(e.td,{children:"Cover"}),(0,r.jsx)(e.td,{children:"1xCover"}),(0,r.jsx)(e.td,{children:"Cover {Name}"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Fan and Light Controller"}),(0,r.jsx)(e.td,{children:"Fan"}),(0,r.jsxs)(e.td,{children:["1xFan",(0,r.jsx)(e.br,{}),"1xSwitch"]}),(0,r.jsxs)(e.td,{children:["Fan {Name}",(0,r.jsx)(e.br,{}),"Fan {Name}"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Garage Door Controller"}),(0,r.jsx)(e.td,{children:"Cover"}),(0,r.jsxs)(e.td,{children:["1xCover",(0,r.jsx)(e.br,{}),"2xSensor"]}),(0,r.jsxs)(e.td,{children:["Garage {Name}",(0,r.jsx)(e.br,{}),"Garage {Temperature}",(0,r.jsx)(e.br,{}),"Garage {Humidity}"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Light Dimmer Switch"}),(0,r.jsx)(e.td,{children:"Light"}),(0,r.jsx)(e.td,{children:"1xLight"}),(0,r.jsx)(e.td,{children:"Light {Name}"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Multi Dimmer Switch (2 button)"}),(0,r.jsx)(e.td,{children:"Light"}),(0,r.jsx)(e.td,{children:"1xLight"}),(0,r.jsx)(e.td,{children:"Light {Name}"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Multi Dimmer Switch (4 button)"}),(0,r.jsx)(e.td,{children:"Light"}),(0,r.jsx)(e.td,{children:"2xLight"}),(0,r.jsxs)(e.td,{children:["Light {Name}",(0,r.jsx)(e.br,{}),"Light {Name}"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Multi-Purpose Switch (1 button)"}),(0,r.jsx)(e.td,{children:"Switch"}),(0,r.jsx)(e.td,{children:"1xSwitch"}),(0,r.jsx)(e.td,{children:"Switch {Name}"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Multi-Purpose Switch (2 button)"}),(0,r.jsx)(e.td,{children:"Switch"}),(0,r.jsx)(e.td,{children:"2xSwitch"}),(0,r.jsxs)(e.td,{children:["Switch {Name}",(0,r.jsx)(e.br,{}),"Switch {Name}"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Multi-Purpose Switch (3 button)"}),(0,r.jsx)(e.td,{children:"Switch"}),(0,r.jsx)(e.td,{children:"3xSwitch"}),(0,r.jsxs)(e.td,{children:["Switch {Name}",(0,r.jsx)(e.br,{}),"Switch {Name}",(0,r.jsx)(e.br,{}),"Switch {Name}"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Multi-Purpose Switch (4 button)"}),(0,r.jsx)(e.td,{children:"Switch"}),(0,r.jsx)(e.td,{children:"4xSwitch"}),(0,r.jsxs)(e.td,{children:["Switch {Name}",(0,r.jsx)(e.br,{}),"Switch {Name}",(0,r.jsx)(e.br,{}),"Switch {Name}",(0,r.jsx)(e.br,{}),"Switch {Name}"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Power Point"}),(0,r.jsx)(e.td,{children:"Outlet"}),(0,r.jsx)(e.td,{children:"2xOutlet"}),(0,r.jsx)(e.td,{children:"Outlet {Name}"})]})]})]}),`
`,(0,r.jsxs)(e.h3,{id:"zimi-卷帘cover",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zimi-卷帘cover",children:"#"}),"Zimi 卷帘（cover）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Cover 实体：基本的打开/关闭以及按百分比打开"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"zimi-风扇fan",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zimi-风扇fan",children:"#"}),"Zimi 风扇（fan）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Fan 实体：基本的开/关和速度控制"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"zimi-灯light",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zimi-灯light",children:"#"}),"Zimi 灯（light）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Light 实体：基本的开/关和亮度控制"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"zimi-传感器sensor",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zimi-传感器sensor",children:"#"}),"Zimi 传感器（sensor）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"电池电量（百分比）"}),`
`,(0,r.jsx)(e.li,{children:"车库温度"}),`
`,(0,r.jsx)(e.li,{children:"车库湿度（百分比）"}),`
`,(0,r.jsx)(e.li,{children:"室外温度"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"zimi-开关switch",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zimi-开关switch",children:"#"}),"Zimi 开关（switch）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Switch 实体：基本的开/关"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"该集成通过 Zimi API 即时接收来自 Zimi Cloud Controller 的更新。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(e.p,{children:"在 Zimi 应用中所做的实体名称更改，只有在重启后才会反映到 Home Assistant 中。这是因为实体名称仅在集成设置和 Home Assistant 启动时读取。"}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"缺少-zimi-设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#缺少-zimi-设备",children:"#"}),"缺少 Zimi 设备"]}),`
`,(0,r.jsx)(e.p,{children:"如果初始集成后缺少 Zimi 设备，您可能需要重新运行发现过程。"}),`
`,(0,r.jsx)(e.p,{children:"为此："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["转到 ",(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"设备与服务"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Zimi"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"添加集线器"}),`。
这将重新运行发现过程。`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"设备授权失败",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备授权失败",children:"#"}),"设备授权失败"]}),`
`,(0,r.jsx)(e.p,{children:"由于 Zimi Cloud Controller 的授权生命周期，该设备对授权请求实施了速率限制。如果超出这些限制（通常是在几分钟内超过 3-5 次请求），设备将暂时拒绝新的连接尝试。如果遇到此问题，您需要等待速率限制重置。"}),`
`,(0,r.jsx)(e.p,{children:"为此："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," > ",(0,r.jsx)(e.strong,{children:"Zimi"})," 中移除该集成。"]}),`
`,(0,r.jsx)(e.li,{children:"等待大约 5 分钟。"}),`
`,(0,r.jsx)(e.li,{children:"再次尝试添加该集成。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...i.components};return e?(0,r.jsx)(e,{...i,children:(0,r.jsx)(t,{...i})}):t(i)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzimi.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"zimi-卷帘cover",text:"Zimi 卷帘（cover）",depth:3},{id:"zimi-风扇fan",text:"Zimi 风扇（fan）",depth:3},{id:"zimi-灯light",text:"Zimi 灯（light）",depth:3},{id:"zimi-传感器sensor",text:"Zimi 传感器（sensor）",depth:3},{id:"zimi-开关switch",text:"Zimi 开关（switch）",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"缺少-zimi-设备",text:"缺少 Zimi 设备",depth:3},{id:"设备授权失败",text:"设备授权失败",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"zimi",headingTitle:"zimi",frontmatter:{title:"zimi",featured:!1,ha_release:2025.6,ha_domain:"zimi",related:[{url:"https://zimi.life/"}],ha_integration_type:"hub",ha_category:["Plugs & switches","Smart home hubs"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@markhannon"],ha_platforms:["cover","fan","light","sensor","switch"],description:"访问并控制您的 Zimi Cloud Controller 及其连接的基于 Zimi 的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"访问并控制您的 Zimi Cloud Controller 及其连接的基于 Zimi 的设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(e,{},{default:h})}}]);