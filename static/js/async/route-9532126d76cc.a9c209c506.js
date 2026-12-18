"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0nf"],{Yot(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"sfr-box",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sfr-box",children:"#"}),"SFR Box"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SFR Box"})," 集成 集成通过本地网络将您的 ",(0,n.jsx)(e.strong,{children:"SFR"})," 宽带路由器连接到 Home Assistant。它会显示您的互联网连接状态、DSL 或光纤线路的详细信息，以及电话线路的状态。您可以从 Home Assistant 重启该盒子。"]}),`
`,(0,n.jsx)(e.p,{children:"例如，您可以在断网后互联网连接恢复时收到通知、长期跟踪 DSL 线路质量，或者在连接持续中断时自动重启盒子。"}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"该集成使用盒子的本地 API。已知以下型号提供此 API："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"NB4"}),`
`,(0,n.jsx)(e.li,{children:"NB5"}),`
`,(0,n.jsx)(e.li,{children:"NB6"}),`
`,(0,n.jsx)(e.li,{children:"NB6V"}),`
`,(0,n.jsx)(e.li,{children:"NB6VAC"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"不支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"以下设备不受支持："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"NCC 型号：这些型号似乎不提供该集成所使用的本地 API。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您的 SFR Box 和 Home Assistant 必须位于同一本地网络中。"}),`
`,(0,n.jsxs)(e.li,{children:["要使用电话线路实体和重启按钮，您需要盒子网页界面的用户名和密码。默认用户名为 ",(0,n.jsx)(e.code,{children:"admin"}),"。默认密码是印在盒子标签上的 Wi-Fi 安全密钥。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 SFR Box device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sfr_box",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sfr_box",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"SFR Box"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["输入主机地址后，Home Assistant 会询问您是否要设置凭据。凭据是可选的，但它们可以启用电话线路实体和重启按钮。选择 ",(0,n.jsx)(e.strong,{children:"Set credentials (recommended)"}),"（设置凭据（推荐））以输入凭据，或选择 ",(0,n.jsx)(e.strong,{children:"Skip authentication"}),"（跳过身份验证）以不使用凭据继续。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Host"})}),"：您的 SFR Box 的主机名、IP 地址或完整 URL。例如，",(0,n.jsx)(e.code,{children:"192.168.1.1"})," 或 ",(0,n.jsx)(e.code,{children:"https://sfrbox.example.com"}),"。默认值为 ",(0,n.jsx)(e.code,{children:"192.168.0.1"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Username"})}),"：可选。用于访问 SFR Box 网页界面的用户名。默认值为 ",(0,n.jsx)(e.code,{children:"admin"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Password"})}),"：可选。用于访问 SFR Box 网页界面的密码。默认值为设备标签上的 Wi-Fi 安全密钥。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SFR Box"})," 集成提供以下实体。"]}),`
`,(0,n.jsx)(e.p,{children:"某些实体取决于互联网线路的类型，集成会在启动时检测线路类型："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"DSL 实体仅在盒子使用 DSL 线路时可用。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"FTTH status"}),"（FTTH 状态）实体仅在盒子使用光纤线路时可用。"]}),`
`,(0,n.jsxs)(e.li,{children:["电话线路（VoIP）实体和 ",(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）按钮仅在您设置了凭据时可用。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"二进制传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL status"}),`（DSL 状态）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：DSL 线路是否已连接"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"FTTH status"}),`（FTTH 状态）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：光纤线路是否已连接"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在光纤线路上可用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"VoIP call history active"}),`（VoIP 通话记录已启用）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：盒子中是否开启了通话记录"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：需要凭据"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"VoIP phone hook status"}),`（VoIP 电话摘挂机状态）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：连接到盒子的电话是 ",(0,n.jsx)(e.strong,{children:"On-hook"}),"（挂机）还是 ",(0,n.jsx)(e.strong,{children:"Off-hook"}),"（摘机）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：需要凭据"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"VoIP status"}),`（VoIP 状态）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：电话线路是否已连接"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：需要凭据"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"WAN status"}),`（WAN 状态）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：盒子是否已连接到互联网"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"按钮",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Restart"}),`（重启）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：重启 SFR Box"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：需要凭据"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL attenuation down"}),"（DSL 下行衰减）和 ",(0,n.jsx)(e.strong,{children:"DSL attenuation up"}),`（DSL 上行衰减）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：DSL 线路的信号衰减，单位为 dB，分为下行和上行"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用。这些实体",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL connect count"}),`（DSL 连接次数）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：DSL 连接尝试次数"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用。此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL CRC error count"}),`（DSL CRC 错误计数）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：DSL 线路上的传输错误数量"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用。此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL line mode"}),`（DSL 线路模式）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：线路使用的 DSL 标准"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用。此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL line status"}),`（DSL 线路状态）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：DSL 线路的当前状态：",(0,n.jsx)(e.strong,{children:"No defect"}),"（无故障）、",(0,n.jsx)(e.strong,{children:"Loss of frame"}),"（帧丢失）、",(0,n.jsx)(e.strong,{children:"Loss of signal"}),"（信号丢失）、",(0,n.jsx)(e.strong,{children:"Loss of power"}),"（电源丢失）或 ",(0,n.jsx)(e.strong,{children:"Loss of signal quality"}),"（信号质量丢失）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用。此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL noise down"}),"（DSL 下行噪声）和 ",(0,n.jsx)(e.strong,{children:"DSL noise up"}),`（DSL 上行噪声）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：DSL 线路的噪声容限，单位为 dB，分为下行和上行"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用。这些实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL rate down"}),"（DSL 下行速率）和 ",(0,n.jsx)(e.strong,{children:"DSL rate up"}),`（DSL 上行速率）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：DSL 线路的同步速率，单位为 kbit/s，分为下行和上行"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DSL training"}),`（DSL 训练）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：DSL 线路同步的当前步骤，例如 ",(0,n.jsx)(e.strong,{children:"Idle"}),"（空闲）或线路同步完成时的 ",(0,n.jsx)(e.strong,{children:"Showtime"}),"（展示）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 DSL 线路上可用。此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Network infrastructure"}),`（网络基础设施）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：盒子使用的互联网线路类型：",(0,n.jsx)(e.strong,{children:"ADSL"}),"、",(0,n.jsx)(e.strong,{children:"FTTH"})," 或 ",(0,n.jsx)(e.strong,{children:"GPRS"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Temperature"}),`（温度）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：盒子的内部温度"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Voltage"}),`（电压）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：盒子的电源电压，单位为 mV"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"VoIP infrastructure"}),`（VoIP 基础设施）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：电话服务使用的线路类型：",(0,n.jsx)(e.strong,{children:"ADSL"}),"、",(0,n.jsx)(e.strong,{children:"FTTH"})," 或 ",(0,n.jsx)(e.strong,{children:"GPRS"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：需要凭据。此实体默认禁用"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"WAN mode"}),`（WAN 模式）
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：盒子连接到互联网的方式，例如 ",(0,n.jsx)(e.strong,{children:"ADSL (PPP)"})," 或 ",(0,n.jsx)(e.strong,{children:"FTTH (Routed)"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：此实体默认禁用"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"sfr-box-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sfr-box-自动化示例",children:"#"}),"SFR Box 自动化示例"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"WAN status"}),"（WAN 状态）二进制传感器和 ",(0,n.jsx)(e.strong,{children:"Restart"}),`（重启）按钮让您可以在互联网连接中断时做出反应。
以下是一些帮助您入门的思路。`]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化互联网连接恢复时收到通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化互联网连接恢复时收到通知",children:"#"}),"自动化：互联网连接恢复时收到通知"]}),`
`,(0,n.jsx)(e.p,{children:"当您的互联网连接中断时，发送到手机的通知无法送达。此自动化会在连接恢复后立即发送通知，让您知道曾发生过断网。请将示例中的实体 ID 替换为您盒子和手机的实体 ID。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：您盒子的 ",(0,n.jsx)(e.strong,{children:"WAN status"}),"（WAN 状态）二进制传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"从"}),"：Off"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"到"}),"：On"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"互联网连接恢复时发送通知的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the internet connection comes back"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.sfr_box_wan_status"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "off"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The internet connection is back after an outage."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化互联网连接持续中断时重启盒子",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化互联网连接持续中断时重启盒子",children:"#"}),"自动化：互联网连接持续中断时重启盒子"]}),`
`,(0,n.jsxs)(e.p,{children:["重启盒子通常可以修复无法自行恢复的连接。此自动化会在连接中断持续 15 分钟后按下 ",(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）按钮。",(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）按钮仅在您设置了凭据时可用。如果断网是 SFR 方面的问题，盒子会每 15 分钟重启一次，直到连接恢复。请将示例中的实体 ID 替换为您盒子的实体 ID。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：您盒子的 ",(0,n.jsx)(e.strong,{children:"WAN status"}),"（WAN 状态）二进制传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"到"}),"：Off"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"至少持续"}),"：",(0,n.jsx)(e.code,{children:"00:15:00"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：按下按钮
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：您盒子的 ",(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）按钮"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"连接持续中断时重启盒子的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Restart the SFR Box when the internet connection stays down"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.sfr_box_wan_status"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "off"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 15"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: button.press"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: button.sfr_box_restart"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SFR Box"})," 集成每分钟轮询一次盒子的数据。"]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"该集成仅在您的本地网络中工作。它无法通过 SFR 的在线服务连接到盒子。"}),`
`,(0,n.jsx)(e.li,{children:"Home Assistant 不会自动发现盒子。您需要在设置过程中输入其主机地址。"}),`
`,(0,n.jsx)(e.li,{children:"集成会在启动时检测互联网线路的类型。如果您的线路类型发生变化，例如从 DSL 变为光纤，请重新加载集成以获取相应的实体。"}),`
`,(0,n.jsx)(e.li,{children:"报告其他线路类型（如 FTTB）的盒子不会获得 DSL 或光纤实体。"}),`
`,(0,n.jsx)(e.li,{children:"该集成不提供 Wi-Fi 设置或已连接设备列表。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Home Assistant 无法连接到盒子"}),`
`,(0,n.jsxs)(e.h3,{id:"症状设置失败并出现连接错误",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置失败并出现连接错误",children:"#"}),"症状：设置失败并出现连接错误"]}),`
`,(0,n.jsx)(e.p,{children:"在设置集成时，您收到一个错误，提示 Home Assistant 无法连接到盒子。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 无法使用您输入的主机地址访问盒子的本地 API。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方案",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案",children:"#"}),"解决方案"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"检查盒子是否已开启，以及 Home Assistant 是否位于同一本地网络中。"}),`
`,(0,n.jsx)(e.li,{children:"检查您是否可以在网络中的浏览器上使用相同的主机地址打开盒子的网页界面。"}),`
`,(0,n.jsxs)(e.li,{children:["如果您使用完整 URL，请检查它是否以 ",(0,n.jsx)(e.code,{children:"http://"})," 或 ",(0,n.jsx)(e.code,{children:"https://"})," 开头。"]}),`
`,(0,n.jsxs)(e.li,{children:["检查您的型号是否列在",(0,n.jsx)(e.a,{href:"#supported-devices",children:"支持的设备"}),"下。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Home Assistant 报告凭据无效"}),`
`,(0,n.jsxs)(e.h3,{id:"症状home-assistant-要求您重新输入凭据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状home-assistant-要求您重新输入凭据",children:"#"}),"症状：Home Assistant 要求您重新输入凭据"]}),`
`,(0,n.jsx)(e.p,{children:"您会看到以下情况之一："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在设置过程中，您收到身份验证无效的错误。"}),`
`,(0,n.jsxs)(e.li,{children:["设置完成后，",(0,n.jsx)(e.strong,{children:"SFR Box"})," 出现在 ",(0,n.jsx)(e.strong,{children:"Settings"}),"（设置）> ",(0,n.jsx)(e.strong,{children:"Devices & services"}),"（设备与服务）中的 ",(0,n.jsx)(e.strong,{children:"Attention required"}),"（需要注意）下。"]}),`
`,(0,n.jsxs)(e.li,{children:["当您按下 ",(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）按钮时，Home Assistant 显示 ",(0,n.jsx)(e.strong,{children:"The provided credentials are invalid."}),"（提供的凭据无效。）"]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(e.p,{children:["盒子不接受 Home Assistant 使用的用户名和密码。这通常发生在您在盒子的网页界面中更改密码之后。Home Assistant 会在设置过程中、数据更新期间以及您按下 ",(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）按钮时注意到这一点，然后要求您重新输入凭据。"]}),`
`,(0,n.jsxs)(e.h4,{id:"解决方案-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-1",children:"#"}),"解决方案"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"检查您是否可以使用相同的用户名和密码登录盒子的网页界面。"}),`
`,(0,n.jsxs)(e.li,{children:["如果您从未更改过它们，请使用 ",(0,n.jsx)(e.code,{children:"admin"})," 作为用户名，并使用盒子标签上的 Wi-Fi 安全密钥作为密码。"]}),`
`,(0,n.jsx)(e.li,{children:"在盒子的网页界面中，检查是否允许使用密码登录。"}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Attention required"}),"（需要注意）下，在 ",(0,n.jsx)(e.strong,{children:"SFR Box"})," 卡片上选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),`（重新配置），并输入新的凭据。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果 ",(0,n.jsx)(e.strong,{children:"SFR Box"})," 未列在其中，请选择 ",(0,n.jsx)(e.strong,{children:"SFR Box"}),"，然后选择条目旁边的三个点 [mdi:dots-vertical] 菜单，并选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),"（重新配置）。确认主机地址，选择 ",(0,n.jsx)(e.strong,{children:"Set credentials (recommended)"}),"（设置凭据（推荐）），并输入新的凭据。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"某些实体缺失"}),`
`,(0,n.jsxs)(e.h3,{id:"症状您找不到本页列出的某些实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状您找不到本页列出的某些实体",children:"#"}),"症状：您找不到本页列出的某些实体"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"#supported-functionality",children:"支持的功能"}),"下列出的某些实体没有出现在 Home Assistant 中。"]}),`
`,(0,n.jsxs)(e.h4,{id:"描述-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"许多传感器默认禁用。其他实体仅存在于某些线路类型，或仅在您设置了凭据时才存在。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方案-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-2",children:"#"}),"解决方案"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["要启用已禁用的实体，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(e.strong,{children:"SFR Box"}),"，然后选择该实体并在其设置中开启 ",(0,n.jsx)(e.strong,{children:"Enabled"}),"（已启用）。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于电话线路实体和 ",(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）按钮，请添加凭据。选择条目旁边的三个点 [mdi:dots-vertical] 菜单，选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),"（重新配置），确认主机地址，然后选择 ",(0,n.jsx)(e.strong,{children:"Set credentials (recommended)"}),"（设置凭据（推荐））。"]}),`
`,(0,n.jsx)(e.li,{children:"如果您的线路类型发生了变化，请从三个点 [mdi:dots-vertical] 菜单重新加载集成。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"盒子的 IP 地址发生了变化"}),`
`,(0,n.jsxs)(e.h3,{id:"症状所有实体都变为不可用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状所有实体都变为不可用",children:"#"}),"症状：所有实体都变为不可用"]}),`
`,(0,n.jsx)(e.p,{children:"盒子的所有实体都变为不可用，但您仍然可以在新地址打开盒子的网页界面。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"该集成连接到您在设置过程中输入的主机地址。如果盒子的地址发生变化，Home Assistant 将无法再访问它。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方案-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-3",children:"#"}),"解决方案"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"SFR Box"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择条目旁边的三个点 [mdi:dots-vertical] 菜单，并选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),"（重新配置）。"]}),`
`,(0,n.jsx)(e.li,{children:"输入新的主机地址并按照步骤操作。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsfr_box.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"sfr-box-自动化示例",text:"SFR Box 自动化示例",depth:2},{id:"自动化互联网连接恢复时收到通知",text:"自动化：互联网连接恢复时收到通知",depth:3},{id:"自动化互联网连接持续中断时重启盒子",text:"自动化：互联网连接持续中断时重启盒子",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设置失败并出现连接错误",text:"症状：设置失败并出现连接错误",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方案",text:"解决方案",depth:4},{id:"症状home-assistant-要求您重新输入凭据",text:"症状：Home Assistant 要求您重新输入凭据",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方案-1",text:"解决方案",depth:4},{id:"症状您找不到本页列出的某些实体",text:"症状：您找不到本页列出的某些实体",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方案-2",text:"解决方案",depth:4},{id:"症状所有实体都变为不可用",text:"症状：所有实体都变为不可用",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方案-3",text:"解决方案",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"SFR Box",headingTitle:"SFR Box",frontmatter:{title:"SFR Box",ha_release:2023.2,ha_domain:"sfr_box",ha_integration_type:"device",ha_category:["Routers & network"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@epenet"],ha_platforms:["binary_sensor","button","diagnostics","sensor"],description:"将您的 SFR Box 宽带路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将您的 SFR Box 宽带路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);