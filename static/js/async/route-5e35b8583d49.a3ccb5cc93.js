"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ho"],{KpD(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function o(s){let e={a:"a",code:"code",em:"em",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Dialogflow"})," 集成 旨在与 ",(0,r.jsx)(e.a,{href:"https://cloud.google.com/dialogflow/docs/",rel:"noopener noreferrer",target:"_blank",children:"Dialogflow"})," 的 ",(0,r.jsx)(e.a,{href:"https://cloud.google.com/dialogflow/es/docs/fulfillment-webhook",rel:"noopener noreferrer",target:"_blank",children:"webhook"})," 集成配合使用。用户每说完一句话，Dialogflow 就会向 webhook 发送一个动作和参数。"]}),`
`,(0,r.jsxs)(e.p,{children:["为了能够接收来自 Dialogflow 的消息，您的 Home Assistant 实例需要可以从互联网访问，并且您需要",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/homeassistant/index.html#editing-the-general-settings-in-yaml",children:"配置"}),"外部 URL。如果您的服务器没有响应或响应时间过长（超过 5 秒），Dialogflow 将返回后备应答。"]}),`
`,(0,r.jsxs)(e.p,{children:["Dialogflow 可以与许多流行的消息传递、虚拟助手和物联网平台",(0,r.jsx)(e.a,{href:"https://cloud.google.com/dialogflow/es/docs/integrations",rel:"noopener noreferrer",target:"_blank",children:"集成"}),"。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
在 `,(0,r.jsx)(e.a,{href:"https://developers.google.com/assistant/ca-sunset",rel:"noopener noreferrer",target:"_blank",children:"Conversational Actions 于 2023 年 6 月 13 日停止服务"}),"之后，Dialogflow 无法再与 Google Assistant 集成。"]})}),`
`,(0,r.jsx)(e.p,{children:"使用 Dialogflow 可以轻松创建如下对话："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.em,{children:"用户：家里的温度是多少？"})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.em,{children:"机器人：温度是 34 度"})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.em,{children:"用户：打开灯"})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.em,{children:"机器人：在哪个房间？"})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.em,{children:"用户：在厨房"})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.em,{children:"机器人：正在打开厨房的灯"})}),`
`,(0,r.jsx)(e.p,{children:"要使用此集成，您应该在 Dialogflow 中定义一个对话（意图），在 Home Assistant 中配置要返回的语音，以及（可选）要执行的动作。"}),`
`,(0,r.jsxs)(e.h3,{id:"配置您的-dialogflow-账户",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置您的-dialogflow-账户",children:"#"}),"配置您的 Dialogflow 账户"]}),`
`,(0,r.jsx)(e.p,{children:"要获取 webhook URL，请进入配置界面中的集成页面，找到“Dialogflow”。点击“配置”。按照屏幕上的说明操作。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["使用您的 Google 账户",(0,r.jsx)(e.a,{href:"https://console.dialogflow.com/",rel:"noopener noreferrer",target:"_blank",children:"登录"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"点击“Create Agent”。"}),`
`,(0,r.jsxs)(e.li,{children:["选择名称、语言（如果您计划使用 Google Actions，请查看其",(0,r.jsx)(e.a,{href:"https://support.google.com/assistant/answer/7108196",rel:"noopener noreferrer",target:"_blank",children:"支持的语言"}),"）和时区。"]}),`
`,(0,r.jsx)(e.li,{children:"点击“Save”。"}),`
`,(0,r.jsx)(e.li,{children:"现在进入“Fulfillment”（在左侧菜单中）。"}),`
`,(0,r.jsxs)(e.li,{children:["启用 Webhook 并将您的 Dialogflow webhook URL 设置为端点，例如 ",(0,r.jsx)(e.code,{children:"https://myhome.duckdns.org/api/webhook/800b4cb4d27d078a8871656a90854a292651b20635685f8ea23ddb7a09e8b417"})]}),`
`,(0,r.jsx)(e.li,{children:"点击“Save”。"}),`
`,(0,r.jsx)(e.li,{children:"创建一个新的意图。"}),`
`,(0,r.jsxs)(e.li,{children:["在“User says”下方输入您（用户）将对 Dialogflow 说的一句话，例如 ",(0,r.jsx)(e.code,{children:"What is the temperature at home?"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在“Action”中输入一个动作名称。它应与 Home Assistant 配置中某个 IntentScript 的名称匹配。在下面的示例中，它是 ",(0,r.jsx)(e.code,{children:"Temperature"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"在“Response”中输入“Cannot connect to Home Assistant or it is taking to long”（后备应答）。"}),`
`,(0,r.jsx)(e.li,{children:"在页面底部，展开“Fulfillment”并勾选“Use webhook”。"}),`
`,(0,r.jsx)(e.li,{children:"点击“Save”。"}),`
`,(0,r.jsx)(e.li,{children:"在屏幕右上角显示“Try it now...”的地方，输入或说出您之前定义的短语，然后按回车键。"}),`
`,(0,r.jsx)(e.li,{children:"Dialogflow 现在将向您的 Home Assistant 实例发送请求并显示响应。"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
V1 API 将于 2019 年 10 月 23 日弃用。如果您仍在使用 V1 API，建议您在 Dialogflow 中更改设置以使用 V2 API。升级到 V2 API 后，无需对您的意图 YAML 配置进行任何更改。点击`,(0,r.jsx)(e.a,{href:"https://console.dialogflow.com/",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"的齿轮按钮，然后选择 V2 API 即可切换到 V2 API。"]})}),`
`,(0,r.jsx)(e.p,{children:"请在左侧菜单中的“Integrations”里查看并配置第三方服务。"}),`
`,(0,r.jsxs)(e.h3,{id:"配置-home-assistant",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-home-assistant",children:"#"}),"配置 Home Assistant"]}),`
`,(0,r.jsxs)(e.p,{children:["激活后，",(0,r.jsxs)(e.a,{href:"/home-assistant/integrations/alexa/index.html",children:[(0,r.jsx)(e.code,{children:"alexa"})," 集成"]}),"将使用 Home Assistant 的原生意图支持来处理传入的意图。如果您想基于意图运行动作，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/intent_script.html",children:(0,r.jsx)(e.code,{children:"intent_script"})})," 集成。"]}),`
`,(0,r.jsxs)(e.h2,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsxs)(e.p,{children:["下载",(0,r.jsx)(e.a,{href:"https://github.com/home-assistant/home-assistant.io/blob/current/source/assets/HomeAssistant_APIAI.zip",rel:"noopener noreferrer",target:"_blank",children:"此 zip 文件"}),"并将其加载到您的 Dialogflow 代理中（",(0,r.jsx)(e.strong,{children:"Settings"})," > ",(0,r.jsx)(e.strong,{children:"Export and Import"}),"），即可获得与此配置配合使用的示例意图："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"dialogflow"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"intent_script"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  Temperature"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" The temperature at home is {{ states('sensor.home_temp') }} degrees"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  LocateIntent"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {%- for state in states.device_tracker -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- if state.name.lower() == User.lower() -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ state.name }} is at {{ state.state }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- elif loop.last -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            I am sorry, I do not know where {{ User }} is."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- endif -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {%- else -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Sorry, I don't have any trackers registered."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {%- endfor -%}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  WhereAreWeIntent"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {%- if is_state('device_tracker.adri', 'home') and"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"               is_state('device_tracker.bea', 'home') -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          You are both home, you silly"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {%- else -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          Bea is at {{ states("device_tracker.bea") }}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          and Adri is at {{ states("device_tracker.adri") }}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {% endif %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  TurnLights"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Turning {{ Room }} lights {{ OnOff }}"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.pushbullet"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Someone asked via apiai to turn {{ Room }} lights {{ OnOff }}"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          {%- if OnOff == "on" -%}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            switch.turn_on"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- else -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            switch.turn_off"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- endif -%}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"switch.light_{{ Room | striptags | replace(' ', '_') }}\""})]})]})})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdialogflow.md"]={toc:[{id:"配置您的-dialogflow-账户",text:"配置您的 Dialogflow 账户",depth:3},{id:"配置-home-assistant",text:"配置 Home Assistant",depth:3},{id:"示例",text:"示例",depth:2}],title:"Dialogflow",headingTitle:"",frontmatter:{title:"Dialogflow",ha_release:.56,ha_domain:"dialogflow",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Voice assistants"],ha_iot_class:"Cloud Push",ha_config_flow:!0,description:"将 Dialogflow 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Dialogflow 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);