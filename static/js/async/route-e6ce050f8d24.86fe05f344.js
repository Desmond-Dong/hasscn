"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["w3f"],{m4G(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function t(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"helty-flow-cloud",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#helty-flow-cloud",children:"#"}),"Helty Flow Cloud"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Helty Flow Cloud"})," 集成 让您可以控制配备了新款控制面板（即通过 Helty Home 应用管理的面板）的 ",(0,r.jsx)(s.a,{href:"https://www.heltyair.com/",rel:"noopener noreferrer",target:"_blank",children:"Helty Flow"})," 分散式热回收新风设备（也称为 ",(0,r.jsx)(s.abbr,{title:"Mechanical ventilation with heat recovery",children:"MVHR"})," 设备）。"]}),`
`,(0,r.jsx)(s.p,{children:"该面板不接受来自本地网络的连接。它会自行打开一条到制造商云端的连接并向其上报数据，这使得云端成为访问该设备的唯一途径。因此，该集成会登录您的 Helty Home 账户并通过它进行操作，需要可用的互联网连接。"}),`
`,(0,r.jsxs)(s.p,{children:["如果您的设备配备的是旧款面板（可以在本地网络上响应），请改用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/helty/index.html",children:"Helty Flow"})," 集成。它直接与设备通信，并且无需互联网接入也能正常工作。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"Helty Flow 系列中任何与新款控制面板配对并出现在 Helty Home 应用中的设备，预计都可以正常工作，包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"FlowPLUS"}),`
`,(0,r.jsx)(s.li,{children:"FlowULTRA"}),`
`,(0,r.jsx)(s.li,{children:"Flow40"}),`
`,(0,r.jsx)(s.li,{children:"Flow120"}),`
`,(0,r.jsx)(s.li,{children:"FlowMANHATTAN"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"该集成是基于 FlowPLUS 开发和验证的。其他型号由相同的面板控制，预计也兼容。"}),`
`,(0,r.jsx)(s.p,{children:"如果您的账户中有多台设备，每台设备都会作为单独的设备添加。"}),`
`,(0,r.jsxs)(s.h2,{id:"不支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,r.jsxs)(s.p,{children:["配备旧款面板的设备不受此集成支持，因为旧款面板不会向云端上报数据。对于这些设备，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/helty/index.html",children:"Helty Flow"})," 集成。"]}),`
`,(0,r.jsx)(s.p,{children:"没有任何智能接口的设备（例如仅提供 RS-485 连接的型号）不受任何一种集成支持，因为它们不暴露任何网络协议。"}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"您需要一个 Helty Home 账户（即您在 Helty Home 应用中使用的账户），并且您的设备已在其中完成设置。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["打开应用商店并安装 ",(0,r.jsx)(s.strong,{children:"Helty Home"})," 应用。"]}),`
`,(0,r.jsx)(s.li,{children:"创建一个账户。"}),`
`,(0,r.jsx)(s.li,{children:"将您的新风设备添加到应用中。"}),`
`,(0,r.jsx)(s.li,{children:"确认应用可以控制该设备。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Helty Flow Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=helty_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=helty_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Helty Flow Cloud"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Email"})}),"：您的 Helty Home 账户的电子邮箱地址。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Password"})}),"：您的 Helty Home 账户的密码。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(s.p,{children:"该集成为账户中的每台新风设备创建一个设备，每个设备暴露一个风扇实体和一组传感器。"}),`
`,(0,r.jsxs)(s.h3,{id:"风扇",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Ventilation（通风）"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：打开和关闭通风，设置四档风速之一，并选择预设模式（",(0,r.jsx)(s.strong,{children:"Boost（增压）"}),"、",(0,r.jsx)(s.strong,{children:"Night（夜间）"})," 或 ",(0,r.jsx)(s.strong,{children:"Free cooling（自由冷却）"}),"）。风扇实体与其设备同名，因此会显示在您设备的名称下。四档风速分别对应 25%、50%、75% 和 100%。如果您在未选择风速或预设的情况下打开风扇，它总是以 1 档启动，而不是以您上次使用的风速启动。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器binary-sensor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器binary-sensor",children:"#"}),"二进制传感器（binary sensor）"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Filter（滤网）"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当设备触发滤网警报时开启，表示滤网需要更换。Helty Flow 设备根据滤网处理的风量（而不是使用小时数）触发此警报。滤网在设备上更换并重置后，该传感器会重新关闭。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Indoor temperature（室内温度）"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：设备测量的室内温度，单位为 °C。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Outdoor temperature（室外温度）"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：设备测量的室外温度，单位为 °C。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Indoor humidity（室内湿度）"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：设备测量的室内相对湿度。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Air treated by filter（滤网处理的风量）"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：自上次更换滤网以来，设备输送的风量，单位为立方米。Helty Flow 设备不计算滤网使用小时数：它们根据滤网处理的风量来衡量滤网的使用时长，并在当前固件下该值达到 90,000 m³ 时触发滤网警报。滤网重置后，该值会归零。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Total air treated（累计处理风量）"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：设备在其整个使用寿命期间输送的风量，单位为立方米。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：此诊断实体默认处于禁用状态。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"在滤网到期前获取提醒",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在滤网到期前获取提醒",children:"#"}),"在滤网到期前获取提醒"]}),`
`,(0,r.jsx)(s.p,{children:"当滤网处理了 90,000 m³ 空气时，设备会触发滤网警报。此自动化会在稍早一点的时候（85,000 m³）向您发送提醒，以便您在警报触发之前有时间准备替换滤网。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：数值状态
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：您设备的 ",(0,r.jsx)(s.strong,{children:"Air treated by filter（滤网处理的风量）"})," 传感器"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"高于"}),"：85000"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：通知：发送通知
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"消息"}),"：新风滤网即将到达更换点。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"滤芯提醒的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Ventilation filter reminder"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.living_room_air_treated_by_filter"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 85000"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.notify"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The ventilation filter is close to its replacement point."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"设备的面板会自行向云端上报：每当出现明显变化时上报，此外还会定时上报。Home Assistant 轮询 每 5 分钟轮询一次云端并读取其中最新的报告，因此您在面板本身或通过应用所做的更改，会在几分钟内出现，而不是立即出现。"}),`
`,(0,r.jsx)(s.p,{children:"当您从 Home Assistant 发送命令时，该集成会要求面板随后立即上报，因此新的风速或预设会在几秒钟内显示出来，而无需等到下一次轮询。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.h3,{id:"云端依赖",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#云端依赖",children:"#"}),"云端依赖"]}),`
`,(0,r.jsx)(s.p,{children:"该集成依赖制造商的云端。如果您的互联网连接或 Helty 云不可用，则无法从 Home Assistant 控制该设备，即使它与您的 Home Assistant 实例处于同一网络中。设备会继续自行通风，并且仍然可以通过其面板进行控制。"}),`
`,(0,r.jsxs)(s.h3,{id:"auto-和面板状态",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#auto-和面板状态",children:"#"}),"Auto 和面板状态"]}),`
`,(0,r.jsxs)(s.p,{children:["配备新款面板的设备无法报告其 ",(0,r.jsx)(s.strong,{children:"Auto（自动）"})," 功能是否已开启，也无法报告面板本身的状态。这是这一代机型的限制，已得到制造商确认，并非该集成可以绕过的问题。如果您以 Auto 模式运行设备，Home Assistant 会显示设备最终稳定的风速，但无法区分是 Auto 模式还是手动设置的风速。"]}),`
`,(0,r.jsxs)(s.h3,{id:"co-和-voc",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#co-和-voc",children:"#"}),"CO₂ 和 VOC"]}),`
`,(0,r.jsx)(s.p,{children:"这些设备可以选配 CO₂ 和 VOC 探头。它们的读数尚未暴露。"}),`
`,(0,r.jsxs)(s.h3,{id:"未公开的云端-api",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未公开的云端-api",children:"#"}),"未公开的云端 API"]}),`
`,(0,r.jsx)(s.p,{children:"云端 API 未由制造商公开文档，是通过逆向工程获得的。它可能会在不另行通知的情况下发生更改。"}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"Home Assistant 要求你重新登录"}),`
`,(0,r.jsxs)(s.h3,{id:"症状helty-flow-cloud-需要关注",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状helty-flow-cloud-需要关注",children:"#"}),"症状：Helty Flow Cloud 需要关注"]}),`
`,(0,r.jsxs)(s.p,{children:["在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 页面上，Helty Flow Cloud 集成被列在需要关注的集成之中，其实体不可用。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"该集成使用与 Helty Home 应用相同的凭据登录。当 Helty 云不再接受这些凭据时（例如您更改了 Helty Home 密码），Home Assistant 会要求您重新登录。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确认 Helty Home 应用可以使用您当前的凭据登录。"}),`
`,(0,r.jsxs)(s.li,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在标记为需要关注的 ",(0,r.jsx)(s.strong,{children:"Helty Flow Cloud"})," 卡片上，选择 ",(0,r.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"输入您的 Helty Home 账户的电子邮箱地址和密码。如果您在应用中更改了该账户的电子邮箱地址，请输入新的地址。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"凭据必须属于该集成最初设置时所用的同一个 Helty Home 账户。要连接其他账户，请重新添加该集成。"}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"实体不可用"}),`
`,(0,r.jsxs)(s.h3,{id:"症状设备的所有实体都显示为不可用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备的所有实体都显示为不可用",children:"#"}),"症状：设备的所有实体都显示为不可用"]}),`
`,(0,r.jsx)(s.p,{children:"设备的实体显示为不可用，但集成并未要求您重新登录。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"当 Home Assistant 无法从 Helty 云获取该设备的最新报告时，实体会变为不可用。这种情况发生在您的互联网连接或 Helty 云宕机时，或者面板已超过 2 小时未向云端上报时。"}),`
`,(0,r.jsx)(s.p,{children:"失去 Wi-Fi 连接的面板会继续通风，但设备本身不会显示任何问题迹象。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确认您的 Home Assistant 实例具有可用的互联网连接。"}),`
`,(0,r.jsx)(s.li,{children:"确认设备已通电，并且其面板已连接到您的 Wi-Fi 网络。"}),`
`,(0,r.jsx)(s.li,{children:"打开 Helty Home 应用，确认其显示该设备的当前数值。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhelty_cloud.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"风扇",text:"风扇",depth:3},{id:"二进制传感器binary-sensor",text:"二进制传感器（binary sensor）",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"示例",text:"示例",depth:2},{id:"在滤网到期前获取提醒",text:"在滤网到期前获取提醒",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"云端依赖",text:"云端依赖",depth:3},{id:"auto-和面板状态",text:"Auto 和面板状态",depth:3},{id:"co-和-voc",text:"CO₂ 和 VOC",depth:3},{id:"未公开的云端-api",text:"未公开的云端 API",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状helty-flow-cloud-需要关注",text:"症状：Helty Flow Cloud 需要关注",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状设备的所有实体都显示为不可用",text:"症状：设备的所有实体都显示为不可用",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Helty Flow Cloud",headingTitle:"Helty Flow Cloud",frontmatter:{title:"Helty Flow Cloud",ha_release:2026.11,ha_domain:"helty_cloud",ha_integration_type:"hub",ha_category:["Fans & ventilation"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@ebaschiera"],ha_platforms:["binary_sensor","diagnostics","fan","sensor"],description:"介绍如何将云连接的 Helty Flow 新风设备与 Home Assistant 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"介绍如何将云连接的 Helty Flow 新风设备与 Home Assistant 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);