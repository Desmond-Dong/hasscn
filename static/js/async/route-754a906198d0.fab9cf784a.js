"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[37],{ene(s,e,r){r.N(e);var d=r.r("X1"),n=r.r("l"),i=r.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...s.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(e.h1,{id:"teslemetry",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#teslemetry",children:"#"}),"Teslemetry"]}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.strong,{children:"Teslemetry"})," 集成 集成会公开连接到 ",(0,d.jsx)(e.a,{href:"https://teslemetry.com/",rel:"noopener noreferrer",target:"_blank",children:"Teslemetry"})," 订阅的 Tesla 车辆和能源站点（energy site）的各种命令和传感器。"]}),`
`,(0,d.jsxs)(e.h2,{id:"前提条件",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,d.jsxs)(e.p,{children:["您必须拥有一个带有有效订阅的 ",(0,d.jsx)(e.a,{href:"https://teslemetry.com",rel:"noopener noreferrer",target:"_blank",children:"Teslemetry"})," 账户。"]}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.a,{href:"https://teslemetry.com/docs/topics/virtualkey",rel:"noopener noreferrer",target:"_blank",children:"虚拟密钥"})," 是 Teslemetry 的公钥，通过 Tesla 应用安装在您的车辆中。车队遥测（fleet telemetry，实时流式传输）和签名车辆命令都需要它。由于几乎所有车辆都同时支持这两者，几乎所有用户都需要它：如果您的车辆支持虚拟密钥，请将其作为标准设置步骤进行安装。在此类车辆上安装该密钥之前，Home Assistant 会显示修复问题，车辆数据不会更新，其命令也会失败。密钥安装完成后，流式传输会立即开始，无需重新加载集成。不支持虚拟密钥的车辆属于例外。它们仍可使用 Teslemetry，但功能受限——数据通过轮询而非流式传输获取，且在 Tesla 允许的情况下命令不进行签名。"]}),`
`,(0,d.jsxs)(e.h2,{id:"配置",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,d.jsx)(e.p,{children:"要将 Teslemetry hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=teslemetry",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,d.jsxs)(e.details,{children:[`
`,(0,d.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,d.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[`
`,(0,d.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,d.jsxs)(e.li,{children:[`
`,(0,d.jsxs)(e.p,{children:["转到 ",(0,d.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,d.jsxs)(e.li,{children:[`
`,(0,d.jsxs)(e.p,{children:[`在右下角，选择
`,(0,d.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=teslemetry",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,d.jsxs)(e.li,{children:[`
`,(0,d.jsxs)(e.p,{children:["搜索 ",(0,d.jsx)(e.strong,{children:"Teslemetry"})," 并选择它。"]}),`
`]}),`
`,(0,d.jsxs)(e.li,{children:[`
`,(0,d.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(e.h2,{id:"蓝牙车辆控制",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙车辆控制",children:"#"}),"蓝牙车辆控制"]}),`
`,(0,d.jsxs)(e.p,{children:["默认情况下，Teslemetry 通过云端发送所有车辆命令。如果 Home Assistant 可以访问",(0,d.jsx)(e.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"蓝牙适配器"}),"，您可以通过蓝牙配对车辆，使其命令通过本地连接直接发送到汽车，并在本地连接不可用时自动回退到云端。"]}),`
`,(0,d.jsxs)(e.h3,{id:"要求",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求",children:"#"}),"要求"]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:["Home Assistant 可用的蓝牙适配器，例如内置适配器或",(0,d.jsx)(e.a,{href:"/home-assistant/connectivity/bluetooth/index.html#remote-adapters-bluetooth-proxies",children:"蓝牙代理"}),"。"]}),`
`,(0,d.jsx)(e.li,{children:"设置配对时，车辆必须在该适配器的蓝牙范围内。"}),`
`,(0,d.jsx)(e.li,{children:"车辆必须支持 Tesla 的车辆命令协议。不支持的车辆（例如某些 2021 年之前的 Model S 和 Model X 车辆）在添加本地车辆时不会显示在列表中。"}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"设置蓝牙控制",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置蓝牙控制",children:"#"}),"设置蓝牙控制"]}),`
`,(0,d.jsx)(e.p,{children:"蓝牙控制为可选功能，按车辆设置。您可以从 Teslemetry 集成中添加每辆想要本地控制的车辆。"}),`
`,(0,d.jsxs)(e.ol,{children:[`
`,(0,d.jsxs)(e.li,{children:["前往 ",(0,d.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,d.jsx)(e.strong,{children:"Teslemetry"})," 集成。"]}),`
`,(0,d.jsxs)(e.li,{children:["选择 ",(0,d.jsx)(e.strong,{children:"添加本地车辆"}),"。"]}),`
`,(0,d.jsxs)(e.li,{children:["选择您想通过蓝牙控制的账户车辆，然后选择 ",(0,d.jsx)(e.strong,{children:"提交"}),"。"]}),`
`,(0,d.jsx)(e.li,{children:"Home Assistant 会通过蓝牙查找车辆。请确保车辆在范围内，且附近的车钥匙少于三把，然后继续。"}),`
`,(0,d.jsxs)(e.li,{children:["如果车辆的密钥列表中还没有 Home Assistant 的蓝牙密钥，Home Assistant 会要求您添加它。选择 ",(0,d.jsx)(e.strong,{children:"提交"}),"，然后在约 30 秒内将您的钥匙卡轻触中控台读卡器。车辆触摸屏在等待卡片时会显示提示。如果未及时轻触卡片，请再次选择 ",(0,d.jsx)(e.strong,{children:"提交"})," 并更快地轻触。"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"每辆车只需执行一次此操作。如果 Home Assistant 的密钥之后从车辆的密钥列表中被移除，下次添加该车辆时，Home Assistant 会再次要求您轻触钥匙卡。"}),`
`,(0,d.jsx)(e.p,{children:"当车辆在蓝牙范围内时，其命令会优先使用本地连接，并在需要时自动回退到云端。这可以让锁定、解锁或闪烁灯光等命令明显更快。当车辆离开时，其命令使用云端，并在返回时自动切换回蓝牙。"}),`
`,(0,d.jsxs)(e.h3,{id:"蓝牙连接传感器",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙连接传感器",children:"#"}),"蓝牙连接传感器"]}),`
`,(0,d.jsx)(e.p,{children:"每辆为蓝牙控制配对的车辆都会获得两个诊断二进制传感器。没有蓝牙控制的车辆则没有。"}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"蓝牙"}),"：当 Home Assistant 蓝牙适配器当前能看到车辆时开启，表示汽车在范围内且可通过蓝牙访问。它并不表示 Home Assistant 已连接到车辆。它只监听车辆的蓝牙广播，因此绝不会连接或唤醒汽车。当车辆离开范围后，其广播可能需要长达约 195 秒才会被视为过期，再加上 Home Assistant 下次检查最多 300 秒，之后此传感器才会关闭。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"蓝牙会话"}),"：当 Home Assistant 与车辆之间存在打开的蓝牙连接时开启。连接仅在发送命令期间保持，因此此传感器大部分时间处于关闭状态。它默认被禁用。"]}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"移除蓝牙控制",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除蓝牙控制",children:"#"}),"移除蓝牙控制"]}),`
`,(0,d.jsx)(e.p,{children:"移除 Teslemetry 集成或单辆车的配对，会使 Home Assistant 停止通过蓝牙路由该车辆的命令，并忘记存储的蓝牙地址。它不会从车辆本身撤销 Home Assistant 的虚拟密钥。该密钥在汽车上保持授权状态，直到您在车辆上将其移除。"}),`
`,(0,d.jsx)(e.p,{children:"要完全撤销 Home Assistant 的访问权限："}),`
`,(0,d.jsxs)(e.ol,{children:[`
`,(0,d.jsxs)(e.li,{children:["坐进车内，在触摸屏上选择 ",(0,d.jsx)(e.strong,{children:"Controls"})," > ",(0,d.jsx)(e.strong,{children:"Locks"}),"。"]}),`
`,(0,d.jsx)(e.li,{children:"在密钥列表中，找到您为 Home Assistant 设置蓝牙控制时添加的那一个，并选择其垃圾桶图标。"}),`
`,(0,d.jsx)(e.li,{children:"出现提示时，通过将已认证的钥匙卡或钥匙扣轻触中控台读卡器来确认移除。"}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"如果您使用的其他应用也通过虚拟密钥连接到车辆，它们会出现在同一列表中，因此请确保移除正确的那一个。"}),`
`,(0,d.jsxs)(e.h2,{id:"本地-powerwall-控制",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地-powerwall-控制",children:"#"}),"本地 Powerwall 控制"]}),`
`,(0,d.jsx)(e.p,{children:"默认情况下，Teslemetry 通过云端发送能源站点命令。如果您的能源站点包含 Powerwall 2 或 Powerwall 3，您可以将 Home Assistant 与您的 Powerwall 配对，使其可以通过本地网络直接发送命令。本地命令更快。每当本地连接不可用时，Home Assistant 会自动回退到云端，因此您现有的基于云端的能源实体仍可正常工作。"}),`
`,(0,d.jsxs)(e.h3,{id:"要求-1",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求-1",children:"#"}),"要求"]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsx)(e.li,{children:"本地网络上可访问的 Powerwall 2 或 Powerwall 3。"}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"设置本地控制",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置本地控制",children:"#"}),"设置本地控制"]}),`
`,(0,d.jsx)(e.p,{children:"本地控制为可选功能，按能源站点添加。只有带有 Powerwall 的站点才能添加，因此仅有壁挂充电连接器或太阳能电池板的站点不会提供此选项。"}),`
`,(0,d.jsx)(e.p,{children:"要配对您的 Powerwall 或 Backup Gateway："}),`
`,(0,d.jsxs)(e.ol,{children:[`
`,(0,d.jsxs)(e.li,{children:["前往 ",(0,d.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,d.jsx)(e.strong,{children:"Teslemetry"})," 集成。"]}),`
`,(0,d.jsxs)(e.li,{children:["选择 ",(0,d.jsx)(e.strong,{children:"添加本地能源站点"}),"。"]}),`
`,(0,d.jsxs)(e.li,{children:["在 ",(0,d.jsx)(e.strong,{children:"能源站点"})," 下，选择您想通过本地网络控制其 Powerwall 的站点，然后继续。"]}),`
`,(0,d.jsxs)(e.li,{children:["在 ",(0,d.jsx)(e.strong,{children:"批准本地访问密钥"})," 步骤，将主 Powerwall 上的开/关开关拨到关闭再拨回开启，以批准 Home Assistant 的访问，然后继续。此操作只需执行一次。"]}),`
`,(0,d.jsxs)(e.li,{children:["在 ",(0,d.jsx)(e.strong,{children:"连接到您的 Powerwall 系统"})," 步骤，确认 Home Assistant 发现的本地网络地址（如有需要可编辑），并在 ",(0,d.jsx)(e.strong,{children:"密码"})," 字段中输入 Powerwall 的 Wi-Fi 密码。只需最后 5 个字符——可在 Powerwall 3 前盖后面的 QR 标签上找到，或在 Powerwall 2 的 Backup Gateway 门后找到。"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"配对完成后，Home Assistant 会存储您 Powerwall 的地址和密码，并直接向其发送能源命令，每当无法访问 Powerwall 时会自动回退到云端。"}),`
`,(0,d.jsxs)(e.p,{children:["配对的能源站点还会获得仅在本地网络上从您的 Powerwall 获取的额外实体，例如 ",(0,d.jsx)(e.strong,{children:"电网正常"})," 和 ",(0,d.jsx)(e.strong,{children:"接触器已闭合"}),"。它们在",(0,d.jsx)(e.a,{href:"#energy-sites",children:"能源站点实体表"}),"中标记为 ",(0,d.jsx)(e.strong,{children:"本地"}),"。每个实体仅在您的 Powerwall 报告其值时才会创建，并且在无法访问 Powerwall 时变为不可用。如果 Home Assistant 启动时无法访问您的 Powerwall，这些实体仍会被创建并保持不可用状态，一旦 Powerwall 响应便会自行更新，无需重新加载。"]}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.a,{href:"/home-assistant/actions/teslemetry.dispatch_battery_power/index.html",children:"调度电池电力"})," 动作（以设定功率在设定时间内为 Powerwall 充电或放电）和",(0,d.jsx)(e.a,{href:"/home-assistant/actions/teslemetry.resume_battery_operation/index.html",children:"恢复电池运行"})," 动作（使其提前恢复正常运行）适用于任何带有 Powerwall 的能源站点。在配对的能源站点上，它们会首先直接发送到您的 Powerwall，当无法访问 Powerwall 时则通过 Teslemetry 发送。"]}),`
`,(0,d.jsxs)(e.p,{children:["配对的能源站点还会获得连接到主 Powerwall 3 的每路太阳能组串的电压和电流，例如 ",(0,d.jsx)(e.strong,{children:"PV 组串 A 电压"})," 和 ",(0,d.jsx)(e.strong,{children:"PV 组串 A 电流"}),"。与其他 ",(0,d.jsx)(e.strong,{children:"本地"})," 实体一样，每个实体仅在您的 Powerwall 报告其值时才会创建。"]}),`
`,(0,d.jsx)(i.P,{type:"note",title:"Note",children:(0,d.jsx)(e.p,{children:`
移除 Teslemetry 集成不会从您的 Powerwall 系统中撤销访问密钥，因此使用相同密钥的其他应用或集成仍可正常工作。`})}),`
`,(0,d.jsxs)(e.h2,{id:"实体",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,d.jsxs)(e.p,{children:[`这些是 Teslemetry 集成中可用的实体。并非所有实体默认启用，也并非所有值始终可用。
设备追踪器平台中的实体特别需要 `,(0,d.jsx)(e.code,{children:"Vehicle location"}),` 权限范围，否则将显示为不可用。
`,(0,d.jsx)(e.strong,{children:"太阳能充电"})," 开关和 ",(0,d.jsx)(e.strong,{children:"太阳能充电下限"})," 数字实体属于 Labs 预览功能的一部分，只有在启用后才会出现，如下文",(0,d.jsx)(e.a,{href:"#charge-on-solar",children:"太阳能充电"}),`所述。
`,(0,d.jsx)(e.strong,{children:"启用保持附件电源"})," 和 ",(0,d.jsx)(e.strong,{children:"禁用保持附件电源"})," 按钮仅为固件 2025.38 或更新版本的车辆创建。"]}),`
`,(0,d.jsxs)(e.h3,{id:"车辆",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆",children:"#"}),"车辆"]}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.strong,{children:"蓝牙"})," 列标记了在车辆已配对且在 Home Assistant 蓝牙适配器范围内时，其命令可通过蓝牙控制车辆的实体。设置和要求请参见",(0,d.jsx)(e.a,{href:"#bluetooth-vehicle-control",children:"蓝牙车辆控制"}),"。"]}),`
`,(0,d.jsx)(i.P,{type:"note",title:"Note",children:(0,d.jsxs)(e.p,{children:[`
只有车辆控制会通过蓝牙发送命令。当已配对且进行流式传输的车辆在蓝牙范围内时，其通过蓝牙广播的状态也会更新 `,(0,d.jsx)(e.strong,{children:"锁"}),"、四个车门二进制传感器、",(0,d.jsx)(e.strong,{children:"充电口盖"}),"、",(0,d.jsx)(e.strong,{children:"前备箱"})," 和 ",(0,d.jsx)(e.strong,{children:"后备箱"})," 遮罩、Cybertruck 卷帘盖以及 ",(0,d.jsx)(e.strong,{children:"挡位状态"})," 传感器，与 Teslemetry 的数据流并行。所有其他状态，以及轮询车辆的所有状态，都通过 Teslemetry 的云端连接或数据流获取，即使对于标记为 ",(0,d.jsx)(e.strong,{children:"是"})," 的实体也是如此。例外情况是",(0,d.jsx)(e.a,{href:"#bluetooth-connectivity-sensors",children:"蓝牙连接传感器"}),"，它们来自 Home Assistant 自己的蓝牙适配器。当车辆超出蓝牙范围时，其命令使用云端，本地连接无法完成的单个命令会自动回退到云端。能源站点和 Wall Connector 实体不通过车辆蓝牙控制。"]})}),`





























































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"域"}),(0,d.jsx)(e.th,{children:"名称"}),(0,d.jsx)(e.th,{children:"已启用"}),(0,d.jsx)(e.th,{children:"数据"}),(0,d.jsx)(e.th,{children:"蓝牙"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"自动盲区摄像头"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"自动紧急制动关闭"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"电池加热器"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"盲区碰撞警告提示音"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"蓝牙"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"蓝牙"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"蓝牙会话"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"蓝牙"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"BMS 满充"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"制动踏板"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"车厢过热保护正在制冷"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"蜂窝网络"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"充电线缆"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"充电启用请求"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"充电口寒冷天气模式"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"充电器多相"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"行车记录仪"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"DC DC"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"预热除霜"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"驱动轨道"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"驾驶员座椅安全带警告"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"驾驶员座椅有人"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"紧急车道偏离避免"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"欧洲车辆"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"快充充电器存在"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"前排驾驶员车门"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"前排驾驶员车窗"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"前排乘客车门"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"前排乘客车窗"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"GPS 状态"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"访客模式已启用"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"危险警示灯"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"远光灯"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Homelink 附近"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"空调自动模式"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"高压互锁回路故障"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"位于收藏地点"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"位于家"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"位于工作地点"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"越野灯条"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"行车密码已启用"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"预热已启用"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"预热"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"后排显示屏空调"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"后排驾驶员车门"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"后排驾驶员车窗"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"后排乘客车门"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"后排乘客车窗"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"远程启动"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"右舵"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"预约充电待执行"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"座椅通风已启用"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"服务模式"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"限速"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"状态"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"超级充电站行程规划器"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"胎压警告左前"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"胎压警告右前"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"胎压警告左后"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"胎压警告右后"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"行程充电"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"用户在场"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Wi-Fi"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"雨刮加热"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"按钮"}),(0,d.jsx)(e.td,{children:"禁用保持附件电源"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"—"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"按钮"}),(0,d.jsx)(e.td,{children:"启用保持附件电源"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"—"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"按钮"}),(0,d.jsx)(e.td,{children:"闪烁灯光"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"—"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"按钮"}),(0,d.jsx)(e.td,{children:"HomeLink"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"—"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"按钮"}),(0,d.jsx)(e.td,{children:"鸣笛"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"—"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"按钮"}),(0,d.jsx)(e.td,{children:"无钥匙驾驶"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"—"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"按钮"}),(0,d.jsx)(e.td,{children:"播放放屁声"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"—"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"按钮"}),(0,d.jsx)(e.td,{children:"唤醒"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"—"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"空调"}),(0,d.jsx)(e.td,{children:"车厢过热保护"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"空调"}),(0,d.jsx)(e.td,{children:"空调"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"遮罩"}),(0,d.jsx)(e.td,{children:"充电口盖"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"遮罩"}),(0,d.jsx)(e.td,{children:"前备箱"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"遮罩"}),(0,d.jsx)(e.td,{children:"天窗"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"遮罩"}),(0,d.jsx)(e.td,{children:"后备箱"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"遮罩"}),(0,d.jsx)(e.td,{children:"车窗通风"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"设备追踪器"}),(0,d.jsx)(e.td,{children:"位置"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"设备追踪器"}),(0,d.jsx)(e.td,{children:"起点"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"设备追踪器"}),(0,d.jsx)(e.td,{children:"路线"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"锁"}),(0,d.jsx)(e.td,{children:"充电线缆锁"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"锁"}),(0,d.jsx)(e.td,{children:"锁"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"锁"}),(0,d.jsx)(e.td,{children:"速度限制"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"媒体播放器"}),(0,d.jsx)(e.td,{children:"媒体播放器"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"数字"}),(0,d.jsx)(e.td,{children:"充电电流"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"数字"}),(0,d.jsx)(e.td,{children:"充电限制"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"数字"}),(0,d.jsx)(e.td,{children:"太阳能充电下限"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅制冷左前"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅制冷右前"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅加热左前"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅加热右前"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅加热后排中央"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅加热左后"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅加热右后"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅加热第三排左侧"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"座椅加热第三排右侧"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"方向盘加热"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"电池电量"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"电池续航"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"BMS 状态"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"制动踏板位置"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"电芯电压最大值"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"电芯电压最小值"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"充电线缆"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"已充入电量"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"充电速率"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"充电器电流"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"充电器功率"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"充电器电压"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"充电中"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"巡航跟随距离"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"巡航设定速度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"当前限速"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"直流充电输入能量"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"直流充电功率"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"目的地"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"距到达距离"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"驾驶员温度设定"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"预估电池续航"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"外观颜色"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"快充充电器类型"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"前驱动逆变器轴转速"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"前驱动逆变器电池电压"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"前驱动逆变器散热器温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"前驱动逆变器电机电流"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"前驱动逆变器状态"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"前驱动逆变器温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"前驱动单元实际扭矩"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"前驱动单元定子温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"空调功率状态"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"理想电池续航"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"车内温度"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左侧温度请求"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"累计动能回收能量"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"重置后里程"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"里程表"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"车外温度"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"乘客温度设定"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"功率"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"后驱动逆变器轴转速"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"后驱动逆变器电池电压"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"后驱动逆变器散热器温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"后驱动逆变器电机电流"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"后驱动逆变器状态"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"后驱动逆变器温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"后驱动单元实际扭矩"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"后驱动单元定子温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左后驱动逆变器轴转速"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左后驱动逆变器电池电压"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左后驱动逆变器散热器温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左后驱动逆变器电机电流"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左后驱动逆变器状态"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左后驱动逆变器温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左后驱动单元实际扭矩"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"左后驱动单元定子温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右后驱动逆变器轴转速"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右后驱动逆变器电池电压"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右后驱动逆变器散热器温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右后驱动逆变器电机电流"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右后驱动逆变器状态"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右后驱动逆变器温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右后驱动单元实际扭矩"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右后驱动单元定子温度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"右侧温度请求"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"车顶颜色"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"预约充电模式"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"预约充电开始时间"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"预约出发时间"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"辅助驱动单元扭矩命令"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"重置后自动驾驶里程"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"哨兵模式"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"挡位状态"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"速度"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"到达时电量"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"到达时间"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"充满电时间"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"距到达时间"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"距充满电时间"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"胎压左前"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"胎压右前"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"胎压上次测量左前"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"胎压上次测量右前"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"胎压上次测量左后"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"胎压上次测量右后"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"胎压左后"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"胎压右后"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"交通延误"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"可用电池电量"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"驱动单元扭矩命令"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"自动座椅空调左侧"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"自动座椅空调右侧"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"自动方向盘加热"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"充电"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"太阳能充电"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"否"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"除霜"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"访客模式"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"哨兵模式"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"代客模式"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"更新"}),(0,d.jsx)(e.td,{children:"更新"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"两者"}),(0,d.jsx)(e.td,{children:"是"})]})]})]}),`
`,(0,d.jsxs)(e.h3,{id:"能源站点",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源站点",children:"#"}),"能源站点"]}),`













































































































































































































































































































































































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"域"}),(0,d.jsx)(e.th,{children:"名称"}),(0,d.jsx)(e.th,{children:"已启用"}),(0,d.jsx)(e.th,{children:"数据"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Backup capable"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Contactor closed"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"ESCAN firmware updating"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Grid OK"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Grid services active"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Grid services enabled"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Grid status"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Microgrid OK"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"PW3CAN firmware updating"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Site manager running"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Site running"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"二进制传感器"}),(0,d.jsx)(e.td,{children:"Storm watch active"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"日历"}),(0,d.jsx)(e.td,{children:"Buy tariff"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"日历"}),(0,d.jsx)(e.td,{children:"Sell tariff"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"数字"}),(0,d.jsx)(e.td,{children:"Backup reserve"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"数字"}),(0,d.jsx)(e.td,{children:"Off grid reserve"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"Allow export"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"选择"}),(0,d.jsx)(e.td,{children:"Operation mode"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Battery power"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Conductor power"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Consumer imported from battery"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Consumer imported from generator"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Consumer imported from grid"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Consumer imported from solar"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Generator exported"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Generator power"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid exported"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid exported from battery"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid exported from generator"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid exported from solar"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid imported"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid power"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid services exported"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid services imported"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Grid services power"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Home usage"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Island status"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Load power"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Percentage charged"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string A current"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string A voltage"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string B current"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string B voltage"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string C current"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string C voltage"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string D current"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string D voltage"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string E current"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string E voltage"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string F current"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"PV string F voltage"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Solar exported"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Solar generated"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Solar power"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Solar RGM power"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"本地"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Version"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"VPP backup reserve"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"Allow charging from grid"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"开关"}),(0,d.jsx)(e.td,{children:"Storm watch"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]})]})]}),`
`,(0,d.jsxs)(e.h3,{id:"壁挂式充电桩wall-connector",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#壁挂式充电桩wall-connector",children:"#"}),"壁挂式充电桩（Wall connector）"]}),`









































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"域"}),(0,d.jsx)(e.th,{children:"名称"}),(0,d.jsx)(e.th,{children:"已启用"}),(0,d.jsx)(e.th,{children:"数据"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Energy delivered"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式传输"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Fault state"}),(0,d.jsx)(e.td,{children:"否"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Power"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"State"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Vehicle"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"轮询"})]})]})]}),`
`,(0,d.jsxs)(e.h3,{id:"元数据",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#元数据",children:"#"}),"元数据"]}),`

















`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"域"}),(0,d.jsx)(e.th,{children:"名称"}),(0,d.jsx)(e.th,{children:"已启用"}),(0,d.jsx)(e.th,{children:"数据"})]})}),(0,d.jsx)(e.tbody,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"传感器"}),(0,d.jsx)(e.td,{children:"Teslemetry credits"}),(0,d.jsx)(e.td,{children:"是"}),(0,d.jsx)(e.td,{children:"流式传输"})]})})]}),`
`,(0,d.jsxs)(e.h2,{id:"动作列表",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,d.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,d.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,d.jsxs)(e.h2,{id:"太阳能充电",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳能充电",children:"#"}),"太阳能充电"]}),`
`,(0,d.jsx)(i.P,{type:"note",title:"Labs 预览",children:(0,d.jsxs)(e.p,{children:[`
需要 `,(0,d.jsx)(e.strong,{children:"Charge on solar"})," Labs 预览功能。请在 ",(0,d.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,d.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open Settings > System > Labs in your Home Assistant instance."})})," 中启用它。"]})}),`
`,(0,d.jsxs)(e.p,{children:["太阳能充电（Charge on solar）可让您的 Tesla 车辆在家庭有富余太阳能电力时继续充电，并在富余电力耗尽后再次暂停。当您的 Teslemetry 账户已授予 ",(0,d.jsx)(e.code,{children:"Vehicle commands"})," 权限范围时，启用 ",(0,d.jsx)(e.strong,{children:"Charge on solar"})," Labs 预览功能会为每辆车添加两个实体："]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:["一个 ",(0,d.jsx)(e.strong,{children:"Charge on solar"})," 开关，用于开启或关闭该模式。"]}),`
`,(0,d.jsxs)(e.li,{children:["一个 ",(0,d.jsx)(e.strong,{children:"Charge on solar lower limit"})," 数字实体，用于设置即使没有太阳能时车辆仍会充电到的电池百分比，以免电量过低。"]}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["太阳能充电没有单独的上限实体。它复用车辆现有的 ",(0,d.jsx)(e.strong,{children:"Charge limit"})," 数字实体作为上限，因此下限永远不会被设置为高于该值。如果您将充电上限降低到当前下限以下，下限会在车辆的下一次更新时随之降低。"]}),`
`,(0,d.jsxs)(e.p,{children:["如果您禁用该 Labs 预览功能，或 ",(0,d.jsx)(e.code,{children:"Vehicle commands"})," 权限范围不再被授予，这两个实体都会被移除，直到它们再次可用。"]}),`
`,(0,d.jsxs)(e.h2,{id:"能源仪表盘",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,d.jsx)(e.p,{children:"Tesla Fleet API 仅提供 Powerwall 和太阳能产品的功率数据。这意味着它们无法直接用于能源仪表盘。"}),`
`,(0,d.jsxs)(e.p,{children:["可以使用",(0,d.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"模板传感器（Template Sensor）"}),"从 ",(0,d.jsx)(e.code,{children:"Battery power"})," 和 ",(0,d.jsx)(e.code,{children:"Grid power"}),` 传感器计算能量流动，将正负值分离为正向输入和输出值。
然后，`,(0,d.jsx)(e.code,{children:"Load power"}),"、",(0,d.jsx)(e.code,{children:"Solar power"})," 以及模板传感器可以使用 ",(0,d.jsx)(e.a,{href:"/home-assistant/integrations/integration/index.html",children:"Riemann Sum"}),` 将其瞬时功率（kW）值转换为累计能量值（kWh），
随后即可在能源仪表盘中使用。`]}),`
`,(0,d.jsxs)(e.h2,{id:"数据更新",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,d.jsxs)(e.p,{children:["Teslemetry 根据产品不同，通过流式传输或轮询方式提供数据。上方实体表格中的 ",(0,d.jsx)(e.strong,{children:"数据"})," 列显示了每个实体的更新方式："]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"流式传输（Streaming）"}),"：数值通过实时流实时到达。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"轮询（Polling）"}),"：数值来自 Teslemetry 缓存的车辆数据。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"两者（Both）"}),"：数值可以通过流式传输或轮询到达，取决于车辆及其配置。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"本地（Local）"}),"：数值通过本地网络直接从您的 Powerwall 轮询获取。这些实体仅存在于已配对",(0,d.jsx)(e.a,{href:"#local-powerwall-control",children:"本地 Powerwall 控制"}),"的能源站点。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"—"}),"（破折号）：该实体不报告数据。按钮发送命令，因此没有数据来源。"]}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"车辆数据",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆数据",children:"#"}),"车辆数据"]}),`
`,(0,d.jsxs)(e.p,{children:["大多数车辆会将其数据实时流式传输到 Home Assistant。流式传输没有按次更新的成本，并且集成会为您设置和管理它。这些车辆不会在上方表格中获得标记为 ",(0,d.jsx)(e.strong,{children:"轮询"})," 的实体，因为那会产生持续命令点数的成本。"]}),`
`,(0,d.jsxs)(e.p,{children:["不支持流式传输的旧款车辆（某些 2021 年之前的 Model S 和 Model X 车辆）会获得除上方表格中标记为 ",(0,d.jsx)(e.strong,{children:"流式传输"})," 之外的所有实体。Teslemetry 在云端处理这些数据的轮询，作为您订阅的一部分，大约每 15 分钟一次；如果车辆符合 Tesla 的轮询折扣条件，则大约每 90 秒一次。"]}),`
`,(0,d.jsx)(e.p,{children:"集成不会唤醒处于休眠状态的车辆来获取数据。更新会暂停，直到车辆自行唤醒或您与其交互。"}),`
`,(0,d.jsxs)(e.h3,{id:"能源站点数据",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源站点数据",children:"#"}),"能源站点数据"]}),`
`,(0,d.jsxs)(e.p,{children:["能源站点的实时状态、站点信息、电价和能源历史通过 Teslemetry 数据流到达。如果您已将 Powerwall 配对用于",(0,d.jsx)(e.a,{href:"#local-powerwall-control",children:"本地控制"}),"，Home Assistant 还会每 5 秒通过本地网络直接读取其实时数值，并每 30 秒读取其备用储备和运行模式。每当无法连接到您的 Powerwall 时，Home Assistant 会改用云端数值。实体可用性仍遵循 Teslemetry 数据流。"]}),`
`,(0,d.jsxs)(e.p,{children:["对于已配对",(0,d.jsx)(e.a,{href:"#local-powerwall-control",children:"本地 Powerwall 控制"}),"的能源站点，标记为 ",(0,d.jsx)(e.strong,{children:"本地"})," 的本地状态实体（例如 ",(0,d.jsx)(e.strong,{children:"Grid OK"}),"）每 10 秒从您的 Powerwall 状态轮询一次。太阳能组串实体（例如 ",(0,d.jsx)(e.strong,{children:"PV string A voltage"}),"）每 30 秒从您的 Powerwall 轮询一次。"]}),`
`,(0,d.jsxs)(e.p,{children:["每个壁挂式充电桩的 ",(0,d.jsx)(e.strong,{children:"Energy delivered"})," 传感器是它在当天（按站点所在时区）输送的能量。当站点的壁挂式充电桩正在充电时，Teslemetry 会流式传输该数据，并在充电停止后再传输一次。充电会话计入其开始的那一天，因此持续过午夜的会话会计入前一天。"]}),`
`,(0,d.jsxs)(e.h2,{id:"已知限制",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"车辆休眠："})," 集成不会主动唤醒车辆来获取数据。但是，发送命令（例如锁定、解锁或空调控制）会唤醒车辆。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"速率限制："})," 虽然 Teslemetry 会处理与 Tesla 之间的上游速率限制，但来自激进自动化的过度轮询或命令使用可能会遇到临时的 API 限制。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"虚拟密钥："})," 有关何时需要虚拟密钥，请参阅",(0,d.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"。要进行设置，请按照 ",(0,d.jsx)(e.a,{href:"https://teslemetry.com/console",rel:"noopener noreferrer",target:"_blank",children:"Teslemetry Console"})," 上的说明操作。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"太阳能充电的假定状态："})," Tesla 的 API 目前不会从车辆反馈太阳能充电的状态，因此 ",(0,d.jsx)(e.strong,{children:"Charge on solar"})," 开关及其下限数字实体显示的是您发送的最后一条命令的状态，而不是来自车辆的确认反馈。"]}),`
`]}),`
`,(0,d.jsxs)(e.h2,{id:"故障排除",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,d.jsxs)(e.h3,{id:"无效令牌",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无效令牌",children:"#"}),"无效令牌"]}),`
`,(0,d.jsx)(e.p,{children:"如果您的 Teslemetry 身份验证令牌失效或过期，Home Assistant 会提示您重新进行身份验证。这通常需要通过集成的配置流程重新登录。"}),`
`,(0,d.jsxs)(e.h3,{id:"超时",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#超时",children:"#"}),"超时"]}),`
`,(0,d.jsxs)(e.p,{children:["超时可能由于 Home Assistant、Teslemetry、Tesla 或车辆本身之间的连接问题而发生（例如，车辆处于蜂窝信号较差的区域）。这些通常是暂时的。如果超时持续存在，请联系 ",(0,d.jsx)(e.code,{children:"support@teslemetry.com"}),"。"]}),`
`,(0,d.jsxs)(e.h3,{id:"超出流式传输配额",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#超出流式传输配额",children:"#"}),"超出流式传输配额"]}),`
`,(0,d.jsx)(e.p,{children:"每个 Teslemetry 套餐都为每辆车提供流式传输配额。如果 Home Assistant 为某辆车请求的流式传输配置超出了该配额，Teslemetry 会拒绝该配置，并且 Home Assistant 会提出一个指明该车辆的修复问题。被拒绝配置中的流式传输数值不会更新。要解决此问题，请至少执行以下操作之一，然后重新加载集成："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsx)(e.li,{children:"禁用该车辆中您不需要的实体，以便 Home Assistant 停止请求它们的字段。"}),`
`,(0,d.jsxs)(e.li,{children:["在 ",(0,d.jsx)(e.a,{href:"https://teslemetry.com/console",rel:"noopener noreferrer",target:"_blank",children:"Teslemetry Console"})," 中该车辆的 ",(0,d.jsx)(e.strong,{children:"Fields"})," 页面上，移除字段或提高其 ",(0,d.jsx)(e.strong,{children:"Minimum Interval Seconds"}),"。当被移除字段的实体处于启用状态时，Home Assistant 会再次请求该字段。"]}),`
`,(0,d.jsx)(e.li,{children:"将车辆升级到更高的 Teslemetry 套餐。"}),`
`]}),`
`,(0,d.jsxs)(e.h2,{id:"示例",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,d.jsxs)(e.h3,{id:"常见用例",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见用例",children:"#"}),"常见用例"]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"太阳能充电："})," 根据富余太阳能发电量自动调节车辆的充电电流或状态，以最大限度地利用可再生能源。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"智能预热："})," 使用日历事件或基于时间的触发器，在您出发前预热车辆座舱温度。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"自动车库门："})," 当您在导航中接近家时自动打开车库门。"]}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"自动化",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.strong,{children:"根据太阳能发电量自动充电"})}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,d.jsxs)(e.code,{children:[(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Charge Tesla from Solar"'})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.home_solar_power"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        above"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_on"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.my_tesla_charge"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" number.set_value"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" number.my_tesla_charge_current"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          value"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 16"})]})]})})}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.strong,{children:"在日历事件前预热车辆"})}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,d.jsxs)(e.code,{children:[(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Precondition for Work"'})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        offset"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "-00:15:00"'})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar.work"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" climate.turn_on"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" climate.my_tesla_climate"})]})]})})}),`
`,(0,d.jsxs)(e.h3,{id:"蓝图",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝图",children:"#"}),"蓝图"]}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.strong,{children:"根据导航打开车库门"})}),`
`,(0,d.jsx)(e.p,{children:"使用到达距离传感器准确判断您何时接近特定位置（例如您的家），并打开车库门或其他盖板（cover）实体。需要您正在导航至目的地，即使您不需要路线指引。"}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,d.jsxs)(e.code,{children:[(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"blueprint"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Teslemetry Garage Door Opener"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  author"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Brett Adams"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Opens a garage door when your Tesla is approaching"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  domain"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" automation"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  input"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    distance_to_arrival_entity"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Distance to arrival entity"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      selector"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          filter"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"integration"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" teslemetry"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              domain"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              device_class"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" distance"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    distance_to_arrival"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Distance to arrival value to trigger open"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      selector"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        number"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          min"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          max"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          step"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" any"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          mode"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" box"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    route_entity"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Route entity"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      selector"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          filter"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"integration"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" teslemetry"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              domain"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" device_tracker"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    route_zone"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Route destination"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      selector"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          filter"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"domain"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zone"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    cover_entity"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Garage door entity"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      selector"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          filter"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"domain"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"!input"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" distance_to_arrival_entity"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    below"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !input"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" distance_to_arrival"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zone.in_zone"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !input"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" route_entity"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    options"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      zone"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !input"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" route_zone"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.open_cover"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !input"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover_entity"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" restart"})]})]})})})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,d.jsx)(e,{...s,children:(0,d.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fteslemetry.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"蓝牙车辆控制",text:"蓝牙车辆控制",depth:2},{id:"要求",text:"要求",depth:3},{id:"设置蓝牙控制",text:"设置蓝牙控制",depth:3},{id:"蓝牙连接传感器",text:"蓝牙连接传感器",depth:3},{id:"移除蓝牙控制",text:"移除蓝牙控制",depth:3},{id:"本地-powerwall-控制",text:"本地 Powerwall 控制",depth:2},{id:"要求-1",text:"要求",depth:3},{id:"设置本地控制",text:"设置本地控制",depth:3},{id:"实体",text:"实体",depth:2},{id:"车辆",text:"车辆",depth:3},{id:"能源站点",text:"能源站点",depth:3},{id:"壁挂式充电桩wall-connector",text:"壁挂式充电桩（Wall connector）",depth:3},{id:"元数据",text:"元数据",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"太阳能充电",text:"太阳能充电",depth:2},{id:"能源仪表盘",text:"能源仪表盘",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"车辆数据",text:"车辆数据",depth:3},{id:"能源站点数据",text:"能源站点数据",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无效令牌",text:"无效令牌",depth:3},{id:"超时",text:"超时",depth:3},{id:"超出流式传输配额",text:"超出流式传输配额",depth:3},{id:"示例",text:"示例",depth:2},{id:"常见用例",text:"常见用例",depth:3},{id:"自动化",text:"自动化",depth:3},{id:"蓝图",text:"蓝图",depth:3}],title:"Teslemetry",headingTitle:"Teslemetry",frontmatter:{title:"Teslemetry",ha_release:2024.2,ha_domain:"teslemetry",ha_integration_type:"hub",ha_category:["Cars & EVs","Solar & batteries"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Bre77"],ha_platforms:["binary_sensor","button","calendar","climate","cover","device_tracker","diagnostics","lock","media_player","number","select","sensor","switch","update"],description:"如何在 Home Assistant 中集成 Teslemetry 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Teslemetry 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);