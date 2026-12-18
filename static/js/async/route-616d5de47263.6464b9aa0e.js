"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2o"],{rws(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"FRITZ!Box Call Monitor"})," 集成 集成监视 ",(0,r.jsx)(e.a,{href:"https://en.fritz.com/products/fritzbox/",rel:"noopener noreferrer",target:"_blank",children:"FRITZ!Box"})," 路由器（由 FRITZ!，前身为 AVM）在 TCP 端口 1012 上暴露的来电监视功能。它会呈现 ",(0,r.jsx)(e.code,{children:"idle"}),"、",(0,r.jsx)(e.code,{children:"ringing"}),"、",(0,r.jsx)(e.code,{children:"dialing"})," 或 ",(0,r.jsx)(e.code,{children:"talking"}),` 等值，并将相关的电话号码包含在状态属性中。
它还可以访问路由器的内部电话簿，查找与电话号码对应的姓名，并将其存储在状态属性中。`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.p,{children:["要在您的安装中使用 FRITZ!Box 来电监视器，必须创建一个至少具有 ",(0,r.jsx)(e.code,{children:"Voice messages, faxes, FRITZ!App Fon and call list"})," 权限的用户："]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["通过 ",(0,r.jsx)(e.code,{children:"fritz.box"})," 或您的 FRITZ!Box 的 IP 地址（例如 ",(0,r.jsx)(e.code,{children:"192.168.1.1"}),"）打开网页用户界面。"]}),`
`,(0,r.jsx)(e.li,{children:"使用您的管理员用户凭据登录。默认管理员用户凭据可以在您的 FRITZ!Box 底部找到。"}),`
`,(0,r.jsxs)(e.li,{children:["导航到 ",(0,r.jsx)(e.strong,{children:"System"})," > ",(0,r.jsx)(e.strong,{children:"FRITZ!Box User"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["点击 ",(0,r.jsx)(e.code,{children:"Add User"})," 按钮。"]}),`
`,(0,r.jsxs)(e.li,{children:["启用 ",(0,r.jsx)(e.code,{children:"User account enabled"})," 选项。"]}),`
`,(0,r.jsx)(e.li,{children:"输入用户名和密码。"}),`
`,(0,r.jsxs)(e.li,{children:["勾选 ",(0,r.jsx)(e.code,{children:"Voice messages, faxes, FRITZ!App Fon and call list"})," 旁边的权限复选框。"]}),`
`,(0,r.jsxs)(e.li,{children:["点击 ",(0,r.jsx)(e.code,{children:"Apply"})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["您还需要 Home Assistant 能够通过网络访问您的 FRITZ!Box 的 TCP 端口 ",(0,r.jsx)(e.code,{children:"1012"}),"（用于来电监视）和 TCP 端口 ",(0,r.jsx)(e.code,{children:"49000"}),"（用于 TR-064 通信）。在设置集成时，需要一次性访问 TCP 端口 ",(0,r.jsx)(e.code,{children:"80"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"设置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,r.jsxs)(e.p,{children:["要在您的 FRITZ!Box 上启用来电监视器，请从连接到它的任何电话拨打 ",(0,r.jsx)(e.strong,{children:"#96*5*"}),"。如果使用 DECT 电话，该电话不得通过 DECT 中继器连接，而必须直接连接到您的 FRITZ!Box。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 FRITZ!Box Call Monitor device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fritzbox_callmonitor",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fritzbox_callmonitor",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"FRITZ!Box Call Monitor"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果您希望 Home Assistant 根据 FRITZ!Box 电话簿将号码解析为姓名，您必须配置正确的前缀。通常，您只需要一个前缀，即您的国家区号，例如德国为 ",(0,r.jsx)(e.code,{children:"+49"}),"，法国为 ",(0,r.jsx)(e.code,{children:"+33"}),"。请在 ",(0,r.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/List_of_country_calling_codes",rel:"noopener noreferrer",target:"_blank",children:"Wikipedia"})," 上查找正确的前缀，并在配置页面中添加它。"]}),`
`,(0,r.jsxs)(e.h2,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsxs)(e.h3,{id:"在状态变化时发送通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在状态变化时发送通知",children:"#"}),"在状态变化时发送通知"]}),`
`,(0,r.jsx)(e.p,{children:"此示例展示了如何在传感器的状态发生变化时发送通知。无论您接到来电还是拨出电话，都会收到通知。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify about phone state"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.phone"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Phone"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            {% if is_state("sensor.phone", "idle") %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              Phone is idle"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            {% elif is_state("sensor.phone", "dialing") %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              Calling {{ state_attr('sensor.phone', 'to_name') }} \\({{ state_attr('sensor.phone', 'to') }}\\)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            {% elif is_state("sensor.phone", "ringing") %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              Incoming call from {{ state_attr('sensor.phone', 'from_name') }} \\({{ state_attr('sensor.phone', 'from') }}\\)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% else %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              Talking to {{ state_attr('sensor.phone', 'with_name') }} \\({{ state_attr('sensor.phone', 'with') }}\\)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {% endif %}"})})]})})})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffritzbox_callmonitor.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"示例",text:"示例",depth:2},{id:"在状态变化时发送通知",text:"在状态变化时发送通知",depth:3}],title:"FRITZ!Box Call Monitor",headingTitle:"",frontmatter:{title:"FRITZ!Box Call Monitor",ha_release:.27,ha_domain:"fritzbox_callmonitor",ha_integration_type:"device",ha_category:["Email, SMS & calls"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_platforms:["sensor"],description:"有关如何将 FRITZ!Box 路由器的来电监视器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 FRITZ!Box 路由器的来电监视器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);