"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["37w"],{FR(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"satel-integra",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#satel-integra",children:"#"}),"Satel Integra"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Satel Integra"})," 集成 允许您将 ",(0,n.jsx)(s.a,{href:"https://www.satel.pl/en/product-category/intruder-alarms/integra/",rel:"noopener noreferrer",target:"_blank",children:"Satel Integra 报警系统"})," 连接到 Home Assistant，以控制和监控您的报警系统。"]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"二进制传感器：报告防区或输出状态，以及报警主机的服务模式和系统故障"}),`
`,(0,n.jsx)(s.li,{children:"开关：允许设置所选输出的状态"}),`
`,(0,n.jsx)(s.li,{children:'报警控制面板：代表防区（波兰语："strefa"）。报告其状态，并可用于布防/撤防分区'}),`
`,(0,n.jsx)(s.li,{children:"传感器：报告支持温度功能的防区的温度"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"该模块通过 Satel 在其网站上发布的开放 TCP 协议进行通信。它订阅来自报警系统的新事件并立即对其做出响应。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成仅支持 ",(0,n.jsx)(s.strong,{children:"ETHM-1 Plus"}),"，固件版本需为 2.00 或更高。仅支持 Integra 系列报警系统。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["打开 ",(0,n.jsx)(s.a,{href:"https://www.satel.eu/nl/product/343/DLOADX,INTEGRA-en-VERSA-Alarmsysteem-installatie-programma",rel:"noopener noreferrer",target:"_blank",children:"DLOADX"})," 安装程序。"]}),`
`,(0,n.jsx)(s.li,{children:"打开您现有的项目文件。"}),`
`,(0,n.jsxs)(s.li,{children:["打开 ",(0,n.jsx)(s.strong,{children:"System and hardware structure"}),"（系统和硬件结构）选项卡。"]}),`
`,(0,n.jsxs)(s.li,{children:["导航到 ",(0,n.jsx)(s.strong,{children:"Hardware"}),"（硬件）部分，展开树形结构并选择 ",(0,n.jsx)(s.strong,{children:"ETHM-1 Plus"})," 模块。"]}),`
`,(0,n.jsxs)(s.li,{children:["勾选 ",(0,n.jsx)(s.strong,{children:"Integration"}),"（集成）复选框。"]}),`
`,(0,n.jsxs)(s.li,{children:[`配置加密：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果您想使用未加密的连接，请取消勾选 ",(0,n.jsx)(s.strong,{children:"Encrypted integration"}),"（加密集成）复选框。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您想使用加密连接，请勾选 ",(0,n.jsx)(s.strong,{children:"Encrypted integration"}),"（加密集成）复选框，并记下您在导航树中 ",(0,n.jsx)(s.strong,{children:"Keypads"}),"（键盘）模块里配置的集成加密密钥。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
如果您无法访问 DLOADX 程序或您的项目文件，请让您的安装人员为您调整设置。`})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Satel Integra device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=satel_integra",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=satel_integra",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Satel Integra"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"配置参数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置参数",children:"#"}),"配置参数"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：Satel Integra ETHM 模块的 IP 地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Port"})}),"：ETHM 模块使用集成协议监听客户端的端口。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Integration encryption key"})}),"：使用加密连接时所需的加密密钥，需在 DLOADX 中为 ETHM-1 Plus 模块进行配置。如果不使用加密连接，请留空。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 Satel Integra 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 Satel Integra 实例，请选择要配置的实例。"}),`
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
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Code"})}),"：在报警主机上配置的 4 到 16 位用户码。该集成使用此用户码来切换可开关的输出。如果您不需要控制可开关的输出，请将此字段留空。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置分区防区和输出",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置分区防区和输出",children:"#"}),"配置分区、防区和输出"]}),`
`,(0,n.jsxs)(s.p,{children:["设置好连接详情后，您可以在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=satel_integra",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integration.svg",alt:"Open Satel Integra in your Home Assistant instance."})})," 集成页面上将分区、防区和输出配置为 ",(0,n.jsx)(s.strong,{children:"Subentries"}),"（子条目）。"]}),`
`,(0,n.jsxs)(s.p,{children:["所有分区、防区和输出 ID 的列表可以通过运行 DLOADX 程序并连接到您的报警系统来获取。要创建相应的实体，请选择 ",(0,n.jsx)(s.strong,{children:"Add partition"}),"（添加分区）、",(0,n.jsx)(s.strong,{children:"Add zone"}),"（添加防区）、",(0,n.jsx)(s.strong,{children:"Add output"}),"（添加输出）或 ",(0,n.jsx)(s.strong,{children:"Add switchable output"}),"（添加可开关输出）按钮。按照 UI 中的说明设置各个实体。"]}),`
`,(0,n.jsxs)(s.p,{children:["结果：每个分区都将拥有自己的报警控制面板。每个防区将拥有一个用于报告其触发状态的主二进制传感器，以及默认禁用的 ",(0,n.jsx)(s.strong,{children:"Tamper"}),"（防拆）和 ",(0,n.jsx)(s.strong,{children:"Bypass"}),"（旁路）二进制传感器。每个输出将拥有一个二进制传感器，并且会为每个可开关输出创建一个开关。对于启用了温度传感器支持的防区，将创建传感器。"]}),`
`,(0,n.jsx)(s.p,{children:`配置好防区和输出后，您可以将它们用于自动化，例如对卧室内的移动做出响应。
例如：`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Flick the input switch when movement in bedroom detected"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "binary_sensor.bedroom"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" input_boolean.turn_on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" input_boolean.movement_detected"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.h4,{id:"防区传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防区传感器",children:"#"}),"防区传感器"]}),`
`,(0,n.jsx)(s.p,{children:"每个已配置的防区都有一个以该防区命名的主二进制传感器。它报告主机是否检测到防区被触发，例如移动或门被打开。该传感器使用配置防区时选择的类型（如移动或门）来显示其状态。防区被触发并不等同于报警被触发。"}),`
`,(0,n.jsx)(s.p,{children:"每个防区还有以下额外的二进制传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Tamper"}),"（防拆）：主机是否报告该防区存在防拆状态。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Bypass"}),"（旁路）：主机是否报告该防区已被旁路。此传感器仅报告旁路状态；它无法旁路或取消旁路该防区。"]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.strong,{children:"Tamper"}),"（防拆）和 ",(0,n.jsx)(s.strong,{children:"Bypass"}),"（旁路）传感器默认处于禁用状态。请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用和禁用实体"}),"来启用它们。"]})}),`
`,(0,n.jsxs)(s.h4,{id:"系统状态传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#系统状态传感器",children:"#"}),"系统状态传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Service mode"}),"（服务模式）：主机是否处于维护期间激活的服务模式。在主机维护期间，可使用它暂停自动化。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"System trouble"}),"（系统故障）：报警主机上是否有任何系统故障处于活动状态。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"单项故障传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单项故障传感器",children:"#"}),"单项故障传感器"]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
单项故障传感器默认处于禁用状态。请参阅`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用和禁用实体"}),"来启用它们。"]})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"各项故障 sensor"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Panel AC trouble"}),"（主机交流电故障）：主机是否失去了交流电源供应。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Panel battery trouble"}),"（主机电池故障）：主机备用电池是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Panel battery missing"}),"（主机电池缺失）：主机是否未连接备用电池。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Output {number} trouble"}),"（输出 {number} 故障）：指定输出（输出 1–4）是否存在故障状态。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Keypad power supply trouble"}),"（键盘电源故障）：键盘电源是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Expander power supply trouble"}),"（扩展模块电源故障）：扩展模块电源是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"DT1 trouble"}),"（DT1 故障）：第一条扩展总线数据线上是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"DT2 trouble"}),"（DT2 故障）：第二条扩展总线数据线上是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"DTM trouble"}),"（DTM 故障）：键盘总线数据线上是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RTC trouble"}),"（RTC 故障）：主机上的实时时钟是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"EEPROM or RTC access trouble"}),"（EEPROM 或 RTC 访问故障）：访问主机的 EEPROM 或 RTC 存储器时是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RAM trouble"}),"（RAM 故障）：主机上的 RAM 存储器是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Panel restart memory trouble"}),"（主机重启存储器故障）：主机的重启存储器是否存在故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"External device DTR trouble"}),"（外部设备 DTR 故障）：主机是否未检测到来自外部设备的 DTR（数据终端就绪）信号。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"External modem initialization trouble"}),"（外部调制解调器初始化故障）：外部调制解调器初始化过程中是否发生失败。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"External modem command trouble"}),"（外部调制解调器命令故障）：向外部调制解调器发送命令是否失败。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Telephone line bad signal trouble"}),"（电话线信号不良故障）：电话线上是否存在较差的信号质量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Telephone line no signal trouble"}),"（电话线无信号故障）：电话线上是否未检测到信号。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Telephone line voltage or auxiliary processor trouble"}),"（电话线电压或辅助处理器故障）：根据主机型号，是否存在电话线电压故障或辅助处理器故障。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Monitoring station {number} trouble"}),"（监控站 {number} 故障）：与指定监控站（监控站 1–2）的通信是否存在故障。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。移除集成后，建议使用 DLOADX 禁用 ETHM-1 Plus 模块的通信功能，以降低安全风险。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsatel_integra.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置参数",text:"配置参数",depth:3},{id:"选项",text:"选项",depth:2},{id:"配置分区防区和输出",text:"配置分区、防区和输出",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"防区传感器",text:"防区传感器",depth:4},{id:"系统状态传感器",text:"系统状态传感器",depth:4},{id:"单项故障传感器",text:"单项故障传感器",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Satel Integra",headingTitle:"Satel Integra",frontmatter:{title:"Satel Integra",ha_release:.54,ha_domain:"satel_integra",ha_integration_type:"device",ha_category:["Alarm systems"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@Tommatheussen"],ha_platforms:["alarm_control_panel","binary_sensor","diagnostics","sensor","switch"],description:"有关如何使用 Satel 的 ETHM 网络扩展模块将 Satel Integra 报警主机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何使用 Satel 的 ETHM 网络扩展模块将 Satel Integra 报警主机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);