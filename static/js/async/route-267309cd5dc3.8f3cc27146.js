"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["upb"],{F1b(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"eheim-digital",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#eheim-digital",children:"#"}),"EHEIM Digital"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"EHEIM Digital"})," 集成 集成允许您从 Home Assistant 控制 ",(0,i.jsx)(s.a,{href:"https://eheim.com/en_GB/aquatics/eheim-digital/",rel:"noopener noreferrer",target:"_blank",children:"EHEIM Digital"})," 智能水族箱设备。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 EHEIM Digital hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=eheimdigital",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=eheimdigital",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"EHEIM Digital"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：您的 EHEIM Digital 主设备的 IP 地址或主机名。默认为 ",(0,i.jsx)(s.code,{children:"eheimdigital.local"}),"，仅当主机名不起作用时才需要使用 IP 地址。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成通过 WebSocket 在本地连接到 EHEIM Digital 主设备，默认每 15 秒请求一次所有设备的数据更新。"}),`
`,(0,i.jsxs)(s.h2,{id:"如何使用此集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何使用此集成",children:"#"}),"如何使用此集成"]}),`
`,(0,i.jsx)(s.p,{children:"您可以使用此集成直接从 Home Assistant 控制和监控您的 EHEIM Digital 水族箱设备。这包括调整温度、灯光亮度和过滤速度等设置，以及监控设备的状态。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"接收通知"}),"：收到重要事件的通知，例如过滤器需要维护或设备出现错误时。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"更灵活的昼夜循环"}),"：利用 Home Assistant 的自动化和脚本功能，为您的设备创建比 EHEIM Digital 原生界面更复杂的昼夜循环。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"与其他设备集成"}),"：虽然 EHEIM Digital 设备之间可以进行有限的互动（例如，EHEIM autofeeder 可以在喂食后暂停过滤泵），但此集成允许您将 EHEIM Digital 设备与其他智能家居设备结合进行自动化和控制。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备和实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备和实体",children:"#"}),"支持的设备和实体"]}),`
`,(0,i.jsx)(s.p,{children:"目前，支持以下设备和实体："}),`
`,(0,i.jsxs)(s.h3,{id:"eheim-classicledcontrole",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#eheim-classicledcontrole",children:"#"}),(0,i.jsx)(s.a,{href:"https://eheim.com/en_GB/aquatics/technology/lighting-control/classicledcontrol-e/classicledcontrol-e",rel:"noopener noreferrer",target:"_blank",children:"EHEIM classicLEDcontrol+e"})]}),`
`,(0,i.jsxs)(s.h4,{id:"灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"亮度"}),"：控制两个灯光通道的亮度"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"昼夜循环模式效果"}),"：根据设备上配置的白天时间自动控制亮度"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"eheim-thermocontrole",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#eheim-thermocontrole",children:"#"}),(0,i.jsx)(s.a,{href:"https://eheim.com/en_GB/aquatics/eheim-digital/aquarium-heaters/",rel:"noopener noreferrer",target:"_blank",children:"EHEIM thermocontrol+e"})]}),`
`,(0,i.jsxs)(s.h4,{id:"气候",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标温度"}),"：控制加热器的目标温度（对应 Bio 和 Smart 模式下的白天温度）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"预设/运行模式"}),"：在 Manual、Bio 和 Smart 模式之间切换"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度偏移"}),"：设置测量温度与实际温度之间的偏移量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"夜间温度偏移"}),"：设置 Bio 模式下夜间温度的偏移量"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"白天开始时间"}),"：设置 Bio 模式下白天温度的开始时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"夜间开始时间"}),"：设置 Bio 模式下夜间温度的开始时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"eheim-classicvarioe",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#eheim-classicvarioe",children:"#"}),(0,i.jsx)(s.a,{href:"https://eheim.com/en_GB/aquatics/technology/external-filters/classicvario-e-250/classicvario-e-250",rel:"noopener noreferrer",target:"_blank",children:"EHEIM classicVARIO+e"})]}),`
`,(0,i.jsxs)(s.h4,{id:"数字number-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number-1",children:"#"}),"数字（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"手动速度"}),"：设置 Manual 模式下的泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"白天速度"}),"：设置 Bio 模式下白天的泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"夜间速度"}),"：设置 Bio 模式下夜间的泵速"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"过滤模式"}),`：设置过滤模式
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Manual 模式"}),"：过滤器使用",(0,i.jsx)(s.strong,{children:"手动速度"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Pulse 模式"}),"：过滤器使用高脉冲和低脉冲。速度通过",(0,i.jsx)(s.strong,{children:"高脉冲速度"}),"和",(0,i.jsx)(s.strong,{children:"低脉冲速度"}),"配置。持续时间通过",(0,i.jsx)(s.strong,{children:"高脉冲持续时间"}),"和",(0,i.jsx)(s.strong,{children:"低脉冲持续时间"}),"配置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Bio 模式"}),"：过滤器使用昼夜节律。速度通过",(0,i.jsx)(s.strong,{children:"白天速度"}),"和",(0,i.jsx)(s.strong,{children:"夜间速度"}),"配置。白天和夜间的开始时间通过",(0,i.jsx)(s.strong,{children:"白天开始时间"}),"和",(0,i.jsx)(s.strong,{children:"夜间开始时间"}),"配置。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"当前泵速"}),"：显示当前泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"距维护剩余小时数"}),"：显示过滤器距维护的剩余时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"错误代码"}),"：显示设备当前的错误代码（无错误、转子卡住、过滤器中有空气）"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"泵"}),"：打开和关闭过滤泵"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"时间-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间-1",children:"#"}),"时间"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"白天开始时间"}),"：设置 Bio 模式下白天泵速的开始时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"夜间开始时间"}),"：设置 Bio 模式下夜间泵速的开始时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"eheim-professionel5e",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#eheim-professionel5e",children:"#"}),(0,i.jsx)(s.a,{href:"https://eheim.com/en_GB/aquatics/technology/external-filters/professionel-5e/",rel:"noopener noreferrer",target:"_blank",children:"EHEIM professionel5e"})]}),`
`,(0,i.jsxs)(s.h4,{id:"数字number-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number-2",children:"#"}),"数字（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"高脉冲持续时间"}),"：设置 Pulse 模式下高脉冲的持续时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"低脉冲持续时间"}),"：设置 Pulse 模式下低脉冲的持续时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择select-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select-1",children:"#"}),"选择（select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"过滤模式"}),`：设置过滤模式
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Manual 模式"}),"：过滤器使用",(0,i.jsx)(s.strong,{children:"手动速度"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Constant flow 模式"}),"：过滤器使用",(0,i.jsx)(s.strong,{children:"恒定流量速度"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Pulse 模式"}),"：过滤器使用高脉冲和低脉冲。速度通过",(0,i.jsx)(s.strong,{children:"高脉冲速度"}),"和",(0,i.jsx)(s.strong,{children:"低脉冲速度"}),"配置。持续时间通过",(0,i.jsx)(s.strong,{children:"高脉冲持续时间"}),"和",(0,i.jsx)(s.strong,{children:"低脉冲持续时间"}),"配置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Bio 模式"}),"：过滤器使用昼夜节律。速度通过",(0,i.jsx)(s.strong,{children:"白天速度"}),"和",(0,i.jsx)(s.strong,{children:"夜间速度"}),"配置。白天和夜间的开始时间通过",(0,i.jsx)(s.strong,{children:"白天开始时间"}),"和",(0,i.jsx)(s.strong,{children:"夜间开始时间"}),"配置。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"手动速度"}),"：设置 Manual 模式下的泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"恒定流量速度"}),"：设置 Constant flow 模式下的泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"白天速度"}),"：设置 Bio 模式下白天的泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"夜间速度"}),"：设置 Bio 模式下夜间的泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"高脉冲速度"}),"：设置 Pulse 模式下高脉冲的泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"低脉冲速度"}),"：设置 Pulse 模式下低脉冲的泵速"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器-1",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"当前泵速"}),"：显示当前泵速"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"距维护剩余小时数"}),"：显示过滤器距维护的剩余时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"运行时间"}),"：显示运行时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"剩余关闭时间"}),"：显示泵关闭后再次开启前的剩余时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"喂食后剩余关闭时间"}),"：显示收到 autofeeder 信号后泵再次开启前的剩余时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关-1",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"泵"}),"：打开和关闭过滤泵"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"时间-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间-2",children:"#"}),"时间"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"白天开始时间"}),"：设置 Bio 模式下白天泵速的开始时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"夜间开始时间"}),"：设置 Bio 模式下夜间泵速的开始时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"eheim-reeflexuve",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#eheim-reeflexuve",children:"#"}),(0,i.jsx)(s.a,{href:"https://eheim.com/en_GB/aquatics/eheim-digital/uv-sterilizer/",rel:"noopener noreferrer",target:"_blank",children:"EHEIM reeflexUV+e"})]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"灯"}),"：显示 UVC 灯当前是否点亮"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"UVC 灯已连接"}),"：显示是否连接了 UVC 灯"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字number-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number-3",children:"#"}),"数字（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"每日点亮时长"}),"：设置 UV 灯的每日点亮时长"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"增压器持续时间"}),"：设置增压器的持续时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"暂停持续时间"}),"：设置暂停的持续时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择select-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select-2",children:"#"}),"选择（select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"运行模式"}),`：设置运行模式
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Constant 模式"}),"：UVC 灯持续点亮"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Daycycle 模式"}),"：UVC 灯按昼夜循环点亮"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器-2",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"剩余增压时间"}),"：显示剩余的增压持续时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"剩余暂停时间"}),"：显示剩余的暂停持续时间"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"距下次维护时间"}),"：显示灯距维护的剩余时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关-2",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"激活和停用设备"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"增压器"}),"：按",(0,i.jsx)(s.strong,{children:"增压器持续时间"}),"打开增压器，然后将其关闭"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"暂停"}),"：按",(0,i.jsx)(s.strong,{children:"暂停持续时间"}),"暂停灯，然后取消暂停"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"专家模式"}),"：打开和关闭专家模式"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"时间-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间-3",children:"#"}),"时间"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"开始时间"}),"：设置 daycycle 模式下灯的开始时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"所有支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有支持的设备",children:"#"}),"所有支持的设备"]}),`
`,(0,i.jsxs)(s.h4,{id:"数字number-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number-4",children:"#"}),"数字（number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"系统 LED 亮度"}),"：控制系统 LED 的亮度"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自动化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,i.jsxs)(s.h3,{id:"过滤器出错时发送通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#过滤器出错时发送通知",children:"#"}),"过滤器出错时发送通知"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以设置一个自动化，在过滤器出错时通知您。此示例使用 ",(0,i.jsx)(s.code,{children:"notify.notify"})," 服务发送通知："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"过滤器错误通知的自动化示例"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Notify about filter error"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "This automation sends a notification when the filter has an error."'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.aquarienfilter_error_code"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"rotor_stuck"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"air_in_filter"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" []"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    metadata"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" The filter has a problem!"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成不支持上述列表之外的 EHEIM Digital 设备。更多设备将在未来的更新中添加。不过，支持将不受支持的设备作为主设备、受支持的设备作为子设备，只是不受支持的设备不会在 Home Assistant 中显示任何实体。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Feheimdigital.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"如何使用此集成",text:"如何使用此集成",depth:2},{id:"支持的设备和实体",text:"支持的设备和实体",depth:2},{id:"eheim-classicledcontrole",text:"EHEIM classicLEDcontrol+e",depth:3},{id:"灯",text:"灯",depth:4},{id:"eheim-thermocontrole",text:"EHEIM thermocontrol+e",depth:3},{id:"气候",text:"气候",depth:4},{id:"数字number",text:"数字（number）",depth:4},{id:"时间",text:"时间",depth:4},{id:"eheim-classicvarioe",text:"EHEIM classicVARIO+e",depth:3},{id:"数字number-1",text:"数字（number）",depth:4},{id:"选择select",text:"选择（select）",depth:4},{id:"传感器",text:"传感器",depth:4},{id:"开关",text:"开关",depth:4},{id:"时间-1",text:"时间",depth:4},{id:"eheim-professionel5e",text:"EHEIM professionel5e",depth:3},{id:"数字number-2",text:"数字（number）",depth:4},{id:"选择select-1",text:"选择（select）",depth:4},{id:"传感器-1",text:"传感器",depth:4},{id:"开关-1",text:"开关",depth:4},{id:"时间-2",text:"时间",depth:4},{id:"eheim-reeflexuve",text:"EHEIM reeflexUV+e",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:4},{id:"数字number-3",text:"数字（number）",depth:4},{id:"选择select-2",text:"选择（select）",depth:4},{id:"传感器-2",text:"传感器",depth:4},{id:"开关-2",text:"开关",depth:4},{id:"时间-3",text:"时间",depth:4},{id:"所有支持的设备",text:"所有支持的设备",depth:3},{id:"数字number-4",text:"数字（number）",depth:4},{id:"自动化",text:"自动化",depth:2},{id:"过滤器出错时发送通知",text:"过滤器出错时发送通知",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"EHEIM Digital",headingTitle:"EHEIM Digital",frontmatter:{title:"EHEIM Digital",ha_release:2025.1,ha_domain:"eheimdigital",ha_integration_type:"hub",ha_category:["Pets"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@autinerd"],ha_platforms:["binary_sensor","climate","diagnostics","light","number","select","sensor","switch","time"],description:"如何在 Home Assistant 中设置 EHEIM Digital 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中设置 EHEIM Digital 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);