"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ctc"],{QA(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function t(s){let e={a:"a",code:"code",h2:"h2",img:"img",p:"p",pre:"pre",span:"span",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.p,{children:["今天我们宣布发布 Home Assistant v0.7.2，其中包含由 ",(0,i.jsx)(e.a,{href:"https://github.com/sfam",rel:"noopener noreferrer",target:"_blank",children:"@sfam"})," 全新提供的与 ",(0,i.jsx)(e.a,{href:"https://ifttt.com",rel:"noopener noreferrer",target:"_blank",children:"IFTTT"})," 集成的支持。IFTTT 代表 If This, Then That，是一项几乎可以与所有现有网络服务集成的网络服务。将 Home Assistant 加入其中，意味着 Home Assistant 可以通过 IFTTT 与所有服务连接。"]}),`
`,(0,i.jsx)(e.p,{children:"现在，如果明天是阴天，你可以关闭灌溉系统；或者如果你的烟雾报警器被触发，可以发布推文。"}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2015-09-ifttt/splash.png"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["前往",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/ifttt/index.html",children:"设置说明"}),'开始使用 IFTTT。点击"阅读更多"按钮查看一些示例配方。']}),`
`,`
`,(0,i.jsx)(e.p,{children:"在以下每个示例中，请确保将 URL 中的 XXX 替换为你正确的主机地址和 API 密码。"}),`
`,(0,i.jsxs)(e.h2,{id:"在不需要时关闭灌溉系统",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在不需要时关闭灌溉系统",children:"#"}),"在不需要时关闭灌溉系统"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2015-09-ifttt/recipe-weather.png"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Maker 频道设置："}),`

























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"字段"}),(0,i.jsx)(e.th,{children:"值"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"URL"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"http://xxx.xxx.xxx.xxx:8123/api/services/switch/turn_off?api_password=xxxxxxxx"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"METHOD"}),(0,i.jsx)(e.td,{children:"POST"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"CONTENT TYPE"}),(0,i.jsx)(e.td,{children:"application/json"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"BODY"}),(0,i.jsx)(e.td,{children:'{ "entity_id": "switch.irrigation" }'})]})]})]}),`
`,(0,i.jsxs)(e.h2,{id:"在发生重要事件时发布推文",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在发生重要事件时发布推文",children:"#"}),"在发生重要事件时发布推文"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2015-09-ifttt/recipe-twitter.png"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["当收到表示烟雾报警器已被触发的 MQTT 消息时，这将发布一条推文。设置 Maker 频道，事件名称为 ",(0,i.jsx)(e.code,{children:"HA_FIRE_ALARM"}),"，并设置 Twitter 频道以在 ",(0,i.jsx)(e.code,{children:"value1"})," 中发布消息。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Configuration.yaml entry"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Post a tweet when fire alarm is triggered"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    platform"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mqtt"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    mqtt_topic"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" home/alarm/fire"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    mqtt_payload"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    service"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ifttt.trigger"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"event"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:':"HA_FIRE_ALARM"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "value1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:':"The fire alarm just triggered!"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"到家时打开灯光",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#到家时打开灯光",children:"#"}),"到家时打开灯光"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2015-09-ifttt/recipe-geo.png"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Maker 频道设置："}),`

























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"字段"}),(0,i.jsx)(e.th,{children:"值"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"URL"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"http://xxx.xxx.xxx.xxx:8123/api/services/light/turn_on?api_password=xxxxxxxx"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"METHOD"}),(0,i.jsx)(e.td,{children:"POST"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"CONTENT TYPE"}),(0,i.jsx)(e.td,{children:"application/json"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"BODY"}),(0,i.jsx)(e.td,{children:'{ "entity_id": "light.kitchen" }'})]})]})]}),`
`,(0,i.jsxs)(e.h2,{id:"当-home-assistant-收到新的-pr-时闪烁灯光",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当-home-assistant-收到新的-pr-时闪烁灯光",children:"#"}),"当 Home Assistant 收到新的 PR 时闪烁灯光"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2015-09-ifttt/recipe-github.png"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Maker 频道设置："}),`

























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"字段"}),(0,i.jsx)(e.th,{children:"值"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"URL"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"http://xxx.xxx.xxx.xxx:8123/api/services/light/turn_on?api_password=xxxxxxxx"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"METHOD"}),(0,i.jsx)(e.td,{children:"POST"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"CONTENT TYPE"}),(0,i.jsx)(e.td,{children:"application/json"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"BODY"}),(0,i.jsx)(e.td,{children:'{ "entity_id": "group.all_lights", "flash":"yes" }'})]})]})]}),`
`,(0,i.jsxs)(e.h2,{id:"按下-do-按钮时触发事件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按下-do-按钮时触发事件",children:"#"}),"按下 DO 按钮时触发事件"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2015-09-ifttt/recipe-do.png"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Maker 频道设置："}),`





















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"字段"}),(0,i.jsx)(e.th,{children:"值"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"URL"}),(0,i.jsx)(e.td,{children:(0,i.jsx)(e.a,{href:"http://xxx.xxx.xxx.xxx:8123/api/events/do_button_pressed?api_password=xxxxxxxx",rel:"noopener noreferrer",target:"_blank",children:"http://xxx.xxx.xxx.xxx:8123/api/events/do_button_pressed?api_password=xxxxxxxx"})})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"METHOD"}),(0,i.jsx)(e.td,{children:"POST"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"CONTENT TYPE"}),(0,i.jsx)(e.td,{children:"application/json"})]})]})]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2015-09-13-home-assistant-meets-ifttt.md"]={toc:[{id:"在不需要时关闭灌溉系统",text:"在不需要时关闭灌溉系统",depth:2},{id:"在发生重要事件时发布推文",text:"在发生重要事件时发布推文",depth:2},{id:"到家时打开灯光",text:"到家时打开灯光",depth:2},{id:"当-home-assistant-收到新的-pr-时闪烁灯光",text:"当 Home Assistant 收到新的 PR 时闪烁灯光",depth:2},{id:"按下-do-按钮时触发事件",text:"按下 DO 按钮时触发事件",depth:2}],title:"Home Assistant 与 IFTTT 集成",headingTitle:"",frontmatter:{title:"Home Assistant 与 IFTTT 集成",description:"宣布与 IFTTT 的全新集成，并提供一些入门示例。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"宣布与 IFTTT 的全新集成，并提供一些入门示例。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:l})}}]);