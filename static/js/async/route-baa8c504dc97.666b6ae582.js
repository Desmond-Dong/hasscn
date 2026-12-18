"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["le"],{mko(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3","iconify-icon":"iconify-icon",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components},i=s["iconify-icon"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:["此集成通过调用 La Marzocco 云端 API 与 ",(0,n.jsx)(s.a,{href:"https://lamarzocco.com/it/en/",rel:"noopener noreferrer",target:"_blank",children:"La Marzocco"})," 咖啡机进行交互。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的 Home Assistant 主机可以执行 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/dhcp/index.html",children:"DHCP 发现"}),"，您的咖啡机将被自动发现。否则，如果您的咖啡机在 Home Assistant 主机的蓝牙范围内，并且 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成已完全加载，咖啡机也会被发现。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"要能够在 Home Assistant 中配置您的咖啡机，您需要先使用官方 La Marzocco 应用将咖啡机添加到您的账户中。"}),`
`,(0,n.jsx)(s.li,{children:"仅支持使用用户名和密码登录。如果您目前使用的是社交账号登录，则需要创建一个新的 La Marzocco 账户并将您的咖啡机转移到该账户，才能使用此集成。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 La Marzocco device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lamarzocco",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lamarzocco",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"La Marzocco"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：您用于登录 La Marzocco 应用的用户名。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：您用于登录 La Marzocco 应用的密码。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 La Marzocco 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 La Marzocco 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Use Bluetooth"})}),"：允许您手动禁用与咖啡机的蓝牙通信（如果可用）。这可用于避免较长的超时，例如当您的咖啡机只是偶尔在范围内时。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Offline mode"})}),"：允许您手动启用离线模式。需要使用蓝牙。另请参阅",(0,n.jsx)(s.a,{href:"#data-updates",children:"数据更新"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"默认情况下，此集成会从云端接收关于其总体状态的推送更新。如果无法实现，它将每 15 秒向云端查询一次咖啡机的一般信息，每 15 分钟查询一次新统计数据，每 30 分钟查询一次更新的日程安排，每 8 小时查询一次固件更新。"}),`
`,(0,n.jsxs)(s.p,{children:["如果您的主机拥有蓝牙适配器，并且您的咖啡机在范围内，集成可以通过蓝牙请求更新。集成将始终优先尝试通过蓝牙发送命令。如果咖啡机已开机，蓝牙连接将保持活跃，以便为",(0,n.jsx)(s.strong,{children:"冲煮进行中"}),"传感器启用实时更新。"]}),`
`,(0,n.jsxs)(s.p,{children:["还有一种“仅蓝牙”模式。当无法访问互联网时，或者当您启用",(0,n.jsx)(s.strong,{children:"离线模式"}),`选项时，此蓝牙模式会自动启动。
在`,(0,n.jsx)(s.strong,{children:"离线模式"}),"下，大多数实体将变为不可用。只有下表（",(0,n.jsx)(s.a,{href:"#available-platforms--entities",children:"可用平台与实体"}),"）中标记有 ",(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})," 的实体才会保持可用。在",(0,n.jsx)(s.strong,{children:"离线模式"}),"下，Home Assistant 每 60 秒向您的咖啡机请求一次更新。"]}),`
`,(0,n.jsxs)(s.h1,{id:"可用平台与实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用平台与实体",children:"#"}),"可用平台与实体"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"}),` = La Marzocco 云端
`,(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})," = 蓝牙"]}),`
`,(0,n.jsxs)(s.h2,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"按钮名称"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"可用的机型"}),(0,n.jsx)(s.th,{children:"可通过以下方式控制"})]})}),(0,n.jsx)(s.tbody,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"开始反冲洗"})}),(0,n.jsx)(s.td,{children:"在您的咖啡机上启动反冲洗过程。激活后您有 15 秒的时间来扳动冲煮杆。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})})]})})]}),`
`,(0,n.jsxs)(s.h2,{id:"数字",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`




































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"数字名称"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"可用的机型"}),(0,n.jsx)(s.th,{children:"可通过以下方式控制"}),(0,n.jsx)(s.th,{children:"备注"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"咖啡目标温度"})}),(0,n.jsx)(s.td,{children:"咖啡锅炉设置的温度"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})," ",(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})]}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"蒸汽目标温度"})}),(0,n.jsx)(s.td,{children:"蒸汽锅炉设置的温度"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"GS3 AV"}),", ",(0,n.jsx)(s.code,{children:"GS3 MP"})]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})," ",(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})]}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"智能待机时间"})}),(0,n.jsx)(s.td,{children:"咖啡机自动进入待机状态的时间（如果已启用）"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"预浸泡时间"})}),(0,n.jsx)(s.td,{children:"预浸泡的持续时间"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Linea Micra"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini R"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsxs)(s.td,{children:["仅当咖啡机处于 ",(0,n.jsx)(s.code,{children:"Preinfusion"})," 模式时可用"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"预冲煮开启时间"})}),(0,n.jsx)(s.td,{children:"预冲煮开启的持续时间"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Linea Micra"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini R"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsxs)(s.td,{children:["仅当咖啡机处于 ",(0,n.jsx)(s.code,{children:"Prebrew"})," 模式时可用"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"预冲煮关闭时间"})}),(0,n.jsx)(s.td,{children:"预冲煮等待的持续时间"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Linea Micra"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini R"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsxs)(s.td,{children:["仅当咖啡机处于 ",(0,n.jsx)(s.code,{children:"Prebrew"})," 模式时可用"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"按重量冲煮 剂量 1"})}),(0,n.jsxs)(s.td,{children:["按重量冲煮时，咖啡机在",(0,n.jsx)(s.em,{children:"剂量 1"}),"下停止的重量"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Linea Mini"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini R"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"仅当咖啡机与电子秤配对时可用"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"按重量冲煮 剂量 2"})}),(0,n.jsxs)(s.td,{children:["按重量冲煮时，咖啡机在",(0,n.jsx)(s.em,{children:"剂量 2"}),"下停止的重量"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Linea Mini"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini R"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"仅当咖啡机与电子秤配对时可用"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"开关名称"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"可用的机型"}),(0,n.jsx)(s.th,{children:"可通过以下方式控制"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"主开关"})}),(0,n.jsx)(s.td,{children:"允许您开启/关闭咖啡机"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})," ",(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"蒸汽锅炉"})}),(0,n.jsx)(s.td,{children:"允许您启用/禁用蒸汽锅炉"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"智能待机已启用"})}),(0,n.jsx)(s.td,{children:"智能待机是否开启（咖啡机将在给定时间后自动进入待机状态）"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})," ",(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})]})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"二元传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`















































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"二元传感器名称"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"可用的机型"}),(0,n.jsx)(s.th,{children:"可从以下位置获取"}),(0,n.jsx)(s.th,{children:"备注"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"水箱已空"})}),(0,n.jsx)(s.td,{children:"指示水箱是否需要加水。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"冲煮进行中"})}),(0,n.jsx)(s.td,{children:"当您正在制作咖啡时为开启状态。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})," ",(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})]}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"反冲洗已启用"})}),(0,n.jsx)(s.td,{children:"当您启动了反冲洗过程时为开启状态。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"WebSocket 已连接"})}),(0,n.jsx)(s.td,{children:"跟踪您与云端 WebSocket 的连接以获取实时更新。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"蓝牙已连接"})}),(0,n.jsx)(s.td,{children:"跟踪您通过蓝牙的连接以获取本地更新。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`






















































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"传感器名称"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"可用的机型"}),(0,n.jsx)(s.th,{children:"可从以下位置获取"}),(0,n.jsx)(s.th,{children:"备注"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"咖啡锅炉就绪时间"})}),(0,n.jsx)(s.td,{children:"指示咖啡锅炉何时可以开始冲煮。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"蒸汽锅炉就绪时间"})}),(0,n.jsx)(s.td,{children:"指示蒸汽锅炉何时可以开始冲煮。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"冲煮开始时间"})}),(0,n.jsx)(s.td,{children:"如果有冲煮正在进行，则显示该次冲煮的确切开始时间。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"制作咖啡总数"})}),(0,n.jsx)(s.td,{children:"总共制作了多少杯咖啡。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"冲洗总次数"})}),(0,n.jsx)(s.td,{children:"咖啡机冲洗了多少次。"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"上次清洁时间"})}),(0,n.jsxs)(s.td,{children:["指示咖啡机上次使用",(0,n.jsx)(s.strong,{children:"反冲洗"}),"进行清洁的时间。"]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})}),(0,n.jsx)(s.td,{children:"-"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"更新名称"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"可用的机型"}),(0,n.jsx)(s.th,{children:"可从以下位置获取"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"网关固件"})}),(0,n.jsx)(s.td,{children:"网关的固件状态"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"咖啡机固件"})}),(0,n.jsx)(s.td,{children:"咖啡机的固件状态"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"选择",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`








































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"选择名称"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"选项"}),(0,n.jsx)(s.th,{children:"可用的机型"}),(0,n.jsx)(s.th,{children:"可通过以下方式控制"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"预冲煮/预浸泡模式"})}),(0,n.jsx)(s.td,{children:"是使用预冲煮、预浸泡，还是都不使用"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Disabled"}),", ",(0,n.jsx)(s.code,{children:"Prebrew"}),", ",(0,n.jsx)(s.code,{children:"Preinfusion"})]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Linea Micra"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini"}),", ",(0,n.jsx)(s.code,{children:"GS3 AV"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"蒸汽档位"})}),(0,n.jsx)(s.td,{children:"蒸汽锅炉应运行的档位"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"1"}),",",(0,n.jsx)(s.code,{children:"2"}),",",(0,n.jsx)(s.code,{children:"3"})]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Linea Micra"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini R"})]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})," ",(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"智能待机模式"})}),(0,n.jsx)(s.td,{children:"智能待机模式，决定从哪些事件开始计算待机计时器。"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Last brewing"}),", ",(0,n.jsx)(s.code,{children:"Power on"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"all"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})," ",(0,n.jsx)(i,{inline:"",title:"Bluetooth",icon:"material-symbols:bluetooth"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"按重量冲煮剂量模式"})}),(0,n.jsx)(s.td,{children:"选择您的咖啡机的按重量冲煮模式"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Continuous"}),", ",(0,n.jsx)(s.code,{children:"Dose 1"}),", ",(0,n.jsx)(s.code,{children:"Dose 2"})]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"Linea Mini"}),", ",(0,n.jsx)(s.code,{children:"Linea Mini R"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(i,{inline:"",title:"La Marzocco Cloud",icon:"material-symbols:cloud-outline"})})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"日历",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,n.jsx)(s.p,{children:`此集成为咖啡机的自动开/关日程安排公开了一个日历。它仅显示日程安排；您无法从日历中对日程安排进行更改。
日程安排将以循环方式显示：如果您将咖啡机设置为每周一 8:00 开机并在 9:00 关机，您的日历中将出现所有周一的事件。在您禁用了自动开/关功能的日子里，日历中不会出现事件。此外，如果您全局禁用了自动开/关功能（例如，通过“自动开/关”开关），日历中将没有任何事件。`}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["目前，仅支持 ",(0,n.jsx)(s.strong,{children:"“Home”"})," 系列的设备："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"Linea Mini"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"Linea Mini R"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"Linea Micra"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"GS3 AV"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"GS3 MP"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"可能的使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可能的使用场景",children:"#"}),"可能的使用场景"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"通过语音控制您的咖啡机，让您无需打开应用即可快速更改锅炉温度。"}),`
`,(0,n.jsx)(s.li,{children:"在冲煮开始时控制您的智能咖啡秤（去皮/计时器启动）。"}),`
`,(0,n.jsx)(s.li,{children:"在冲煮进行时打开咖啡机旁边的灯。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自动化",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,n.jsx)(s.p,{children:"通过这些自动化示例开始使用。"}),`
`,(0,n.jsxs)(s.h3,{id:"咖啡机开机时打开蒸汽锅炉",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#咖啡机开机时打开蒸汽锅炉",children:"#"}),"咖啡机开机时打开蒸汽锅炉"]}),`
`,(0,n.jsx)(s.p,{children:"我经常早上喝奶制品饮品，下午喝浓缩咖啡，但总是忘记重新打开蒸汽锅炉，因此这个自动化确保在咖啡机开机时蒸汽锅炉始终处于开启状态。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Turn steamboiler on when machine is turned on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Ensure the steamboiler is on, when the machine gets turned on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.mr000000"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.mr000000_steam_boiler"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.mr000000_steam_boiler"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,n.jsx)(s.span,{className:"line"})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"仅支持 La Marzocco 原生应用账户，不支持社交账号登录（Google、Apple 和微信）"}),`
`,(0,n.jsx)(s.li,{children:"目前只能查看在 La Marzocco Home 应用中配置的日程安排，而无法从 Home Assistant 编辑日程安排。当然，您可以在 Home Assistant 中构建原生自动化来实现相同的功能。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"问题：无法连接到机器"}),`
`,(0,n.jsx)(s.p,{children:"检查 La Marzocco Home 应用，看看您是否能在那里连接到您的咖啡机。如果不能，请移除咖啡机并重新添加（按照 La Marzocco 应用中的说明操作）。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需执行额外步骤。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flamarzocco.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"数字",text:"数字",depth:2},{id:"开关",text:"开关",depth:2},{id:"二元传感器",text:"二元传感器",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"更新",text:"更新",depth:2},{id:"选择",text:"选择",depth:2},{id:"日历",text:"日历",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"可能的使用场景",text:"可能的使用场景",depth:2},{id:"自动化",text:"自动化",depth:2},{id:"咖啡机开机时打开蒸汽锅炉",text:"咖啡机开机时打开蒸汽锅炉",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"La Marzocco",headingTitle:"可用平台与实体",frontmatter:{title:"La Marzocco",ha_release:2024.2,ha_domain:"lamarzocco",ha_integration_type:"device",ha_category:["Cooking"],ha_iot_class:"Cloud Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@zweckj"],ha_platforms:["binary_sensor","button","calendar","diagnostics","number","select","sensor","switch","update"],description:"将您的 La Marzocco 咖啡机与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将您的 La Marzocco 咖啡机与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);