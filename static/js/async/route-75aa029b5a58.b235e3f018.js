"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["up4"],{ho(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),t=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"gatus",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gatus",children:"#"}),"Gatus"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Gatus"})," 集成 将 Home Assistant 与您的 ",(0,n.jsx)(e.a,{href:"https://gatus.io",rel:"noopener noreferrer",target:"_blank",children:"Gatus"})," 监控实例连接起来。Gatus 是一个面向开发者的健康仪表盘，可让您使用 HTTP、ICMP、TCP 和 DNS 查询来监控您的服务，并根据状态码、响应时间、证书过期时间和响应内容等条件评估结果。"]}),`
`,(0,n.jsxs)(e.h2,{id:"使用场景",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在 Home Assistant 仪表盘上显示自托管服务的实时状态。"}),`
`,(0,n.jsx)(e.li,{children:"当被监控的服务宕机或恢复时触发自动化或发送通知。"}),`
`,(0,n.jsx)(e.li,{children:"将端点状态与其他 Home Assistant 实体结合，以协调对故障的响应，例如切换到备用服务或通知特定人员。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"该集成会在 Gatus 服务下为您的 Gatus 实例中配置的每个端点创建一个设备。当在 Gatus 中添加或删除端点时，该集成会在定期轮询更新期间动态创建或删除相应的设备和实体。"}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:["您需要 Gatus 实例的基础 URL，例如 ",(0,n.jsx)(e.code,{children:"http://gatus.local:8080"})," 或 ",(0,n.jsx)(e.code,{children:"https://status.example.com"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"如果您的 Gatus 实例需要身份验证，您还需要以下之一："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"用于 HTTP 基本身份验证（HTTP Basic Authentication）的用户名和密码。"}),`
`,(0,n.jsx)(e.li,{children:"API 密钥（API 令牌或 Bearer 令牌）。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Gatus service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=gatus",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=gatus",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Gatus"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"URL"})}),"：您的 Gatus 状态页实例的完整基础 URL，包括协议和端口。例如：",(0,n.jsx)(e.code,{children:"http://gatus.local:8080"})," 或 ",(0,n.jsx)(e.code,{children:"https://status.example.com"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Username"})}),"：用于 HTTP 基本身份验证的可选用户名。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Password"})}),"：用于 HTTP 基本身份验证的可选密码。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"API key"})}),"：用于身份验证的可选 API 密钥（API 令牌或 Bearer 令牌）。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"支持的版本",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的版本",children:"#"}),"支持的版本"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成支持 ",(0,n.jsx)(e.strong,{children:"Gatus 5.x.x 或更高版本"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Gatus"})," 集成 提供以下实体。"]}),`
`,(0,n.jsxs)(e.h3,{id:"二进制传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsx)(e.p,{children:"对于在 Gatus 中配置的每个端点，该集成会创建以下二进制传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"连接性"}),"：当该端点最近一次检查成功时报告 ",(0,n.jsx)(e.code,{children:"on"}),"（已连接），失败时报告 ",(0,n.jsx)(e.code,{children:"off"}),"（已断开）。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"对于在 Gatus 中配置的每个端点，该集成会创建以下传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"响应时间"}),"：报告最近一次健康检查的延迟（毫秒，ms）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"状态码"}),"：报告最近一次健康检查的数字状态码。对于 HTTP 端点，这是 HTTP 状态码。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"最近事件"}),"：报告最近的事件类型（",(0,n.jsx)(e.code,{children:"start"}),"、",(0,n.jsx)(e.code,{children:"healthy"}),"、",(0,n.jsx)(e.code,{children:"unhealthy"})," 或 ",(0,n.jsx)(e.code,{children:"resolved"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"证书过期时间"}),"：报告 SSL/TLS 证书过期的时间戳。仅为启用了证书监控的端点创建。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DNS 响应码"}),"：报告 DNS 查询响应码（例如 ",(0,n.jsx)(e.code,{children:"no_error"}),"、",(0,n.jsx)(e.code,{children:"format_error"}),"、",(0,n.jsx)(e.code,{children:"server_failure"}),"、",(0,n.jsx)(e.code,{children:"non_existent_domain"}),"、",(0,n.jsx)(e.code,{children:"not_implemented"}),"、",(0,n.jsx)(e.code,{children:"refused"}),"）。仅为启用了 DNS 监控的端点创建。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"gatus-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gatus-自动化示例",children:"#"}),"Gatus 自动化示例"]}),`
`,(0,n.jsx)(e.p,{children:"以下是一些帮助您入门的示例。"}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"服务宕机时发送通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务宕机时发送通知",children:"#"}),"服务宕机时发送通知"]}),`
`,(0,n.jsx)(e.p,{children:"当您监控的某个端点健康检查失败时，立即收到通知。"}),`
`,(0,n.jsx)(e.p,{children:"要在 UI 中创建此自动化："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})})," 并创建一个新的自动化。"]}),`
`,(0,n.jsxs)(e.li,{children:["添加一个",(0,n.jsx)(e.strong,{children:"状态改变"}),"触发器。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"实体"}),"中，选择您要监控的端点对应的 Gatus 二进制传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"到"}),"中，输入 ",(0,n.jsx)(e.code,{children:"off"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["添加",(0,n.jsx)(e.strong,{children:"发送通知消息"}),"动作。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"目标"}),"中，选择您设备的通知实体，例如 ",(0,n.jsx)(e.strong,{children:"My Phone"}),"（",(0,n.jsx)(e.code,{children:"notify.my_phone"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"消息"}),"中，输入 ",(0,n.jsx)(e.code,{children:"Service {{ trigger.to_state.name }} is down!"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when a Gatus endpoint goes down"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.my_gatus_endpoint"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "off"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_phone"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Service {{ trigger.to_state.name }} is down!"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"服务恢复时发送通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务恢复时发送通知",children:"#"}),"服务恢复时发送通知"]}),`
`,(0,n.jsx)(e.p,{children:"当之前失败的端点恢复在线时收到通知。"}),`
`,(0,n.jsx)(e.p,{children:"要在 UI 中创建此自动化："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})})," 并创建一个新的自动化。"]}),`
`,(0,n.jsxs)(e.li,{children:["添加一个",(0,n.jsx)(e.strong,{children:"状态改变"}),"触发器。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"实体"}),"中，选择您要监控的端点对应的 Gatus 二进制传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"从"}),"中，输入 ",(0,n.jsx)(e.code,{children:"off"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"到"}),"中，输入 ",(0,n.jsx)(e.code,{children:"on"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["添加",(0,n.jsx)(e.strong,{children:"发送通知消息"}),"动作。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"目标"}),"中，选择您设备的通知实体，例如 ",(0,n.jsx)(e.strong,{children:"My Phone"}),"（",(0,n.jsx)(e.code,{children:"notify.my_phone"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"消息"}),"中，输入 ",(0,n.jsx)(e.code,{children:"Service {{ trigger.to_state.name }} is back online."}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when a Gatus endpoint recovers"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.my_gatus_endpoint"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "off"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_phone"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Service {{ trigger.to_state.name }} is back online."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"该集成每 30 秒轮询一次您的 Gatus 实例。"}),`
`,(0,n.jsxs)(e.h3,{id:"定义自定义轮询间隔",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,n.jsx)(e.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,n.jsx)(e.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(e.strong,{children:"系统选项"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["关闭",(0,n.jsx)(e.strong,{children:"启用变更轮询"}),"，然后选择",(0,n.jsx)(e.strong,{children:"更新"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"添加动作"}),"，选择",(0,n.jsx)(e.strong,{children:"按类型"}),"，选择",(0,n.jsx)(e.strong,{children:"执行动作"}),"，然后选择",(0,n.jsx)(e.strong,{children:"执行动作"}),"旁边的 ",(0,n.jsx)(e.strong,{children:"+"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"动作"}),"下，搜索并选择",(0,n.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,n.jsx)(e.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,n.jsxs)(e.h2,{id:"重新配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,n.jsx)(e.p,{children:"如果您需要更新 Gatus 实例的连接详情（URL 或凭据），可以重新配置该集成："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Gatus"})," 集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择三点菜单 [mdi:dots-vertical]，然后选择",(0,n.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"更新您的 Gatus 实例的 URL 或凭据。"}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"重新身份验证",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新身份验证",children:"#"}),"重新身份验证"]}),`
`,(0,n.jsx)(e.p,{children:"如果您的 Gatus 实例的凭据失效，Home Assistant 会提示您重新进行身份验证："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在通知或 Gatus 集成卡片上选择",(0,n.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"输入更新后的用户名/密码或 API 密钥。"}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"该集成显示最近一次健康检查的结果。Gatus 存储的历史结果无法作为实体使用。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.h3,{id:"无法设置集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置集成",children:"#"}),"无法设置集成"]}),`
`,(0,n.jsxs)(e.h4,{id:"症状无法连接",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法连接",children:"#"}),'症状："无法连接"']}),`
`,(0,n.jsx)(e.p,{children:"设置表单显示错误，提示无法连接到您的 Gatus 实例。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"确认您的 Gatus 实例正在运行，并且可以从您的 Home Assistant 主机访问。"}),`
`,(0,n.jsxs)(e.li,{children:["检查您输入的 URL 是否正确，并包含协议和端口，例如 ",(0,n.jsx)(e.code,{children:"http://gatus.local:8080"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"如果 Gatus 位于反向代理之后或使用 HTTPS，请确保证书有效且 URL 完全匹配。"}),`
`,(0,n.jsx)(e.li,{children:"检查您的防火墙规则，确认允许 Home Assistant 在配置的端口上访问 Gatus 主机。"}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"症状身份验证无效",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状身份验证无效",children:"#"}),'症状："身份验证无效"']}),`
`,(0,n.jsx)(e.p,{children:"设置表单显示错误，提示身份验证失败。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"如果使用 HTTP 基本身份验证，请验证用户名和密码是否正确。"}),`
`,(0,n.jsx)(e.li,{children:"如果使用 API 密钥，请验证密钥是否有效且未过期。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"实体不可用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体不可用",children:"#"}),"实体不可用"]}),`
`,(0,n.jsx)(e.p,{children:"如果实体在设置后变为不可用，说明 Home Assistant 在上次数据刷新期间无法访问您的 Gatus 实例。请检查您的网络连接，并确认 Gatus 实例仍在运行。一旦连接恢复，实体会自动恢复。"}),`
`,(0,n.jsxs)(e.h2,{id:"诊断",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断",children:"#"}),"诊断"]}),`
`,(0,n.jsxs)(e.p,{children:["Gatus 集成支持",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#download-diagnostics",children:"诊断数据收集"}),"，以帮助排查问题。如果您在使用该集成时遇到问题，可以下载诊断信息，在报告问题时一并附上。"]}),`
`,(0,n.jsx)(e.p,{children:"诊断数据包含该集成监控的所有 Gatus 端点的状态。它不包含身份验证凭据或敏感的连接参数。"}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgatus.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的版本",text:"支持的版本",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"gatus-自动化示例",text:"Gatus 自动化示例",depth:2},{id:"服务宕机时发送通知",text:"服务宕机时发送通知",depth:3},{id:"服务恢复时发送通知",text:"服务恢复时发送通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:3},{id:"重新配置",text:"重新配置",depth:2},{id:"重新身份验证",text:"重新身份验证",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置集成",text:"无法设置集成",depth:3},{id:"症状无法连接",text:'症状："无法连接"',depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状身份验证无效",text:'症状："身份验证无效"',depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"实体不可用",text:"实体不可用",depth:3},{id:"诊断",text:"诊断",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Gatus",headingTitle:"Gatus",frontmatter:{title:"Gatus",ha_release:2026.8,ha_domain:"gatus",ha_integration_type:"service",ha_category:["Monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@TN-1"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"将 Gatus 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Gatus 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);