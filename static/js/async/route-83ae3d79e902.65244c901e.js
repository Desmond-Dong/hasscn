"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["awni"],{Vqg(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"specialized-turbo",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#specialized-turbo",children:"#"}),"Specialized Turbo"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Specialized Turbo"})," 集成 集成通过低功耗蓝牙将 Home Assistant 连接到 ",(0,r.jsx)(e.a,{href:"https://www.specialized.com/",rel:"noopener noreferrer",target:"_blank",children:"Specialized"})," Turbo 电动自行车。该集成从自行车读取电池、电机、骑行和系统遥测数据。"]}),`
`,(0,r.jsx)(e.p,{children:"您可以使用这些数据来跟踪电池健康状况、记录骑行信息，或创建电池充电通知。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"该集成支持配备以下蓝牙系统的 Specialized Turbo 自行车："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"TCU1"}),`
`,(0,r.jsx)(e.li,{children:"TCX1"}),`
`,(0,r.jsx)(e.li,{children:"TCX2"}),`
`,(0,r.jsx)(e.li,{children:"TCX3"}),`
`,(0,r.jsx)(e.li,{children:"TCX4"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这些系统可用于 Turbo Vado、Levo、Creo、Como 和 Tero 系列的车型。该集成支持旧版 ",(0,r.jsx)(e.code,{children:"TURBOHMI"})," 广播、现代广播，以及仅广播 ",(0,r.jsx)(e.code,{children:"WSBC..."})," 名称的自行车。"]}),`
`,(0,r.jsxs)(e.h2,{id:"不支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"该集成不支持以下设备："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"没有蓝牙的 Specialized 自行车"}),`
`,(0,r.jsx)(e.li,{children:"非 Turbo 的 Specialized 自行车"}),`
`,(0,r.jsx)(e.li,{children:"其他制造商的电动自行车"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"打开自行车电源。"}),`
`,(0,r.jsxs)(e.li,{children:["确保 Home Assistant 可以访问 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"蓝牙适配器"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"如果您使用 ESPHome 蓝牙代理，请在代理上启用活动连接。"}),`
`,(0,r.jsx)(e.li,{children:"将 Specialized 应用和其他蓝牙客户端与自行车断开连接。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"加密的自行车还需要以下其中一项："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"包含该自行车的 Specialized 账户"}),`
`,(0,r.jsx)(e.li,{children:"该自行车的 64 字符封装密钥（wrapped key）"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 仅在密钥获取期间使用您的账户密码。Home Assistant 会存储封装的自行车密钥，但不会存储密码或账户令牌。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Specialized Turbo device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=specialized_turbo",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=specialized_turbo",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Specialized Turbo"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["自行车通常会被自动发现。如果未列出，请从 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 添加该集成。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Encryption key source"})}),"：对于加密的自行车，选择您的 Specialized 账户或手动输入封装密钥。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Specialized account email"})}),"：包含该自行车的 Specialized 账户的电子邮件地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Specialized account password"})}),"：该集成在密钥获取期间将此密码发送给 Specialized。Home Assistant 不会存储它。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Wrapped key"})}),"：该自行车的 64 字符封装密钥。如果您不想使用 Specialized 账户，请使用此选项。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"蓝牙后端管理自行车配对。该集成不会请求或存储配对 PIN。"}),`
`,(0,r.jsx)(e.p,{children:"某些自行车需要在操作系统中进行确认。如果蓝牙后端无法显示此请求，请先在操作系统中配对自行车。"}),`
`,(0,r.jsxs)(e.h2,{id:"重新配置加密密钥",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置加密密钥",children:"#"}),"重新配置加密密钥"]}),`
`,(0,r.jsx)(e.p,{children:"您可以替换为加密自行车存储的密钥。在更换显示屏或出现无效密钥错误后，请使用此功能。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Specialized Turbo"})," 集成。"]}),`
`,(0,r.jsx)(e.li,{children:"打开自行车的三点菜单。"}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"选择 Specialized 账户或手动输入封装密钥。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"当存储的密钥缺失、无效或过期时，Home Assistant 会启动重新身份验证。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.h3,{id:"实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Specialized Turbo"})," 集成提供 26 个传感器实体。"]}),`
`,(0,r.jsxs)(e.h4,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Battery"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前电池电量百分比"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Battery capacity"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电池总容量（瓦时）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Battery remaining"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：剩余电池能量（瓦时）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Battery health"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电池健康状况百分比"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Battery temperature"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电池温度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Charge cycles"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电池充电循环总次数"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Battery voltage"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前电池电压"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Battery current"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前电池输入或输出电流"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Speed"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前自行车速度"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Rider power"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：骑行者输出的功率（瓦）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Motor power"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电机输出的功率（瓦）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Cadence"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：踩踏节奏（每分钟转数）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Odometer"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：自行车总行驶距离"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Motor temperature"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电机温度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Assist level"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前助力模式：关闭、Eco、Trail 或 Turbo"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"ECO assist"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：为 Eco 模式配置的助力"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Trail assist"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：为 Trail 模式配置的助力"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Turbo assist"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：为 Turbo 模式配置的助力"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Range (long)"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：长距离计算的预估续航里程"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Range (short)"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：短距离计算的预估续航里程"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Altitude"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前海拔"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Altitude gain"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：总爬升高度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Gradient"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：当前坡度百分比"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"System temperature"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：自行车系统报告的温度"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"类别"}),"：诊断"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Consumption"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：能耗（瓦时/公里）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Calories"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：骑行总能量（千卡）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备注"}),"：默认禁用"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsxs)(e.h3,{id:"电池充满电时通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池充满电时通知",children:"#"}),"电池充满电时通知"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bike battery full"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.specialized_turbo_battery"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      above"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 99"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Your bike is fully charged."'})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"电池健康状况下降时警告",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池健康状况下降时警告",children:"#"}),"电池健康状况下降时警告"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bike battery health warning"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.specialized_turbo_battery_health"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      below"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Bike battery health is at"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states("})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            'sensor.specialized_turbo_battery_health'"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          ) }}%."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Consider scheduling a service."})})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"当自行车处于唤醒状态且在范围内时，该集成会保持活动的蓝牙连接。自行车通过蓝牙通知发送遥测数据的变化。"}),`
`,(0,r.jsx)(e.p,{children:"该集成还会定期请求遥测数据。此请求可获取自行车不会通过通知发送的值。"}),`
`,(0,r.jsx)(e.p,{children:"如果连接中断，实体会变为不可用。该集成在收到自行车的另一条广播后会重新连接。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"蓝牙范围"}),"：自行车必须靠近蓝牙适配器。典型范围为 5 到 10 米。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"一次只能一个连接"}),"：在 Home Assistant 连接之前，请断开 Specialized 应用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"只读访问"}),"：该集成无法更改助力、调校或自行车配置。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"睡眠模式"}),"：自行车进入睡眠时会停止蓝牙通信。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"加密设置"}),"：账户密钥获取在设置或重新身份验证期间需要互联网访问。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"蓝牙代理"}),"：某些 ESPHome 代理无法完成操作系统配对请求。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"从自定义集成迁移",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从自定义集成迁移",children:"#"}),"从自定义集成迁移"]}),`
`,(0,r.jsx)(e.p,{children:"内置集成与来自 Marketplace（以前称为 HACS）的自定义集成使用相同的域名和实体唯一 ID。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"将自定义集成更新到 0.6.0 或更高版本。"}),`
`,(0,r.jsx)(e.li,{children:"重启 Home Assistant。"}),`
`,(0,r.jsxs)(e.li,{children:["从配置文件夹中的 ",(0,r.jsx)(e.code,{children:"custom_components"})," 文件夹删除 ",(0,r.jsx)(e.code,{children:"specialized_turbo"})," 文件夹。不要从 Marketplace 卸载该集成，因为 Marketplace 只会将其与其配置条目一起卸载。"]}),`
`,(0,r.jsx)(e.li,{children:"不要删除 Specialized Turbo 配置条目。"}),`
`,(0,r.jsx)(e.li,{children:"使用包含核心集成的版本重启 Home Assistant。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 会保留配置条目、加密的自行车密钥和实体注册表条目。"}),`
`,(0,r.jsx)(e.p,{children:"Marketplace 可能仍会将该自定义集成为已安装状态。不要从 Marketplace 为其安装更新，因为那会重新安装自定义集成并替换内置集成。"}),`
`,(0,r.jsxs)(e.h2,{id:"隐私",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#隐私",children:"#"}),"隐私"]}),`
`,(0,r.jsx)(e.p,{children:"在加密自行车设置期间，该集成可能会联系 Specialized。此请求会为所选自行车获取封装密钥。"}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 不会存储 Specialized 账户密码或账户令牌。"}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"未发现自行车",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未发现自行车",children:"#"}),"未发现自行车"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状设置期间未列出自行车",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置期间未列出自行车",children:"#"}),"症状：设置期间未列出自行车"]}),`
`,(0,r.jsx)(e.p,{children:"自行车可能处于睡眠状态、超出范围，或对蓝牙适配器不可用。"}),`
`,(0,r.jsxs)(e.h5,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"打开自行车电源。"}),`
`,(0,r.jsx)(e.li,{children:"将自行车移近蓝牙适配器。"}),`
`,(0,r.jsx)(e.li,{children:"确保蓝牙集成可用。"}),`
`,(0,r.jsx)(e.li,{children:"如果您使用 ESPHome 代理，请确保已启用活动连接。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["较旧的自行车可能仅广播 ",(0,r.jsx)(e.code,{children:"WSBC..."})," 名称。该集成支持此名称，并在连接后选择协议。"]}),`
`,(0,r.jsxs)(e.h3,{id:"自行车无法连接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自行车无法连接",children:"#"}),"自行车无法连接"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状设置报告无法完成自行车连接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置报告无法完成自行车连接",children:"#"}),"症状：设置报告无法完成自行车连接"]}),`
`,(0,r.jsx)(e.p,{children:"另一个蓝牙客户端可能占用了连接。蓝牙后端也可能需要操作系统配对。"}),`
`,(0,r.jsxs)(e.h5,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"将 Specialized 应用与自行车断开连接。"}),`
`,(0,r.jsx)(e.li,{children:"从操作系统中移除旧的自行车配对。"}),`
`,(0,r.jsx)(e.li,{children:"在操作系统中配对自行车。"}),`
`,(0,r.jsx)(e.li,{children:"再次启动 Home Assistant 设置。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果您使用 ESPHome 代理，请尽可能通过本地蓝牙适配器完成首次配对。"}),`
`,(0,r.jsxs)(e.h3,{id:"传感器实体不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体不可用",children:"#"}),"传感器实体不可用"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状所有自行车传感器实体显示-不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状所有自行车传感器实体显示-不可用",children:"#"}),"症状：所有自行车传感器实体显示 ",(0,r.jsx)(e.strong,{children:"不可用"})]}),`
`,(0,r.jsx)(e.p,{children:"自行车可能处于睡眠状态、超出范围，或与 Home Assistant 断开连接。"}),`
`,(0,r.jsxs)(e.h5,{id:"解决方法-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"唤醒自行车。"}),`
`,(0,r.jsx)(e.li,{children:"将自行车移近蓝牙适配器。"}),`
`,(0,r.jsx)(e.li,{children:"断开其他蓝牙客户端。"}),`
`,(0,r.jsxs)(e.li,{children:["从 ",(0,r.jsx)(e.strong,{children:"Settings"})," > ",(0,r.jsx)(e.strong,{children:"Devices & services"})," 重新加载该集成。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"加密密钥不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加密密钥不可用",children:"#"}),"加密密钥不可用"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状设置无法获取或使用自行车密钥",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置无法获取或使用自行车密钥",children:"#"}),"症状：设置无法获取或使用自行车密钥"]}),`
`,(0,r.jsx)(e.p,{children:"账户凭据可能不正确。Specialized 服务也可能不可用。"}),`
`,(0,r.jsxs)(e.h5,{id:"解决方法-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"确保 Home Assistant 可以访问互联网。"}),`
`,(0,r.jsx)(e.li,{children:"确保自行车存在于 Specialized 账户中。"}),`
`,(0,r.jsx)(e.li,{children:"重新输入账户凭据。"}),`
`,(0,r.jsx)(e.li,{children:"如果账户获取失败，请手动输入封装密钥。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"列出了多个-wsbc-设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#列出了多个-wsbc-设备",children:"#"}),"列出了多个 ",(0,r.jsx)(e.code,{children:"WSBC..."})," 设备"]}),`
`,(0,r.jsx)(e.p,{children:"某些自行车会暴露多个蓝牙端点。选择当前存在、信号较新且接受配对的端点。"}),`
`,(0,r.jsxs)(e.p,{children:["信号强度为 ",(0,r.jsx)(e.code,{children:"-127"})," 的端点可能已过期或不可用。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fspecialized_turbo.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置加密密钥",text:"重新配置加密密钥",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"传感器",text:"传感器",depth:4},{id:"自动化示例",text:"自动化示例",depth:2},{id:"电池充满电时通知",text:"电池充满电时通知",depth:3},{id:"电池健康状况下降时警告",text:"电池健康状况下降时警告",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"从自定义集成迁移",text:"从自定义集成迁移",depth:2},{id:"隐私",text:"隐私",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"未发现自行车",text:"未发现自行车",depth:3},{id:"症状设置期间未列出自行车",text:"症状：设置期间未列出自行车",depth:4},{id:"自行车无法连接",text:"自行车无法连接",depth:3},{id:"症状设置报告无法完成自行车连接",text:"症状：设置报告无法完成自行车连接",depth:4},{id:"传感器实体不可用",text:"传感器实体不可用",depth:3},{id:"症状所有自行车传感器实体显示-不可用",text:"症状：所有自行车传感器实体显示 **不可用**",depth:4},{id:"加密密钥不可用",text:"加密密钥不可用",depth:3},{id:"症状设置无法获取或使用自行车密钥",text:"症状：设置无法获取或使用自行车密钥",depth:4},{id:"列出了多个-wsbc-设备",text:"列出了多个 `WSBC...` 设备",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Specialized Turbo",headingTitle:"Specialized Turbo",frontmatter:{title:"Specialized Turbo",ha_release:2026.9,ha_domain:"specialized_turbo",related:[{docs:"/integrations/bluetooth/"},{title:"Bluetooth"}],ha_integration_type:"device",ha_category:["Bikes & scooters"],ha_iot_class:"Local Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@JamieMagee"],ha_platforms:["sensor"],description:"在 Home Assistant 中通过低功耗蓝牙（Bluetooth Low Energy）读取 Specialized Turbo 电动自行车的遥测数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中通过低功耗蓝牙（Bluetooth Low Energy）读取 Specialized Turbo 电动自行车的遥测数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);