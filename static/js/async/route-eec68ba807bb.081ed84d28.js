"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xu"],{M7Z(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"hegel-amplifier",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hegel-amplifier",children:"#"}),"Hegel Amplifier"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Hegel"})," 集成 集成允许您从 Home Assistant 控制 ",(0,i.jsx)(e.a,{href:"https://www.hegel.com/",rel:"noopener noreferrer",target:"_blank",children:"Hegel Music Systems"})," 功放。它通过 TCP 使用 Hegel 官方的 IP 控制协议，并支持实时推送更新，带来灵敏的体验。"]}),`
`,(0,i.jsx)(e.p,{children:"该集成为您的 Hegel 功放提供完整的控制，包括电源管理、音量控制、输入选择和静音功能，当通过前面板或遥控器进行更改时，所有操作都能即时反馈。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Hegel Amplifier device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hegel",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hegel",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Hegel Amplifier"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Host"})}),"：您的 Hegel 功放的主机名或 IP 地址。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Model"})}),"：您的具体 Hegel 功放型号，用于正确的输入映射。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您的 Hegel 功放必须与 Home Assistant 连接到同一网络。"}),`
`,(0,i.jsx)(e.li,{children:"功放必须支持 IP 控制（型号 H95、H120、H190、H190V、H390、H590 和 Röst）。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant 与您的功放之间必须可以访问 TCP 端口 50001。"}),`
`,(0,i.jsx)(e.li,{children:"您的网络中应启用 UPnP/SSDP 以实现自动发现。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的型号",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的型号",children:"#"}),"支持的型号"]}),`
`,(0,i.jsx)(e.p,{children:"以下 Hegel 功放已确认可与该集成配合使用："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"Röst"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"H95"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"H120"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"H190"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"H190V"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"H390"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"H590"})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"其他支持 IP 控制的 Hegel 型号也可能可以使用。如果您的型号未列出但支持网络控制，请尝试该集成，并通过 Home Assistant 社区论坛报告兼容性情况。"}),`
`,(0,i.jsxs)(e.h2,{id:"功能特性",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能特性",children:"#"}),"功能特性"]}),`
`,(0,i.jsxs)(e.h3,{id:"实时控制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实时控制",children:"#"}),"实时控制"]}),`
`,(0,i.jsx)(e.p,{children:"该集成提供与功放的即时双向通信："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"电源控制"}),"：打开或关闭您的功放"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"音量控制"}),"：设置精确的音量级别（0-100%），并支持微调"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"静音切换"}),"：快速静音和取消静音音频"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"音源选择"}),"：根据您的具体型号在可用输入之间切换"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实时状态更新"}),"：通过前面板、遥控器或其他来源进行的更改会立即显示在 Home Assistant 中"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"连接可靠性",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接可靠性",children:"#"}),"连接可靠性"]}),`
`,(0,i.jsx)(e.p,{children:"该集成具有强大的连接管理功能："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"自动发现"}),"：通过 SSDP/UPnP 在您的网络上查找兼容的功放"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"连接恢复"}),"：如果网络连接暂时丢失，会自动重新连接"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"指数退避"}),"：智能重试逻辑可防止在中断期间产生网络垃圾流量"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"连接验证"}),"：在设置期间测试连接性，以防止配置问题"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"型号特定功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#型号特定功能",children:"#"}),"型号特定功能"]}),`
`,(0,i.jsx)(e.p,{children:"每个 Hegel 型号都有特定的输入配置，会自动进行映射："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"H95"}),"：Analog 1、Analog 2、Coaxial、Optical 1-3、USB、Network"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"H190"}),"：Balanced、Analog 1-2、Coaxial、Optical 1-3、USB、Network"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"H190V"}),"：XLR、Analog 1-2、Coaxial、Optical 1-3、USB、Network、Phono"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"H390"}),"：XLR、Analog 1-2、BNC、Coaxial、Optical 1-3、USB、Network"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"H590"}),"：XLR 1-2、Analog 1-2、BNC、Coaxial、Optical 1-3、USB、Network"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Röst"}),"：Balanced、Analog 1-2、Coaxial、Optical 1-3、USB、Network"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"使用集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用集成",children:"#"}),"使用集成"]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"随电视打开功放："})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Turn on Hegel with TV"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      platform"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.tv"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.turn_on"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.select_source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          source"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Optical 1"'})]})]})})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"针对不同音源的自动音量调节："})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Adjust Hegel volume by source"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      platform"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      attribute"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      choose"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              attribute"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Network"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          sequence"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.volume_set"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"                entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"                volume_level"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.6"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              attribute"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Phono"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          sequence"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.volume_set"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"                entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"                volume_level"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.4"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"深夜安静模式："})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Hegel quiet mode at night"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      platform"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      at"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22:00:00"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.volume_set"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.hegel_amplifier"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          volume_level"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.3"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"网络配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络配置",children:"#"}),"网络配置"]}),`
`,(0,i.jsxs)(e.h3,{id:"防火墙要求",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防火墙要求",children:"#"}),"防火墙要求"]}),`
`,(0,i.jsx)(e.p,{children:"确保以下网络访问可用："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"TCP 端口 50001"}),"：Home Assistant → Hegel 功放（用于控制命令）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"UDP 端口 1900"}),"：用于 SSDP 发现（可选，用于自动设置）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"组播流量"}),"：用于 UPnP 发现（可选）"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"静态-ip-建议",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#静态-ip-建议",children:"#"}),"静态 IP 建议"]}),`
`,(0,i.jsx)(e.p,{children:"为获得最佳可靠性，请为您的 Hegel 功放配置静态 IP 地址或 DHCP 保留，以防止 IP 地址变化导致连接问题。"}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"设置问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置问题",children:"#"}),"设置问题"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"自动发现期间集成找不到功放："})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"确认功放已通电并连接到网络"}),`
`,(0,i.jsx)(e.li,{children:"检查路由器上是否启用了 UPnP/SSDP"}),`
`,(0,i.jsx)(e.li,{children:"确保 Home Assistant 和功放位于同一网段"}),`
`,(0,i.jsx)(e.li,{children:"尝试使用功放的 IP 地址进行手动设置"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"设置期间出现“无法连接到功放”错误："})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"确认 IP 地址正确"}),`
`,(0,i.jsxs)(e.li,{children:["测试连接性：",(0,i.jsx)(e.code,{children:"telnet <amplifier_ip> 50001"})," 应能连接"]}),`
`,(0,i.jsx)(e.li,{children:"检查路由器和 Home Assistant 主机上的防火墙设置"}),`
`,(0,i.jsx)(e.li,{children:"确保功放型号支持 IP 控制"}),`
`,(0,i.jsx)(e.li,{children:"尝试将功放断电重启"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"连接问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接问题",children:"#"}),"连接问题"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"集成频繁失去连接："})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"检查 Home Assistant 与功放之间的网络稳定性"}),`
`,(0,i.jsx)(e.li,{children:"确认功放具有静态 IP 或 DHCP 保留"}),`
`,(0,i.jsx)(e.li,{children:"检查路由器日志中的连接中断记录"}),`
`,(0,i.jsx)(e.li,{children:"考虑网络基础设施问题（Wi-Fi 覆盖范围、交换机问题）"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"对手动更改的响应延迟："})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"该集成使用推送更新——出现延迟说明存在连接问题"}),`
`,(0,i.jsx)(e.li,{children:"检查调试日志中的连接问题"}),`
`,(0,i.jsx)(e.li,{children:"验证设备之间的网络延迟"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"控制问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制问题",children:"#"}),"控制问题"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"输入名称错误或缺少输入："})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"确保您在设置期间选择了正确的 Hegel 型号"}),`
`,(0,i.jsx)(e.li,{children:"不同型号具有不同的可用输入"}),`
`,(0,i.jsx)(e.li,{children:"您可以重新配置集成以更改型号"}),`
`,(0,i.jsx)(e.li,{children:"实体名称可以在 Home Assistant 的设备设置中自定义"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"音量或静音命令不起作用："})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"确认功放已通电"}),`
`,(0,i.jsx)(e.li,{children:"检查固件问题——尝试通过前面板手动控制"}),`
`,(0,i.jsx)(e.li,{children:"某些型号可能设置了最大音量限制"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"调试日志",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试日志",children:"#"}),"调试日志"]}),`
`,(0,i.jsx)(e.p,{children:"启用调试日志以诊断连接和控制问题："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.hegel"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"调试日志显示："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"连接尝试和状态"}),`
`,(0,i.jsx)(e.li,{children:"命令发送（TX）和响应（RX）"}),`
`,(0,i.jsx)(e.li,{children:"推送通知处理"}),`
`,(0,i.jsx)(e.li,{children:"带时间信息的重新连接尝试"}),`
`,(0,i.jsx)(e.li,{children:"错误情况和恢复"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"关键日志消息："})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"Opening connection to <ip>:50001"})," - 正常建立连接"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"Connected to Hegel at <ip>:50001"})," - 连接成功"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"TX: <command>"})," - 发送到功放的命令"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"RX (push): <response>"})," - 来自功放的实时更新"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"Connection attempt failed: <error> — retrying in X.Xs"})," - 连接暂时丢失并自动重试"]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhegel.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"支持的型号",text:"支持的型号",depth:2},{id:"功能特性",text:"功能特性",depth:2},{id:"实时控制",text:"实时控制",depth:3},{id:"连接可靠性",text:"连接可靠性",depth:3},{id:"型号特定功能",text:"型号特定功能",depth:3},{id:"使用集成",text:"使用集成",depth:2},{id:"自动化示例",text:"自动化示例",depth:3},{id:"网络配置",text:"网络配置",depth:2},{id:"防火墙要求",text:"防火墙要求",depth:3},{id:"静态-ip-建议",text:"静态 IP 建议",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"设置问题",text:"设置问题",depth:3},{id:"连接问题",text:"连接问题",depth:3},{id:"控制问题",text:"控制问题",depth:3},{id:"调试日志",text:"调试日志",depth:3}],title:"Hegel Amplifier",headingTitle:"Hegel Amplifier",frontmatter:{title:"Hegel Amplifier",ha_release:2026.3,ha_domain:"hegel",ha_integration_type:"device",ha_category:["Speakers & audio"],ha_iot_class:"Local Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@boazca"],ha_platforms:["media_player"],description:"将 Hegel 功放集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Hegel 功放集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);