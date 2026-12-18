"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["appo"],{yGh(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function c(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"homematicip-cloud",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homematicip-cloud",children:"#"}),"HomematicIP Cloud"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"HomematicIP Cloud"})," 集成 集成将 Home Assistant 连接到 ",(0,n.jsx)(s.a,{href:"https://www.homematic-ip.com/",rel:"noopener noreferrer",target:"_blank",children:"Homematic IP"})," 云端，即 Homematic IP 应用所使用的同一云端。您的 Homematic IP 安装中的设备和分组会出现在 Home Assistant 中，一旦云端报告变更，这些变更就会立即到达。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["The integration works with Homematic IP devices that are paired with a Homematic IP access point or a Home Control Unit (",(0,n.jsx)(s.code,{children:"HmIP-HCU1"}),"). The lists below group the devices by the type of entity they create. A single physical device often creates entities of several types: a wall thermostat appears under ",(0,n.jsx)(s.em,{children:"Climate"}),", ",(0,n.jsx)(s.em,{children:"Sensors"}),", and ",(0,n.jsx)(s.em,{children:"Binary sensors"}),". If your device isn't listed, see ",(0,n.jsx)(s.a,{href:"#troubleshooting",children:"troubleshooting"}),"."]}),`
`,(0,n.jsx)(s.p,{children:"您在 Homematic IP 应用中设置的分组也会出现：供暖分组显示为 climate 实体，开关分组显示为 switch，百叶窗分组显示为 cover，安防分组显示为 binary sensor。"}),`
`,(0,n.jsxs)(s.h3,{id:"alarm-control-panel",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alarm-control-panel",children:"#"}),"Alarm control panel"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["带内部和外部安防区域的组合报警控制面板（",(0,n.jsx)(s.code,{children:"HmIP-SecurityZone"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"binary-sensors",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#binary-sensors",children:"#"}),"Binary sensors"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["接入点云连接和布防受阻（",(0,n.jsx)(s.code,{children:"HmIP-HAP"}),"、",(0,n.jsx)(s.code,{children:"HmIP-HAP-B1"}),"、",(0,n.jsx)(s.code,{children:"HmIP-HAP2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["门窗触点，包括旋转把手传感器（",(0,n.jsx)(s.code,{children:"HmIP-SWDO"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWDO-PL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWDO-I"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWDM"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWDM-B2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SRH"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["触点接口（",(0,n.jsx)(s.code,{children:"HmIP-FCI1"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FCI6"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SCI"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["烟雾探测器（",(0,n.jsx)(s.code,{children:"HmIP-SWSD"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWSD-2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["运动和存在传感器（",(0,n.jsx)(s.code,{children:"HmIP-SMI"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMI55"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-SMI55"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMO"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMO-A"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMO230-A"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SPI"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-SPI"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["加速度、倾斜和振动传感器（",(0,n.jsx)(s.code,{children:"HmIP-SAM"}),"、",(0,n.jsx)(s.code,{children:"HmIP-STV"}),"、",(0,n.jsx)(s.code,{children:"ELV-SH-CTV"}),"、",(0,n.jsx)(s.code,{children:"ELV-SH-TACO"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["雨水传感器（",(0,n.jsx)(s.code,{children:"HmIP-SRD"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["水浸传感器（",(0,n.jsx)(s.code,{children:"HmIP-SWD"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["天气传感器的风暴、日照和雨水（",(0,n.jsx)(s.code,{children:"HmIP-SWO-B"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWO-PL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWO-PR"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["断水供水装置的水报警（",(0,n.jsx)(s.code,{children:"HmIP-WSS"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WSS-GB"}),"）"]}),`
`,(0,n.jsx)(s.li,{children:"可插拔电源监控（`HmIP-PMFS``）"}),`
`,(0,n.jsxs)(s.li,{children:["有线输入模块，16 和 32 通道（",(0,n.jsx)(s.code,{children:"HmIPW-DRI16"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-DRI32"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["电池供电设备的低电量，包括报警警笛（",(0,n.jsx)(s.code,{children:"HmIP-ASIR"}),"、",(0,n.jsx)(s.code,{children:"HmIP-ASIR-O"}),"、",(0,n.jsx)(s.code,{children:"HmIP-ASIR-B1"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["Full Flush Lock Controller 的玻璃破碎和锁状态传感器（",(0,n.jsx)(s.code,{children:"HmIP-FLC"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["门锁传感器（",(0,n.jsx)(s.code,{children:"HmIP-DLS"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["墙面恒温器的供暖输出，在恒温器的开关输出启用时显示（",(0,n.jsx)(s.code,{children:"HmIP-BWTH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGT-A"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGTC"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"buttons",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#buttons",children:"#"}),"Buttons"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["壁挂式车库门控制器（",(0,n.jsx)(s.code,{children:"HmIP-WGC"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["Full Flush Lock Controller 的开门器（",(0,n.jsx)(s.code,{children:"HmIP-FLC"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["Full Flush Door Controller 的开门器（",(0,n.jsx)(s.code,{children:"HmIP-FDC"}),"）"]}),`
`,(0,n.jsx)(s.li,{children:"识别（Identify），使设备发出信号指示其位置，适用于支持该功能的设备"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"climate",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#climate",children:"#"}),"Climate"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成为每个房间创建一个 climate 实体，作为 Homematic IP 供暖分组（",(0,n.jsx)(s.code,{children:"HmIP-HeatingGroup"}),"）。该分组从该房间内以下任意设备读取温度和湿度，并驱动其后的地暖或散热器执行器："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["墙面恒温器（",(0,n.jsx)(s.code,{children:"HmIP-WTH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WTH-1"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WTH-2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WTH-B"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-WTH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-BWTH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-BWTH-24"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGT-A"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGTC"}),"、",(0,n.jsx)(s.code,{children:"ALPHA-IP-RBG"}),"、",(0,n.jsx)(s.code,{children:"ALPHA-IP-RBGa"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["散热器恒温器（",(0,n.jsx)(s.code,{children:"HmIP-eTRV"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-2-UK"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-2-B"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-2-B1"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-3"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-C"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-CL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-E"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-F"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["温度和湿度传感器（",(0,n.jsx)(s.code,{children:"HmIP-STH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-STHD"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["地暖执行器通过 climate 分组操作（",(0,n.jsx)(s.code,{children:"HMIP-FAL230-C6"}),"、",(0,n.jsx)(s.code,{children:"HMIP-FAL230-C10"}),"、",(0,n.jsx)(s.code,{children:"HMIP-FAL24-C6"}),"、",(0,n.jsx)(s.code,{children:"HMIP-FAL24-C10"}),"、",(0,n.jsx)(s.code,{children:"HMIP-FALMOT-C8"}),"、",(0,n.jsx)(s.code,{children:"HMIP-FALMOT-C12"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-FALMOT-C12"}),"）。"]}),`
`,(0,n.jsxs)(s.h3,{id:"covers",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#covers",children:"#"}),"Covers"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["百叶窗执行器（",(0,n.jsx)(s.code,{children:"HmIP-BROLL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FROLL"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["窗帘执行器（",(0,n.jsx)(s.code,{children:"HmIP-BBL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FBL"}),"、",(0,n.jsx)(s.code,{children:"HMIP-DRBLI4"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-DRBL4"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["车库门模块（",(0,n.jsx)(s.code,{children:"HmIP-MOD-TM"}),"、",(0,n.jsx)(s.code,{children:"HMIP-MOD-HO"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["Hunter Douglas 和 Erfal 窗帘（",(0,n.jsx)(s.code,{children:"HMIP-HDM1"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"events",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#events",children:"#"}),"Events"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["遥控器、壁挂式按钮及其他带按键设备的按钮按下（",(0,n.jsx)(s.code,{children:"HmIP-RC8"}),"、",(0,n.jsx)(s.code,{children:"HmIP-MOD-RC8"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WRC2"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-WRC2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WRC6"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WRC6-230"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-WRC6"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WRCC2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WRCR"}),"、",(0,n.jsx)(s.code,{children:"HmIP-BRC2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-KRC4"}),"、",(0,n.jsx)(s.code,{children:"HmIP-KRCA"}),"、",(0,n.jsx)(s.code,{children:"HmIP-KRC-K"}),"、",(0,n.jsx)(s.code,{children:"HmIP-DBB"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGC"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGS"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMI55"}),"、",(0,n.jsx)(s.code,{children:"ELV-SH-CRC"}),"），请参阅",(0,n.jsx)(s.a,{href:"#button-events",children:"按钮事件"})]}),`
`,(0,n.jsxs)(s.li,{children:["暴露 ",(0,n.jsx)(s.code,{children:"DOOR_BELL_INPUT"})," 通道的设备的门铃事件，例如 ",(0,n.jsx)(s.code,{children:"HmIP-DSD-PCB"})," 和 ",(0,n.jsx)(s.code,{children:"HmIP-DBB"})]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"fans",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fans",children:"#"}),"Fans"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["壁挂式通用执行器，作为通风执行器（",(0,n.jsx)(s.code,{children:"HmIP-WUA"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"lights",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lights",children:"#"}),"Lights"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["调光执行器（",(0,n.jsx)(s.code,{children:"HmIP-BDT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FDT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PDT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-DRDI3"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["带按键的通用调光器（",(0,n.jsx)(s.code,{children:"HmIP-UDI-PB2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["灯带和 RGBW 控制器（",(0,n.jsx)(s.code,{children:"HmIP-LSC"}),"、",(0,n.jsx)(s.code,{children:"HmIP-RGBW"}),"）；",(0,n.jsx)(s.code,{children:"HmIP-LSC"})," 还支持色温"]}),`
`,(0,n.jsxs)(s.li,{children:["带信号灯或电表的开关执行器（",(0,n.jsx)(s.code,{children:"HmIP-BSL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-BSM"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["壁挂式遥控器的状态灯（",(0,n.jsx)(s.code,{children:"HmIP-WRC6-230"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-WRC6"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["组合信号装置的灯（",(0,n.jsx)(s.code,{children:"HmIP-MP3P"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["有线调光模块，3 通道（",(0,n.jsx)(s.code,{children:"HmIPW-DRD3"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"locks",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#locks",children:"#"}),"Locks"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["门锁驱动（",(0,n.jsx)(s.code,{children:"HmIP-DLD"}),"、",(0,n.jsx)(s.code,{children:"HmIP-DLP"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Full Flush Lock Controller（",(0,n.jsx)(s.code,{children:"HmIP-FLC"}),"）没有 lock 实体。其锁状态是一个 binary sensor，其开门器是一个 button。"]}),`
`,(0,n.jsxs)(s.h3,{id:"sensors",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensors",children:"#"}),"Sensors"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["接入点占空比（",(0,n.jsx)(s.code,{children:"HmIP-HAP"}),"、",(0,n.jsx)(s.code,{children:"HmIP-HAP-B1"}),"、",(0,n.jsx)(s.code,{children:"HmIP-HAP2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["接入点客户端角色，即 Home Assistant 在 Homematic IP 用户管理中的角色，在设置或重新认证后显示（",(0,n.jsx)(s.code,{children:"HmIP-HAP"}),"、",(0,n.jsx)(s.code,{children:"HmIP-HAP-B1"}),"、",(0,n.jsx)(s.code,{children:"HmIP-HAP2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["墙面恒温器（",(0,n.jsx)(s.code,{children:"HmIP-WTH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WTH-1"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WTH-2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WTH-B"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-WTH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-BWTH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGT-A"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGTC"}),"、",(0,n.jsx)(s.code,{children:"ALPHA-IP-RBG"}),"、",(0,n.jsx)(s.code,{children:"ALPHA-IP-RBGa"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["散热器恒温器（",(0,n.jsx)(s.code,{children:"HmIP-eTRV"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-3"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-C"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-CL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-E"}),"、",(0,n.jsx)(s.code,{children:"HmIP-eTRV-F"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["温度和湿度传感器（",(0,n.jsx)(s.code,{children:"HmIP-STH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-STHD"}),"、",(0,n.jsx)(s.code,{children:"HmIP-STHO"}),"、",(0,n.jsx)(s.code,{children:"HmIP-STHO-A"}),"、",(0,n.jsx)(s.code,{children:"ELV-SH-CTH"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["带两个探头的外部温度传感器（",(0,n.jsx)(s.code,{children:"HmIP-STE2-PCB"}),"、",(0,n.jsx)(s.code,{children:"ELV-SH-PTI2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["天气传感器，包含温度、湿度、照度、风力和雨水（",(0,n.jsx)(s.code,{children:"HmIP-SWO-B"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWO-PL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWO-PR"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["光照传感器，室外型（",(0,n.jsx)(s.code,{children:"HmIP-SLO"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["运动和存在传感器，照度（",(0,n.jsx)(s.code,{children:"HmIP-SMI"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMI55"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-SMI55"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMO"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMO230-A"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SPI"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-SPI"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["带方向识别的通行传感器（",(0,n.jsx)(s.code,{children:"HmIP-SPDR"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["旋转把手传感器的窗户状态（",(0,n.jsx)(s.code,{children:"HmIP-SRH"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["倾斜和振动传感器的倾斜角度和倾斜状态（",(0,n.jsx)(s.code,{children:"HmIP-STV"}),"、",(0,n.jsx)(s.code,{children:"ELV-SH-CTV"}),"、",(0,n.jsx)(s.code,{children:"ELV-SH-TACO"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["带电表的开关执行器的功率和能量（",(0,n.jsx)(s.code,{children:"HmIP-PSM"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM-CH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM-IT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM-UK"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM-PE"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSMCO"}),"、",(0,n.jsx)(s.code,{children:"HmIP-BSM"}),"、",(0,n.jsx)(s.code,{children:"HmIP-BSM-I"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FSM"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FSM16"}),"、",(0,n.jsx)(s.code,{children:"HmIP-USBSM"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["能量和燃气表接口（",(0,n.jsx)(s.code,{children:"HmIP-ESI"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["地暖执行器，阀位和阀门适配状态（",(0,n.jsx)(s.code,{children:"HmIP-FAL230-C6"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FAL230-C10"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FAL24-C6"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FAL24-C10"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FALMOT-C8"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FALMOT-C12"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-FALMOT-C12"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["电动地暖执行器的阀门状态（",(0,n.jsx)(s.code,{children:"HmIP-FALMOT-C8"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FALMOT-C12"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-FALMOT-C12"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["烟雾探测器污垢程度（",(0,n.jsx)(s.code,{children:"HmIP-SWSD-2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["细粉尘传感器（",(0,n.jsx)(s.code,{children:"HmIP-SFD"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["土壤湿度传感器（",(0,n.jsx)(s.code,{children:"ELV-SH-SMSI"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["超声波距离传感器接口，距离和高度（",(0,n.jsx)(s.code,{children:"ELV-SH-DUSI"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["二氧化碳传感器（",(0,n.jsx)(s.code,{children:"HmIP-SCTH230"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGTC"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-SCTHD"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["智能浇灌执行器的水流量和水量（",(0,n.jsx)(s.code,{children:"ELV-SH-WSM"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["断水供水装置的水流量（",(0,n.jsx)(s.code,{children:"HmIP-WSS"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WSS-GB"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"sirens",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sirens",children:"#"}),"Sirens"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["组合信号装置，包含其声音和音量（",(0,n.jsx)(s.code,{children:"HmIP-MP3P"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"switches",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switches",children:"#"}),"Switches"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["可插拔开关和电表（",(0,n.jsx)(s.code,{children:"HmIP-PS"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM-CH"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM-IT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM-UK"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSM-PE"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PSMCO"}),"、",(0,n.jsx)(s.code,{children:"HmIP-USBSM"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["嵌入式开关执行器和电表（",(0,n.jsx)(s.code,{children:"HmIP-FSM"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FSM16"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["带按键输入的嵌入式开关执行器（",(0,n.jsx)(s.code,{children:"HmIP-FSI6"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FSI16"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["带电表的品牌开关用开关执行器，嵌入式（",(0,n.jsx)(s.code,{children:"HmIP-BSM-I"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["集电极开路模块接收器，8 通道（",(0,n.jsx)(s.code,{children:"HmIP-MOD-OC8"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["多 IO 盒（",(0,n.jsx)(s.code,{children:"HmIP-MIOB"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["开关电路板（",(0,n.jsx)(s.code,{children:"HmIP-PCBS"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PCBS2"}),"、",(0,n.jsx)(s.code,{children:"HmIP-PCBS-BAT"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["供暖系统用开关执行器，2 通道（",(0,n.jsx)(s.code,{children:"HmIP-WHS2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["有线开关执行器，4 和 8 通道（",(0,n.jsx)(s.code,{children:"HmIPW-DRS4"}),"、",(0,n.jsx)(s.code,{children:"HmIPW-DRS8"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["有线输入输出模块，6 通道（",(0,n.jsx)(s.code,{children:"HmIPW-FIO6"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["DIN 导轨开关执行器（",(0,n.jsx)(s.code,{children:"HMIP-DRSI1"}),"、",(0,n.jsx)(s.code,{children:"HMIP-DRSI4"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["开关执行器，2 通道（",(0,n.jsx)(s.code,{children:"ELV-SH-BS2"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["开关盒，8 通道（",(0,n.jsx)(s.code,{children:"ELV-SH-SB8"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["可开关电源，25 W（",(0,n.jsx)(s.code,{children:"ELV-SH-SPS25"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["墙面恒温器和壁挂式设备的开关输出（",(0,n.jsx)(s.code,{children:"HmIP-WGT"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGT-A"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGTC"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WGS"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WRC6-230"}),"、",(0,n.jsx)(s.code,{children:"HmIP-FWI"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SCTH230"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SMO230-A"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"valves",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#valves",children:"#"}),"Valves"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["智能浇灌执行器（",(0,n.jsx)(s.code,{children:"ELV-SH-WSM"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:["断水供水装置（",(0,n.jsx)(s.code,{children:"HmIP-WSS"}),"、",(0,n.jsx)(s.code,{children:"HmIP-WSS-GB"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"weather",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#weather",children:"#"}),"Weather"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["天气传感器，基础版、增强版和专业版（",(0,n.jsx)(s.code,{children:"HmIP-SWO-B"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWO-PL"}),"、",(0,n.jsx)(s.code,{children:"HmIP-SWO-PR"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["一个 Homematic IP 接入点或 Home Control Unit（",(0,n.jsx)(s.code,{children:"HmIP-HCU1"}),"），已在 Homematic IP 应用中设置。"]}),`
`,(0,n.jsx)(s.li,{children:"接入点 ID（SGTIN），印在接入点背面。"}),`
`,(0,n.jsx)(s.li,{children:"接入点的 PIN 码（如果您在 Homematic IP 应用中设置了的话）。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"在设置过程中，Home Assistant 会要求输入接入点 ID 和 PIN 码，然后要求您按下接入点上的蓝色按钮。对于 Home Control Unit，请在开始之前按下设备顶部的按钮，并在 5 分钟内完成设置。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 HomematicIP Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homematicip_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homematicip_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"HomematicIP Cloud"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"手动配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动配置",children:"#"}),"手动配置"]}),`
`,(0,n.jsxs)(s.p,{children:["除了通过 UI，您还可以在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中添加接入点。使用 ",(0,n.jsx)(s.a,{href:"https://pypi.org/project/homematicip/",rel:"noopener noreferrer",target:"_blank",children:"homematicip"})," Python 包的 ",(0,n.jsx)(s.code,{children:"hmip_generate_auth_token"})," 命令生成认证令牌，然后添加接入点："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homematicip_cloud"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"accesspoint"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" IDENTIFIER"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    authtoken"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" AUTHTOKEN"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Location2"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    accesspoint"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" IDENTIFIER2"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    authtoken"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" AUTHTOKEN2"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于标识您的接入点的名称，用作设备名称的前缀。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"accesspoint"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 接入点 ID（Serialized Global Trade Item Number，即 SGTIN）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"authtoken"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "使用 `hmip_generate_auth_token` 生成的认证令牌。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"设备和分组",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备和分组",children:"#"}),"设备和分组"]}),`
`,(0,n.jsx)(s.p,{children:"您在 Homematic IP 应用中添加或删除的设备和分组会镜像到 Home Assistant。分组会立即出现和消失。设备会立即消失，并在大约 30 秒后出现。请在该时间内为 Homematic IP 应用中的新设备命名，否则 Home Assistant 会使用基于设备类型的默认名称。您之后可以在 Home Assistant 中重命名该设备。"}),`
`,(0,n.jsxs)(s.h3,{id:"报警系统",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警系统",children:"#"}),"报警系统"]}),`
`,(0,n.jsxs)(s.p,{children:["较新的 Homematic IP 报警系统在窗户打开或设备不可达时会拒绝布防。此时 Home Assistant 会报告一个错误并指出这些设备，接入点的 ",(0,n.jsx)(s.strong,{children:"Arming blocked"})," binary sensor 会开启。它只遵循从 Home Assistant 发送的命令，并保持开启直到下一条命令通过。"]}),`
`,(0,n.jsxs)(s.p,{children:["若仍要布防报警系统，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/homematicip_cloud.arm_anyway/index.html",children:(0,n.jsx)(s.code,{children:"homematicip_cloud.arm_anyway"})})," 动作。它会以 ",(0,n.jsx)(s.code,{children:"away"})," 或 ",(0,n.jsx)(s.code,{children:"home"})," 模式布防报警系统，并使阻止布防的传感器不受监控。"]}),`
`,(0,n.jsxs)(s.h3,{id:"门锁和开门器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#门锁和开门器",children:"#"}),"门锁和开门器"]}),`
`,(0,n.jsxs)(s.p,{children:["要控制 ",(0,n.jsx)(s.code,{children:"HmIP-DLD"})," 门锁驱动或 ",(0,n.jsx)(s.code,{children:"HmIP-FLC"})," 和 ",(0,n.jsx)(s.code,{children:"HmIP-FDC"})," 的开门器，请在 Homematic IP 应用的 ",(0,n.jsx)(s.strong,{children:"Access Control"})," 下允许 Home Assistant 进行控制。"]}),`
`,(0,n.jsxs)(s.p,{children:["The door opener is a button entity. If the access authorization has a PIN, use the ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/homematicip_cloud.pull_latch/index.html",children:(0,n.jsx)(s.code,{children:"homematicip_cloud.pull_latch"})})," action with its ",(0,n.jsx)(s.code,{children:"pin"})," field instead, because the button cannot pass a PIN."]}),`
`,(0,n.jsxs)(s.h3,{id:"按钮事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮事件",children:"#"}),"按钮事件"]}),`
`,(0,n.jsxs)(s.p,{children:["带物理按钮的设备为每个按钮提供一个 event 实体。它会报告短按释放（",(0,n.jsx)(s.code,{children:"short_release"}),"）、长按（",(0,n.jsx)(s.code,{children:"long_press"}),"）和长按释放（",(0,n.jsx)(s.code,{children:"long_release"}),"），您可以用它们来触发自动化。"]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
如果某个按钮在 Homematic IP 应用中直接与执行器配对（`,(0,n.jsx)(s.em,{children:"Direct Device Connection"}),"，在德语应用中称为 ",(0,n.jsx)(s.em,{children:"Direktverknüpfung"}),"），云端看不到该按下操作，因此 Home Assistant 也无法对其做出反应。要在 Home Assistant 中使用该按钮，请要么在 Homematic IP 应用中移除直接配对，要么在 Homematic IP 应用中添加一个引用该按钮的自动化。之后云端会将按下操作转发给 Home Assistant。"]})}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
所有对接入点进行操作的动作都接受一个可选的 `,(0,n.jsx)(s.code,{children:"accesspoint_id"})," 参数（Serialized Global Trade Item Number，即 SGTIN）。如果您的安装中只有一个接入点，可以省略此参数。如果有多个接入点，您可以在集成页面顶部找到该 ID，或查看印在接入点背面的 ID。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"homematicip-cloud-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homematicip-cloud-自动化示例",children:"#"}),"HomematicIP Cloud 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"您的 Homematic IP 安装中的按钮、传感器和执行器可以控制 Home Assistant 中的任何设备，反之亦然。以下是一些帮助您入门的想法。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化用按钮切换灯光",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化用按钮切换灯光",children:"#"}),"自动化：用按钮切换灯光"]}),`
`,(0,n.jsx)(s.p,{children:"当您短暂按下按钮时切换灯光。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：收到事件
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您按钮的 event 实体"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"事件类型"}),"：",(0,n.jsx)(s.strong,{children:"Short release"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：切换灯光
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您的灯"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"用按钮切换灯光的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Toggle the living room light with button 3"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event.received"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.wall_switch_button_3"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        event_type:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - short_release"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.toggle"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.living_room"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化通过双击激活场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化通过双击激活场景",children:"#"}),"自动化：通过双击激活场景"]}),`
`,(0,n.jsxs)(s.p,{children:["云端将双击作为两个 ",(0,n.jsx)(s.code,{children:"short_release"})," 事件传递。在第一个事件之后，等待半秒以接收第二个。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"双击激活场景的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Movie scene on a double press of button 3"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event.received"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.wall_switch_button_3"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        event_type:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - short_release"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - wait_for_trigger:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - trigger: event.received"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id: event.wall_switch_button_3"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            event_type:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"              - short_release"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      timeout: "00:00:00.500"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      continue_on_timeout: false"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: scene.turn_on"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: scene.movie_night"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化按住按钮时调暗灯光",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化按住按钮时调暗灯光",children:"#"}),"自动化：按住按钮时调暗灯光"]}),`
`,(0,n.jsxs)(s.p,{children:["按钮在您按住时报告 ",(0,n.jsx)(s.code,{children:"long_press"}),"，在您松开时报告 ",(0,n.jsx)(s.code,{children:"long_release"}),"。逐步调暗灯光，直到收到释放事件。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"按住按钮调节灯光亮度的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Dim the living room light while holding button 3"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event.received"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.wall_switch_button_3"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        event_type:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - long_press"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - repeat:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        sequence:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - action: light.turn_on"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"              entity_id: light.living_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"              brightness_step_pct: -5"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          - delay: "00:00:00.200"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        while:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - condition: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id: event.wall_switch_button_3"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            attribute: event_type"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            state: long_press"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化检测到漏水时切断水源",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化检测到漏水时切断水源",children:"#"}),"自动化：检测到漏水时切断水源"]}),`
`,(0,n.jsx)(s.p,{children:"一旦水浸传感器检测到水，立即关闭断水供水装置，并发送通知。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：状态
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您的水浸传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"到"}),"：",(0,n.jsx)(s.strong,{children:"Wet"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"关闭阀门"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您的断水供水装置"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"发送通知消息"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您的手机"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"漏水时关闭水阀的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Shut off the water on a leak"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.water_sensor_basement"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: valve.close_valve"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: valve.water_stop"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.mobile_app_phone"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Water detected in the basement, the water supply is closed."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 保持与 Homematic IP 云端的连接，实时接收每一次变更，无需 轮询。如果连接中断，所有实体将变为不可用，直到连接恢复。之后 Home Assistant 会重新加载所有设备的当前状态。"}),`
`,(0,n.jsx)(s.p,{children:"云端限制一个 IP 地址可以发送的请求数量。如果它对您的地址进行了限流，Homematic IP 应用也会显示一条通知，Home Assistant 会等待限流结束后再重新连接。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"HmIP-DLD"})," 门锁驱动只能在无 PIN 码的情况下工作。请确保在 Homematic IP 应用中未为该设备设置 PIN 码。"]}),`
`,(0,n.jsxs)(s.li,{children:["开门器按钮无法传递 PIN 码。请改用 ",(0,n.jsx)(s.code,{children:"homematicip_cloud.pull_latch"})," 动作。"]}),`
`,(0,n.jsx)(s.li,{children:"直接与执行器配对的按钮的按下操作不会到达 Home Assistant。"}),`
`,(0,n.jsxs)(s.li,{children:["没有双击事件。双击会作为两个 ",(0,n.jsx)(s.code,{children:"short_release"})," 事件到达。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"troubleshooting",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:"#"}),"Troubleshooting"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"按下按钮后设置不继续"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-setup-keeps-waiting-for-the-access-point",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-setup-keeps-waiting-for-the-access-point",children:"#"}),"Symptom: Setup keeps waiting for the access point"]}),`
`,(0,n.jsx)(s.p,{children:"You pressed the button on the access point, but setup doesn't continue."}),`
`,(0,n.jsxs)(s.h4,{id:"description",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description",children:"#"}),"Description"]}),`
`,(0,n.jsx)(s.p,{children:"If your installation has more than one access point, for example, an HmIP-HAP and an HmIPW-DRAP, only the primary access point can register with Home Assistant. The primary access point's LED is blue, and the other access points' LEDs are turquoise. The primary access point isn't always the HmIP-HAP."}),`
`,(0,n.jsxs)(s.h4,{id:"resolution",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["During setup, enter the primary access point's SGTIN under ",(0,n.jsx)(s.strong,{children:"Access point ID (SGTIN)"}),", then press the button on that access point."]}),`
`,(0,n.jsx)(s.li,{children:"If the colors are hard to tell apart, try setting up the other access point."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"无法控制锁或开门器"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-a-lock-or-door-opener-does-not-react",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-a-lock-or-door-opener-does-not-react",children:"#"}),"Symptom: A lock or door opener does not react"]}),`
`,(0,n.jsx)(s.p,{children:"The device shows its state in Home Assistant, but nothing happens when you lock, unlock, or open it."}),`
`,(0,n.jsxs)(s.h4,{id:"resolution-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-1",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["Allow Home Assistant to control the device under ",(0,n.jsx)(s.strong,{children:"Access Control"})," in the Homematic IP app, see ",(0,n.jsx)(s.a,{href:"#door-locks-and-door-openers",children:"door locks and door openers"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["For the ",(0,n.jsx)(s.code,{children:"HmIP-DLD"}),", also make sure that no PIN is set."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"所有实体都不可用"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-all-homematicip-cloud-entities-are-unavailable",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-all-homematicip-cloud-entities-are-unavailable",children:"#"}),"Symptom: All HomematicIP Cloud entities are unavailable"]}),`
`,(0,n.jsx)(s.p,{children:"The entities of all your Homematic IP devices are unavailable at the same time."}),`
`,(0,n.jsxs)(s.h4,{id:"description-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-1",children:"#"}),"Description"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant has lost the connection to the Homematic IP cloud."}),`
`,(0,n.jsxs)(s.h4,{id:"resolution-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-2",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"Check whether the Homematic IP app still reaches your devices."}),`
`,(0,n.jsx)(s.li,{children:"If the setup shows that the cloud is throttling your IP address, wait until the time in the message has passed. Home Assistant then reconnects by itself."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"缺少设备或值"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-a-device-or-value-from-the-homematic-ip-app-is-missing",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-a-device-or-value-from-the-homematic-ip-app-is-missing",children:"#"}),"Symptom: A device or value from the Homematic IP app is missing"]}),`
`,(0,n.jsx)(s.p,{children:"A device shows up in the Homematic IP app but not in Home Assistant, or a value is missing."}),`
`,(0,n.jsxs)(s.h4,{id:"description-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-2",children:"#"}),"Description"]}),`
`,(0,n.jsxs)(s.p,{children:["The ",(0,n.jsx)(s.a,{href:"https://github.com/hahn-th/homematicip-rest-api",rel:"noopener noreferrer",target:"_blank",children:"homematicip Python library"})," that the integration uses most likely does not support it yet. Support for a device lands in the library first and reaches Home Assistant with a later release."]}),`
`,(0,n.jsxs)(s.h4,{id:"resolution-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-3",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，打开 ",(0,n.jsx)(s.strong,{children:"HomematicIP Cloud"})," 集成，然后选择 ",(0,n.jsx)(s.strong,{children:"Download diagnostics"}),"。设备 ID、标签、位置和令牌会被替换为占位符，因此您可以公开分享该文件。"]}),`
`,(0,n.jsxs)(s.li,{children:["在该库的仓库中打开一个",(0,n.jsx)(s.a,{href:"https://github.com/hahn-th/homematicip-rest-api/issues/new",rel:"noopener noreferrer",target:"_blank",children:"新 issue"}),"，说明设备型号及其用途，并附上诊断文件。"]}),`
`]}),`
`]}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(c,{...e})}):c(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhomematicip_cloud.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"alarm-control-panel",text:"Alarm control panel",depth:3},{id:"binary-sensors",text:"Binary sensors",depth:3},{id:"buttons",text:"Buttons",depth:3},{id:"climate",text:"Climate",depth:3},{id:"covers",text:"Covers",depth:3},{id:"events",text:"Events",depth:3},{id:"fans",text:"Fans",depth:3},{id:"lights",text:"Lights",depth:3},{id:"locks",text:"Locks",depth:3},{id:"sensors",text:"Sensors",depth:3},{id:"sirens",text:"Sirens",depth:3},{id:"switches",text:"Switches",depth:3},{id:"valves",text:"Valves",depth:3},{id:"weather",text:"Weather",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"手动配置",text:"手动配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"设备和分组",text:"设备和分组",depth:3},{id:"报警系统",text:"报警系统",depth:3},{id:"门锁和开门器",text:"门锁和开门器",depth:3},{id:"按钮事件",text:"按钮事件",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"homematicip-cloud-自动化示例",text:"HomematicIP Cloud 自动化示例",depth:2},{id:"自动化用按钮切换灯光",text:"自动化：用按钮切换灯光",depth:3},{id:"自动化通过双击激活场景",text:"自动化：通过双击激活场景",depth:3},{id:"自动化按住按钮时调暗灯光",text:"自动化：按住按钮时调暗灯光",depth:3},{id:"自动化检测到漏水时切断水源",text:"自动化：检测到漏水时切断水源",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"troubleshooting",text:"Troubleshooting",depth:2},{id:"symptom-setup-keeps-waiting-for-the-access-point",text:"Symptom: Setup keeps waiting for the access point",depth:3},{id:"description",text:"Description",depth:4},{id:"resolution",text:"Resolution",depth:4},{id:"symptom-a-lock-or-door-opener-does-not-react",text:"Symptom: A lock or door opener does not react",depth:3},{id:"resolution-1",text:"Resolution",depth:4},{id:"symptom-all-homematicip-cloud-entities-are-unavailable",text:"Symptom: All HomematicIP Cloud entities are unavailable",depth:3},{id:"description-1",text:"Description",depth:4},{id:"resolution-2",text:"Resolution",depth:4},{id:"symptom-a-device-or-value-from-the-homematic-ip-app-is-missing",text:"Symptom: A device or value from the Homematic IP app is missing",depth:3},{id:"description-2",text:"Description",depth:4},{id:"resolution-3",text:"Resolution",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"HomematicIP Cloud",headingTitle:"HomematicIP Cloud",frontmatter:{title:"HomematicIP Cloud",ha_release:.66,ha_domain:"homematicip_cloud",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@hahn-th","@lackas"],ha_platforms:["alarm_control_panel","binary_sensor","button","climate","cover","diagnostics","event","fan","light","lock","sensor","siren","switch","valve","weather"],description:"将 Homematic IP 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Homematic IP 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);