"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fr"],{Rul(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"deconz",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deconz",children:"#"}),"deCONZ"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://www.dresden-elektronik.de/funk/software/deconz.html",rel:"noopener noreferrer",target:"_blank",children:"deCONZ"})," 由 ",(0,n.jsx)(s.a,{href:"https://www.dresden-elektronik.de",rel:"noopener noreferrer",target:"_blank",children:"dresden elektronik"})," 开发，是一款与 ConBee/RaspBee Zigbee 网关通信并公开连接到该网关的 Zigbee 设备的软件。"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#alarm-control-panel",children:"警报控制面板"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#binary-sensor",children:"二元传感器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#climate",children:"气候"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#cover",children:"遮盖设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#light",children:"灯光"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#lock",children:"锁"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#scene",children:"场景"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#siren",children:"警笛"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#switch",children:"开关"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"运行-deconz-的推荐方式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行-deconz-的推荐方式",children:"#"}),"运行 deCONZ 的推荐方式"]}),`
`,(0,n.jsxs)(s.p,{children:[`Home Assistant 应用商店中提供了适用于 Home Assistant 的官方 deCONZ 应用（以前称为 deCONZ 加载项）。
否则，请使用`,(0,n.jsx)(s.a,{href:"https://github.com/deconz-community/deconz-docker",rel:"noopener noreferrer",target:"_blank",children:"社区容器"}),"来满足您的 deCONZ 需求。"]}),`
`,(0,n.jsxs)(s.h3,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["请参阅 ",(0,n.jsx)(s.a,{href:"https://github.com/dresden-elektronik/deconz-rest-plugin/wiki/Supported-Devices",rel:"noopener noreferrer",target:"_blank",children:"deCONZ wiki"})," 获取支持的设备列表。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前置条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前置条件",children:"#"}),"前置条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果适配器未被 Home Assistant 自动发现，并且您手动添加集成，则需要 deCONZ 的主机名和端口。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果您正在运行适用于 Home Assistant 的 deCONZ 应用，可以在应用页面的 ",(0,n.jsxs)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_deconz",rel:"noopener noreferrer",target:"_blank",children:[(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"应用"})," > ",(0,n.jsx)(s.strong,{children:"deCONZ"})]})," 下，在 ",(0,n.jsx)(s.strong,{children:"主机名"})," 下查看主机名。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["例如：",(0,n.jsx)(s.code,{children:"core-deconz"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果建议的端口不起作用，请尝试端口 ",(0,n.jsx)(s.code,{children:"40850"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"运行独立实例的 deCONZ（非应用安装）需要在 deCONZ 网关和 Home Assistant 之间进行配对："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["要允许 Home Assistant 与 deCONZ 连接，请转到 Phoscon UI，选择 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"网关"})," > ",(0,n.jsx)(s.strong,{children:"高级"}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"认证应用"}),` 按钮。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在 deCONZ 集成的配置流程中也会显示相同的信息。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 deCONZ hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=deconz",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=deconz",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"deCONZ"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"调试集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试集成",children:"#"}),"调试集成"]}),`
`,(0,n.jsx)(s.p,{children:"如果 deCONZ 或集成出现问题，可以在日志中添加调试输出。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" info"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    pydeconz"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.deconz"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您遇到问题并想报告问题，请始终先确保您使用的是最新的 ",(0,n.jsx)(s.a,{href:"https://github.com/dresden-elektronik/deconz-rest-plugin/releases",rel:"noopener noreferrer",target:"_blank",children:"deCONZ 软件版本"}),"和",(0,n.jsx)(s.a,{href:"http://deconz.dresden-elektronik.de/deconz-firmware/?C=M;O=D",rel:"noopener noreferrer",target:"_blank",children:"硬件的最新固件"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"无状态更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无状态更新",children:"#"}),"无状态更新"]}),`
`,(0,n.jsx)(s.p,{children:"如果 实体 的状态仅在 集成 加载时（重启、重新加载、设置期间）才反映到 Home Assistant 中，那么您 deCONZ 实例运行所在的 WebSocket 配置可能有问题。deCONZ 集成使用 deCONZ REST API 提供的 WebSocket 端口。如果您运行的是 deCONZ Docker 容器，请确保它正确配置了 WebSocket 端口，以便 deCONZ 可以报告容器化环境外部暴露的端口。另外，请务必检查可能阻止某些端口通信的防火墙规则。"}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"遥控器设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器设备",children:"#"}),"遥控器设备"]}),`
`,(0,n.jsxs)(s.p,{children:["遥控器（ZHASwitch 类别）不会作为常规实体公开，而是作为名为 ",(0,n.jsx)(s.code,{children:"deconz_event"})," 的事件公开，其负载包含 ",(0,n.jsx)(s.code,{children:"id"})," 和 ",(0,n.jsx)(s.code,{children:"event"}),"。Id 将是 deCONZ 中的设备名称，Event 将是开关的瞬时状态。"]}),`
`,(0,n.jsxs)(s.p,{children:["根据设备不同，负载中也可能包含一些设备特定的属性。对于 Aqara Magic Cube，将公开一个额外的 ",(0,n.jsx)(s.code,{children:"gesture"})," 属性。对于 tint 遥控器，负载中将包含 ",(0,n.jsx)(s.code,{children:"angle"})," 和 ",(0,n.jsx)(s.code,{children:"xy"})," 属性。手势用于某些 Aqara Magic Cube 特定事件，例如：翻转 90 度、翻转 180 度、顺时针和逆时针旋转。但是，将创建一个传感器实体来显示开关的电池电量（由 deCONZ 报告），名称为 sensor.device_name_battery_level。"]}),`
`,(0,n.jsx)(s.p,{children:"对于开关，事件代码通常是 4 个数字，其中第一位和最后一位数字是这里关注的重点。"}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"开关代码"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"1XXX"}),(0,n.jsx)(s.td,{children:"按钮 #1 至 #8"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"XXX1"}),(0,n.jsx)(s.td,{children:"按钮按住"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"XXX2"}),(0,n.jsx)(s.td,{children:"按钮短按释放"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"XXX3"}),(0,n.jsx)(s.td,{children:"按钮长按释放"})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"例如，在 Philips Hue Dimmer 上，2001 表示按住调高亮度按钮。"}),`
`,(0,n.jsxs)(s.p,{children:["对于 IKEA Tradfri 遥控器，第一位数字表示按钮：1 表示中间，2 表示向上，3 表示向下，4 表示向左，5 表示向右（例如，",(0,n.jsx)(s.code,{children:'"event": 1002'})," 表示中间按钮短按释放）。"]}),`
`,(0,n.jsx)(s.p,{children:"Aqara Magic Cube 的特定手势为："}),`













































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"手势"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"0"}),(0,n.jsx)(s.td,{children:"唤醒"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"1"}),(0,n.jsx)(s.td,{children:"摇晃"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"2"}),(0,n.jsx)(s.td,{children:"自由落体"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"3"}),(0,n.jsx)(s.td,{children:"翻转 90"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"4"}),(0,n.jsx)(s.td,{children:"翻转 180"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"5"}),(0,n.jsx)(s.td,{children:"向任意一面移动"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"6"}),(0,n.jsx)(s.td,{children:"在任意一面双击"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"7"}),(0,n.jsx)(s.td,{children:"顺时针旋转"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"8"}),(0,n.jsx)(s.td,{children:"逆时针旋转"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"查找事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查找事件",children:"#"}),"查找事件"]}),`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open Settings > Tools > Events in your Home Assistant instance."})}),"。在 ",(0,n.jsx)(s.strong,{children:"侦听事件"})," 部分添加 ",(0,n.jsx)(s.code,{children:"deconz_event"})," 并按 ",(0,n.jsx)(s.strong,{children:"开始侦听"}),"。来自 deCONZ 的所有事件现在都会显示，在监控日志时按下遥控器按钮，应该很容易找到您要查找的事件。"]}),`
`,(0,n.jsxs)(s.h3,{id:"设备触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备触发器",children:"#"}),"设备触发器"]}),`
`,(0,n.jsx)(s.p,{children:"为了简化在自动化中使用遥控设备，deCONZ 集成将它们公开为设备触发器。这将公开按钮按下和旋转的所有可能变化。支持大多数流行品牌的 Zigbee 遥控器。"}),`
`,(0,n.jsxs)(s.h4,{id:"请求支持新的设备触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#请求支持新的设备触发器",children:"#"}),"请求支持新的设备触发器"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您有一个尚未受支持的 Zigbee 遥控器，可以通过在 Home Assistant Core GitHub 仓库创建议题来请求支持。这需要设备型号（可从调试日志中获取）以及动作和按钮事件的映射，例如，Hue 调光遥控器型号 ",(0,n.jsx)(s.code,{children:"RWL021"}),"，短按开启 1000。"]}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml",children:"#"}),"YAML"]}),`
`,(0,n.jsxs)(s.h4,{id:"使用无线调光器增加和减少输入数字",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用无线调光器增加和减少输入数字",children:"#"}),"使用无线调光器增加和减少输入数字"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"'Toggle lamp from dimmer'\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    initial_state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" deconz_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote_control_1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          event"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1002"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.toggle"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.lamp"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Increase brightness of lamp from dimmer"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    initial_state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" deconz_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote_control_1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          event"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2002"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.lamp"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          brightness"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set bri = state_attr('light.lamp', 'brightness') | int %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ [bri+30, 249] | min }}"})}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Decrease brightness of lamp from dimmer"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    initial_state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" deconz_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote_control_1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          event"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3002"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.lamp"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          brightness"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {% set bri = state_attr('light.lamp', 'brightness') | int %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ [bri-30, 0] | max }}"})}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Turn lamp on when turning cube clockwise'"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    initial_state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" deconz_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote_control_1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          gesture"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 7"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.lamp"})]})]})})}),`
`,(0,n.jsxs)(s.h4,{id:"通过-müller-licht-tint-遥控器更改颜色",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-müller-licht-tint-遥控器更改颜色",children:"#"}),"通过 Müller Licht tint 遥控器更改颜色"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "React to color wheel changes"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" deconz_event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tint_remote_1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          event"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 6002"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          xy_color"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'{{ trigger.event.data.xy.0 }}'"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'{{ trigger.event.data.xy.1 }}'"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.example_color_light_1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    mode"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" restart"})]})]})})}),`
`,(0,n.jsxs)(s.h4,{id:"彩色闪烁---使用-deconzconfigure-的-rgb-philips-hue-灯泡",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#彩色闪烁---使用-deconzconfigure-的-rgb-philips-hue-灯泡",children:"#"}),"彩色闪烁 - 使用 deconz.configure 的 RGB Philips Hue 灯泡"]}),`
`,(0,n.jsxs)(s.p,{children:["注意：需要 ",(0,n.jsx)(s.code,{children:"on: true"})," 才能在 Philips Hue 灯泡关闭时更改颜色。如果指定了 ",(0,n.jsx)(s.code,{children:"on: true"}),"，灯泡在闪烁完成后会保持开启。之前的颜色不会被保存或恢复。要对灯组进行彩色闪烁，请将 ",(0,n.jsx)(s.code,{children:"/state"})," 替换为 ",(0,n.jsx)(s.code,{children:"/action"}),"，并将灯组指定为实体。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Flash Hue Bulb with Doorbell Motion"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.doorbell_motion"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" deconz.configure"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.hue_lamp"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          field"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" /state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"            'on'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            hue"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 65535"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            sat"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 255"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            bri"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 255"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            alert"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "breathe"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"delay"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 00:00:15"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" deconz.configure"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.hue_lamp"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          field"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/state"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"            'on'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"平台",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台",children:"#"}),"平台"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"entity_id"})," 名称将是 ",(0,n.jsx)(s.code,{children:"platform.device_name"}),"，其中 ",(0,n.jsx)(s.code,{children:"device_name"})," 在 deCONZ 中定义。"]}),`
`,(0,n.jsxs)(s.h3,{id:"警报控制面板",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报控制面板",children:"#"}),"警报控制面板"]}),`
`,(0,n.jsxs)(s.p,{children:["物理键盘的实体。可以处于 4 种不同模式（",(0,n.jsx)(s.code,{children:"arm_away"}),"、",(0,n.jsx)(s.code,{children:"arm_home"}),"、",(0,n.jsx)(s.code,{children:"arm_night"})," 或 ",(0,n.jsx)(s.code,{children:"disarmed"}),"）。更改状态会从键盘发出声音通知。"]}),`
`,(0,n.jsxs)(s.p,{children:["该设备还会公开一种新的事件类型 ",(0,n.jsx)(s.code,{children:"deconz_alarm_event"}),`，它反映警报控制面板平台不支持的信号。
负载由一个事件组成（`,(0,n.jsx)(s.code,{children:"emergency"}),"、",(0,n.jsx)(s.code,{children:"fire"}),"、",(0,n.jsx)(s.code,{children:"invalid_code"})," 或 ",(0,n.jsx)(s.code,{children:"panic"}),"）。"]}),`
`,(0,n.jsxs)(s.h3,{id:"二元传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,n.jsx)(s.p,{children:"支持以下传感器类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"警报信号"}),`
`,(0,n.jsx)(s.li,{children:"火灾/烟雾检测"}),`
`,(0,n.jsx)(s.li,{children:"打开/关闭检测"}),`
`,(0,n.jsx)(s.li,{children:"存在检测"}),`
`,(0,n.jsx)(s.li,{children:"振动检测"}),`
`,(0,n.jsx)(s.li,{children:"漏水检测"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"气候",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,n.jsxs)(s.p,{children:["有关配置说明，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/deconz/index.html",children:"deCONZ 主集成"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"气候目前代表恒温器。"}),`
`,(0,n.jsx)(s.p,{children:"请注意，气候平台中的设备标识为传感器，因此有一个手动维护的列表来定义哪些“传感器”是气候设备。"}),`
`,(0,n.jsxs)(s.h3,{id:"遮盖设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遮盖设备",children:"#"}),"遮盖设备"]}),`
`,(0,n.jsx)(s.p,{children:"遮盖设备是诸如通风风阀或智能窗户遮盖设备之类的设备。"}),`
`,(0,n.jsxs)(s.h3,{id:"风扇",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,n.jsx)(s.p,{children:"来自 deCONZ 的风扇目前是照明和风扇装置的组合。"}),`
`,(0,n.jsxs)(s.h3,{id:"灯光",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,n.jsxs)(s.p,{children:["灯光平台保留灯光设备和 deCONZ 灯组。在 deCONZ 中创建的灯组将在 Home Assistant 中创建为名为 ",(0,n.jsx)(s.code,{children:"light.group_name_in_deconz"})," 的灯光，从而允许用户仅通过一次对 deCONZ 的 API 调用控制灯组。"]}),`
`,(0,n.jsxs)(s.h3,{id:"锁",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁",children:"#"}),"锁"]}),`
`,(0,n.jsx)(s.p,{children:"锁是诸如 Danalock Zigbee 锁之类的设备。"}),`
`,(0,n.jsxs)(s.h3,{id:"场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景",children:"#"}),"场景"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"entity_id"})," 名称将是 ",(0,n.jsx)(s.code,{children:"scene.group_scene_name"}),"，其中 ",(0,n.jsx)(s.code,{children:"group"})," 是场景所属的组，名称是场景的名称，组和名称均在 deCONZ 中定义。"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"支持以下传感器类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"空气质量传感器"}),`
`,(0,n.jsx)(s.li,{children:"电池传感器"}),`
`,(0,n.jsx)(s.li,{children:"消耗传感器"}),`
`,(0,n.jsx)(s.li,{children:"日光"}),`
`,(0,n.jsx)(s.li,{children:"湿度传感器"}),`
`,(0,n.jsx)(s.li,{children:"水分传感器"}),`
`,(0,n.jsx)(s.li,{children:"光照水平传感器"}),`
`,(0,n.jsx)(s.li,{children:"功率传感器"}),`
`,(0,n.jsx)(s.li,{children:"压力传感器"}),`
`,(0,n.jsx)(s.li,{children:"开关"}),`
`,(0,n.jsx)(s.li,{children:"温度传感器"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["开关不会作为普通实体公开，有关更多详细信息，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/deconz/index.html",children:"deCONZ 主集成"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"deconz-日光传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deconz-日光传感器",children:"#"}),"deCONZ 日光传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["deCONZ 日光传感器是自 2.05.12 版本起内置于 deCONZ 软件中的特殊传感器。它在 Home Assistant 中表示为名为 sensor.daylight 的传感器。该传感器的状态值是一个与日光阶段相对应的字符串（以下描述取自 ",(0,n.jsx)(s.a,{href:"https://github.com/mourner/suncalc",rel:"noopener noreferrer",target:"_blank",children:"SunCalc"}),"，deCONZ 实现基于该项目）："]}),`

































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"传感器状态"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"sunrise_start"}),(0,n.jsx)(s.td,{children:"日出开始（太阳上边缘出现在地平线上）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"sunrise_end"}),(0,n.jsx)(s.td,{children:"日出结束（太阳下边缘接触地平线）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"golden_hour_1"}),(0,n.jsx)(s.td,{children:"早晨黄金时段（柔和光线，摄影的最佳时间）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"solar_noon"}),(0,n.jsx)(s.td,{children:"太阳正午（太阳处于最高位置）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"golden_hour_2"}),(0,n.jsx)(s.td,{children:"傍晚黄金时段"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"sunset_start"}),(0,n.jsx)(s.td,{children:"日落开始（太阳下边缘接触地平线）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"sunset_end"}),(0,n.jsx)(s.td,{children:"日落（太阳消失在地平线以下，傍晚民用暮光开始）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"dusk"}),(0,n.jsx)(s.td,{children:"黄昏（傍晚航海暮光开始）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"nautical_dusk"}),(0,n.jsx)(s.td,{children:"航海黄昏（傍晚天文暮光开始）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"night_start"}),(0,n.jsx)(s.td,{children:"夜晚开始（足够黑暗以进行天文观测）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"nadir"}),(0,n.jsx)(s.td,{children:"天底（夜晚最暗的时刻，太阳处于最低位置）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"night_end"}),(0,n.jsx)(s.td,{children:"夜晚结束（早晨天文暮光开始）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"nautical_dawn"}),(0,n.jsx)(s.td,{children:"航海黎明（早晨航海暮光开始）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"dawn"}),(0,n.jsx)(s.td,{children:"黎明（早晨航海暮光结束，早晨民用暮光开始）"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:['该传感器还有一个名为 "daylight" 的属性，当传感器状态为 ',(0,n.jsx)(s.code,{children:"golden_hour_1"}),"、",(0,n.jsx)(s.code,{children:"solar_noon"})," 或 ",(0,n.jsx)(s.code,{children:"golden_hour_2"})," 时，该属性的值为 ",(0,n.jsx)(s.code,{children:"true"}),"，否则为 ",(0,n.jsx)(s.code,{children:"false"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"这些状态可以在自动化中用作触发器（例如，在某个日光阶段开始或结束时触发）或条件（例如，仅在处于某个日光阶段时触发）。"}),`
`,(0,n.jsxs)(s.p,{children:["deCONZ 日光传感器在 Home Assistant 中",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。可以通过在 Home Assistant UI 中转到您的 deCONZ 控制器设备来手动启用它。"]}),`
`,(0,n.jsxs)(s.h3,{id:"警笛",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警笛",children:"#"}),"警笛"]}),`
`,(0,n.jsx)(s.p,{children:"控制可听设备，并限制信号应持续发声的时间。"}),`
`,(0,n.jsxs)(s.h3,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsx)(s.p,{children:"开关是诸如电源插头之类的设备。"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"entity_id"})," 名称将是 ",(0,n.jsx)(s.code,{children:"switch.device_name"}),"，其中 ",(0,n.jsx)(s.code,{children:"device_name"})," 在 deCONZ 中定义。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdeconz.md"]={toc:[{id:"运行-deconz-的推荐方式",text:"运行 deCONZ 的推荐方式",depth:2},{id:"支持的设备",text:"支持的设备",depth:3},{id:"前置条件",text:"前置条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"调试集成",text:"调试集成",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无状态更新",text:"无状态更新",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"遥控器设备",text:"遥控器设备",depth:2},{id:"查找事件",text:"查找事件",depth:3},{id:"设备触发器",text:"设备触发器",depth:3},{id:"请求支持新的设备触发器",text:"请求支持新的设备触发器",depth:4},{id:"示例",text:"示例",depth:2},{id:"yaml",text:"YAML",depth:3},{id:"使用无线调光器增加和减少输入数字",text:"使用无线调光器增加和减少输入数字",depth:4},{id:"通过-müller-licht-tint-遥控器更改颜色",text:"通过 Müller Licht tint 遥控器更改颜色",depth:4},{id:"彩色闪烁---使用-deconzconfigure-的-rgb-philips-hue-灯泡",text:"彩色闪烁 - 使用 deconz.configure 的 RGB Philips Hue 灯泡",depth:4},{id:"平台",text:"平台",depth:2},{id:"警报控制面板",text:"警报控制面板",depth:3},{id:"二元传感器",text:"二元传感器",depth:3},{id:"气候",text:"气候",depth:3},{id:"遮盖设备",text:"遮盖设备",depth:3},{id:"风扇",text:"风扇",depth:3},{id:"灯光",text:"灯光",depth:3},{id:"锁",text:"锁",depth:3},{id:"场景",text:"场景",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"deconz-日光传感器",text:"deCONZ 日光传感器",depth:4},{id:"警笛",text:"警笛",depth:3},{id:"开关",text:"开关",depth:3}],title:"deCONZ",headingTitle:"deCONZ",frontmatter:{title:"deCONZ",ha_release:.61,ha_domain:"deconz",ha_integration_type:"hub",ha_category:["Wireless protocols"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@Kane610"],ha_platforms:["alarm_control_panel","binary_sensor","button","climate","cover","diagnostics","fan","light","lock","number","scene","select","sensor","siren","switch"],description:"有关如何在 Home Assistant 中使用 dresden elektronik 的 deCONZ 设置 ConBee/RaspBee 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中使用 dresden elektronik 的 deCONZ 设置 ConBee/RaspBee 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);