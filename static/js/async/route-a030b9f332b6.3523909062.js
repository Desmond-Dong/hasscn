"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["aoe"],{yY(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function o(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"google-maps-travel-time",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-maps-travel-time",children:"#"}),"Google Maps Travel Time"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Google Maps Travel Time"})," 集成 集成（integration）可提供来自 ",(0,n.jsx)(s.a,{href:"https://developers.google.com/maps/documentation/routes/overview",rel:"noopener noreferrer",target:"_blank",children:"Google Maps Routes API"})," 的出行时间。"]}),`
`,(0,n.jsxs)(s.h2,{id:"设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,n.jsxs)(s.p,{children:["您需要按照",(0,n.jsx)(s.a,{href:"https://developers.google.com/maps/documentation/routes/get-api-key-v2",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"的说明注册 API 密钥。您只需启用 Routes API。"]}),`
`,(0,n.jsx)(s.p,{children:"Google 要求启用结算功能（并加载有效的信用卡）才能访问 Google Maps API。"}),`
`,(0,n.jsx)(s.p,{children:"默认情况下，该集成会请求考虑路况的路线规划，这会触发使用 Compute Routes Pro SKU（每月 5,000 次免费请求）。传感器每 10 分钟更新一次出行时间，每天大约调用 144 次。请注意，按照此频率，使用超过 1 个传感器将超出免费额度。由于无法降低更新频率，如果您需要更频繁的数据更新，请考虑触发按需更新（参见下方的自动化示例）。"}),`
`,(0,n.jsxs)(s.p,{children:["该集成还支持不考虑实时路况的路线规划。这些请求按 Compute Routes Essentials 计费，每月提供 10,000 次免费请求。要对某个传感器使用此选项，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"Google Maps Travel Time"})," 集成，选择 ",(0,n.jsx)(s.strong,{children:"Configure"}),"，并将 ",(0,n.jsx)(s.strong,{children:"Travel routing preference"})," 设置为 ",(0,n.jsx)(s.strong,{children:"Traffic-unaware"}),"。对于动作（action）调用，请在 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/google_travel_time.get_travel_times/index.html",children:"Get travel times"})," 动作中设置 ",(0,n.jsx)(s.strong,{children:"Travel routing preference"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["可以为 API 设置配额以限制成本。将“每日配额”设置为不超过 161 以避免超出 Pro 的免费额度，如果仅使用 Essentials 则可设置为 322。有关如何配置配额的详细信息，请参见",(0,n.jsx)(s.a,{href:"https://developers.google.com/maps/documentation/routes/report-monitor#quotas",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Google Maps Travel Time service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_travel_time",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_travel_time",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Google Maps Travel Time"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"注意："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"起点和目的地可以是地址，也可以是位置的 GPS 坐标（GPS 坐标必须用逗号分隔）。您也可以输入一个在其状态（state）中提供此信息的实体（entity）ID、一个带有纬度和经度属性的实体 ID，或地理区域（zone）的友好名称（区分大小写）。"}),`
`,(0,n.jsxs)(s.li,{children:["当选择 ",(0,n.jsx)(s.strong,{children:"Traffic-aware"})," 或 ",(0,n.jsx)(s.strong,{children:"Traffic-unaware"})," 作为 ",(0,n.jsx)(s.strong,{children:"Travel routing preference"})," 时，不得指定 ",(0,n.jsx)(s.strong,{children:"Traffic model"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动态配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动态配置",children:"#"}),"动态配置"]}),`
`,(0,n.jsxs)(s.p,{children:["可以设置跟踪 ",(0,n.jsx)(s.code,{children:"device_tracker"}),"、",(0,n.jsx)(s.code,{children:"zone"}),"、",(0,n.jsx)(s.code,{children:"sensor"})," 和 ",(0,n.jsx)(s.code,{children:"person"})," 类型的实体。如果将一个实体放在起点或目的地，那么每当平台每 5 分钟更新时，它都会使用该实体的最新位置。"]}),`
`,(0,n.jsxs)(s.h3,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.h4,{id:"跟踪实体到实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#跟踪实体到实体",children:"#"}),"跟踪实体到实体"]}),`
`,(0,n.jsx)(s.p,{children:`Origin: device_tracker.mobile_phone
Destination: zone.home`}),`
`,(0,n.jsxs)(s.h4,{id:"跟踪实体到地理区域友好名称例如-eddies-house",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#跟踪实体到地理区域友好名称例如-eddies-house",children:"#"}),'跟踪实体到地理区域友好名称（例如 "Eddies House"）']}),`
`,(0,n.jsx)(s.p,{children:`Origin: zone.home
Destination: Eddies House`}),`
`,(0,n.jsxs)(s.h2,{id:"实体跟踪",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体跟踪",children:"#"}),"实体跟踪"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"device_tracker"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果状态是一个地理区域，则将使用该地理区域的位置"}),`
`,(0,n.jsx)(s.li,{children:"如果状态不是地理区域，则会查找经度和纬度属性"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"zone"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"使用经度和纬度属性"}),`
`,(0,n.jsx)(s.li,{children:"也可以仅通过属性中找到的地理区域友好名称来引用。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"sensor"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果状态是地理区域或地理区域友好名称，则将使用该地理区域的位置"}),`
`,(0,n.jsxs)(s.li,{children:[`所有其他状态将直接传递给 Google API
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["这包括",(0,n.jsx)(s.em,{children:"配置变量"}),"中列出的所有有效位置"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"使用自动化按需更新传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用自动化按需更新传感器",children:"#"}),"使用自动化按需更新传感器"]}),`
`,(0,n.jsx)(s.p,{children:"使用自动轮询可能导致调用次数超出您的 API 限制，尤其是在使用同一个 API 密钥跟踪多个出行时间时。要使用更精细的轮询，请禁用自动轮询。"}),`
`,(0,n.jsxs)(s.p,{children:["您可以使用 ",(0,n.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作按需更新传感器。例如，如果您想在每个工作日早上每 2 分钟更新一次 ",(0,n.jsx)(s.code,{children:"sensor.morning_commute"}),"，可以使用以下自动化："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Commute - Update morning commute sensor"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  initial_state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/2"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  conditions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      after"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "08:00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      before"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "11:00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      weekday"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"mon"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"tue"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"wed"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"thu"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"fri"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.morning_commute"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"有关如何定义自定义轮询间隔的更详细步骤，请按照以下步骤操作。"}),`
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
`,(0,n.jsx)(s.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_travel_time.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"动态配置",text:"动态配置",depth:2},{id:"示例",text:"示例",depth:3},{id:"跟踪实体到实体",text:"跟踪实体到实体",depth:4},{id:"跟踪实体到地理区域友好名称例如-eddies-house",text:'跟踪实体到地理区域友好名称（例如 "Eddies House"）',depth:4},{id:"实体跟踪",text:"实体跟踪",depth:2},{id:"使用自动化按需更新传感器",text:"使用自动化按需更新传感器",depth:2},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:3}],title:"Google Maps Travel Time",headingTitle:"Google Maps Travel Time",frontmatter:{title:"Google Maps Travel Time",ha_release:.19,ha_domain:"google_travel_time",ha_integration_type:"service",ha_category:["Vehicles & transport"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@eifinger","@tronikos"],ha_platforms:["sensor"],description:"关于如何将 Google Maps 出行时间添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Google Maps 出行时间添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);