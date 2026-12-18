"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["up2"],{yx6(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(s){let e={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"https://ifttt.com",rel:"noopener noreferrer",target:"_blank",children:"IFTTT"}),' 是一项网络服务，允许用户创建简单的条件语句链，即所谓的"Applets"。通过 IFTTT 集成，你可以通过 ',(0,n.jsx)(e.strong,{children:'"Webhooks"'})," 服务（之前称为 ",(0,n.jsx)(e.strong,{children:'"Maker"'})," 频道）触发 applet。这需要 ",(0,n.jsx)(e.a,{href:"https://ifttt.com/plans",rel:"noopener noreferrer",target:"_blank",children:"Pro 计划"}),"或更高版本。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:["为了能够接收来自 IFTTT 的事件，你的 Home Assistant 实例需要可以从网络访问，并且你需要",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_urls",children:"配置"}),"外部 URL，或者在 IFTTT 集成中使用你的 Nabu Casa 账户的 webhook URL。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 IFTTT integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ifttt",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ifttt",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"IFTTT"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"接收来自-ifttt-的事件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接收来自-ifttt-的事件",children:"#"}),"接收来自 IFTTT 的事件"]}),`
`,(0,n.jsxs)(e.p,{children:["从 IFTTT 传入的事件将作为 Home Assistant 中的事件提供，并以 ",(0,n.jsx)(e.code,{children:"ifttt_webhook_received"})," 触发。在 IFTTT 配方 Body 部分中指定的数据将作为事件数据提供。你可以使用此事件来触发自动化。请使用 POST 作为方法。"]}),`
`,(0,n.jsx)(e.p,{children:"例如，将 IFTTT webhook 的 body 设置为："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"action"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "call_service"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "service"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "light.turn_on"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "entity_id"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "light.living_room"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"然后，你需要使用以下自动化来处理传入的信息："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The optional automation alias"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ifttt_webhook_received"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" call_service"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # the same action 'name' you used in the Body section of the IFTTT recipe"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{{ trigger.event.data.service }}'"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{{ trigger.event.data.entity_id }}'"})]}),`
`,(0,n.jsx)(e.span,{className:"line"})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"向-ifttt-发送事件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-ifttt-发送事件",children:"#"}),"向 IFTTT 发送事件"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"ifttt"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_API_KEY"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"key"})," 是你的 API 密钥，可以通过查看 ",(0,n.jsx)(e.a,{href:"https://ifttt.com/maker_webhooks/settings",rel:"noopener noreferrer",target:"_blank",children:"Webhooks applet"})," 的 ",(0,n.jsx)(e.strong,{children:"Settings"})," 获得。它是你在 ",(0,n.jsx)(e.strong,{children:"My Applets"})," > ",(0,n.jsx)(e.strong,{children:"Webhooks"})," > ",(0,n.jsx)(e.strong,{children:"Settings"})," 下找到的 URL 的最后一部分（例如，",(0,n.jsx)(e.a,{href:"https://maker.ifttt.com/use/MYAPIKEY%EF%BC%89%E3%80%82",rel:"noopener noreferrer",target:"_blank",children:"https://maker.ifttt.com/use/MYAPIKEY）。"}),`
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/ifttt/finding_key.png",alt:"Maker 频道的属性屏幕。"})]}),`
`,(0,n.jsxs)(e.p,{children:["将密钥添加到你的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件后，重启你的 Home Assistant 实例。这将加载 IFTTT 集成，并提供一个用于触发 IFTTT 中事件的动作。"]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(e.p,{children:`
重启服务器后，请务必留意控制台中以红色、白色或黄色显示的任何日志错误。`})}),`
`,(0,n.jsxs)(e.h3,{id:"多个-ifttt-密钥",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个-ifttt-密钥",children:"#"}),"多个 IFTTT 密钥"]}),`
`,(0,n.jsx)(e.p,{children:"如果你有多个 IFTTT 用户，可以使用以下方式指定多个 IFTTT 密钥："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"ifttt"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    YOUR_KEY_NAME1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_API_KEY1"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    YOUR_KEY_NAME2"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_API_KEY2"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"测试你的触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试你的触发器",children:"#"}),"测试你的触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["你可以使用 ",(0,n.jsx)(e.strong,{children:"Tools"})," 来测试你的 ",(0,n.jsx)(e.a,{href:"https://ifttt.com/maker_webhooks",rel:"noopener noreferrer",target:"_blank",children:"Webhooks"})," 触发器。为此，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。选择 ",(0,n.jsx)(e.code,{children:"IFTTT: Trigger"})," 作为动作，并填写以下值："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"event"})}),"：要发送的事件的名称。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"value1"})}),"：通过事件发送数据的通用字段。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"value2"})}),"：通过事件发送数据的通用字段。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"value3"})}),"：通过事件发送数据的通用字段。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["当你的屏幕看起来像这样时，选择 ",(0,n.jsx)(e.strong,{children:"Perform action"})," 按钮。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/ifttt/testing_service.png",alt:"测试动作。"})}),`
`,(0,n.jsxs)(e.p,{children:["默认情况下，触发器会发送给 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 中的所有 API 密钥。如果你想将触发器发送到特定的密钥，请使用 ",(0,n.jsx)(e.code,{children:"target"})," 字段："]}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"字段"}),(0,n.jsx)(e.th,{children:"值"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"domain"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"ifttt"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"service"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"trigger"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"data"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'{"event": "EventName", "value1": "Hello World", "target": "YOUR_KEY_NAME1"}'})})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"target"})," 字段可以包含单个密钥名称或密钥名称列表。"]}),`
`,(0,n.jsxs)(e.h3,{id:"设置-applet",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-applet",children:"#"}),"设置 applet"]}),`
`,(0,n.jsxs)(e.p,{children:["按下 ",(0,n.jsx)(e.em,{children:"Create"})," 按钮，然后在 ",(0,n.jsx)(e.strong,{children:"If This"})," 上点击 ",(0,n.jsx)(e.em,{children:"Add"}),"。搜索 ",(0,n.jsx)(e.em,{children:"Webhooks"}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/ifttt/create_applet.png",alt:"创建 applet。"})]}),`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.em,{children:"Webhooks"}),` 服务。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/ifttt/setup_service.png",alt:'选择"Webhooks"服务。'})]}),`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.em,{children:"Receive a web request"}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/ifttt/choose_webhook_trigger.png",alt:"接收网络请求。"})]}),`
`,(0,n.jsxs)(e.p,{children:[`你需要为发送到 IFTTT 的每个事件设置一个唯一的触发器。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/ifttt/setup_trigger.png",alt:"你需要为发送到 IFTTT 的每个事件设置一个唯一的触发器。"})]}),`
`,(0,n.jsxs)(e.p,{children:["添加 ",(0,n.jsx)(e.em,{children:"Then That"})," 动作。下面的示例向 IFTTT 移动应用发送通知，并将 ",(0,n.jsx)(e.code,{children:"value1"}),` 添加到消息中：
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/ifttt/setup_then_that.png",alt:'通知"then that"动作示例。'})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml Automation entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Startup Notification"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ifttt.trigger"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"event"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:':"TestHA_Trigger"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "value1"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:':"Hello World!"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"IFTTT 也可以在脚本中与模板一起使用。以下是将上面的自动化拆分为使用变量和模板的自动化和脚本。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml Automation entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Startup Notification"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" script.ifttt_notify"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        value1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "HA Status:"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        value2"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ trigger.event.data.entity_id.split('_')[1] }} is \""})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        value3"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.event.data.to_state.state }}"'})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"#Example Script to send TestHA_Trigger to IFTTT but with some other data (homeassistant UP)."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"ifttt_notify"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ifttt.trigger"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"event"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:':"TestHA_Trigger"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "value1"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:':"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"value1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'", "'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'value2":"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"value2"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'", "'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'value3":"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"value3"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }}"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"}'})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"ifttt-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ifttt-自动化示例",children:"#"}),"IFTTT 自动化示例"]}),`
`,(0,n.jsx)(e.p,{children:"借助 IFTTT 触发动作，Home Assistant 中发生的任何事情都可以启动 IFTTT applet。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化在-home-assistant-启动时告知-ifttt",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在-home-assistant-启动时告知-ifttt",children:"#"}),"自动化：在 Home Assistant 启动时告知 IFTTT"]}),`
`,(0,n.jsxs)(e.p,{children:["每次 Home Assistant 启动时向 IFTTT 发送一个事件。在 IFTTT 中，一个针对 ",(0,n.jsx)(e.code,{children:"home_assistant_started"})," 事件使用 ",(0,n.jsx)(e.strong,{children:"Webhooks"})," 触发器的 applet 随后可以向你发送通知。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：Home Assistant
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"事件"}),"：Start"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：IFTTT: Trigger
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"事件"}),"：",(0,n.jsx)(e.code,{children:"home_assistant_started"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Value 1"}),"：",(0,n.jsx)(e.code,{children:"Home Assistant is up and running"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Home Assistant 启动时通知 IFTTT 的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Tell IFTTT when Home Assistant starts"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: homeassistant"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      event: start"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: ifttt.trigger"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        event: home_assistant_started"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        value1: "Home Assistant is up and running"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化在前门打开时告知-ifttt",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在前门打开时告知-ifttt",children:"#"}),"自动化：在前门打开时告知 IFTTT"]}),`
`,(0,n.jsx)(e.p,{children:"当前门打开时向 IFTTT 发送一个事件，例如使用 IFTTT applet 将其记录到电子表格中。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：前门（",(0,n.jsx)(e.code,{children:"binary_sensor.front_door"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"到"}),"：Open"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：IFTTT: Trigger
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"事件"}),"：",(0,n.jsx)(e.code,{children:"front_door_opened"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Value 1"}),"：",(0,n.jsx)(e.code,{children:"Front door"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"前门打开时通知 IFTTT 的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Tell IFTTT when the front door opens"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: ifttt.trigger"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        event: front_door_opened"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        value1: "Front door"'})})]})})}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fifttt.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"接收来自-ifttt-的事件",text:"接收来自 IFTTT 的事件",depth:3},{id:"向-ifttt-发送事件",text:"向 IFTTT 发送事件",depth:2},{id:"多个-ifttt-密钥",text:"多个 IFTTT 密钥",depth:3},{id:"测试你的触发器",text:"测试你的触发器",depth:3},{id:"设置-applet",text:"设置 applet",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"ifttt-自动化示例",text:"IFTTT 自动化示例",depth:2},{id:"自动化在-home-assistant-启动时告知-ifttt",text:"自动化：在 Home Assistant 启动时告知 IFTTT",depth:3},{id:"自动化在前门打开时告知-ifttt",text:"自动化：在前门打开时告知 IFTTT",depth:3}],title:"IFTTT",headingTitle:"",frontmatter:{title:"IFTTT",ha_release:.8,ha_domain:"ifttt",ha_category:["Web & data connectors","Other ecosystems"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_platforms:["alarm_control_panel"],description:"在 Home Assistant 中设置 IFTTT 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 IFTTT 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);