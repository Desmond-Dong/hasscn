"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1w"],{dIw(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function h(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"miele",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#miele",children:"#"}),"Miele"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Miele"})," 集成 集成允许用户通过",(0,r.jsx)(s.a,{href:"https://www.miele.com/developer",rel:"noopener noreferrer",target:"_blank",children:"官方第三方 API"})," 集成他们的家用电器。"]}),`
`,(0,r.jsx)(s.p,{children:"Miele 是一家以生产高端烹饪、衣物护理和地面护理电器而闻名的制造商。"}),`
`,(0,r.jsxs)(s.h2,{id:"使用场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"监控电器的多个传感器，并基于这些传感器触发自动化。"}),`
`,(0,r.jsx)(s.li,{children:"监控电器的程序状态。"}),`
`,(0,r.jsx)(s.li,{children:"控制电器上的设置。"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
请注意，功能的可用性取决于电器型号。`})}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsxs)(s.p,{children:["您可以在 ",(0,r.jsx)(s.a,{href:"https://www.miele.com/developer/capabilities.html",rel:"noopener noreferrer",target:"_blank",children:"Miele 网站"}),"上找到有关支持设备的常规信息。该集成支持任何已连接到 Miele 用户账户的 Miele 电器。Miele WiFiConn@ct 电器可以通过 Wi-Fi 路由器直接连接。Miele Zigbee 电器必须使用 Miele@home 网关 XGW3000。"]}),`
`,(0,r.jsx)(s.p,{children:"电器必须通过 Miele 应用程序连接到 Miele CloudService。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
新一代洗烘一体机和新一代吸尘器：
新一代产品的端点尚未提供，将于 2025 年秋季发布。`})}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"请确保您已准备好 Miele 账户的用户名、密码和国家/地区。"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"我已手动禁用 My Home Assistant"}),`
`,(0,r.jsxs)(s.p,{children:["如果您的安装中没有 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),`，
您可以使用 `,(0,r.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"})," 作为重定向 URI。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>"})," 必须与配置/身份验证过程中使用的地址相同。"]}),`
`,(0,r.jsxs)(s.p,{children:["内部示例：",(0,r.jsx)(s.code,{children:"http://192.168.0.2:8123/auth/external/callback"}),"、",(0,r.jsx)(s.code,{children:"http://homeassistant.local:8123/auth/external/callback"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Miele hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=miele",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=miele",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Miele"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["集成配置可能会要求输入 ",(0,r.jsx)(s.em,{children:"Client ID"})," 和 ",(0,r.jsx)(s.em,{children:"Client Secret"}),"。详情请参阅下方的",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/miele/index.html#troubleshooting",children:"故障排除"}),"以及",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials.html",children:"应用程序凭据"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(s.p,{children:":::note"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"实体的可用性取决于电器类型和产品代次，电器可能不支持其类型的所有实体。有关特定功能实现的详细信息，请参阅产品手册。"}),`
`,(0,r.jsx)(s.li,{children:"由于 Miele 第三方 API 的限制，专业和半专业系列的产品通常不受支持。"}),`
`,(0,r.jsx)(s.li,{children:`某些电器在关闭时不会报告数据，因此在电器开启之前，相应的实体在 Miele 集成加载后不会出现。
:::`}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"二进制传感器列表"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"运行状态"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"门"}),"：显示电器门是打开还是关闭。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"完全远程控制"}),"：显示支持该功能的电器上“完全远程控制”功能的状态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"移动启动"}),"：显示支持该功能的电器上“移动启动”功能的状态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"通知激活"}),"：显示电器上是否有活动的通知消息。API 不提供有关通知详情的任何信息。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"故障"}),"：显示电器上是否有活动的错误消息。API 不提供有关错误详情的任何信息。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"智能电网"}),"：显示支持该功能的电器上“智能电网”功能的状态。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"按钮实体列表"}),`
`,(0,r.jsx)(s.p,{children:"按钮实体用于控制洗衣机、干衣机、洗碗机、扫地机器人等的程序进度。按下按钮的确切响应可能因产品型号而略有不同，但结果通常很直观。API 会根据电器的实际状态启用或禁用按钮。大多数电器需要您手动激活移动启动或远程控制模式。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"启动"}),"：启动或恢复程序。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"暂停"}),"：暂停程序。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"停止"}),"：停止程序。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"气候",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"气候实体列表"}),`
`,(0,r.jsx)(s.p,{children:"气候实体用于控制冰箱、冷冻柜和酒柜的目标温度。根据电器的能力，可以控制一个、两个或三个区域。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"风扇",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"风扇实体列表"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"风扇"}),"：许多型号的抽油烟机以及带集成抽风功能的组合式电磁灶，其排风扇的速度可以被监控和控制。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"灯",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"灯实体列表"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"灯"}),"：许多型号的烤箱、抽油烟机和酒柜的灯可以打开和关闭。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"氛围灯"}),"：某些型号的抽油烟机具有可以打开和关闭的氛围灯。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"选择",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"选择实体列表"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"模式"}),"：为冷冻柜和冰箱选择运行模式。可用模式因电器型号而异。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"传感器列表"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"运行状态"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"状态"}),"：表示设备当前的运行状态。默认实体名称仅为电器类型。例如，“洗碗机”。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"程序"}),"：显示当前活动的程序。在咖啡机上，程序传感器还提供额外的状态属性 ",(0,r.jsx)(s.code,{children:"profile"}),"，用于区分机器上正在使用的配置文件。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"程序阶段"}),"：显示正在运行的程序中的当前阶段。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"程序类型"}),"：显示当前的程序类型。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"脱水转速"}),"：显示当前洗衣机程序所选的脱水转速。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"能耗"}),"：显示当前程序周期内的能耗。程序结束后该值将被重置。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"能耗预测"}),"：显示程序在给定周期内将消耗的最大能量的预测百分比。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水耗"}),"：显示当前程序周期内的水耗。程序结束后该值将被重置。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"水耗预测"}),"：显示程序在给定周期内将消耗的最大水量的预测百分比。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"温度"}),"：表示冰箱、冷冻柜和烤箱中的当前温度。根据设备能力，最多会为 3 个区域创建实体。对于区域 2 和 3，温度传感器是在电器开启且报告了有效值时动态创建的。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标温度"}),"：显示烤箱和洗衣机设置的目标温度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"食物中心温度"}),"：显示带有合适温度探针的烤箱中食物的中心温度。该传感器是在电器开启、程序启动且温度探针连接到电器时动态创建的。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标食物中心温度"}),"：显示带有合适温度探针的烤箱中食物设置的目标中心温度。该传感器是在电器开启、程序启动且在设备上设置了目标中心温度时动态创建的。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"烘干程度"}),"：显示滚筒干衣机上所选的烘干程度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"已运行时间"}),"：显示当前程序已运行的分钟数。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"剩余时间"}),"：显示当前程序周期预计剩余的分钟数。该值在程序周期内可能会根据负载脏污程度或水加热时间而波动。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"延迟启动"}),"：显示延迟程序启动前的分钟数（如果已配置）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"开始"}),"：显示程序开始的日期和时间。如果您设置了延迟启动，它将显示电器实际开始运行的时间。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"结束"}),"：显示程序预计结束的日期和时间。如果您设置了延迟启动，它将显示电器预计完成运行的时间（包括延迟时间）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"灶眼"}),"：四到六个传感器，显示灶台加热灶眼的当前状态。其状态模拟实际灶台上的显示。例如，0 表示关闭，5 表示约 50% 功率，“B”表示强力加热。灶眼只能从 Home Assistant 进行监控，无法控制。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"TwinDos 液位"}),"：两个传感器，显示适用洗衣机中洗涤剂容器的剩余液位。如果设备不支持此传感器，该值将显示为 ",(0,r.jsx)(s.code,{children:"Unknown"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"除垢、除脂、奶管清洁周期计数器"}),"：一组传感器，显示电器已运行的总周期数。这些传感器仅适用于支持这些维护程序的设备（例如咖啡机或带蒸汽功能的烤箱）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"PowerDisk 液位"}),"：一个传感器，显示适用洗碗机中洗涤剂容器的剩余液位。如果设备不支持此传感器，该值将显示为 ",(0,r.jsx)(s.code,{children:"Unknown"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"亮碟剂液位"}),"：一个传感器，显示洗碗机中亮碟剂容器的剩余液位。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"盐液位"}),"：一个传感器，显示洗碗机中盐容器的剩余液位。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"开关",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"开关实体列表"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电源"}),"：电源开关的特性因电器型号而略有不同。对于某些设备，它的工作方式与传统电源开关差不多，而在其他设备上则表现得像唤醒/休眠切换开关。开关的可用性由 API 根据电器的运行状态进行控制。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"超强制冷"}),"：该开关控制冰箱的超强制冷模式。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"超强冷冻"}),"：该开关控制冷冻柜的超强冷冻模式。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"吸尘器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#吸尘器",children:"#"}),"吸尘器"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"吸尘器实体列表"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"扫地机器人"}),"：Miele 扫地机器人可以在有限程度上被监控和控制。设备可以启动、停止和暂停。风扇速度也可以设置。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"通过这些自动化示例开始使用"}),`
`,(0,r.jsxs)(s.h3,{id:"当电器结束程序时发送通知",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当电器结束程序时发送通知",children:"#"}),"当电器结束程序时发送通知"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when program ends"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.washing_machine"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" program_ended"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The appliance has finished the program."'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"设置程序并启动洗衣机",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置程序并启动洗衣机",children:"#"}),"设置程序并启动洗衣机"]}),`
`,(0,r.jsx)(s.p,{children:"将衣物装入洗衣机，并在机器上手动激活移动启动或远程控制模式。"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Wash cottons early in the morning"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Set cottons program and start washing machine early in the morning"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    at"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "04:00:00"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" miele.set_program"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" <Your washing machine's device_id>"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      program_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:`此集成使用来自 Miele API 的服务器发送事件来接收电器的实时更新。
当配置条目被加载时或在流式传输错误之后（例如断开连接后），集成将请求所有电器的所有数据（例如电器信息、可用命令、程序、设置和状态）。`}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Miele 第三方 API 与 Miele 应用程序并不完全一致。应用程序中可用的某些程序、选项或设置可能无法通过 API 访问或使用。"}),`
`,(0,r.jsx)(s.li,{children:"此集成仅支持一个集成条目，因为 Miele 第三方 API 不允许对账户进行唯一标识。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动输入身份验证凭据"}),`
`,(0,r.jsx)(s.p,{children:"如果您被开发人员或 Miele 支持团队指示这样做，请按照以下说明操作。正常使用该集成时无需这样做。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["访问 ",(0,r.jsx)(s.a,{href:"https://www.miele.com/f/com/en/register_api.aspx",rel:"noopener noreferrer",target:"_blank",children:"https://www.miele.com/developer"})," 并注册开发者账户。"]}),`
`,(0,r.jsx)(s.li,{children:"为您的连接输入任意名称，并输入用于原始 Miele 应用程序的登录邮箱。"}),`
`,(0,r.jsxs)(s.li,{children:["成功后，您将收到一封包含激活链接的电子邮件。点击 ",(0,r.jsx)(s.strong,{children:"Activate"}),` 按钮。记下 client ID 和 secret——您在下一步中将需要它们。
系统可能会提示您创建一个 [Application - 提供的 Miele 用户账户电子邮件地址必须全部为小写；否则，将导致身份验证失败。`]}),`
`,(0,r.jsx)(s.li,{children:"密码不应包含任何特殊字符。即使它在 Miele 应用程序中有效，也可能无法与 API 一起使用。"}),`
`,(0,r.jsx)(s.li,{children:"请等待几分钟以收到激活电子邮件。开发者门户中的所有更改都需要几分钟时间才能生效。请保存您的凭据，因为稍后您将需要它们。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"问题：设备的实体不可用"}),`
`,(0,r.jsx)(s.p,{children:"重新加载 Miele 集成后，与某个电器相关的实体之前可用，但现在不再可用。"}),`
`,(0,r.jsx)(s.p,{children:"实体不可用可能有多种原因："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"电器已关闭。当电器关闭时，它会断开连接，API 无法检索有关该电器的信息。"}),`
`,(0,r.jsx)(s.li,{children:"电器遇到网络问题。"}),`
`,(0,r.jsx)(s.li,{children:"Miele API 出现问题。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"要尝试解决上述问题，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"打开电器并重新加载 Miele 集成。"}),`
`,(0,r.jsx)(s.li,{children:"如果电器已开启但问题仍然存在，请检查电器的网络连接并对电器执行软重置。"}),`
`,(0,r.jsxs)(s.li,{children:[`如果问题仍然存在，请通过在 Miele 应用程序中检查来确认电器与 Miele API 的连接。
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"打开 Miele 应用程序。"}),`
`,(0,r.jsx)(s.li,{children:"前往出现问题的电器。"}),`
`,(0,r.jsx)(s.li,{children:"按齿轮图标查看更多信息。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`如果一切正常但问题仍然存在，请联系 Miele 支持团队。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"https://www.miele.com/",rel:"noopener noreferrer",target:"_blank",children:"Miele 服务与联系"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"https://www.miele.com/developer",rel:"noopener noreferrer",target:"_blank",children:"Miele 开发者帮助与支持"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"问题：程序或程序阶段未知"}),`
`,(0,r.jsx)(s.p,{children:"最常见的原因是集成无法识别 API 呈现的代码。缺失代码的详细信息可以在 Home Assistant 日志或诊断文件中找到。请在 GitHub 上使用日志中的详细信息提交 issue。还请提供消息出现时处于活动状态的程序或程序阶段的相关信息。"}),`
`,(0,r.jsx)(s.p,{children:"如果 API 报告状态为未知，也可能显示为未知，这通常是由云服务的临时故障引起的。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmiele.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"气候",text:"气候",depth:3},{id:"风扇",text:"风扇",depth:3},{id:"灯",text:"灯",depth:3},{id:"选择",text:"选择",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"吸尘器",text:"吸尘器",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"当电器结束程序时发送通知",text:"当电器结束程序时发送通知",depth:3},{id:"设置程序并启动洗衣机",text:"设置程序并启动洗衣机",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Miele",headingTitle:"Miele",frontmatter:{title:"Miele",ha_release:2025.5,ha_domain:"miele",ha_integration_type:"hub",ha_category:["Appliances & cleaning","Fans & ventilation"],ha_iot_class:"Cloud Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@astrandb"],ha_platforms:["binary_sensor","button","climate","diagnostics","fan","light","select","sensor","switch","vacuum"],description:"在 Home Assistant 中设置 Miele 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Miele 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);