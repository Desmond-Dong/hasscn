"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["sp"],{lMP(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function h(e){let s={a:"a",br:"br",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"ecobee",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ecobee",children:"#"}),"ecobee"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"ecobee"})," 集成 集成允许您控制并查看来自 ",(0,n.jsx)(s.a,{href:"https://ecobee.com",rel:"noopener noreferrer",target:"_blank",children:"ecobee"})," 温控器的传感器数据。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
  `,(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/ecobee-sensor-badges.png"}),`
  `,(0,n.jsx)(s.br,{}),`
  `,(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/ecobee-thermostat-card.png"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["您在 ",(0,n.jsx)(s.a,{href:"https://ecobee.com",rel:"noopener noreferrer",target:"_blank",children:"ecobee.com"})," 的用户名和密码，或现有的开发者 API 密钥。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"在设置集成之前，先将设备注册到您的 ecobee 账户，有助于您确认 Home Assistant 能够检测到它们，但您也可以在之后注册。"}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
自 2026.3 版本起，使用此集成不再需要获取`,(0,n.jsx)(s.a,{href:"https://www.ecobee.com/developers/",rel:"noopener noreferrer",target:"_blank",children:"开发者 API 密钥"}),"。现有的 API 密钥将继续有效。如果您在 ecobee 门户中撤销了现有密钥，集成将失败，您需要在 Home Assistant 中移除该服务并重新设置。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 ecobee hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ecobee",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ecobee",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"ecobee"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"API key"})}),"：将此字段留空即可使用用户名和密码登录。如果您已有开发者 API 密钥，也可以改为输入密钥，并将用户名和密码字段留空。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：您用于登录 ",(0,n.jsx)(s.a,{href:"https://ecobee.com",rel:"noopener noreferrer",target:"_blank",children:"ecobee.com"})," 的电子邮件地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：您的 ecobee 账户密码。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"多因素认证mfa",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多因素认证mfa",children:"#"}),"多因素认证（MFA）"]}),`
`,(0,n.jsx)(s.p,{children:"当您使用 ecobee 用户名和密码登录时，如果您的账户启用了多因素认证，Home Assistant 会要求输入 MFA 验证码。该集成支持以下方式："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"身份验证器应用：输入您的身份验证器应用中当前的六位基于时间的一次性密码（TOTP）。"}),`
`,(0,n.jsx)(s.li,{children:"短信：输入 ecobee 发送到您账户中注册用于 MFA 的电话号码的验证码。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.strong,{children:"MFA code"})," 中输入验证码并选择 ",(0,n.jsx)(s.strong,{children:"Submit"}),"。如果 ecobee 不接受该验证码，请使用身份验证器应用或短信中的最新验证码重试。"]}),`
`,(0,n.jsx)(s.p,{children:"登录后，Home Assistant 会存储一个刷新令牌。常规的令牌刷新不需要您再次输入 MFA 验证码。"}),`
`,(0,n.jsx)(s.p,{children:"如果 ecobee 要求您重新登录，Home Assistant 会要求您重新进行身份验证。请输入您当前的 ecobee 密码，并在提示时输入新的 MFA 验证码。例如，在更改 ecobee 密码后，您可能需要重新进行身份验证。"}),`
`,(0,n.jsx)(s.p,{children:"不支持推送通知和电子邮件验证码。"}),`
`,(0,n.jsxs)(s.h2,{id:"通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知",children:"#"}),"通知"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"ecobee"})," 通知平台允许您向 ecobee 温控器发送通知。对于找到的每个温控器，都会添加一个 ",(0,n.jsx)(s.code,{children:"notify"})," 实体。"]}),`
`,(0,n.jsx)(s.p,{children:"动作示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Hello, this is your thermostat."'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.ecobee"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["要使用通知功能，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化入门页面"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"温控器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温控器",children:"#"}),"温控器"]}),`
`,(0,n.jsxs)(s.h3,{id:"概念",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概念",children:"#"}),"概念"]}),`
`,(0,n.jsx)(s.p,{children:"ecobee 温控器支持以下关键概念。"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.em,{children:"目标温度"})," 是设备试图达到的温度。目标温度要么由当前激活的气候模式决定，要么可能被保持（hold）所覆盖。当温控器不处于自动模式时，只有一个目标温度。当温控器处于自动 HVAC 模式时，则有一对目标温度：较低的目标温度决定了期望的最低温度，而较高的目标温度决定了期望的最高温度（温控器将在制热和制冷之间切换，以将温度保持在这些范围内）。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.em,{children:"气候模式"})," 是温控器试图达到的一组预定义或用户定义的预设。ecobee 温控器提供三种预定义气候模式：Home（在家）、Away（离家）和 Sleep（睡眠）。Ecobee 将这些称为_舒适设置_。用户可以定义其他气候模式。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.em,{children:"预设"})," 是对当前激活气候模式中定义的目标温度的覆盖。预设模式下的目标温度可以显式设置（温度预设），可以从参考气候模式（如 home、away 或 sleep）派生，也可以从温控器定义的度假计划派生。所有保持都是临时的。温度保持和气候模式保持会在温控器切换到其程序中定义的下一个气候模式时过期。度假保持从定义的度假期开始时启动，并在度假期结束时过期。"]}),`
`,(0,n.jsx)(s.p,{children:"在_离家预设_下，目标温度会被为离家气候模式定义的目标温度永久覆盖。离家预设是模拟度假模式的一种简单方式。"}),`
`,(0,n.jsxs)(s.p,{children:["设备的 ",(0,n.jsx)(s.em,{children:"HVAC 模式"})," 是 ecobee 温控器提供的当前激活的运行模式：制热、制冷、自动和关闭。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.em,{children:"目标湿度"})," 是当连接加湿器并处于手动控制或“开启”模式时，温控器的湿度设定点。"]}),`
`,(0,n.jsx)(s.p,{children:"在配置了辅助制热的温控器上，会出现一个 aux_heat_only 开关。当此开关打开时，ecobee 温控器的 HVAC 模式将更改为“Aux”。不过，Home Assistant 会显示温控器处于“制热”模式。关闭 aux_heat_only 开关会将温控器恢复到上一个激活的 HVAC 模式（制热、自动等）。"}),`
`,(0,n.jsxs)(s.h3,{id:"属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`
`,(0,n.jsx)(s.p,{children:"ecobee 气候实体具有一些额外的属性来表示温控器的状态。"}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"名称"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"fan"})}),(0,n.jsxs)(s.td,{children:["风扇当前是开启还是关闭：",(0,n.jsx)(s.code,{children:"on"})," / ",(0,n.jsx)(s.code,{children:"off"}),"。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"climate_mode"})}),(0,n.jsx)(s.td,{children:"当前激活的气候模式，或者在没有覆盖激活时将会激活的气候模式。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"equipment_running"})}),(0,n.jsx)(s.td,{children:"当前正在运行的设备的逗号分隔列表。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"fan_min_on_time"})}),(0,n.jsx)(s.td,{children:"风扇每小时运行的最短时间（以分钟为单位）。这由最短风扇运行时间设置决定，可以在 ecobee 应用或温控器本身上更改。"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"新风机",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新风机",children:"#"}),"新风机"]}),`
`,(0,n.jsxs)(s.h3,{id:"概念-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概念-1",children:"#"}),"概念"]}),`
`,(0,n.jsx)(s.p,{children:"ecobee 温控器支持添加附件。如果您有空气交换机（新风机、HRV 或 ERV），可以通过“在家最短时间”和“离家最短时间”数字来控制它。"}),`
`,(0,n.jsxs)(s.h3,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"ventilator 20 min"})," 开关的行为类似于物理 ecobee 设备上的开关。打开时，新风机将运行 20 分钟。关闭时，它会停止新风机。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsxs)(s.em,{children:["注意：此开关不会与 ",(0,n.jsx)(s.code,{children:"ventilator min time"})," 交互"]})}),`
`,(0,n.jsxs)(s.h3,{id:"数字",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"名称"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"ventilator_min_on_time_home"})}),(0,n.jsx)(s.td,{children:"您在家时，新风机每小时运行的最短时间（以分钟为单位）。这由最短新风运行时间设置决定，可以在 ecobee 应用或温控器本身上更改。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"ventilator_min_on_time_away"})}),(0,n.jsx)(s.td,{children:"您离家时，新风机每小时运行的最短时间（以分钟为单位）。这由最短新风运行时间设置决定，可以在 ecobee 应用或温控器本身上更改。"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"辅助制热",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#辅助制热",children:"#"}),"辅助制热"]}),`
`,(0,n.jsxs)(s.h3,{id:"概念-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概念-2",children:"#"}),"概念"]}),`
`,(0,n.jsx)(s.p,{children:"当 HVAC 系统配备热泵时，通常会包含某种形式的辅助制热。这也可能被称为“紧急制热”。您可以控制温控器是否仅请求辅助制热，并调整热泵压缩机不再使用的室外温度，例如，以应对混合系统中的公用事业费用或太阳能发电。混合系统指的是辅助制热不使用电力（如天然气或丙烷）的系统。这更适用于空气源热泵，而非地源热泵。"}),`
`,(0,n.jsxs)(s.h3,{id:"开关-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关-1",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.p,{children:["提供 ",(0,n.jsx)(s.code,{children:"Auxiliary heat only"})," 开关用于禁用压缩机（热泵）的使用，仅使用辅助加热器。请谨慎使用此设置，因为使用效率较低的热源可能会产生额外的公用事业费用。"]}),`
`,(0,n.jsxs)(s.h3,{id:"数字-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字-1",children:"#"}),"数字"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"Compressor minimum temperature"})," 数字表示压缩机（热泵）不会运行的室外温度。它以您在 Home Assistant 中选择的温度单位表示；不过，ecobee 仅允许以 5 华氏度的增量进行配置。这也会显示在温控器用户界面中。当室外温度低于此值时，将仅使用辅助制热。请谨慎使用此设置，因为使用效率较低的热源可能会产生额外的公用事业费用。"]}),`
`,(0,n.jsxs)(s.p,{children:["在调整此值之前，请查阅您的热泵用户手册；不要将其调整到低于热泵额定最低运行温度。",(0,n.jsx)(s.strong,{children:"不遵守额定最低运行温度可能会损坏系统"})]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["除了这些动作之外，ecobee 温控器还支持标准的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/climate/index.html",children:"气候（Climate）"}),"动作。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fecobee.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"多因素认证mfa",text:"多因素认证（MFA）",depth:2},{id:"通知",text:"通知",depth:2},{id:"温控器",text:"温控器",depth:2},{id:"概念",text:"概念",depth:3},{id:"属性",text:"属性",depth:3},{id:"新风机",text:"新风机",depth:2},{id:"概念-1",text:"概念",depth:3},{id:"开关",text:"开关",depth:3},{id:"数字",text:"数字",depth:3},{id:"辅助制热",text:"辅助制热",depth:2},{id:"概念-2",text:"概念",depth:3},{id:"开关-1",text:"开关",depth:3},{id:"数字-1",text:"数字",depth:3},{id:"动作列表",text:"动作列表",depth:2}],title:"ecobee",headingTitle:"ecobee",frontmatter:{title:"ecobee",ha_release:.9,ha_domain:"ecobee",ha_integration_type:"hub",ha_category:["Thermostats & heating"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_platforms:["binary_sensor","climate","diagnostics","humidifier","notify","number","sensor","switch","weather"],description:"关于如何在 Home Assistant 中集成 ecobee 温控器和传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 ecobee 温控器和传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);