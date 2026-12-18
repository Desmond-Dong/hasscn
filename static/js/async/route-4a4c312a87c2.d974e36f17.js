"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1ei"],{c64(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),t=s.r("A");function h(e){let r={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"homewizard",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homewizard",children:"#"}),"HomeWizard"]}),`
`,(0,i.jsxs)(r.p,{children:["用于 ",(0,i.jsx)(r.a,{href:"https://www.homewizard.com/",rel:"noopener noreferrer",target:"_blank",children:"HomeWizard"})," 平台的集成。它可以从 HomeWizard 产品本地收集数据，并在 Home Assistant 中将其创建为传感器。使用此集成来监控您的电力、燃气和用水量，以优化您的能源消耗。此集成收集的信息可供",(0,i.jsx)(r.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"使用。"]}),`
`,(0,i.jsxs)(r.h2,{id:"适用于-home-assistant-认证设备",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#适用于-home-assistant-认证设备",children:"#"}),"适用于 Home Assistant 认证设备"]}),`
`,(0,i.jsxs)(r.h2,{id:"其他支持的设备",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他支持的设备",children:"#"}),"其他支持的设备"]}),`
`,(0,i.jsx)(r.p,{children:"除认证设备外，还支持以下设备："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"https://www.homewizard.com/kwh-meter/",rel:"noopener noreferrer",target:"_blank",children:"kWh Meter 3-Phase"}),"：用于电力输入/输出和能耗的传感器（型号：",(0,i.jsx)(r.code,{children:"HWE-KWH3"}),"、",(0,i.jsx)(r.code,{children:"SDM630-wifi"}),"）。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"启用-api",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用-api",children:"#"}),"启用 API"]}),`
`,(0,i.jsx)(r.p,{children:"您必须启用本地 API，才能让 Home Assistant 与您的设备通信。请在 HomeWizard 应用中进行以下操作："}),`
`,(0,i.jsxs)(t.P,{type:"tip",title:"Tip",children:[(0,i.jsx)(r.p,{children:`
如果您正在配置以下设备之一，可以跳过此步骤：`}),(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"P1 Meter"}),`
`,(0,i.jsx)(r.li,{children:"kWh Meter"}),`
`,(0,i.jsx)(r.li,{children:"Plug-In Battery"}),`
`]}),(0,i.jsx)(r.p,{children:"这些产品使用不同的身份验证方法，无需启用本地 API。"})]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["前往",(0,i.jsx)(r.strong,{children:"设置"}),"（右上角的齿轮图标）。"]}),`
`,(0,i.jsxs)(r.li,{children:["前往",(0,i.jsx)(r.strong,{children:"Meters"}),"。"]}),`
`,(0,i.jsx)(r.li,{children:"选择您的设备。"}),`
`,(0,i.jsxs)(r.li,{children:["向下滚动并打开",(0,i.jsx)(r.strong,{children:"Local API"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 HomeWizard device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homewizard",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homewizard",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"HomeWizard"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"IP address"})}),"：您设备的 IP 地址。您可以在路由器中找到它。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"支持的功能",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(r.p,{children:"HomeWizard 集成提供关于设备正在测量或执行的操作的传感器。所有这些都作为实体在 Home Assistant 中提供。以下是此集成提供的实体概览。"}),`
`,(0,i.jsxs)(r.h3,{id:"p1-meter",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#p1-meter",children:"#"}),"P1 Meter"]}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.em,{children:"并非所有智能电表都提供所有传感器，集成中仅显示可用的传感器。"})}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Energy import/export (kWh)"}),"：自安装智能电表以来输入或输出的总能量。每个费率都有自己的传感器（例如 T1、T2），以及一个组合值的传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Power (W)"}),"：测量的有功消耗功率，每个相位都有自己的传感器。如果正在发电，传感器读数将为负值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Voltage (V)"}),"：测量的有功电压，每个相位都有自己的传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Current (A)"}),"：测量的有功电流，每个相位都有自己的传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Tariff"}),"：当前使用的费率。可用于在高峰时段尽量保持低消耗。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Frequency (Hz)"}),"：电网频率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Voltage sags and swells"}),"：检测到电压骤降或骤升的次数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Power failures"}),"：两个传感器指示智能电表检测到的停电次数。一个用于所有停电，另一个用于“长时间”停电。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Peak demand"}),"：比利时用户按每月峰值用量计费（参见 ",(0,i.jsx)(r.a,{href:"https://www.fluvius.be/thema/factuur-en-tarieven/capaciteitstarief",rel:"noopener noreferrer",target:"_blank",children:"capaciteitstarief"}),"）。有两个传感器可用：一个显示当前季度平均值，另一个显示本月测得的峰值。两个传感器均直接由智能电表提供，可用于尽量保持低峰值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Status light brightness"}),"：控制绿色状态灯的亮度。即使亮度设置为 0，错误状态也始终会显示。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"外部仪表（如燃气表或水表）可以连接到您的智能电表。每个设备都作为一个单独的设备公开，并带有自己的测量数据。"}),`
`,(0,i.jsxs)(r.h3,{id:"kwh-meter",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#kwh-meter",children:"#"}),"kWh Meter"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Energy import/export (kWh)"}),"：kWh 电表测量的输入或输出总能量。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Power (W)"}),"：测量的有功消耗功率，每个相位都有自己的传感器。如果正在发电，传感器读数将为负值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Production power (W)"}),"：测量的有功发电功率。如果正在耗电，读数将为负值。此传感器可在能源仪表盘中用作太阳能发电功率传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Voltage (V)"}),"：测量的有功电压，每个相位都有自己的传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Current (A)"}),"：测量的有功电流，每个相位都有自己的传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Frequency (Hz)"}),"：电网频率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Reactive power (VAR)"}),"：有功无功功率测量，每个相位都有自己的传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Apparent power (VA)"}),"：有功视在功率测量，每个相位都有自己的传感器。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"energy-socket",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#energy-socket",children:"#"}),"Energy Socket"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Energy import/export (kWh)"}),"：Energy Socket 测量的输入或输出总能量。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Power (W)"}),"：测量的有功功率。如果正在发电，传感器读数将为负值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Production power (W)"}),"：测量的有功发电功率。如果正在耗电，读数将为负值。此传感器可在能源仪表盘中用作太阳能发电功率传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Voltage (V)"}),"：测量的有功电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Current (A)"}),"：测量的有功电流。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Frequency (Hz)"}),"：电网频率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Reactive power (VAR)"}),"*：有功无功功率测量。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Apparent power (VA)"}),"*：有功视在功率测量。"]}),`
`]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(r.p,{children:`
并非所有硬件版本都提供无功功率和视在功率，这取决于内部的计量芯片。`})}),`
`,(0,i.jsx)(r.p,{children:"Energy Socket 还有一个用于控制插座状态的开关，以及一个可控制的状态灯。"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Switch"}),"：控制 Energy Socket 的插座状态。当 ",(0,i.jsx)(r.em,{children:"Switch Lock"})," 开启时，此开关将永久处于开启状态。使用它来控制简单设备的电源，例如加热器或充电器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Switch lock"}),"：强制插座状态为 ",(0,i.jsx)(r.em,{children:"on"})," 位置，并禁用物理按钮。当插座用于不能关闭的设备（如冰箱）时，此选项非常有用。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Status light brightness"}),"：控制绿色状态灯的亮度。当开关开启时，此灯会亮起。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"watermeter",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#watermeter",children:"#"}),"Watermeter"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Water usage (L/min)"}),"：当时测量的水流量。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Total water usage (m³)"}),"：自安装 Watermeter 以来的总用水量。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"plug-in-battery",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#plug-in-battery",children:"#"}),"Plug-In Battery"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Energy import/export (kWh)"}),"：电池输入或输出的总能量。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Power (W)"}),"：电池消耗或产生的有功功率。如果正在发电，传感器读数将为负值。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Production power (W)"}),"：测量的有功发电功率。如果正在耗电，传感器读数将为负值。此传感器应在能源仪表盘中用作电池功率传感器。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Voltage (V)"}),"：测量的有功电压。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Current (A)"}),"：电池消耗或产生的有功电流。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Frequency (Hz)"}),"：电网频率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Cycles"}),"：电池经历的充电循环次数。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"State of charge (%)"}),"：电池当前的充电状态。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Status light brightness"}),"：控制 LED 灯带的亮度。即使亮度设置为 0，错误状态也始终会显示。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"Plug-In Battery 提供一些特殊的组级实体，帮助您管理电池："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Battery group charging strategy"}),"：让您控制 Plug-In Battery 组的充电和放电方式。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Battery group power"}),"：显示所连接的 Plug-In Battery 组消耗或产生的总功率。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Battery group target power"}),"：显示该组试图达到的目标功率。"]}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["您可以在管理电池的设备上找到这些实体。这是您的 P1 Meter 或 kWh Meter，具体取决于在 HomeWizard 应用中哪个被设置为您的市电连接。这些实体不能直接在电池本身上使用。如果您在初始设置后添加 Plug-In Battery，这些实体可能默认被禁用。有关如何启用它们的信息，请参阅",(0,i.jsx)(r.a,{href:"#i-cant-find-entities-like-voltage-current-or-battery-group-charging-strategy",children:"我找不到电压、电流、电池组充电策略或电池组目标功率等实体"}),"。"]}),`
`,(0,i.jsxs)(r.h4,{id:"电池组充电策略",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池组充电策略",children:"#"}),"电池组充电策略"]}),`
`,(0,i.jsxs)(r.p,{children:["可以使用",(0,i.jsx)(r.strong,{children:"Battery group charging strategy"}),"选择实体以不同模式控制所连接的 Plug-In Battery 组："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Net zero"}),"：在此充电策略下，Plug-In Battery 努力使您家庭的净用电或发电量尽可能接近零。电池将自动充电或放电以保持平衡的电力流动。这是默认设置，可帮助您最大化自用并最小化与电网的交互。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Net zero (charge only)"}),"：Plug-In Battery 将仅充电以吸收多余的太阳能发电，目标是使您家庭的发电量保持为零。在此模式下禁用放电。如果您想储存太阳能以备后用（例如在晚上或能源价格较高时），这非常有用。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Net zero (discharge only)"}),"：Plug-In Battery 将仅在您家庭的用电量超过太阳能发电量时放电以供电，目标是使您家庭的用电量保持为零。在此模式下禁用充电。当能源价格较高且您更愿意使用储存的能源或将多余的太阳能发电出售给电网时，这会很有帮助。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"One-time full charge"}),"：无论您家庭的用电/发电量如何，所有连接的 Plug-In Battery 都将充电至 100%。当所有电池充满电后，Plug-In Battery 将切换到待机模式。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Standby"}),"：Plug-In Battery 将进入待机模式。这意味着 Plug-In Battery 既不充电也不放电。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Smart charging"}),"：使用此策略，Plug-In Battery 会根据您的发电量、用电量和当地天气，持续预测充电和放电的最佳时机。这有助于使您所在地区的电网更加稳定和可持续，并让您通过动态能源合同节省更多费用。注意：智能充电需要",(0,i.jsx)(r.a,{href:"#cloud-communication",children:"云连接"}),"来请求预测计划。"]}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["阅读更多关于 ",(0,i.jsx)(r.a,{href:"https://helpdesk.homewizard.com/nl/articles/14209959-hoe-bepaalt-de-batterij-wanneer-hij-gaat-laden-en-ontladen",rel:"noopener noreferrer",target:"_blank",children:"HomeWizard 充电策略（荷兰语）"}),"的信息。"]}),`
`,(0,i.jsxs)(t.P,{type:"tip",title:"Tip",children:[(0,i.jsxs)(r.p,{children:[`
`,(0,i.jsx)(r.strong,{children:"Smart charging"})," 适用于以下设备："]}),(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"固件版本为 6.0400 或更高的 P1 Meter"}),`
`,(0,i.jsx)(r.li,{children:"固件版本为 5.0200 或更高的 kWh Meter"}),`
`]}),"要了解如何将设备更新到最新版本，请参阅",(0,i.jsx)(r.a,{href:"https://helpdesk.homewizard.com/en/articles/9167578-how-do-i-check-if-i-have-the-latest-software-on-my-homewizard-product",rel:"noopener noreferrer",target:"_blank",children:"如何检查我的 HomeWizard 产品是否拥有最新软件？"})]}),`
`,(0,i.jsxs)(r.h4,{id:"电池组功率和电池组目标功率",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池组功率和电池组目标功率",children:"#"}),"电池组功率和电池组目标功率"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"Battery group power"})," 实体显示所连接的 Plug-In Battery 组消耗或产生的总功率。",(0,i.jsx)(r.strong,{children:"Battery group target power"})," 实体显示电池组的目标功率，由当前的电池组充电策略决定。这些值以瓦特（W）表示。负值表示电池组正在尝试发电，正值表示电池组正在尝试耗电。"]}),`
`,(0,i.jsxs)(r.h2,{id:"识别",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#识别",children:"#"}),"识别"]}),`
`,(0,i.jsxs)(r.p,{children:[`可以按下识别按钮，让状态灯闪烁几秒钟。
`,(0,i.jsx)(r.em,{children:"此功能不适用于 kWh Meter。"})]}),`
`,(0,i.jsxs)(r.h2,{id:"云通信",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#云通信",children:"#"}),"云通信"]}),`
`,(0,i.jsx)(r.p,{children:"HomeWizard 设备设计为与 HomeWizard 应用配合使用，并需要与 HomeWizard 云通信才能在应用中正常工作。“Cloud connection”配置开关可用于关闭与 HomeWizard 云的所有通信，使设备完全本地化。设备将无法与应用通信，并且设备将不会收到任何未来的固件更新。"}),`
`,(0,i.jsx)(r.p,{children:"此功能不适用于 Plug-In Battery。当开关再次打开时，云通信将恢复。恢复出厂设置或将设备置于配对模式后，云通信也会恢复。"}),`
`,(0,i.jsxs)(r.h2,{id:"示例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(r.h3,{id:"洗衣机完成时发送通知",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#洗衣机完成时发送通知",children:"#"}),"洗衣机完成时发送通知"]}),`
`,(0,i.jsx)(r.p,{children:"如果您了解洗衣机的能耗特性，您可以创建一个自动化，当能耗降至某个阈值以下时发送通知。这可以在洗衣机完成时通知您。您可以使用以下蓝图："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"https://community.home-assistant.io/t/549073",rel:"noopener noreferrer",target:"_blank",children:"Appliance Power Monitor Blueprint With Elapsed Time and Energy Used Variables"}),"，由 ",(0,i.jsx)(r.a,{href:"https://community.home-assistant.io/u/jhonattan-souza",rel:"noopener noreferrer",target:"_blank",children:"@Jhonattan-Souza"})," 创建。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"将您的能源数据添加到能源仪表盘",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将您的能源数据添加到能源仪表盘",children:"#"}),"将您的能源数据添加到能源仪表盘"]}),`
`,(0,i.jsxs)(r.p,{children:["HomeWizard 集成提供可在能源仪表盘中使用的数据。要将您的数据添加到能源仪表盘，请按照",(0,i.jsx)(r.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘文档"}),"中的步骤操作。"]}),`
`,(0,i.jsxs)(r.h2,{id:"数据获取间隔",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据获取间隔",children:"#"}),"数据获取间隔"]}),`
`,(0,i.jsx)(r.p,{children:"此集成每 5 秒轮询一次新数据。对可以向设备发出的请求数量或频率没有限制。"}),`
`,(0,i.jsx)(r.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,i.jsx)(r.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,i.jsxs)(r.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(r.strong,{children:"系统选项"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["关闭",(0,i.jsx)(r.strong,{children:"启用变更轮询"}),"，然后选择",(0,i.jsx)(r.strong,{children:"更新"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,i.jsx)(r.strong,{children:"创建自动化"})," > ",(0,i.jsx)(r.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsx)(r.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,i.jsxs)(r.li,{children:["选择",(0,i.jsx)(r.strong,{children:"添加动作"}),"，选择",(0,i.jsx)(r.strong,{children:"按类型"}),"，选择",(0,i.jsx)(r.strong,{children:"执行动作"}),"，然后选择",(0,i.jsx)(r.strong,{children:"执行动作"}),"旁边的 ",(0,i.jsx)(r.strong,{children:"+"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["在",(0,i.jsx)(r.strong,{children:"动作"}),"下，搜索并选择",(0,i.jsx)(r.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,i.jsx)(r.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,i.jsxs)(r.li,{children:["在",(0,i.jsx)(r.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["选择",(0,i.jsx)(r.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,i.jsxs)(r.h2,{id:"已知限制",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(r.h3,{id:"watermeter-不能与电池一起使用",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#watermeter-不能与电池一起使用",children:"#"}),"Watermeter 不能与电池一起使用"]}),`
`,(0,i.jsx)(r.p,{children:"Watermeter 可以通过 USB-C 线缆供电，也可以使用电池供电。使用电池时，它每隔几个小时才连接一次 Wi-Fi。因此，只有在通过 USB-C 线缆供电时才能使用 API。当 Watermeter 由电池供电时，无法使用此集成。"}),`
`,(0,i.jsxs)(r.h3,{id:"p1-meter-可能更新缓慢",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#p1-meter-可能更新缓慢",children:"#"}),"P1 Meter 可能更新缓慢"]}),`
`,(0,i.jsx)(r.p,{children:"P1 Meter 由智能电表更新，智能电表通常每 1 或 10 秒更新一次。这意味着 P1 Meter 的更新速度可能不如其他设备快。"}),`
`,(0,i.jsxs)(r.h2,{id:"故障排除",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(r.h3,{id:"我的设备没有显示",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的设备没有显示",children:"#"}),"我的设备没有显示"]}),`
`,(0,i.jsx)(r.p,{children:"可能会出现找不到您的设备或设备未在集成设置中显示的情况。这可能由以下原因造成："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"设备未连接到网络。您必须先通过 HomeWizard 应用将新设备连接到网络。"}),`
`,(0,i.jsxs)(r.li,{children:["确保您已将设备更新到最新固件。请按照此指南了解如何更新您的设备：",(0,i.jsx)(r.a,{href:"https://helpdesk.homewizard.com/en/articles/9167578-how-do-i-check-if-i-have-the-latest-software-on-my-homewizard-product",rel:"noopener noreferrer",target:"_blank",children:"如何检查我的 HomeWizard 产品是否拥有最新软件？"})]}),`
`,(0,i.jsx)(r.li,{children:"确保您已通过 HomeWizard 应用在设备设置中启用了本地 API。"}),`
`,(0,i.jsx)(r.li,{children:"确保 Home Assistant 和设备在同一网络上。"}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"配置设备时我需要按下哪个按钮",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置设备时我需要按下哪个按钮",children:"#"}),"配置设备时我需要按下哪个按钮？"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:[`在设置过程中，可能会要求您按下设备上的一个按钮，以便与 Home Assistant 进行身份验证。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"P1 Meter"}),"：按下 P1 Meter 正面的白色按钮。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Plug-In Battery"}),"：按下设备正面的黑色触摸按钮。您会听到一声蜂鸣。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"kWh Meter"}),"：按住带有 Wi‑Fi 图标的按钮两秒钟。在显示屏显示“AP”之前松开按钮。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"Energy Socket"})," 和 ",(0,i.jsx)(r.strong,{children:"Watermeter"}),"：它们不需要此步骤。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`按下按钮后，设置将自动继续。您有五分钟的时间按下按钮。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["如果您没有及时按下按钮，请选择",(0,i.jsx)(r.strong,{children:"Submit"}),"重试。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"我找不到电压电流或电池组充电策略等实体",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我找不到电压电流或电池组充电策略等实体",children:"#"}),"我找不到电压、电流或电池组充电策略等实体"]}),`
`,(0,i.jsxs)(r.p,{children:["某些实体默认被禁用。您可以在集成设置中启用它们。有关更多信息，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用或禁用实体"}),"文档。"]}),`
`,(0,i.jsxs)(r.h2,{id:"移除集成",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(r.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(r.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(r.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(r.strong,{children:"删除"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"设备"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"集线器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"服务"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["要确认，请选择",(0,i.jsx)(r.strong,{children:"删除"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(r.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(r.strong,{children:"移除"}),"或",(0,i.jsx)(r.strong,{children:"保留"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(r.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"删除集成后，如果没有其他集成在使用本地 API，请前往 HomeWizard 应用将其禁用。"})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(h,{...e})}):h(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhomewizard.md"]={toc:[{id:"适用于-home-assistant-认证设备",text:"适用于 Home Assistant 认证设备",depth:2},{id:"其他支持的设备",text:"其他支持的设备",depth:2},{id:"启用-api",text:"启用 API",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"p1-meter",text:"P1 Meter",depth:3},{id:"kwh-meter",text:"kWh Meter",depth:3},{id:"energy-socket",text:"Energy Socket",depth:3},{id:"watermeter",text:"Watermeter",depth:3},{id:"plug-in-battery",text:"Plug-In Battery",depth:3},{id:"电池组充电策略",text:"电池组充电策略",depth:4},{id:"电池组功率和电池组目标功率",text:"电池组功率和电池组目标功率",depth:4},{id:"识别",text:"识别",depth:2},{id:"云通信",text:"云通信",depth:2},{id:"示例",text:"示例",depth:2},{id:"洗衣机完成时发送通知",text:"洗衣机完成时发送通知",depth:3},{id:"将您的能源数据添加到能源仪表盘",text:"将您的能源数据添加到能源仪表盘",depth:3},{id:"数据获取间隔",text:"数据获取间隔",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"watermeter-不能与电池一起使用",text:"Watermeter 不能与电池一起使用",depth:3},{id:"p1-meter-可能更新缓慢",text:"P1 Meter 可能更新缓慢",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"我的设备没有显示",text:"我的设备没有显示",depth:3},{id:"配置设备时我需要按下哪个按钮",text:"配置设备时我需要按下哪个按钮？",depth:3},{id:"我找不到电压电流或电池组充电策略等实体",text:"我找不到电压、电流或电池组充电策略等实体",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"HomeWizard",headingTitle:"HomeWizard",frontmatter:{title:"HomeWizard",ha_release:2022.2,ha_domain:"homewizard",works_with:["local"],ha_integration_type:"device",ha_category:["Meters & monitoring","Meters & leak detection","Plugs & switches"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@DCSBL","@lexpostma"],ha_platforms:["button","diagnostics","number","select","sensor","switch"],description:"将 HomeWizard 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 HomeWizard 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:l})}}]);