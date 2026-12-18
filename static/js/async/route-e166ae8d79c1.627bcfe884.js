"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lvnj"],{C8(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"openuv",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openuv",children:"#"}),"OpenUV"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OpenUV"})," 集成 集成显示来自 ",(0,n.jsx)(s.a,{href:"https://www.openuv.io/",rel:"noopener noreferrer",target:"_blank",children:"openuv.io"})," 的紫外线（UV）和臭氧数据。"]}),`
`,(0,n.jsx)(l.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
本文档中的指南仅为估算值，旨在帮助做出明智的决策。它们不能替代受过专业训练的医疗人员的分析、建议或诊断。`})}),`
`,(0,n.jsxs)(s.h2,{id:"生成-api-密钥",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生成-api-密钥",children:"#"}),"生成 API 密钥"]}),`
`,(0,n.jsxs)(s.p,{children:["要生成 API 密钥，请登录 ",(0,n.jsx)(s.a,{href:"https://www.openuv.io/",rel:"noopener noreferrer",target:"_blank",children:"OpenUV 网站"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 OpenUV service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openuv",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openuv",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"OpenUV"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`

































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"名称"}),(0,n.jsx)(s.th,{children:"类型"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"当前臭氧水平"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsx)(s.td,{children:"臭氧水平（单位：du，多布森单位）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"当前紫外线指数"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsx)(s.td,{children:"紫外线指数（数值）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"当前紫外线水平"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsx)(s.td,{children:"紫外线水平（文字形式）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"最大紫外线指数"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsx)(s.td,{children:"当天最大紫外线指数（太阳正午时）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"防护窗口"}),(0,n.jsx)(s.td,{children:"二元传感器"}),(0,n.jsx)(s.td,{children:"是否应使用防晒保护"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"皮肤类型 1 安全暴露时间"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Fitzpatrick_scale",rel:"noopener noreferrer",target:"_blank",children:"Fitzpatrick 皮肤类型 1"})," 在无防护情况下可暴露在阳光下的时间"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"皮肤类型 2 安全暴露时间"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Fitzpatrick_scale",rel:"noopener noreferrer",target:"_blank",children:"Fitzpatrick 皮肤类型 2"})," 在无防护情况下可暴露在阳光下的时间"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"皮肤类型 3 安全暴露时间"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Fitzpatrick_scale",rel:"noopener noreferrer",target:"_blank",children:"Fitzpatrick 皮肤类型 3"})," 在无防护情况下可暴露在阳光下的时间"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"皮肤类型 4 安全暴露时间"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Fitzpatrick_scale",rel:"noopener noreferrer",target:"_blank",children:"Fitzpatrick 皮肤类型 4"})," 在无防护情况下可暴露在阳光下的时间"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"皮肤类型 5 安全暴露时间"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Fitzpatrick_scale",rel:"noopener noreferrer",target:"_blank",children:"Fitzpatrick 皮肤类型 5"})," 在无防护情况下可暴露在阳光下的时间"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"皮肤类型 6 安全暴露时间"}),(0,n.jsx)(s.td,{children:"传感器"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Fitzpatrick_scale",rel:"noopener noreferrer",target:"_blank",children:"Fitzpatrick 皮肤类型 6"})," 在无防护情况下可暴露在阳光下的时间"]})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"更新数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新数据",children:"#"}),"更新数据"]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
OpenUV `,(0,n.jsx)(s.em,{children:"不会"})," 自动更新其实体的数据！用户必须通过 ",(0,n.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作手动更新数据。"]})}),`
`,(0,n.jsxs)(s.p,{children:["自 2019 年 2 月 1 日起，“Limited” 套餐（新用户默认获得的套餐）每天限制 50 次 API 请求。由于不同的 API 套餐和位置会有不同的需求，OpenUV 集成在初次加载后不会自动查询 API 获取新数据。要请求新数据，应使用 ",(0,n.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作。"]}),`
`,(0,n.jsx)(s.p,{children:"请注意，对于紫外线和臭氧数据，选择以下任意一项："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"当前臭氧水平"}),`
`,(0,n.jsx)(s.li,{children:"当前紫外线指数"}),`
`,(0,n.jsx)(s.li,{children:"当前紫外线水平"}),`
`,(0,n.jsx)(s.li,{children:"最大紫外线指数"}),`
`,(0,n.jsx)(s.li,{children:"皮肤类型 1 安全暴露时间"}),`
`,(0,n.jsx)(s.li,{children:"皮肤类型 2 安全暴露时间"}),`
`,(0,n.jsx)(s.li,{children:"皮肤类型 3 安全暴露时间"}),`
`,(0,n.jsx)(s.li,{children:"皮肤类型 4 安全暴露时间"}),`
`,(0,n.jsx)(s.li,{children:"皮肤类型 5 安全暴露时间"}),`
`,(0,n.jsx)(s.li,{children:"皮肤类型 6 安全暴露时间"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["...作为 ",(0,n.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作的目标，将会更新 ",(0,n.jsx)(s.em,{children:"所有"})," 这些实体的数据。"]}),`
`,(0,n.jsxs)(s.p,{children:["为防止可能的 API 调用浪费，所有引用 OpenUV 实体的 ",(0,n.jsx)(s.code,{children:"homeassistant.update_entity"})," 调用都被限速，两次调用之间至少间隔 15 分钟。"]}),`
`,(0,n.jsxs)(s.h3,{id:"防护窗口",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防护窗口",children:"#"}),"防护窗口"]}),`
`,(0,n.jsxs)(s.p,{children:["当应使用防晒保护时，防护窗口二元传感器将处于 ",(0,n.jsx)(s.code,{children:"on"})," 状态。"]}),`
`,(0,n.jsx)(s.p,{children:"默认情况下，只要紫外线指数高于 3.5 就会出现这种情况。此行为可以通过 UI 中的配置条目选项进行配置。提供了两个参数："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Starting UV index for the protection window"}),"：当超过该紫外线指数时，表示应采取防护措施"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Ending UV index for the protection window"}),"：当超过该紫外线指数时，表示不再需要防护措施"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"更新数据的示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新数据的示例",children:"#"}),"更新数据的示例"]}),`
`,(0,n.jsx)(s.p,{children:"在太阳位于地平线上方至少 10 度时，每 20 分钟更新一次紫外线指数数据："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Update OpenUV"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        minutes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/20"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sun.sun"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        value_template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ state.attributes.elevation }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        above"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.LATITUDE_LONGITUDE_current_uv_index"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"每天 12:00 更新一次防护窗口："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Update OpenUV"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        at"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "12:00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.LATITUDE_LONGITUDE_protection_window"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"如需一个将更新限制在白天时段的可复用计划，请使用以下蓝图。它支持 15、30、45 或 60 分钟的刷新间隔，并允许在日落后不久进行最后一次刷新。"}),`
`,(0,n.jsxs)(s.h2,{id:"api-密钥过期与重新认证",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-密钥过期与重新认证",children:"#"}),"API 密钥过期与重新认证"]}),`
`,(0,n.jsxs)(s.p,{children:["在 OpenUV 中，",(0,n.jsx)(s.code,{children:"HTTP 403"})," 响应表示以下两种情况之一："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"无效的 API 密钥"}),`
`,(0,n.jsx)(s.li,{children:"API 密钥已达到每日/每月限额"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"遗憾的是，集成无法从 OpenUV 提供的 API 数据中判断具体是哪种情况。因此，采用以下策略："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["任何 ",(0,n.jsx)(s.code,{children:"HTTP 403"})," 响应都会创建一条持久通知，要求您重新认证 OpenUV 集成。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果是超出 API 调用限额的情况，一旦 ",(0,n.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作再次成功，现有的重新认证通知将自动被移除。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果您收到重新认证通知，并且确定您的密钥只是达到了每日调用限额，则可以放心地忽略它。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopenuv.md"]={toc:[{id:"生成-api-密钥",text:"生成 API 密钥",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"更新数据",text:"更新数据",depth:2},{id:"防护窗口",text:"防护窗口",depth:3},{id:"更新数据的示例",text:"更新数据的示例",depth:2},{id:"api-密钥过期与重新认证",text:"API 密钥过期与重新认证",depth:2}],title:"OpenUV",headingTitle:"OpenUV",frontmatter:{title:"OpenUV",ha_release:.76,ha_domain:"openuv",ha_integration_type:"service",ha_category:["Weather & alerts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@bachya"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"如何在 Home Assistant 中集成 OpenUV 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 OpenUV 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);