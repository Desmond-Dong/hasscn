"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vas"],{l4T(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"tessie",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tessie",children:"#"}),"Tessie"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Tessie"})," 集成 会公开连接到您 ",(0,i.jsx)(s.a,{href:"https://tessie.com/",rel:"noopener noreferrer",target:"_blank",children:"Tessie"})," 订阅的 Tesla 车辆和能源产品的各种命令和传感器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"如何使用此集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何使用此集成",children:"#"}),"如何使用此集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成通过 Home Assistant 为您的 Tesla 车辆和能源产品提供全面的控制和监控："}),`
`,(0,i.jsxs)(s.h3,{id:"车辆控制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆控制",children:"#"}),"车辆控制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"监控电池电量、续航里程、充电状态和位置"}),`
`,(0,i.jsx)(s.li,{children:"控制空调（制热、制冷、座椅加热、方向盘加热）"}),`
`,(0,i.jsx)(s.li,{children:"锁定/解锁车门，控制车窗、后备箱、前备箱和充电口"}),`
`,(0,i.jsx)(s.li,{children:"开始/停止充电并设置充电限制"}),`
`,(0,i.jsx)(s.li,{children:"启用哨兵模式、代客模式和除霜模式"}),`
`,(0,i.jsx)(s.li,{children:"为 USB 端口和 12V 电源插座保持附件电源开启"}),`
`,(0,i.jsx)(s.li,{children:"闪烁车灯、鸣笛以及触发 HomeLink"}),`
`,(0,i.jsx)(s.li,{children:"跟踪车辆位置和导航目的地"}),`
`,(0,i.jsx)(s.li,{children:"向车辆发送导航目的地"}),`
`,(0,i.jsx)(s.li,{children:"安装软件更新"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"能源产品监控与控制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源产品监控与控制",children:"#"}),"能源产品监控与控制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"监控电池功率、电网功率、太阳能功率和负载消耗"}),`
`,(0,i.jsx)(s.li,{children:"查看能源储备和荷电状态"}),`
`,(0,i.jsx)(s.li,{children:"控制备用储备和运行模式"}),`
`,(0,i.jsx)(s.li,{children:"管理从电网充电和风暴观察设置"}),`
`,(0,i.jsx)(s.li,{children:"监控电网服务和虚拟电厂（VPP）参与情况"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"此集成支持所有 Tesla 车型和能源产品："}),`
`,(0,i.jsxs)(s.h3,{id:"车辆",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆",children:"#"}),"车辆"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Model 3"}),`
`,(0,i.jsx)(s.li,{children:"Model Y"}),`
`,(0,i.jsx)(s.li,{children:"Model S"}),`
`,(0,i.jsx)(s.li,{children:"Model X"}),`
`,(0,i.jsx)(s.li,{children:"Cybertruck"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"能源产品",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源产品",children:"#"}),"能源产品"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Powerwall 2/3"}),`
`,(0,i.jsx)(s.li,{children:"Powerwall+"}),`
`,(0,i.jsx)(s.li,{children:"太阳能逆变器"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["您必须拥有有效的 ",(0,i.jsx)(s.a,{href:"https://my.tessie.com/",rel:"noopener noreferrer",target:"_blank",children:"Tessie"})," 订阅，生成一个 ",(0,i.jsx)(s.a,{href:"https://my.tessie.com/settings/api",rel:"noopener noreferrer",target:"_blank",children:"Tessie Access Token"}),"，并通过生成 ",(0,i.jsx)(s.a,{href:"https://www.tesla.com/_ak/tessie.com",rel:"noopener noreferrer",target:"_blank",children:"Tesla Virtual Key"})," 授予 Tessie 访问您 Tesla 车辆的权限。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Tessie hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tessie",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tessie",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Tessie"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"集成 使用 Tessie 的缓存响应每 10 秒轮询一次车辆数据。"}),`
`,(0,i.jsx)(s.p,{children:"对于能源站点，实时和站点信息每 30 秒刷新一次，能源历史记录每 60 秒刷新一次。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsx)(s.p,{children:"集成设置完成后，所有已连接的 Tesla 车辆和能源产品将自动添加到 Home Assistant。请注意，目前不支持通过 UI 进行重新配置。如果您需要更改 API 令牌或重新连接账户，则需要移除并重新添加该集成。"}),`
`,(0,i.jsxs)(s.h2,{id:"车辆实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆实体",children:"#"}),"车辆实体"]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将为与您的车辆相关的各种指标创建二进制传感器实体："}),`
`,(0,i.jsxs)(s.h4,{id:"充电状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电状态",children:"#"}),"充电状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电池充电中"}),`
`,(0,i.jsx)(s.li,{children:"电池加热器"}),`
`,(0,i.jsx)(s.li,{children:"已启用预热"}),`
`,(0,i.jsx)(s.li,{children:"已启用预约充电"}),`
`,(0,i.jsx)(s.li,{children:"已启用行程充电"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"空调状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调状态",children:"#"}),"空调状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"左侧座椅自动空调"}),`
`,(0,i.jsx)(s.li,{children:"右侧座椅自动空调"}),`
`,(0,i.jsx)(s.li,{children:"方向盘自动空调"}),`
`,(0,i.jsx)(s.li,{children:"已启用过热保护"}),`
`,(0,i.jsx)(s.li,{children:"过热保护运行中"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"车辆状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆状态",children:"#"}),"车辆状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"行车记录仪录制中"}),`
`,(0,i.jsx)(s.li,{children:"前排驾驶员车窗"}),`
`,(0,i.jsx)(s.li,{children:"前排乘客车门"}),`
`,(0,i.jsx)(s.li,{children:"前排乘客车窗"}),`
`,(0,i.jsx)(s.li,{children:"后排驾驶员车门"}),`
`,(0,i.jsx)(s.li,{children:"后排驾驶员车窗"}),`
`,(0,i.jsx)(s.li,{children:"后排乘客车门"}),`
`,(0,i.jsx)(s.li,{children:"后排乘客车窗"}),`
`,(0,i.jsx)(s.li,{children:"左前胎压警告"}),`
`,(0,i.jsx)(s.li,{children:"右前胎压警告"}),`
`,(0,i.jsx)(s.li,{children:"左后胎压警告"}),`
`,(0,i.jsx)(s.li,{children:"右后胎压警告"}),`
`,(0,i.jsx)(s.li,{children:"用户在车内"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建按钮实体来控制车辆的各个方面："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"禁用保持附件电源模式"}),`
`,(0,i.jsx)(s.li,{children:"启用保持附件电源模式"}),`
`,(0,i.jsx)(s.li,{children:"闪烁车灯"}),`
`,(0,i.jsx)(s.li,{children:"HomeLink"}),`
`,(0,i.jsx)(s.li,{children:"鸣笛"}),`
`,(0,i.jsx)(s.li,{children:"无钥匙驾驶"}),`
`,(0,i.jsx)(s.li,{children:"播放放屁声"}),`
`,(0,i.jsx)(s.li,{children:"唤醒"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"保持附件电源模式会在车辆停放且车内无人时继续为 USB 端口和 12V 电源插座供电。它需要车辆固件 2025.38 或更高版本，并且即使没有插入任何设备也会增加能耗。"}),`
`,(0,i.jsxs)(s.h3,{id:"空调",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调",children:"#"}),"空调"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建一个空调实体来控制车辆的空调系统。此实体可以："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"更改驾驶员设定温度"}),`
`,(0,i.jsx)(s.li,{children:"切换到三种保持模式之一：Keep、Pet 和 Camp"}),`
`,(0,i.jsx)(s.li,{children:"开启和关闭"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"乘客设定温度以传感器形式显示，但无法通过 Tessie 更改。"}),`
`,(0,i.jsxs)(s.h3,{id:"遮罩cover",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遮罩cover",children:"#"}),"遮罩（cover）"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建遮罩实体来控制车辆的各个方面："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开/关闭后备箱"}),`
`,(0,i.jsx)(s.li,{children:"打开/关闭充电口"}),`
`,(0,i.jsx)(s.li,{children:"打开前备箱"}),`
`,(0,i.jsx)(s.li,{children:"通风/关闭车窗"}),`
`,(0,i.jsx)(s.li,{children:"通风/关闭天窗"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"设备跟踪器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备跟踪器",children:"#"}),"设备跟踪器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将为车辆的当前位置和导航目的地创建设备跟踪器实体。"}),`
`,(0,i.jsxs)(s.h3,{id:"锁",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁",children:"#"}),"锁"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建锁实体来锁定和解锁车辆，并控制："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"充电线缆"}),`
`,(0,i.jsx)(s.li,{children:"速度限制"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建媒体播放器实体来显示每辆车当前正在播放的内容。"}),`
`,(0,i.jsxs)(s.h3,{id:"数字number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（number）"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建数字实体来控制："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"充电电流"}),`
`,(0,i.jsx)(s.li,{children:"充电限制"}),`
`,(0,i.jsx)(s.li,{children:"速度限制"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"选择select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（select）"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建一个选择实体来控制每个座椅加热器。它允许您将每个座椅加热器设置为关闭、低、中或高。"}),`
`,(0,i.jsx)(s.p,{children:"对于配备通风座椅的车辆，还将添加一个选择实体来控制每个通风座椅。"}),`
`,(0,i.jsx)(s.p,{children:"加热座椅："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"前排左侧"}),`
`,(0,i.jsx)(s.li,{children:"前排右侧"}),`
`,(0,i.jsx)(s.li,{children:"后排中央（如已安装）"}),`
`,(0,i.jsx)(s.li,{children:"后排左侧（如已安装）"}),`
`,(0,i.jsx)(s.li,{children:"后排右侧（如已安装）"}),`
`,(0,i.jsx)(s.li,{children:"第三排左侧（如已安装）"}),`
`,(0,i.jsx)(s.li,{children:"第三排右侧（如已安装）"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"通风座椅："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"前排左侧"}),`
`,(0,i.jsx)(s.li,{children:"前排右侧"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将为与您的车辆相关的各种指标创建传感器实体："}),`
`,(0,i.jsxs)(s.h4,{id:"电池健康状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池健康状态",children:"#"}),"电池健康状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电池模块最高温度"}),`
`,(0,i.jsx)(s.li,{children:"电池模块最低温度"}),`
`,(0,i.jsx)(s.li,{children:"电池组电流"}),`
`,(0,i.jsx)(s.li,{children:"电池组电压"}),`
`,(0,i.jsx)(s.li,{children:"累计使用能量"}),`
`,(0,i.jsx)(s.li,{children:"隐性损耗"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"充电状态-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电状态-1",children:"#"}),"充电状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电池充电中"}),`
`,(0,i.jsx)(s.li,{children:"电池电量"}),`
`,(0,i.jsx)(s.li,{children:"电池续航里程"}),`
`,(0,i.jsx)(s.li,{children:"电池续航里程估算（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电池理想续航里程（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"充电线缆（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"已添加充电能量"}),`
`,(0,i.jsx)(s.li,{children:"充电口锁扣（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"充电速率"}),`
`,(0,i.jsx)(s.li,{children:"充电器电流"}),`
`,(0,i.jsx)(s.li,{children:"充电器功率"}),`
`,(0,i.jsx)(s.li,{children:"充电器电压"}),`
`,(0,i.jsx)(s.li,{children:"剩余能量"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"空调状态-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调状态-1",children:"#"}),"空调状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"驾驶员温度设置"}),`
`,(0,i.jsx)(s.li,{children:"车内温度"}),`
`,(0,i.jsx)(s.li,{children:"车外温度"}),`
`,(0,i.jsx)(s.li,{children:"乘客温度设置"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"行驶状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#行驶状态",children:"#"}),"行驶状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"目的地"}),`
`,(0,i.jsx)(s.li,{children:"距到达距离"}),`
`,(0,i.jsx)(s.li,{children:"功率"}),`
`,(0,i.jsx)(s.li,{children:"挡位状态"}),`
`,(0,i.jsx)(s.li,{children:"速度"}),`
`,(0,i.jsx)(s.li,{children:"到达时荷电状态"}),`
`,(0,i.jsx)(s.li,{children:"到达时间"}),`
`,(0,i.jsx)(s.li,{children:"交通延误"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"车辆状态-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆状态-1",children:"#"}),"车辆状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"里程表"}),`
`,(0,i.jsx)(s.li,{children:"在线"}),`
`,(0,i.jsx)(s.li,{children:"左前胎压"}),`
`,(0,i.jsx)(s.li,{children:"右前胎压"}),`
`,(0,i.jsx)(s.li,{children:"左后胎压"}),`
`,(0,i.jsx)(s.li,{children:"右后胎压"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建开关实体来控制车辆的各个方面："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"充电"}),`
`,(0,i.jsx)(s.li,{children:"除霜模式"}),`
`,(0,i.jsx)(s.li,{children:"哨兵模式"}),`
`,(0,i.jsx)(s.li,{children:"方向盘加热"}),`
`,(0,i.jsx)(s.li,{children:"代客模式"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"文本text",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本text",children:"#"}),"文本（text）"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将创建一个文本实体来向车辆发送导航目的地："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"导航目的地"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成将显示车辆软件更新及其安装进度。只有在下载完成后，才能从 Home Assistant 安装更新。"}),`
`,(0,i.jsxs)(s.h2,{id:"能源实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源实体",children:"#"}),"能源实体"]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器-1",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"具备备用能力"}),`
`,(0,i.jsx)(s.li,{children:"已启用电网服务"}),`
`,(0,i.jsx)(s.li,{children:"电网服务激活中"}),`
`,(0,i.jsx)(s.li,{children:"电网状态"}),`
`,(0,i.jsx)(s.li,{children:"风暴观察激活中"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数字number-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number-1",children:"#"}),"数字（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"备用储备"}),`
`,(0,i.jsx)(s.li,{children:"离网储备"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"选择select-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select-1",children:"#"}),"选择（select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"允许输出"}),`
`,(0,i.jsx)(s.li,{children:"运行模式"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器-1",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电池功率"}),`
`,(0,i.jsx)(s.li,{children:"剩余能量"}),`
`,(0,i.jsx)(s.li,{children:"发电机功率"}),`
`,(0,i.jsx)(s.li,{children:"电网功率"}),`
`,(0,i.jsx)(s.li,{children:"电网服务功率"}),`
`,(0,i.jsx)(s.li,{children:"孤岛状态"}),`
`,(0,i.jsx)(s.li,{children:"负载功率"}),`
`,(0,i.jsx)(s.li,{children:"充电百分比"}),`
`,(0,i.jsx)(s.li,{children:"太阳能功率"}),`
`,(0,i.jsx)(s.li,{children:"电池组总能量"}),`
`,(0,i.jsx)(s.li,{children:"版本"}),`
`,(0,i.jsx)(s.li,{children:"车辆"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"Virtual power plant",children:"VPP"})," 备用储备"]}),`
`,(0,i.jsx)(s.li,{children:"故障状态代码"}),`
`,(0,i.jsx)(s.li,{children:"功率"}),`
`,(0,i.jsx)(s.li,{children:"状态代码"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"能源历史",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源历史",children:"#"}),"能源历史"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"发电机为电池充电（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电网为电池充电（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"太阳能为电池充电（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电池放电（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电池消耗能量（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"发电机消耗能量（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电网消耗能量（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"太阳能消耗能量（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"发电机输出（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电池向电网输出（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"发电机向电网输出（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"太阳能向电网输出（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电网输入"}),`
`,(0,i.jsx)(s.li,{children:"电网服务输出（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电网服务输入（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"太阳能输出（已禁用）"}),`
`,(0,i.jsx)(s.li,{children:"电池总充电量"}),`
`,(0,i.jsx)(s.li,{children:"电池总放电量"}),`
`,(0,i.jsx)(s.li,{children:"电网总输出量"}),`
`,(0,i.jsx)(s.li,{children:"家庭总用电量"}),`
`,(0,i.jsx)(s.li,{children:"太阳能总发电量"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关-1",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"允许从电网充电"}),`
`,(0,i.jsx)(s.li,{children:"风暴观察"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"能源仪表盘",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,i.jsxs)(s.p,{children:["能源历史传感器提供可直接在",(0,i.jsx)(s.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"上使用的累计能量值（kWh）。"]}),`
`,(0,i.jsxs)(s.p,{children:["或者，可以使用",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"模板传感器（Template Sensor）"}),"从 ",(0,i.jsx)(s.code,{children:"Battery power"})," 和 ",(0,i.jsx)(s.code,{children:"Grid power"}),` 传感器计算能量流，将正值和负值分离为正向输入和输出值。
然后，`,(0,i.jsx)(s.code,{children:"Load power"}),"、",(0,i.jsx)(s.code,{children:"Solar power"})," 和模板传感器可以使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/integration/index.html",children:"Riemann Sum"}),` 将其瞬时功率（kW）值转换为累计能量值（kWh），
随后即可在能源仪表盘中使用。`]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(s.p,{children:"以下是一些使用 Tessie 集成的常见自动化示例："}),`
`,(0,i.jsxs)(s.h3,{id:"出发前预热车辆",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#出发前预热车辆",children:"#"}),"出发前预热车辆"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化会在计划出发时间前 15 分钟预热您的 Tesla："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Precondition Tesla before work"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        at"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "07:45:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        weekday"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"mon"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"tue"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"wed"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"thu"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"fri"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" climate.turn_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" climate.my_tesla"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          temperature"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 21"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"在非高峰时段开始充电",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在非高峰时段开始充电",children:"#"}),"在非高峰时段开始充电"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化会在电价最低时开始充电："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Charge Tesla during off-peak hours"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        at"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "23:00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.my_tesla_battery_level"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        below"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.my_tesla_battery_charging"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.my_tesla_charge"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化电池达到目标时停止充电",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化电池达到目标时停止充电",children:"#"}),"自动化：电池达到目标时停止充电"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化会在达到所需充电电量时停止充电："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Stop Tesla charging at 80%"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.my_tesla_battery_level"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        above"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 79"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.my_tesla_battery_charging"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_off"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.my_tesla_charge"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"到家时打开车库门",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#到家时打开车库门",children:"#"}),"到家时打开车库门"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化会在您的 Tesla 到家时打开车库门："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Open garage when Tesla arrives"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zone.entered"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" device_tracker.my_tesla_location"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        options"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          zone"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zone.home"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.open_cover"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.garage_door"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化充电完成时通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化充电完成时通知",children:"#"}),"自动化：充电完成时通知"]}),`
`,(0,i.jsx)(s.p,{children:"此示例在车辆充电至至少 80% 荷电状态后停止充电时发送通知。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when Tessie charging is complete"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.my_tesla_battery_charging"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.my_tesla_battery_level"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 79"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"Tesla charging is complete at {{ states('sensor.my_tesla_battery_level') }}%.\""})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除-1",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"操作返回错误",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作返回错误",children:"#"}),"操作返回错误"]}),`
`,(0,i.jsx)(s.p,{children:"如果车辆操作在 Home Assistant 中返回错误，您应首先尝试在 Tessie 应用中执行相同的操作。该应用将引导您完成修复常见问题（如命令签名或权限范围）的步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"命令签名",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令签名",children:"#"}),"命令签名"]}),`
`,(0,i.jsx)(s.p,{children:"2021 年及以后制造的大多数 Tesla 车辆出于安全考虑需要命令签名。命令签名确保发送到您车辆的命令经过加密签名和验证。"}),`
`,(0,i.jsx)(s.p,{children:"要启用命令签名："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"在您的移动设备上打开 Tessie 应用。"}),`
`,(0,i.jsx)(s.li,{children:"导航到您的车辆设置。"}),`
`,(0,i.jsxs)(s.li,{children:["按照提示设置 ",(0,i.jsx)(s.a,{href:"https://www.tesla.com/_ak/tessie.com",rel:"noopener noreferrer",target:"_blank",children:"Tesla Virtual Key"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"这会在您的车辆上安装 Tessie 的唯一加密指纹。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"配置完成后，来自 Tessie 的所有命令（包括通过 Home Assistant 发送的命令）都将使用 Tessie 的私钥进行签名。车辆在执行前会验证每个命令，即使您的 API 令牌泄露也能防止未经授权的访问。"}),`
`,(0,i.jsx)(s.p,{children:"命令签名兼容："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Model 3 和 Model Y（所有年份）"}),`
`,(0,i.jsx)(s.li,{children:"Model S 和 Model X（2021 年或更新）"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"缺少权限范围或权限",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#缺少权限范围或权限",children:"#"}),"缺少权限范围或权限"]}),`
`,(0,i.jsx)(s.p,{children:"Tessie 需要特定的 Tesla 账户权限才能正常运行。如果某些功能无法使用，您可能需要验证您的账户是否已授予必要的权限范围："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"车辆信息（Vehicle Information）"})," - 获取车辆数据（如电池电量或空调状态）所需"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"车辆位置（Vehicle Location）"})," - 跟踪车辆位置所需"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"车辆命令（Vehicle Commands）"})," - 控制车辆（如锁定/解锁或空调）所需"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"车辆充电管理（Vehicle Charging Management）"})," - 控制充电所需"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"能源产品信息（Energy Product Information）"})," - 获取能源产品数据所需"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"能源产品命令（Energy Product Commands）"})," - 控制能源产品（Powerwall、太阳能）所需"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"要验证或更新权限："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["登录您的 ",(0,i.jsx)(s.a,{href:"https://my.tessie.com/",rel:"noopener noreferrer",target:"_blank",children:"Tessie 账户"})]}),`
`,(0,i.jsx)(s.li,{children:"检查您的 Tesla 账户连接设置"}),`
`,(0,i.jsx)(s.li,{children:"如有必要，重新进行身份验证以授予缺失的权限"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"如果您仍然遇到问题，请尝试在 Home Assistant 中移除并重新添加该集成。"}),`
`,(0,i.jsxs)(s.h3,{id:"数据未更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据未更新",children:"#"}),"数据未更新"]}),`
`,(0,i.jsxs)(s.p,{children:["如果车辆数据未按预期更新，这可能与您的 Tessie 字段配置有关。根据您的订阅级别和字段设置，某些车辆字段可能不会频繁更新。您可以在 ",(0,i.jsx)(s.a,{href:"https://my.tessie.com/settings",rel:"noopener noreferrer",target:"_blank",children:"Tessie 账户设置"}),"中调整这些设置。"]}),`
`,(0,i.jsx)(s.p,{children:"能源产品数据应定期更新，不受限制。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"乘客温度控制"}),"：乘客设定温度以传感器形式显示，但无法通过 Tessie 或 Home Assistant 更改。只能控制驾驶员温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"字段更新频率"}),"：根据您的 Tessie 订阅级别和字段配置设置，某些车辆数据字段可能不会频繁更新。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"无法重新配置"}),"：该集成无法通过 UI 重新配置。要更改您的 API 令牌或设置，您必须移除并重新添加该集成。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"软件更新"}),"：只有在车辆下载完成后，才能从 Home Assistant 安装车辆软件更新。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"保持附件电源状态"}),"：Tessie 不会报告保持附件电源模式当前是否处于活动状态，因此它以单独的启用和禁用按钮而非开关的形式呈现。自动化可以开启或关闭它，但无法检查其当前状态。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"诊断",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断",children:"#"}),"诊断"]}),`
`,(0,i.jsxs)(s.p,{children:["Tessie 集成支持",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#download-diagnostics",children:"诊断数据收集"}),"以帮助排除问题。如果您在使用该集成时遇到问题，可以下载诊断信息以便在报告问题时附上。"]}),`
`,(0,i.jsx)(s.p,{children:"诊断数据包含从 Tessie 接收到的所有设备 API 数据的完整副本。这些信息有助于开发人员调查问题。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftessie.md"]={toc:[{id:"如何使用此集成",text:"如何使用此集成",depth:2},{id:"车辆控制",text:"车辆控制",depth:3},{id:"能源产品监控与控制",text:"能源产品监控与控制",depth:3},{id:"支持的设备",text:"支持的设备",depth:2},{id:"车辆",text:"车辆",depth:3},{id:"能源产品",text:"能源产品",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"车辆实体",text:"车辆实体",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"充电状态",text:"充电状态",depth:4},{id:"空调状态",text:"空调状态",depth:4},{id:"车辆状态",text:"车辆状态",depth:4},{id:"按钮",text:"按钮",depth:3},{id:"空调",text:"空调",depth:3},{id:"遮罩cover",text:"遮罩（cover）",depth:3},{id:"设备跟踪器",text:"设备跟踪器",depth:3},{id:"锁",text:"锁",depth:3},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"数字number",text:"数字（number）",depth:3},{id:"选择select",text:"选择（select）",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"电池健康状态",text:"电池健康状态",depth:4},{id:"充电状态-1",text:"充电状态",depth:4},{id:"空调状态-1",text:"空调状态",depth:4},{id:"行驶状态",text:"行驶状态",depth:4},{id:"车辆状态-1",text:"车辆状态",depth:4},{id:"开关",text:"开关",depth:3},{id:"文本text",text:"文本（text）",depth:3},{id:"更新",text:"更新",depth:3},{id:"能源实体",text:"能源实体",depth:2},{id:"二进制传感器-1",text:"二进制传感器",depth:3},{id:"数字number-1",text:"数字（number）",depth:3},{id:"选择select-1",text:"选择（select）",depth:3},{id:"传感器-1",text:"传感器",depth:3},{id:"能源历史",text:"能源历史",depth:4},{id:"开关-1",text:"开关",depth:3},{id:"能源仪表盘",text:"能源仪表盘",depth:2},{id:"示例",text:"示例",depth:2},{id:"出发前预热车辆",text:"出发前预热车辆",depth:3},{id:"在非高峰时段开始充电",text:"在非高峰时段开始充电",depth:3},{id:"自动化电池达到目标时停止充电",text:"自动化：电池达到目标时停止充电",depth:3},{id:"到家时打开车库门",text:"到家时打开车库门",depth:3},{id:"自动化充电完成时通知",text:"自动化：充电完成时通知",depth:3},{id:"故障排除-1",text:"故障排除",depth:2},{id:"操作返回错误",text:"操作返回错误",depth:3},{id:"命令签名",text:"命令签名",depth:3},{id:"缺少权限范围或权限",text:"缺少权限范围或权限",depth:3},{id:"数据未更新",text:"数据未更新",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"诊断",text:"诊断",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Tessie",headingTitle:"Tessie",frontmatter:{title:"Tessie",ha_release:2024.1,ha_domain:"tessie",ha_integration_type:"hub",ha_category:["Cars & EVs","Solar & batteries"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Bre77","@stx"],ha_platforms:["binary_sensor","button","climate","cover","device_tracker","diagnostics","lock","media_player","number","select","sensor","switch","text","update"],description:"如何在 Home Assistant 中集成 Tessie 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Tessie 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);