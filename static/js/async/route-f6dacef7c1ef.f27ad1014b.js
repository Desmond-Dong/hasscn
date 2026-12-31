"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["t"],{P4b(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function h(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"vitesy",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vitesy",children:"#"}),"Vitesy"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Vitesy"})," 集成 通过 Vitesy Hub 云服务将 Home Assistant 连接到您的 ",(0,r.jsx)(e.a,{href:"https://vitesy.com/",rel:"noopener noreferrer",target:"_blank",children:"Vitesy"})," 空气质量设备。"]}),`
`,(0,r.jsx)(e.p,{children:"Vitesy 生产智能空气净化器和空气质量监测仪。此集成会读取您 Vitesy Hub 账户中每台设备上报到云端的空气质量评分、环境测量数据、电池电量和充电状态，以及维护计划。"}),`
`,(0,r.jsxs)(e.h2,{id:"使用场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"关注冰箱内的空气质量，并在空气质量下降时收到通知。"}),`
`,(0,r.jsx)(e.li,{children:"跟踪房间内的温度、湿度和二氧化碳，例如了解何时该开窗。"}),`
`,(0,r.jsx)(e.li,{children:"跟踪冰箱门打开的频率和时长。"}),`
`,(0,r.jsx)(e.li,{children:"从 Home Assistant 切换净化器模式，例如在采购食品回家后进行强力净化。"}),`
`,(0,r.jsx)(e.li,{children:"在净化滤网需要清洁或更换时收到提醒。"}),`
`,(0,r.jsx)(e.li,{children:"清洁滤网或冰箱后，从 Home Assistant 重置维护提醒。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"支持以下设备："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Vitesy Shelfy（冰箱空气净化器）"}),`
`,(0,r.jsx)(e.li,{children:"Vitesy Natede"}),`
`,(0,r.jsx)(e.li,{children:"Vitesy Eteria"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["一个 Vitesy Hub 账户。请在 ",(0,r.jsx)(e.strong,{children:"Vitesy Hub"})," 移动应用中创建。"]}),`
`,(0,r.jsx)(e.li,{children:"将您的设备添加到 Vitesy Hub 应用，并确保其处于在线状态。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Vitesy hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vitesy",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vitesy",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Vitesy"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Email"})}),"：您的 Vitesy Hub 账户的电子邮箱地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：您的 Vitesy Hub 账户的密码。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"您 Vitesy Hub 账户中的每台设备都会作为单独的设备添加到 Home Assistant，并带有以下实体（entity）。"}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"空气质量评分"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：设备上报的总体空气质量评分（以百分比 % 表示），从 0（差）到 100（优）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"冰箱温度"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：冰箱内部测得的温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Shelfy"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"开门次数"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：最近一个测量周期内统计的冰箱门打开次数。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Shelfy"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"开门时长"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：最近一个测量周期内冰箱门打开的总时长。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Shelfy"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"温度"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：房间内测得的温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Natede、Eteria"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"湿度"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：房间内测得的相对湿度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Natede、Eteria"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"挥发性有机化合物含量"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：空气中挥发性有机化合物（VOC）的浓度，单位为百万分率（ppm）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Natede、Eteria"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"二氧化碳"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：空气中二氧化碳（CO₂）的浓度，单位为百万分率（ppm）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Natede、Eteria"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"一氧化碳"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：空气中一氧化碳（CO）的浓度，单位为百万分率（ppm）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：配备一氧化碳传感器的 Natede 型号"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"PM2.5"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：空气中细颗粒物（PM2.5）的浓度，单位为微克每立方米（µg/m³）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Natede"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：电池电量。在设备页面上显示为诊断信息。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Shelfy"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"风扇转速"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：设备正在运行的程序的风扇转速：",(0,r.jsx)(e.strong,{children:"低"}),"、",(0,r.jsx)(e.strong,{children:"中"}),"或",(0,r.jsx)(e.strong,{children:"高"}),"。在设备页面上显示为诊断信息。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：当前运行的程序会上报风扇转速的设备"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"功率级别"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：设备正在运行的程序的功率级别：",(0,r.jsx)(e.strong,{children:"低"}),"、",(0,r.jsx)(e.strong,{children:"中"}),"或",(0,r.jsx)(e.strong,{children:"高"}),"。在设备页面上显示为诊断信息。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：当前运行的程序会上报功率级别的设备"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最后更新"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：设备上次向 Vitesy Hub 发送测量数据的时间。在设备页面上显示为诊断信息。此传感器默认处于禁用状态。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"滤网更换到期"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：净化滤网下次需要清洁或更换的日期。在设备页面上显示为诊断信息。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"冰箱清洁到期"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：冰箱下次需要清洁的日期。在设备页面上显示为诊断信息。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Shelfy"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"二元传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电中"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：显示电池当前是否正在充电。在设备页面上显示为诊断信息。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Shelfy"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标记滤网已更换"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：告知 Vitesy Hub 您已清洁或更换了净化滤网。这将开始一个新的维护周期，并更新",(0,r.jsx)(e.strong,{children:"滤网更换到期"}),"日期。显示在设备页面的配置部分。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标记冰箱已清洁"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：告知 Vitesy Hub 您已清洁了冰箱。这将开始一个新的维护周期，并更新",(0,r.jsx)(e.strong,{children:"冰箱清洁到期"}),"日期。显示在设备页面的配置部分。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Shelfy"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选择器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"模式"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：净化器的工作模式：",(0,r.jsx)(e.strong,{children:"Eco"}),"、",(0,r.jsx)(e.strong,{children:"Shelf"})," 或 ",(0,r.jsx)(e.strong,{children:"Boost"}),"。设备会在下次唤醒时应用新模式，这可能需要几分钟时间。在此之前，选择器已经显示您选择的模式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"适用于"}),"：Shelfy"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Vitesy"})," 集成每 5 分钟对 Vitesy Hub 云服务进行一次 轮询。"]}),`
`,(0,r.jsxs)(e.h2,{id:"vitesy-自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vitesy-自动化示例",children:"#"}),"Vitesy 自动化示例"]}),`
`,(0,r.jsx)(e.p,{children:`此集成提供的传感器是构建空气质量和维护自动化的良好基础。
以下是一些帮助您入门的思路。`}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化空气质量下降时通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化空气质量下降时通知",children:"#"}),"自动化：空气质量下降时通知"]}),`
`,(0,r.jsx)(e.p,{children:"当空气质量评分低于某个阈值时，向您的手机发送通知。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：空气质量评分（",(0,r.jsx)(e.code,{children:"sensor.shelfy_air_quality_score"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"低于"}),"：",(0,r.jsx)(e.code,{children:"40"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"空气质量下降时发送通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the Vitesy air quality drops"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.shelfy_air_quality_score"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 40"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          The air quality score has dropped to"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.shelfy_air_quality_score') }}."})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化提醒我清洁滤网",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化提醒我清洁滤网",children:"#"}),"自动化：提醒我清洁滤网"]}),`
`,(0,r.jsx)(e.p,{children:"在净化滤网需要维护的当天发送通知。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：滤网更换到期（",(0,r.jsx)(e.code,{children:"sensor.shelfy_filter_change_due"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"在时间"}),"：Shelfy 滤网更换到期传感器"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"滤网维护提醒的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Remind me to clean the Vitesy filter"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      at: sensor.shelfy_filter_change_due"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "It\'s time to clean the Vitesy filter."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 只会创建设备上报给 Vitesy Hub 的环境传感器。具体集合取决于设备型号及其传感器硬件。"}),`
`,(0,r.jsx)(e.li,{children:"此集成依赖 Vitesy Hub 云服务，需要有效的互联网连接。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"无法进行身份验证",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法进行身份验证",children:"#"}),"无法进行身份验证"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状设置过程中出现身份验证无效或稍后出现重新进行身份验证的通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置过程中出现身份验证无效或稍后出现重新进行身份验证的通知",children:"#"}),"症状：设置过程中出现“身份验证无效”，或稍后出现重新进行身份验证的通知"]}),`
`,(0,r.jsx)(e.p,{children:"设置失败并显示身份验证无效的消息，或者 Home Assistant 要求您对之前正常工作的条目重新进行身份验证。"}),`
`,(0,r.jsxs)(e.h4,{id:"描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 中存储的 Vitesy Hub 凭据不再被云服务接受。这通常发生在您在 Vitesy Hub 应用中更改了账户密码之后。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["确认您可以使用相同的电子邮箱和密码登录 ",(0,r.jsx)(e.strong,{children:"Vitesy Hub"})," 移动应用。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Vitesy"})," 集成。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果显示",(0,r.jsx)(e.strong,{children:"重新配置"}),"或",(0,r.jsx)(e.strong,{children:"重新进行身份验证"}),"提示，请按照提示操作并输入当前密码。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"未创建任何设备或传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未创建任何设备或传感器",children:"#"}),"未创建任何设备或传感器"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状集成已设置成功但没有出现任何设备或实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成已设置成功但没有出现任何设备或实体",children:"#"}),"症状：集成已设置成功，但没有出现任何设备或实体"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 只会为 Vitesy Hub 账户至少上报过一次的硬件创建设备。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["打开 ",(0,r.jsx)(e.strong,{children:"Vitesy Hub"})," 移动应用，确认设备已显示且处于在线状态。"]}),`
`,(0,r.jsxs)(e.li,{children:["等待设备发布新的测量数据，然后从",(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"设备与服务"}),"中重新加载 ",(0,r.jsx)(e.strong,{children:"Vitesy"})," 集成。"]}),`
`]}),`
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
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(h,{...s})}):h(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvitesy.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二元传感器",text:"二元传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"选择器",text:"选择器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"vitesy-自动化示例",text:"Vitesy 自动化示例",depth:2},{id:"自动化空气质量下降时通知",text:"自动化：空气质量下降时通知",depth:3},{id:"自动化提醒我清洁滤网",text:"自动化：提醒我清洁滤网",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法进行身份验证",text:"无法进行身份验证",depth:3},{id:"症状设置过程中出现身份验证无效或稍后出现重新进行身份验证的通知",text:"症状：设置过程中出现“身份验证无效”，或稍后出现重新进行身份验证的通知",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"未创建任何设备或传感器",text:"未创建任何设备或传感器",depth:3},{id:"症状集成已设置成功但没有出现任何设备或实体",text:"症状：集成已设置成功，但没有出现任何设备或实体",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Vitesy",headingTitle:"Vitesy",frontmatter:{title:"Vitesy",ha_release:2026.1,ha_domain:"vitesy",ha_integration_type:"hub",ha_category:["Air purifiers & humidifiers"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@chemelli74"],ha_platforms:["binary_sensor","button","diagnostics","select","sensor"],description:"将 Vitesy 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Vitesy 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);