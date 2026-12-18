"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["r27q"],{ZqD(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function t(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"esp32-s3-box-3-故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#esp32-s3-box-3-故障排除",children:"#"}),"ESP32-S3-BOX-3 故障排除"]}),`
`,(0,r.jsx)(e.p,{children:"本节提供 Espressif ESP32-S3-BOX-3 的故障排除步骤。"}),`
`,(0,r.jsxs)(e.h2,{id:"错误无法连接到-wi-fi",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#错误无法连接到-wi-fi",children:"#"}),"错误：无法连接到 Wi-Fi"]}),`
`,(0,r.jsxs)(e.h3,{id:"症状",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,r.jsx)(e.p,{children:"ESP32-S3-BOX-3 显示无法连接到 Wi-Fi 的消息。"}),`
`,(0,r.jsxs)(e.h3,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"首先，检查您的网络是否总体正常。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"确保您的路由器已开启且在可达范围内。"}),`
`,(0,r.jsx)(e.li,{children:"确保您选择的 Wi-Fi 网络支持 2.4 GHz。ESP32-S3-BOX-3 不会出现在 5 GHz 网络上。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["下一步是确保您输入了正确的 Wi-Fi 密码。根据您是否安装了 ESPHome 应用，按照",(0,r.jsx)(e.strong,{children:"选项 1"}),"或",(0,r.jsx)(e.strong,{children:"选项 2"}),"中的步骤操作。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"选项 1"}),"：您没有安装 ESPHome 应用，或者您有该应用但",(0,r.jsx)(e.strong,{children:"没有"}),`采用（adopt）ESP32-S3-BOX-3。如果设备显示为绿色，则表示未被采用。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-not-adopted.png",alt:"ESP32-S3-BOX-3 not adopted"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"确保 USB 线已插入 ESP32-S3-BOX-3。"}),`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://esphome.io/projects/index.html",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 项目网站"}),"，选择",(0,r.jsx)(e.strong,{children:"连接"}),"按钮，然后选择",(0,r.jsx)(e.strong,{children:"更改 Wi-Fi"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"选项 2"}),`：您已经安装了 ESPHome 应用，并在 ESPHome 仪表盘上采用了 ESP32-S3-BOX-3。
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"确保 USB 线已插入 ESP32-S3-BOX-3。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsxs)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome",rel:"noopener noreferrer",target:"_blank",children:[(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"应用"})," > ",(0,r.jsx)(e.strong,{children:"ESPHome"})]}),"，然后选择",(0,r.jsx)(e.strong,{children:"打开 Web UI"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.strong,{children:"ESP32-S3-BOX-3"}),` 应用上，选择编辑。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esps32-s3-edit-config.png",alt:"ESP32-S3-BOX-3 open config file"})]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`结果：将打开一个编辑器，显示配置文件。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-edit-wifi-credentials.png",alt:"ESP32-S3-BOX-3 edit config file"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.strong,{children:"wifi"})," 部分，检查它是否引用了 ",(0,r.jsx)(e.code,{children:"secrets"})," 文件（包含 ",(0,r.jsx)(e.code,{children:"!secret"}),`）。
如果不包含 `,(0,r.jsx)(e.strong,{children:"wifi"})," 部分，请输入以下部分："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"wifi"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  ssid"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !secret"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" wifi_ssid"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  password"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !secret"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" wifi_password"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["关闭编辑器，然后在概览中选择",(0,r.jsx)(e.strong,{children:"密钥（Secrets）"}),`。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-open-secrets.png",alt:"ESP32-S3-BOX-3 open config file"})]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`输入您的 Wi-Fi 凭据。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-edit-secrets.png",alt:"ESP32-S3-BOX-3 open config file"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"安装后-wi-fi-对话框从未显示",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装后-wi-fi-对话框从未显示",children:"#"}),"安装后 Wi-Fi 对话框从未显示"]}),`
`,(0,r.jsxs)(e.h3,{id:"症状-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,r.jsxs)(e.p,{children:["安装向导从未显示连接 Wi-Fi 的对话框，而是直接返回到",(0,r.jsx)(e.strong,{children:"安装语音助手"}),"的界面。"]}),`
`,(0,r.jsxs)(e.h3,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"断开连接 ESP32-S3-BOX-3 的 USB 线，然后重新连接。"}),`
`,(0,r.jsx)(e.li,{children:"如果这没有帮助，请检查您使用的 USB 线是否仅支持供电而不传输数据。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"错误没有-home-assistant",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#错误没有-home-assistant",children:"#"}),"错误：没有 Home Assistant"]}),`
`,(0,r.jsxs)(e.h3,{id:"症状-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-2",children:"#"}),"症状"]}),`
`,(0,r.jsx)(e.p,{children:"ESP32-S3-BOX-3 显示没有 Home Assistant 的消息。"}),`
`,(0,r.jsxs)(e.h3,{id:"说明",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明",children:"#"}),"说明"]}),`
`,(0,r.jsx)(e.p,{children:"此消息表示设备可以连接到 Wi-Fi，但无法与 Home Assistant 通信。"}),`
`,(0,r.jsxs)(e.h3,{id:"解决方法-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"如果您在重启期间或更新运行时看到此消息，请等待重启或更新完成。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在这种情况下，您无需执行任何操作。设备暂时停止通信是正常现象。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"确保您的设备与 Home Assistant 在同一网络上。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果您有带 VLAN 的复杂网络设置，请确保它在同一 VLAN 中。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果设备显示为",(0,r.jsx)(e.strong,{children:"已发现"}),"，请选择",(0,r.jsx)(e.strong,{children:"添加"}),`。
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-discovered.png",alt:"ESP32-S3-BOX-3 open config file"})]}),`
`,(0,r.jsxs)(e.li,{children:["如果未被发现，请选择",(0,r.jsxs)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=esphome",rel:"noopener noreferrer",target:"_blank",children:[(0,r.jsx)(e.strong,{children:"添加集成"})," > ",(0,r.jsx)(e.strong,{children:"ESPHome"})]}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["如果您看到下面的界面，但列表中没有 ESP32-S3-BOX-3，请选择",(0,r.jsx)(e.strong,{children:"设置另一个 ESPHome 实例"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.img,{src:"/home-assistant/images/assist/esp32-s3-box-not-discovered.png",alt:"ESP32-S3-BOX-3 open config file"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"前往您的路由器，找到您设备的 IP 地址或主机名，然后输入它。"}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Ftroubleshooting_the_s3_box.md"]={toc:[{id:"错误无法连接到-wi-fi",text:"错误：无法连接到 Wi-Fi",depth:2},{id:"症状",text:"症状",depth:3},{id:"解决方法",text:"解决方法",depth:3},{id:"安装后-wi-fi-对话框从未显示",text:"安装后 Wi-Fi 对话框从未显示",depth:2},{id:"症状-1",text:"症状",depth:3},{id:"解决方法-1",text:"解决方法",depth:3},{id:"错误没有-home-assistant",text:"错误：没有 Home Assistant",depth:2},{id:"症状-2",text:"症状",depth:3},{id:"说明",text:"说明",depth:3},{id:"解决方法-2",text:"解决方法",depth:3}],title:"ESP32-S3-BOX-3 故障排除",headingTitle:"ESP32-S3-BOX-3 故障排除",frontmatter:{title:"ESP32-S3-BOX-3 故障排除",related:[{docs:"/voice_control/s3_box_voice_assistant/"},{title:"创建 ESP32-S3-BOX-3 语音助手"},{url:"https://esphome.io/projects/"},{title:"ESPHome 项目网站"}],description:"本节提供 Espressif ESP32-S3-BOX-3 的故障排除步骤。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"本节提供 Espressif ESP32-S3-BOX-3 的故障排除步骤。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);