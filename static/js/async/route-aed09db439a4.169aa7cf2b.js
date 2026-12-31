"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ius"],{vx(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function o(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"goodwe-inverter",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#goodwe-inverter",children:"#"}),"GoodWe Inverter"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"GoodWe"})," 集成 集成（integration）将通过本地网络轮询 ",(0,n.jsx)(s.a,{href:"http://www.goodwe.com/",rel:"noopener noreferrer",target:"_blank",children:"GoodWe"})," 太阳能逆变器，并将其运行时数值作为传感器呈现在 Home Assistant 中。"]}),`
`,(0,n.jsx)(s.p,{children:"它适用于 GoodWe ET、EH、BT、BH、ES、EM、DT、MS、D-NS、XS 和 BP 系列的逆变器。不同的逆变器系列/型号会暴露不同的传感器集合，较新的型号通常支持更广泛。"}),`
`,(0,n.jsxs)(t.P,{type:"note",title:"Note",children:[(0,n.jsx)(s.p,{children:`
即使您的型号在上方列出，如果您仍无法与逆变器通信，请确保在通信加密狗上启用了 Modbus TCP 选项。您也可能使用的是旧版本的 ARM 固件。您应该请求制造商支持升级您的 ARM 固件（而不仅仅是逆变器固件），以便能够通过 UDP 与逆变器通信。`}),(0,n.jsx)(s.p,{children:"它也可能适用于其他逆变器系列，只要它们监听 UDP 端口 8899 并响应其中一种受支持的通信协议。一般来说，如果您可以通过官方移动应用程序（PvMaster、SolarGo）与逆变器通信，那么该集成很有可能也能正常工作。"})]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 GoodWe Inverter device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=goodwe",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=goodwe",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"GoodWe Inverter"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"能源仪表盘",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,n.jsxs)(s.p,{children:[`该插件提供了多个适用于能源仪表盘的数值。
支持最好的是 ET/EH 系列的逆变器，其中传感器 `,(0,n.jsx)(s.code,{children:"Meter Total Energy (export)"}),"、",(0,n.jsx)(s.code,{children:"Meter Total Energy (import)"}),"、",(0,n.jsx)(s.code,{children:"Total PV Generation"}),"、",(0,n.jsx)(s.code,{children:"Total Battery Charge"})," 和 ",(0,n.jsx)(s.code,{children:"Total Battery Discharge"})," 最适合用于仪表盘的测量和统计。"]}),`
`,(0,n.jsxs)(s.p,{children:["对于其他逆变器系列，如果逆变器无法直接提供此类传感器，则可以通过现有传感器进行计算。可以使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"Template Sensor"})," 来分离购电和售电功率值，并使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/integration/index.html",children:"Riemann Sum"})," 将这些瞬时功率（W）值转换为累计能量值（Wh），然后即可在能源仪表盘中使用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"逆变器轮询间隔",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逆变器轮询间隔",children:"#"}),"逆变器轮询间隔"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将每 10 秒轮询一次逆变器以获取新数值。如果您希望以更低（或更高）的频率接收最新的逆变器数据，可以在集成的系统选项中禁用自动刷新（Enable polling for updates），并使用您期望的轮询频率创建自己的自动化（automation）。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Goodwe inverter data polling"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      hours"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "*"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "*"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      seconds"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/30"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.ppv"})]})]})})}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
在少数情况下观察到，频繁的轮询会与 Goodwe SEMS 云门户的更新发生冲突，导致不再收到任何更新。将轮询频率降低到 30 秒或 1 分钟似乎可以解决此类问题。`})}),`
`,(0,n.jsx)(s.p,{children:"有关如何定义自定义轮询间隔的更详细步骤，请按照以下流程操作。"}),`
`,(0,n.jsxs)(s.h3,{id:"定义自定义轮询间隔",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,n.jsx)(s.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,n.jsx)(s.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,n.jsxs)(s.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(s.strong,{children:"系统选项"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["关闭",(0,n.jsx)(s.strong,{children:"启用变更轮询"}),"，然后选择",(0,n.jsx)(s.strong,{children:"更新"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"添加动作"}),"，选择",(0,n.jsx)(s.strong,{children:"按类型"}),"，选择",(0,n.jsx)(s.strong,{children:"执行动作"}),"，然后选择",(0,n.jsx)(s.strong,{children:"执行动作"}),"旁边的 ",(0,n.jsx)(s.strong,{children:"+"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"动作"}),"下，搜索并选择",(0,n.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,n.jsx)(s.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoodwe.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"能源仪表盘",text:"能源仪表盘",depth:2},{id:"逆变器轮询间隔",text:"逆变器轮询间隔",depth:2},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:3}],title:"GoodWe Inverter",headingTitle:"GoodWe Inverter",frontmatter:{title:"GoodWe Inverter",ha_release:2022.2,ha_domain:"goodwe",related:[{docs:"/integrations/modbus/"},{title:"Modbus"}],ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@mletenay","@starkillerOG"],ha_platforms:["button","diagnostics","number","select","sensor"],description:"将您的 GoodWe 逆变器连接到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将您的 GoodWe 逆变器连接到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);