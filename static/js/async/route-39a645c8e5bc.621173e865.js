"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["y3n"],{YH(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function o(e){let s={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Azure Event Hub"})," 集成 允许您接入 Home Assistant 事件总线，并将事件发送到 ",(0,n.jsx)(s.a,{href:"https://azure.microsoft.com/products/event-hubs/",rel:"noopener noreferrer",target:"_blank",children:"Azure Event Hub"})," 或 ",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/iot-hub/iot-hub-devguide-messages-read-builtin",rel:"noopener noreferrer",target:"_blank",children:"Azure IoT Hub"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"首次设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#首次设置",children:"#"}),"首次设置"]}),`
`,(0,n.jsxs)(s.p,{children:["这里假设您已经拥有 Azure 账户。如果没有，请",(0,n.jsx)(s.a,{href:"https://azure.microsoft.com/free/",rel:"noopener noreferrer",target:"_blank",children:"在此处"}),"创建一个免费账户。"]}),`
`,(0,n.jsxs)(s.p,{children:["您需要创建一个 Event Hub 命名空间，并在该命名空间中创建一个 Event Hub，可以按照",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/event-hubs/event-hubs-create",rel:"noopener noreferrer",target:"_blank",children:"此指南"}),"操作。或者，您也可以直接部署包含命名空间和 Event Hub 的 ARM 模板，",(0,n.jsx)(s.a,{href:"https://github.com/Azure/azure-quickstart-templates/tree/master/quickstarts/microsoft.eventhub/event-hubs-create-event-hub-and-consumer-group",rel:"noopener noreferrer",target:"_blank",children:"从这里"}),"获取。"]}),`
`,(0,n.jsxs)(s.p,{children:["然后，您必须为 Event Hub 创建一个具有 'Send'（发送）权限的共享访问策略（Shared Access Policy），或者使用命名空间中的 RootManageAccessKey（该密钥具有额外的权限，包括管理事件中心和侦听，这些权限在此用途中并不需要）。有关事件中心安全性的更多详细信息，请",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/event-hubs/authenticate-shared-access-signature",rel:"noopener noreferrer",target:"_blank",children:"前往此处"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"一旦您获得了命名空间、实例、共享访问策略的名称以及该策略的密钥，就可以设置集成本身了。"}),`
`,(0,n.jsx)(s.p,{children:"另一种方法是使用连接字符串和实例名称，其获取方式与共享访问策略相同，也可以为 IoT Hub 中的设备获取（与 Event Hub 兼容的连接字符串）。对于 IoT Hub，您需要将设备 ID 作为实例名称。"}),`
`,(0,n.jsxs)(s.p,{children:["最后需要考虑的是，您希望集成以多长的间隔批量向您的中心发送消息，这是通过 ",(0,n.jsx)(s.code,{children:"send_interval"})," 设置的，默认为 5 秒。由于此组件以异步方式运行，因此无法保证发送会准时进行，而且由于您的 Home Assistant 可能非常繁忙、有大量事件发生，它可能会丢弃一些超过 20 秒加上 ",(0,n.jsx)(s.code,{children:"send_interval"})," 的旧事件。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Azure Event Hub service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=azure_event_hub",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=azure_event_hub",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Azure Event Hub"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["您可以通过 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 设置",(0,n.jsx)(s.a,{href:"#filter-configuration",children:"过滤器"}),"。"]}),`
`,(0,n.jsx)(l.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
不过滤域名或实体将会把每个事件都发送到 Azure Event Hub，从而占用大量空间和带宽。`})}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
Event Hub 的保留时间最多为 7 天，如果您不捕获或使用这些事件，它们将自动从 Event Hub 中删除，默认保留时间为 1 天。`})}),`
`,(0,n.jsxs)(s.h3,{id:"过滤器配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#过滤器配置",children:"#"}),"过滤器配置"]}),`
`,(0,n.jsxs)(s.p,{children:["默认情况下，不会排除任何实体。要限制哪些实体被暴露给 ",(0,n.jsx)(s.code,{children:"Azure Event Hub"}),"，您可以使用 ",(0,n.jsx)(s.code,{children:"filter"})," 参数。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example filter to include specified domains and exclude specified entities"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"azure_event_hub"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  filter"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_domains"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"alarm_control_panel"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entity_globs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.*_occupancy"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entities"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen_light"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"过滤器按以下方式应用："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`无过滤器
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"包含所有实体"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`仅包含
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,n.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`仅排除
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"实体列在 exclude 中：排除"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,n.jsx)(s.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`domain 和/或 glob 包含（可能也有排除）
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体列在 entities exclude 中：排除"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,n.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`domain 和/或 glob 排除（无 domain 和/或 glob 包含）
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体列在 exclude 中：排除"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,n.jsx)(s.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,n.jsx)(s.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`无 domain 和/或 glob 包含或排除
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,n.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"实体 glob 中可以使用以下字符："}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"*"}),` - 星号代表零个、一个或多个字符
`,(0,n.jsx)(s.code,{children:"?"})," - 问号代表零个或一个字符"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"filter"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 为 Event Hub 过滤域名和实体。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 包含所有域名的所有实体"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_domains"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的域名列表（例如，`light`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_domains"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要排除的域名列表（例如，`light`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entity_globs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 包含所有匹配所列模式的实体（例如，`sensor.weather_*`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entity_globs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 排除所有匹配所列模式的实体（例如，`sensor.weather_*`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entities"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的实体列表（例如，`light.attic`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entities"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的实体列表（例如，`light.attic`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"在-azure-中使用数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-azure-中使用数据",children:"#"}),"在 Azure 中使用数据"]}),`
`,(0,n.jsxs)(s.p,{children:["有几种方法可以将进入 Event Hub 的数据流式传输到 Azure 中的存储，最简单的方法是使用内置的 Capture（捕获）功能，它允许您将数据捕获到 Azure Blob Storage 或 Azure Data Lake 存储，",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/event-hubs/event-hubs-capture-overview",rel:"noopener noreferrer",target:"_blank",children:"详情请见此处"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["通过 ",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/stream-analytics/stream-analytics-define-inputs#stream-data-from-event-hubs",rel:"noopener noreferrer",target:"_blank",children:"Azure Stream Analytics 作业"}),"，还可以使用 Azure 中（以及外部）的其他存储，例如 ",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/stream-analytics/stream-analytics-documentdb-output",rel:"noopener noreferrer",target:"_blank",children:"Cosmos DB"}),"、",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/stream-analytics/stream-analytics-sql-output-perf",rel:"noopener noreferrer",target:"_blank",children:"Azure SQL DB"}),"、",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/stream-analytics/stream-analytics-define-outputs",rel:"noopener noreferrer",target:"_blank",children:"Azure Table Storage"}),"、自定义写入 ",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/stream-analytics/stream-analytics-custom-path-patterns-blob-storage-output",rel:"noopener noreferrer",target:"_blank",children:"Azure Blob Storage"})," 以及 ",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/stream-analytics/stream-analytics-quick-create-portal#configure-job-output",rel:"noopener noreferrer",target:"_blank",children:"Topic 和队列"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在分析方面，Event Hub 可以直接输入到 ",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/databricks/structured-streaming/streaming-event-hubs",rel:"noopener noreferrer",target:"_blank",children:"Azure Databricks Spark"}),"、",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/time-series-insights/how-to-ingest-data-event-hub",rel:"noopener noreferrer",target:"_blank",children:"Azure Time Series Insights"})," 和 ",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/stream-analytics/stream-analytics-real-time-fraud-detection",rel:"noopener noreferrer",target:"_blank",children:"Microsoft Power BI"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 Azure 中使用数据的最后一种方法是将 Azure Function 连接到 Event Hub，使用 ",(0,n.jsx)(s.a,{href:"https://learn.microsoft.com/azure/azure-functions/functions-bindings-event-hubs",rel:"noopener noreferrer",target:"_blank",children:"Event Hub 触发器绑定"}),"。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fazure_event_hub.md"]={toc:[{id:"首次设置",text:"首次设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"过滤器配置",text:"过滤器配置",depth:3},{id:"在-azure-中使用数据",text:"在 Azure 中使用数据",depth:2}],title:"Azure Event Hub",headingTitle:"",frontmatter:{title:"Azure Event Hub",ha_release:.94,ha_domain:"azure_event_hub",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@eavanvalkenburg"],description:"Azure Event Hub 集成的设置 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Azure Event Hub 集成的设置 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);