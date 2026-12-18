"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mh9"],{oR(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function l(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"indevolt",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#indevolt",children:"#"}),"Indevolt"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Indevolt"})," 集成 集成使 Home Assistant 能够与您的 ",(0,n.jsx)(s.a,{href:"https://www.indevolt.com/",rel:"noopener noreferrer",target:"_blank",children:"Indevolt"})," 储能设备进行直接的本地通信。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsx)(s.p,{children:"通过此集成，您可以实时监控能源生产、消耗和电池状态。您还可以管理电池工作模式、控制实时充放电行为，以及配置功率限制和其他电池保护设置。"}),`
`,(0,n.jsx)(s.p,{children:"除了基本的监控功能外，Indevolt 集成还支持在 Home Assistant 中实现高级能源管理自动化。例如，您可以："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"根据太阳能发电预测优化电池充放电"}),`
`,(0,n.jsx)(s.li,{children:"自动调整能源模式，以利用波动的电价"}),`
`,(0,n.jsx)(s.li,{children:"在高峰电价时段通过动态限制输出功率来防止向电网馈电"}),`
`,(0,n.jsx)(s.li,{children:"在适用情况下通过调整放电限制，为备用场景保持最低电池电量"}),`
`,(0,n.jsx)(s.li,{children:"将电池行为与其他 Home Assistant 能源设备协调，实现全屋优化"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"此集成支持以下设备："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"BK1600 / BK1600 Ultra"}),`
`,(0,n.jsx)(s.li,{children:"SolidFlex 1200"}),`
`,(0,n.jsx)(s.li,{children:"SolidFlex 2000 / PowerFlex 2000"}),`
`,(0,n.jsx)(s.li,{children:"SolidFlex 3000 / PowerFlex 3000"}),`
`,(0,n.jsx)(s.li,{children:"SolidFlex 3600 / PowerFlex 3600"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"将您的 Indevolt 设备和 Home Assistant 连接到同一本地网络。"}),`
`,(0,n.jsx)(s.li,{children:"确保 Indevolt 设备已通电并已获取网络 IP 地址。"}),`
`,(0,n.jsxs)(s.li,{children:["在 Indevolt 应用中，启用 ",(0,n.jsx)(s.strong,{children:"Local API"})," 并将协议设置为 ",(0,n.jsx)(s.code,{children:"http"}),"。"]}),`
`]}),`
`,`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Indevolt device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=indevolt",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=indevolt",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Indevolt"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：您设备的 IP 地址。您可以在路由器或 Indevolt 应用中找到它。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["默认情况下，Indevolt 传感器每 30 秒更新一次。您可以在系统选项中禁用轮询，并使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:"update entity"})," 动作来定义自己的更新频率。"]}),`
`,(0,n.jsx)(s.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,n.jsx)(s.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,n.jsxs)(s.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(s.strong,{children:"系统选项"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["关闭",(0,n.jsx)(s.strong,{children:"启用变更轮询"}),"，然后选择",(0,n.jsx)(s.strong,{children:"更新"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"添加动作"}),"，选择",(0,n.jsx)(s.strong,{children:"按类型"}),"，选择",(0,n.jsx)(s.strong,{children:"执行动作"}),"，然后选择",(0,n.jsx)(s.strong,{children:"执行动作"}),"旁边的 ",(0,n.jsx)(s.strong,{children:"+"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"动作"}),"下，搜索并选择",(0,n.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,n.jsx)(s.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"Indevolt 集成提供用于监控您设备的传感器（只读）。"}),`
`,(0,n.jsxs)(s.h3,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsx)(s.p,{children:"以下按钮实体允许直接从 Home Assistant 触发设备操作。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"启用待机模式"}),"：将电池置于待机模式，暂停电池充电和放电。更改能源模式即可恢复正常电池活动。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.h4,{id:"所有世代",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有世代",children:"#"}),"所有世代"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"额定容量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"设备模式（设备的整体设置，例如独立/集群）"}),`
`,(0,n.jsx)(s.li,{children:"能源模式（电池和能源管理策略，例如自用电优先/基于电价的策略）"}),`
`,(0,n.jsx)(s.li,{children:"设备加热状态（第一代专属，开/关）"}),`
`,(0,n.jsx)(s.li,{children:"实时模式"}),`
`,(0,n.jsx)(s.li,{children:"实时功率限制（W）"}),`
`,(0,n.jsx)(s.li,{children:"实时目标 SOC（%）"}),`
`,(0,n.jsx)(s.li,{children:"直流输入电压（2 通道，V）"}),`
`,(0,n.jsx)(s.li,{children:"直流输入电流（2 通道，A）"}),`
`,(0,n.jsx)(s.li,{children:"直流输入功率（2 通道，W）"}),`
`,(0,n.jsx)(s.li,{children:"当日发电量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"累计发电量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"交流输入总功率（W）"}),`
`,(0,n.jsx)(s.li,{children:"交流输入总能量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"交流输出总功率（W）"}),`
`,(0,n.jsx)(s.li,{children:"交流输出总能量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"直流输出总功率（W）"}),`
`,(0,n.jsx)(s.li,{children:"离网输出能量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"旁路功率（W）"}),`
`,(0,n.jsx)(s.li,{children:"旁路输入能量（Wh）"}),`
`,(0,n.jsx)(s.li,{children:"电池功率（W）"}),`
`,(0,n.jsx)(s.li,{children:"电池充电/放电状态"}),`
`,(0,n.jsxs)(s.li,{children:["电池 ",(0,n.jsx)(s.abbr,{title:"State of Charge",children:"SOC"}),"（%）"]}),`
`,(0,n.jsx)(s.li,{children:"电池当日充电能量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"电池当日放电能量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"电池总充电能量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"电池总放电能量（kWh）"}),`
`,(0,n.jsx)(s.li,{children:"电表连接状态"}),`
`,(0,n.jsx)(s.li,{children:"电表功率（W）"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"bk1600--bk1600-ultra第一代",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bk1600--bk1600-ultra第一代",children:"#"}),"BK1600 / BK1600 Ultra（第一代）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"逆变器温度（°C）"}),`
`,(0,n.jsx)(s.li,{children:"MOS 温度充/放电（°C）"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-3 温度（°C）"}),`
`,(0,n.jsx)(s.li,{children:"设备加热状态（开/关）"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"solidflex-1200--solidflex-2000--powerflex-2000第二代",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#solidflex-1200--solidflex-2000--powerflex-2000第二代",children:"#"}),"SolidFlex 1200 / SolidFlex 2000 / PowerFlex 2000（第二代）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"直流输入电压（4 通道，V）"}),`
`,(0,n.jsx)(s.li,{children:"直流输入电流（4 通道，A）"}),`
`,(0,n.jsx)(s.li,{children:"直流输入功率（4 通道，W）"}),`
`,(0,n.jsx)(s.li,{children:"电网电压（V）"}),`
`,(0,n.jsx)(s.li,{children:"电网频率（Hz）"}),`
`,(0,n.jsx)(s.li,{children:"等效满循环次数"}),`
`,(0,n.jsx)(s.li,{children:"变压器温度（°C）"}),`
`,(0,n.jsx)(s.li,{children:"剩余充电/放电时间（分钟）"}),`
`,(0,n.jsx)(s.li,{children:"主电池序列号"}),`
`,(0,n.jsx)(s.li,{children:"主电池循环次数"}),`
`,(0,n.jsx)(s.li,{children:"主电池 SOC（%）"}),`
`,(0,n.jsx)(s.li,{children:"主电池温度（°C）"}),`
`,(0,n.jsx)(s.li,{children:"主电池 MOS 温度（°C）"}),`
`,(0,n.jsx)(s.li,{children:"主电池电压（V）"}),`
`,(0,n.jsx)(s.li,{children:"主电池电流（A）"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-5 序列号"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-5 循环次数"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-5 SOC（%）"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-5 温度（°C）"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-5 MOS 温度（°C）"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-5 电压（V）"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-5 电流（A）"}),`
`,(0,n.jsx)(s.li,{children:"电池组 1-5 加热状态（开/关）"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"可配置实体仅限第二代",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可配置实体仅限第二代",children:"#"}),"可配置实体（仅限第二代）"]}),`
`,(0,n.jsx)(s.p,{children:"除了上面列出的只读传感器外，Indevolt 集成还为受支持的第二代设备提供以下可配置实体。您可以在 Home Assistant 中更改这些设置，它们将直接应用到您的设备上。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"能源模式：配置电池和能源管理策略（选择）"}),`
`,(0,n.jsx)(s.li,{children:"放电限制：设置最低电池电量（应急电量/SOC，%）"}),`
`,(0,n.jsx)(s.li,{children:"最大交流输出功率：配置最大放电功率（W）"}),`
`,(0,n.jsx)(s.li,{children:"逆变器输入限制：设置最大光伏输入功率（W）"}),`
`,(0,n.jsx)(s.li,{children:"馈电功率限制：配置电网馈电功率限制（W）"}),`
`,(0,n.jsx)(s.li,{children:"允许电网充电：启用或禁用从电网充电（开关）"}),`
`,(0,n.jsx)(s.li,{children:"旁路插座：启用或禁用旁路插座（开关）"}),`
`,(0,n.jsx)(s.li,{children:"LED 指示灯：启用或禁用 LED 指示灯（开关）"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"indevolt-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#indevolt-自动化示例",children:"#"}),"Indevolt 自动化示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化根据预测最低温度设置应急-soc",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化根据预测最低温度设置应急-soc",children:"#"}),"自动化：根据预测最低温度设置应急 SOC"]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化根据电池状态电网购电售电和太阳能发电动态控制电池放电",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化根据电池状态电网购电售电和太阳能发电动态控制电池放电",children:"#"}),"自动化：根据电池状态、电网购电/售电和太阳能发电动态控制电池放电"]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(s.p,{children:["Indevolt 集成通过每 30 秒轮询一次 OpenData API 来自动从您的设备获取数据，除非已启用自定义轮询（参见",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/indevolt/index.html#configuration",children:"配置"}),"部分）。如果更新失败，集成将在设定的间隔后重试（自我恢复）。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"实时配置更改在 Home Assistant 和 Indevolt 应用中可能会出现轻微延迟。"}),`
`,(0,n.jsx)(s.li,{children:"仅当设备不处于“户外/便携”模式时才能设置能源模式（BK1600 / BK1600 Ultra）。"}),`
`,(0,n.jsx)(s.li,{children:"某些传感器因设备世代而异，可能并非在所有型号上都可用。"}),`
`,(0,n.jsx)(s.li,{children:"应用中提供的某些传感器/配置在集成中尚不可用。"}),`
`,(0,n.jsx)(s.li,{children:"逆变器温度仅在逆变器工作时显示（BK1600 / BK1600 Ultra）。"}),`
`,(0,n.jsx)(s.li,{children:"SolidFlex 1200 会将自己识别为 SolidFlex 2000 设备。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"无法添加设备或获取数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法添加设备或获取数据",children:"#"}),"无法添加设备或获取数据"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"确保设备已通电且运行正常。"}),`
`,(0,n.jsx)(s.li,{children:"确认设备和 Home Assistant 连接到同一本地网络。"}),`
`,(0,n.jsx)(s.li,{children:"确保设备的 IP 地址正确且未发生更改。"}),`
`,(0,n.jsx)(s.li,{children:"在 Indevolt 应用中检查设备设置，确保 API 已以“HTTP”模式启用。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"查看 Home Assistant 日志以获取更多信息。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Findevolt.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"按钮",text:"按钮",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"所有世代",text:"所有世代",depth:4},{id:"bk1600--bk1600-ultra第一代",text:"BK1600 / BK1600 Ultra（第一代）",depth:4},{id:"solidflex-1200--solidflex-2000--powerflex-2000第二代",text:"SolidFlex 1200 / SolidFlex 2000 / PowerFlex 2000（第二代）",depth:4},{id:"可配置实体仅限第二代",text:"可配置实体（仅限第二代）",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"indevolt-自动化示例",text:"Indevolt 自动化示例",depth:2},{id:"自动化根据预测最低温度设置应急-soc",text:"自动化：根据预测最低温度设置应急 SOC",depth:3},{id:"自动化根据电池状态电网购电售电和太阳能发电动态控制电池放电",text:"自动化：根据电池状态、电网购电/售电和太阳能发电动态控制电池放电",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法添加设备或获取数据",text:"无法添加设备或获取数据",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Indevolt",headingTitle:"Indevolt",frontmatter:{title:"Indevolt",ha_release:2026.3,ha_domain:"indevolt",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@xirt","@INDEVOLT","@indevolt-y"],ha_platforms:["binary_sensor","button","diagnostics","number","select","sensor","switch"],description:"有关如何将 Indevolt 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Indevolt 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);