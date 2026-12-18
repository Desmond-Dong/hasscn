"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1pn"],{Jp(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function t(s){let e={a:"a",code:"code",details:"details",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(e.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"#lights-switches-and-motion-sensors",children:"灯、开关和运动传感器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"#binary-sensor",children:"二进制传感器（binary sensor）"})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"灯开关和运动传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯开关和运动传感器",children:"#"}),"灯、开关和运动传感器"]}),`
`,(0,i.jsxs)(e.p,{children:["myStrom 集成 集成允许您控制 ",(0,i.jsx)(e.a,{href:"https://mystrom.ch/",rel:"noopener noreferrer",target:"_blank",children:"myStrom"})," 的 Wi-Fi 灯泡、Wi-Fi 开关和 Wi-Fi 运动传感器。请确保您已在开关的 Web 前端中，于 ",(0,i.jsx)(e.strong,{children:"Advanced"}),"（高级）下启用了 REST API。"]}),`
`,(0,i.jsx)(e.p,{children:"支持的设备包括："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Switch CH v1 (101)"}),`
`,(0,i.jsx)(e.li,{children:"Bulb (102)"}),`
`,(0,i.jsx)(e.li,{children:"LED strip (105)"}),`
`,(0,i.jsx)(e.li,{children:"Switch CH v2 (106)"}),`
`,(0,i.jsx)(e.li,{children:"Switch EU (107)"}),`
`,(0,i.jsx)(e.li,{children:"Motion Sensor (110)"}),`
`,(0,i.jsx)(e.li,{children:"Switch Zero (120)"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"开关提供两个传感器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"温度"}),`
`,(0,i.jsx)(e.li,{children:"能耗"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"运动传感器提供两个 HA 传感器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"温度"}),`
`,(0,i.jsx)(e.li,{children:"照度"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 myStrom device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mystrom",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mystrom",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"myStrom"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["检查您是否可以访问位于 ",(0,i.jsx)(e.code,{children:"IP_ADRRESS"})," 的灯。有关您灯的详细信息将以 JSON 响应的形式提供。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" curl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" http://[IP_ADDRESS]/api/v1/device/[MAC_ADDRESS]"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'  "MAC_ADDRESS"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "type"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rgblamp"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "battery"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "reachable"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "meshroot"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "on"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "color"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0;0;100"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "mode"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "hsv"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "ramp"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 409,"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 5.1,"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "fw_version"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2.25"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"二进制传感器binary-sensor",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器binary-sensor",children:"#"}),"二进制传感器（binary sensor）"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"mystrom"})," 二进制传感器平台允许您在 Home Assistant 中使用 ",(0,i.jsx)(e.a,{href:"https://mystrom.ch/wifi-button/",rel:"noopener noreferrer",target:"_blank",children:"myStrom Wifi 按钮"}),"。myStrom Wifi 按钮支持三种、myStrom WiFi Button + 支持四种不同的按压模式："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"single"}),"：短按（约 1/2 秒）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"double"}),"：连续短按 2 次（2 秒内）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"long"}),"：长按（约 2 秒）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"touch"}),"：触摸按钮表面（仅对 WiFi Button + 有效）"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["首次使用某种模式时，将为该模式创建二进制传感器。如果 WiFi 按钮被按压一次，则会为 ",(0,i.jsx)(e.code,{children:"single"})," 模式创建一个二进制传感器。其他模式同理。第二次使用该模式后，这些二进制传感器将完全可用。"]}),`
`,(0,i.jsx)(e.p,{children:"按钮会通过其内置 LED 提供反馈："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"白色然后绿色：模式已成功提交"}),`
`,(0,i.jsx)(e.li,{children:"白色然后红色：通信存在问题"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要在您的安装中使用 myStrom WiFi 按钮，请将以下内容添加到您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"binary_sensor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mystrom"})]})]})})}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(e.p,{children:`
固件版本 2.56 不支持 TLS/SSL。这意味着只有当 Home Assistant 与客户端/实体之间使用明文通信时，您才能使用 WiFi 按钮。`})})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmystrom.md"]={toc:[{id:"灯开关和运动传感器",text:"灯、开关和运动传感器",depth:2},{id:"配置",text:"配置",depth:2},{id:"二进制传感器binary-sensor",text:"二进制传感器（binary sensor）",depth:2}],title:"myStrom",headingTitle:"",frontmatter:{title:"myStrom",ha_release:.43,ha_domain:"mystrom",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"device",ha_category:["Plugs & switches","Bulbs & lamps"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@fabaff"],ha_platforms:["binary_sensor","light","sensor","switch"],description:"有关如何将 myStrom WiFi 开关、灯泡和运动传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 myStrom WiFi 开关、灯泡和运动传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);