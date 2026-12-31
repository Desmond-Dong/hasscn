"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2t9w"],{kF(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"waze-travel-time",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#waze-travel-time",children:"#"}),"Waze Travel Time"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Waze Travel Time"})," 集成 提供 ",(0,r.jsx)(s.a,{href:"https://www.waze.com/",rel:"noopener noreferrer",target:"_blank",children:"Waze"})," 的行程时间。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Waze Travel Time service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=waze_travel_time",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=waze_travel_time",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Waze Travel Time"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"注意事项："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果未指定单位系统，该 集成 将使用您的 Home Assistant 实例中配置的单位系统。"}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"起点"}),"和",(0,r.jsx)(s.strong,{children:"目的地"}),"可以是地址，也可以是位置的 GPS 坐标。对于坐标，请使用以下格式：",(0,r.jsx)(s.code,{children:"52.5200, 13.4050"}),"。请确保坐标之间用逗号分隔，且不得包含字母。您也可以输入一个实体 ID，其状态中包含此信息；或者输入一个带有纬度和经度属性的实体 ID（例如 ",(0,r.jsx)(s.code,{children:"device_tracker"}),"、",(0,r.jsx)(s.code,{children:"person"})," 或 ",(0,r.jsx)(s.code,{children:"zone"})," 实体，如 ",(0,r.jsx)(s.code,{children:"zone.home"}),"）；还可以输入地理区域的友好名称（区分大小写，例如 ",(0,r.jsx)(s.code,{children:"Home"}),"）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"incl_filter"}),"/",(0,r.jsx)(s.code,{children:"excl_filter"})," 允许您强制该 集成 在计算行程时间时使用某条特定路线或避开某条特定路线。这些输入必须与街道名称完全匹配，包括大小写、空格和特殊字符。请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/waze_travel_time.get_travel_times/index.html",children:(0,r.jsx)(s.code,{children:"waze_travel_time.get_travel_times"})})," 动作来获取每条路线的准确街道名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["使用 ",(0,r.jsx)(s.code,{children:"Avoid Toll Roads?"}),"、",(0,r.jsx)(s.code,{children:"Avoid Subscription Roads?"})," 和 ",(0,r.jsx)(s.code,{children:"Avoid Ferries?"})," 选项时，请注意，如果 Waze 假定您持有有效的通行券/订阅，它有时仍会将您引导至收费公路或渡轮。默认情况下，Waze 会将您引导至需要订阅的道路。因此，最好同时设置 ",(0,r.jsx)(s.code,{children:"Avoid Toll Roads?"})," 和 ",(0,r.jsx)(s.code,{children:"Avoid Subscription Roads?"}),"，或在需要时设置 ",(0,r.jsx)(s.code,{children:"Avoid Ferries?"}),"，并进行试验以确保达到预期效果。"]}),`
`,(0,r.jsxs)(s.li,{children:["当",(0,r.jsx)(s.strong,{children:"起点"}),"或",(0,r.jsx)(s.strong,{children:"目的地"}),"是地址时，Waze 会将其解析为坐标。如果该地址匹配多个位置，Waze 会选择距离 ",(0,r.jsx)(s.code,{children:"base_coordinates"})," 最近的结果。默认情况下，这是您的家庭位置。"]}),`
`,(0,r.jsx)(s.li,{children:"默认情况下，Waze 每五分钟轮询一次行程时间。有关如何使用自定义间隔进行轮询，请参见下文。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"定义自定义轮询间隔",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,r.jsx)(s.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,r.jsx)(s.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,r.jsxs)(s.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,r.jsx)(s.strong,{children:"系统选项"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["关闭",(0,r.jsx)(s.strong,{children:"启用变更轮询"}),"，然后选择",(0,r.jsx)(s.strong,{children:"更新"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,r.jsx)(s.strong,{children:"创建自动化"})," > ",(0,r.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"添加动作"}),"，选择",(0,r.jsx)(s.strong,{children:"按类型"}),"，选择",(0,r.jsx)(s.strong,{children:"执行动作"}),"，然后选择",(0,r.jsx)(s.strong,{children:"执行动作"}),"旁边的 ",(0,r.jsx)(s.strong,{children:"+"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"动作"}),"下，搜索并选择",(0,r.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,r.jsx)(s.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["选择",(0,r.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,r.jsxs)(s.h2,{id:"使用动态目的地的示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用动态目的地的示例",children:"#"}),"使用动态目的地的示例"]}),`
`,(0,r.jsxs)(s.p,{children:["通过使用灵活的选项将传感器值设置为 ",(0,r.jsx)(s.code,{children:"Destination"}),"，您可以设置一个 Waze 集成，按需计算到多个可选位置的行程时间。"]}),`
`,(0,r.jsxs)(s.p,{children:["在以下示例中，",(0,r.jsx)(s.code,{children:"Input Select"})," 被转换为一个地址，用于修改从 ",(0,r.jsx)(s.code,{children:"device_tracker.myphone"})," 位置出发的 Waze 路线计算的目的地。由于 Waze 数据获取存在间隔，该值需要几分钟才能更新。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"input_select"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  destination"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" destination"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    options"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Home"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Work"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Parents"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"     - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Destination address"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"       state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          {%- if is_state("input_select.destination", "Home")  -%}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            725 5th Ave, New York, NY 10022, USA"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          {%- elif is_state("input_select.destination", "Work")  -%}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            767 5th Ave, New York, NY 10153, USA"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          {%- elif is_state("input_select.destination", "Parents")  -%}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            178 Broadway, Brooklyn, NY 11211, USA"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- else -%}"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            Unknown"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- endif %}"})}),`
`,(0,r.jsx)(s.span,{className:"line"})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"支持的各种配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的各种配置",children:"#"}),"支持的各种配置"]}),`
`,(0,r.jsxs)(s.h4,{id:"从实体到实体的追踪",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从实体到实体的追踪",children:"#"}),"从实体到实体的追踪"]}),`
`,(0,r.jsx)(s.p,{children:"在此示例中，我们使用一个 device_tracker 实体 ID 作为起点，并使用上面创建的传感器作为目的地。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'Name: "Me to some destination"'}),`
`,(0,r.jsxs)(s.li,{children:["Origin: ",(0,r.jsx)(s.code,{children:"device_tracker.myphone"})]}),`
`,(0,r.jsxs)(s.li,{children:["Destination: ",(0,r.jsx)(s.code,{children:"sensor.dest_address"})]}),`
`,(0,r.jsx)(s.li,{children:'Region: "US"'}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"从实体到地理区域友好名称的追踪",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从实体到地理区域友好名称的追踪",children:"#"}),"从实体到地理区域友好名称的追踪"]}),`
`,(0,r.jsx)(s.p,{children:"在此示例中，我们使用一个地理区域的实体 ID 作为起点，并使用一个地理区域的友好名称作为目的地。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'Name: "Home to Eddie\'s house"'}),`
`,(0,r.jsxs)(s.li,{children:["Origin: ",(0,r.jsx)(s.code,{children:"zone.home"})]}),`
`,(0,r.jsx)(s.li,{children:'Destination: "Eddies House"'}),`
`,(0,r.jsx)(s.li,{children:'Region: "US"'}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"使用英制单位的实体追踪",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用英制单位的实体追踪",children:"#"}),"使用英制单位的实体追踪"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'Name: "Somewhere in New York"'}),`
`,(0,r.jsxs)(s.li,{children:["Origin: ",(0,r.jsx)(s.code,{children:"person.paulus"})]}),`
`,(0,r.jsx)(s.li,{children:'Destination: "725 5th Ave, New York, NY 10022, USA"'}),`
`,(0,r.jsx)(s.li,{children:'Region: "US"'}),`
`,(0,r.jsx)(s.li,{children:'Units: "imperial"'}),`
`,(0,r.jsx)(s.li,{children:'Vehicle Type: "motorcycle"'}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"避开收费公路和订阅道路",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#避开收费公路和订阅道路",children:"#"}),"避开收费公路和订阅道路"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'Name: "Westerscheldetunnel"'}),`
`,(0,r.jsx)(s.li,{children:'Origin: "51.330436, 3.802043"'}),`
`,(0,r.jsx)(s.li,{children:'Destination: "51.445677, 3.749929"'}),`
`,(0,r.jsx)(s.li,{children:'Region: "EU"'}),`
`,(0,r.jsxs)(s.li,{children:["Avoid Toll Roads: ",(0,r.jsx)(s.code,{children:"True"})]}),`
`,(0,r.jsxs)(s.li,{children:["Avoid Subscription Roads: ",(0,r.jsx)(s.code,{children:"True"})]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"在-iframe-中使用实时地图",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-iframe-中使用实时地图",children:"#"}),"在 iFrame 中使用实时地图"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您计划在仪表盘中使用 ",(0,r.jsx)(s.a,{href:"https://developers.google.com/waze/iframe/",rel:"noopener noreferrer",target:"_blank",children:"Waze 实时地图"}),"（",(0,r.jsx)(s.a,{href:"/home-assistant/dashboards/iframe/index.html",children:"iframe"}),`），请使用
`,(0,r.jsx)(s.a,{href:"https://embed.waze.com/iframe",rel:"noopener noreferrer",target:"_blank",children:"https://embed.waze.com/iframe"}),"，而不要使用实时地图的 URL 本身。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwaze_travel_time.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:2},{id:"使用动态目的地的示例",text:"使用动态目的地的示例",depth:2},{id:"支持的各种配置",text:"支持的各种配置",depth:3},{id:"从实体到实体的追踪",text:"从实体到实体的追踪",depth:4},{id:"从实体到地理区域友好名称的追踪",text:"从实体到地理区域友好名称的追踪",depth:4},{id:"使用英制单位的实体追踪",text:"使用英制单位的实体追踪",depth:4},{id:"避开收费公路和订阅道路",text:"避开收费公路和订阅道路",depth:4},{id:"在-iframe-中使用实时地图",text:"在 iFrame 中使用实时地图",depth:2}],title:"Waze Travel Time",headingTitle:"Waze Travel Time",frontmatter:{title:"Waze Travel Time",ha_release:.67,ha_domain:"waze_travel_time",ha_integration_type:"service",ha_category:["Vehicles & transport"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@eifinger"],ha_platforms:["diagnostics","sensor"],description:"关于如何将 Waze Travel Time 添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Waze Travel Time 添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);