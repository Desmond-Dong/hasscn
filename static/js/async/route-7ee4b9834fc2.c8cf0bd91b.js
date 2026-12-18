"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yjk"],{l3(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"melcloud-home",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#melcloud-home",children:"#"}),"MELCloud Home"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"MELCloud Home"})," 集成 将 Home Assistant 连接到 ",(0,i.jsx)(s.a,{href:"https://www.melcloudhome.com/",rel:"noopener noreferrer",target:"_blank",children:"MELCloud Home"}),"，这是三菱电机用于管理其空调和热泵产品的云服务。"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"从 Home Assistant 仪表盘、脚本和自动化中控制您的空调和热泵区域。"}),`
`,(0,i.jsx)(s.li,{children:"当窗户打开或家中无人时关闭空调。"}),`
`,(0,i.jsx)(s.li,{children:"在能源仪表盘中跟踪设备的每月能耗。"}),`
`,(0,i.jsx)(s.li,{children:"当设备报告错误时收到通知。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"该集成支持您已添加到 MELCloud Home 账户的三菱电机设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Air-to-Air（ATA）设备"}),"：空调和空气源热泵室内机。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Air-to-Water（ATW）设备"}),"：空气-水热泵，例如 Ecodan 系列，具有一个或两个供暖区域以及一个可选的热水水箱。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["MELCloud Home 与经典版 MELCloud 是不同的服务。如果您使用的是经典版 MELCloud 应用，请改用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/melcloud/index.html",children:"MELCloud"})," 集成。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"在设置该集成时，您需要以下信息："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您创建 MELCloud Home 账户时使用的电子邮件地址"}),`
`,(0,i.jsx)(s.li,{children:"与 MELCloud Home 账户关联的密码"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"您的设备必须已经添加到 MELCloud Home 应用中的账户里。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 MELCloud Home hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=melcloud_home",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=melcloud_home",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"MELCloud Home"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Email"})}),"：您创建 MELCloud Home 账户时使用的电子邮件地址。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：与 MELCloud Home 账户关联的密码。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"要稍后更改电子邮件地址或密码，请重新配置该集成。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"MELCloud Home"})," 集成 会为每台设备创建一个设备（device），并带有以下实体。某些实体仅在该设备报告支持相应功能时才会创建。"]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"适用于 Air-to-Air 和 Air-to-Water 设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Error（错误）"}),"：指示设备是否报告了错误。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Standby（待机）"}),"：指示设备是否处于待机模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Holiday mode（假期模式）"}),"：指示当前是否有假期正在运行。在计划的假期尚未开始时，它保持关闭状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Frost protection（防冻保护）"}),"：指示是否启用了防冻保护。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Overheat protection（过热保护）"}),"：指示是否启用了过热保护。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Frost protection active（防冻保护激活）"}),"：指示防冻保护当前是否正在运行。对于 Air-to-Water 设备，当任一区域运行防冻保护时，它处于开启状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Overheat protection active（过热保护激活）"}),"：指示过热保护当前是否正在运行。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"仅适用于 Air-to-Water 设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Forced hot water（强制热水）"}),"：指示强制热水模式是否处于活动状态。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"温控climate",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温控climate",children:"#"}),"温控（Climate）"]}),`
`,(0,i.jsx)(s.p,{children:"该集成为每台 Air-to-Air 设备创建一个温控实体，并为每个 Air-to-Water 区域创建一个温控实体。"}),`
`,(0,i.jsxs)(s.h4,{id:"air-to-airata设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-to-airata设备",children:"#"}),"Air-to-Air（ATA）设备"]}),`
`,(0,i.jsx)(s.p,{children:"每台空调或热泵室内机都作为一个温控实体呈现，具有以下功能（可用性取决于物理设备）："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HVAC 模式"}),"：关闭、制热、制冷、自动、除湿、仅送风"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"风扇速度"}),"：自动、速度 1–5（取决于您设备的速度档数）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"垂直导风板"}),"：自动、摆动、位置 1–5"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水平导风板"}),"：自动、摆动、左、中左、中、中右、右"]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"目标温度"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"当前室温"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"air-to-wateratw设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#air-to-wateratw设备",children:"#"}),"Air-to-Water（ATW）设备"]}),`
`,(0,i.jsxs)(s.p,{children:["空气-水热泵的每个供暖区域都作为一个单独的温控实体呈现，命名为 ",(0,i.jsx)(s.strong,{children:"Zone 1"})," 和 ",(0,i.jsx)(s.strong,{children:"Zone 2"}),"。仅当设备报告支持区域 2 时才会创建 Zone 2。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HVAC 模式"}),"：关闭、制热、制冷（如果设备支持）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HVAC 动作"}),"：制热中、制冷中、空闲（当设备停止或正在加热热水水箱时），或关闭"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标温度"}),"（每个区域）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"当前室温"}),"（每个区域）"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数字number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,i.jsx)(s.p,{children:"适用于 Air-to-Air 和 Air-to-Water 设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Frost protection minimum temperature（防冻保护最低温度）"})," 和 ",(0,i.jsx)(s.strong,{children:"Frost protection maximum temperature（防冻保护最高温度）"}),"：防冻保护的温度范围，介于 0 °C 和 30 °C 之间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Overheat protection minimum temperature（过热保护最低温度）"})," 和 ",(0,i.jsx)(s.strong,{children:"Overheat protection maximum temperature（过热保护最高温度）"}),"：过热保护的温度范围，对于 Air-to-Air 设备介于 31 °C 和 40 °C 之间，对于 Air-to-Water 设备介于 20 °C 和 60 °C 之间。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"这些数字仅在相应的保护功能启用时可用。最低温度必须低于最高温度。"}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"适用于 Air-to-Air 和 Air-to-Water 设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Energy consumed (monthly)（能耗（每月））"}),"：设备在当月使用的能量。仅为带有电表（energy meter）的设备创建。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Signal strength（信号强度）"}),"：设备的 Wi-Fi 信号强度。此实体默认处于禁用状态。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"仅适用于 Air-to-Air 设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Room temperature（室温）"}),"：当前测量的室温。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Outdoor temperature（室外温度）"}),"：室外机测量的温度。在设备报告室外温度后创建，设置后最多可能需要 15 分钟。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"仅适用于 Air-to-Water 设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Zone 1 room temperature（区域 1 室温）"})," 和 ",(0,i.jsx)(s.strong,{children:"Zone 2 room temperature（区域 2 室温）"}),"：每个区域的室温。仅当设备报告支持区域 2 时才会创建 Zone 2。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Tank water temperature（水箱水温）"}),"：当前测量的水箱水温。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Operation status（运行状态）"}),"：热泵正在执行的操作：",(0,i.jsx)(s.strong,{children:"Idle（空闲）"}),"、",(0,i.jsx)(s.strong,{children:"Heating water（加热水）"}),"、",(0,i.jsx)(s.strong,{children:"Heating zones（加热区域）"}),"、",(0,i.jsx)(s.strong,{children:"Cooling（制冷）"})," 或 ",(0,i.jsx)(s.strong,{children:"Frost protection（防冻保护）"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"适用于 Air-to-Air 和 Air-to-Water 设备："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Frost protection（防冻保护）"}),"：开启或关闭防冻保护。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Overheat protection（过热保护）"}),"：开启或关闭过热保护。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Standby（待机）"}),"：使设备进入或退出待机模式。仅为支持待机的设备创建。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"热水器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器",children:"#"}),"热水器"]}),`
`,(0,i.jsxs)(s.p,{children:["带有热水水箱的 Air-to-Water 设备会获得一个 ",(0,i.jsx)(s.strong,{children:"Hot water（热水）"})," 热水器："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标温度"}),"：要加热到的水箱水温，在设备报告的限制范围内。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"运行模式"}),"：正常运行为 ",(0,i.jsx)(s.strong,{children:"Heat pump（热泵）"}),"，或使用 ",(0,i.jsx)(s.strong,{children:"High demand（高需求）"})," 强制加热热水，这会优先于供暖区域加热水箱。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当设备断电或处于待机状态时，热水器显示为关闭。它无法打开或关闭设备，因为这也会影响供暖区域。要查看水箱当前是否正在加热，请使用 ",(0,i.jsx)(s.strong,{children:"Operation status（运行状态）"})," 传感器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成通过实时连接从 MELCloud Home 接收设备的状态变化。当该连接保持时，它还会作为后备手段每 10 分钟轮询一次 MELCloud Home API。如果连接断开，它会每 60 秒轮询一次，直到连接恢复。能耗和室外温度每 15 分钟获取一次。"}),`
`,(0,i.jsx)(s.p,{children:"您添加到或从 MELCloud Home 账户中移除的设备会自动添加到 Home Assistant 或从中移除。"}),`
`,(0,i.jsxs)(s.h2,{id:"melcloud-home-自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#melcloud-home-自动化示例",children:"#"}),"MELCloud Home 自动化示例"]}),`
`,(0,i.jsx)(s.p,{children:"以下是一些帮助您入门的想法。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化窗户打开时关闭空调",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化窗户打开时关闭空调",children:"#"}),"自动化：窗户打开时关闭空调"]}),`
`,(0,i.jsx)(s.p,{children:"当窗户打开 2 分钟后关闭空调，以免您在为室外制冷或制热。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),"：实体：窗户传感器打开，持续 2 分钟"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),"：温控：关闭空调"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"窗户打开时关闭空调的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the air conditioning when the window opens"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.living_room_window"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 2"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.turn_off"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.living_room_ac"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化设备报告错误时通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化设备报告错误时通知",children:"#"}),"自动化：设备报告错误时通知"]}),`
`,(0,i.jsx)(s.p,{children:"当设备报告错误时，在您的手机上收到通知。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),"：实体：设备的 ",(0,i.jsx)(s.strong,{children:"Error（错误）"})," 二进制传感器打开"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),"：通知：向您的手机发送通知消息"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"机组报告错误时通知的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the air conditioning reports an error"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.living_room_ac_error"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_phone"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Air conditioning"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >-"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          The living room air conditioning reported an error."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          Check the MELCloud Home app for details."})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成使用云服务。没有互联网连接时无法工作，并且您使用遥控器或 MELCloud Home 应用所做的更改最多可能需要 60 秒才能显示在 Home Assistant 中。"}),`
`,(0,i.jsxs)(s.li,{children:["处于制热模式的 Air-to-Water 区域显示为 ",(0,i.jsx)(s.strong,{children:"Heat（制热）"}),"，无论设备是按室温、出水温度还是供暖曲线进行控制。从 Home Assistant 将区域设置为 ",(0,i.jsx)(s.strong,{children:"Heat（制热）"})," 或 ",(0,i.jsx)(s.strong,{children:"Cool（制冷）"})," 会保持其控制模式。处于供暖曲线上的区域在设置为 ",(0,i.jsx)(s.strong,{children:"Cool（制冷）"})," 时会切换为室温控制，因为制冷没有供暖曲线。"]}),`
`,(0,i.jsx)(s.li,{children:"每月能耗从每月第一天的 UTC 午夜开始计算。"}),`
`,(0,i.jsxs)(s.li,{children:["Air-to-Water 区域无法单独关闭。将某个区域设置为 ",(0,i.jsx)(s.strong,{children:"Off（关闭）"})," 会关闭整个热泵，这也会停止另一个区域和热水。要仅停止加热一个区域，请改为降低其目标温度。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法设置集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置集成",children:"#"}),"无法设置集成"]}),`
`,(0,i.jsxs)(s.p,{children:["请检查您能否使用相同的电子邮件地址和密码登录 MELCloud Home 应用。如果您使用的是经典版 MELCloud 应用，请改用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/melcloud/index.html",children:"MELCloud"})," 集成。"]}),`
`,(0,i.jsxs)(s.h3,{id:"集成要求您重新进行身份验证",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成要求您重新进行身份验证",children:"#"}),"集成要求您重新进行身份验证"]}),`
`,(0,i.jsx)(s.p,{children:"当您的密码已更改或您的登录不再被接受时，会发生这种情况。请按照集成上的重新身份验证提示操作，并输入您当前的密码。"}),`
`,(0,i.jsxs)(s.h3,{id:"缺少某个实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#缺少某个实体",children:"#"}),"缺少某个实体"]}),`
`,(0,i.jsx)(s.p,{children:"某些实体仅在您的设备报告支持相应功能时才会创建，例如电表、室外温度传感器、区域 2 或待机模式。请在 MELCloud Home 应用中检查您设备的功能。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmelcloud_home.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"温控climate",text:"温控（Climate）",depth:3},{id:"air-to-airata设备",text:"Air-to-Air（ATA）设备",depth:4},{id:"air-to-wateratw设备",text:"Air-to-Water（ATW）设备",depth:4},{id:"数字number",text:"数字（Number）",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"热水器",text:"热水器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"melcloud-home-自动化示例",text:"MELCloud Home 自动化示例",depth:2},{id:"自动化窗户打开时关闭空调",text:"自动化：窗户打开时关闭空调",depth:3},{id:"自动化设备报告错误时通知",text:"自动化：设备报告错误时通知",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置集成",text:"无法设置集成",depth:3},{id:"集成要求您重新进行身份验证",text:"集成要求您重新进行身份验证",depth:3},{id:"缺少某个实体",text:"缺少某个实体",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"MELCloud Home",headingTitle:"MELCloud Home",frontmatter:{title:"MELCloud Home",ha_release:2026.7,ha_domain:"melcloud_home",ha_integration_type:"hub",ha_category:["Heat pumps & air conditioning"],ha_iot_class:"Cloud Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@erwindouna"],ha_platforms:["binary_sensor","climate","diagnostics","number","sensor","switch","water_heater"],description:"有关如何将 MELCloud Home 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 MELCloud Home 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);