"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[756],{cq(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"获取行程时间",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取行程时间",children:"#"}),"获取行程时间"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Google Maps Travel Time: Get travel times"}),"（获取行程时间）动作可获取两个地点之间的路线备选方案和行程时间，并将其作为响应数据返回。它支持驾车、步行和骑行。如需公共交通，请改用 ",(0,r.jsx)(s.a,{href:"/home-assistant/actions/google_travel_time.get_transit_times/index.html",children:"Get transit times"}),"（获取公交时间）动作。"]}),`
`,(0,r.jsxs)(s.p,{children:["此动作不针对实体（entity）。相反，您需要选择使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/google_travel_time/index.html",children:"Google Maps Travel Time"})," 集成的哪个配置条目，并提供起点和终点。"]}),`
`,(0,r.jsx)(s.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,r.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要从自动化（automation）或脚本（script）中获取行程时间："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,r.jsx)(s.strong,{children:"Create automation"})," > ",(0,r.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,r.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,r.jsx)(s.strong,{children:"Google Maps Travel Time: Get travel times"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择要使用的 ",(0,r.jsx)(s.strong,{children:"Config entry"}),"，输入 ",(0,r.jsx)(s.strong,{children:"Origin"})," 和 ",(0,r.jsx)(s.strong,{children:"Destination"}),"，并根据需要设置其他选项。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Response variable"})," 字段中，输入一个用于存储结果的名称，例如 ",(0,r.jsx)(s.code,{children:"travel_times"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Config entry"})}),"（必需）：此动作要使用的 Google Maps Travel Time 配置条目。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Origin"})}),"（必需）：路线的起点。您可以使用地址、GPS 坐标或实体 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Destination"})}),"（必需）：路线的终点。您可以使用地址、GPS 坐标或实体 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Mode"})}),"（可选）：出行方式，可以是驾车、步行或骑行。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Units"})}),"（可选）：要使用的单位制，可以是公制或英制。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Language"})}),"（可选）：响应所使用的语言。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Avoid"})}),"（可选）：要避开的路线特征，可以是收费路段、高速公路、轮渡或室内路段。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Travel routing preference"})}),"（可选）：计算路线时需要考虑的因素，对应于 ",(0,r.jsx)(s.a,{href:"https://developers.google.com/maps/documentation/routes/reference/rest/v2/RoutingPreference",rel:"noopener noreferrer",target:"_blank",children:"RoutingPreference"}),"。默认值为 traffic-aware optimal，可提供最高质量的行程时间。Traffic-unaware 路线规划使用 Compute Routes Essentials SKU，其免费使用额度更高。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Traffic model"})}),"（可选）：计算驾车路线时使用的交通模型，可以是 best guess、pessimistic 或 optimistic。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Departure time"})}),"（可选）：期望的出发时间，以时间字符串表示，例如 ",(0,r.jsx)(s.code,{children:"08:00:00"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Response variable"})}),"（可选）：用于存储结果的变量名称。如果未提供，则不会存储结果。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,r.jsx)(s.code,{children:"google_travel_time.get_travel_times"}),"。将结果存储在响应变量中，以便在后续步骤中使用："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: google_travel_time.get_travel_times"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    config_entry_id: "013713c172577bada2874a32dbe44feb"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    origin: "1600 Amphitheatre Parkway, Mountain View, CA"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    destination: "1 Infinite Loop, Cupertino, CA"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: travel_times"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["这会获取行程时间并将其存储在 ",(0,r.jsx)(s.code,{children:"travel_times"})," 响应变量中。"]}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"config_entry_id"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：此动作要使用的 Google Maps Travel Time 配置条目。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"origin"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：路线的起点。您可以使用地址、GPS 坐标或实体 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"destination"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：路线的终点。您可以使用地址、GPS 坐标或实体 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"mode"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"driving"}),"）：出行方式。可以是 ",(0,r.jsx)(s.code,{children:"driving"}),"、",(0,r.jsx)(s.code,{children:"walking"})," 或 ",(0,r.jsx)(s.code,{children:"bicycling"})," 之一。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"units"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"metric"}),"）：要使用的单位制。可以是 ",(0,r.jsx)(s.code,{children:"metric"})," 或 ",(0,r.jsx)(s.code,{children:"imperial"})," 之一。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"language"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：响应所使用的语言。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"avoid"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：要避开的路线特征。可以是 ",(0,r.jsx)(s.code,{children:"tolls"}),"、",(0,r.jsx)(s.code,{children:"highways"}),"、",(0,r.jsx)(s.code,{children:"ferries"})," 或 ",(0,r.jsx)(s.code,{children:"indoor"})," 之一。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"travel_routing_preference"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"traffic_aware_optimal"}),"）：计算路线时使用的路线规划偏好。可以是 ",(0,r.jsx)(s.code,{children:"traffic_aware_optimal"}),"、",(0,r.jsx)(s.code,{children:"traffic_aware"})," 或 ",(0,r.jsx)(s.code,{children:"traffic_unaware"})," 之一。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"traffic_model"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：计算驾车路线时使用的交通模型。可以是 ",(0,r.jsx)(s.code,{children:"best_guess"}),"、",(0,r.jsx)(s.code,{children:"pessimistic"})," 或 ",(0,r.jsx)(s.code,{children:"optimistic"})," 之一。当 ",(0,r.jsx)(s.code,{children:"travel_routing_preference"})," 为 ",(0,r.jsx)(s.code,{children:"traffic_unaware"})," 或 ",(0,r.jsx)(s.code,{children:"traffic_aware"})," 时不允许使用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"departure_time"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：期望的出发时间，以时间字符串表示，例如 ",(0,r.jsx)(s.code,{children:"08:00:00"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"response_variable"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：用于存储结果的变量名称。 如果未提供，则不会存储结果。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"响应数据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,r.jsxs)(s.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["响应数据是一个包含 ",(0,r.jsx)(s.code,{children:"routes"})," 列表的映射。每条路线具有以下字段："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"duration"}),"：以秒为单位的行程时间。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"duration_text"}),"：以易读文本表示的行程时间，例如 ",(0,r.jsx)(s.code,{children:"27 mins"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"static_duration_text"}),"：不含交通状况的行程时间，以易读文本表示。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"distance_meters"}),"：以米为单位的距离。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"distance_text"}),"：以易读文本表示的距离，例如 ",(0,r.jsx)(s.code,{children:"15.2 km"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"亲自试一试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/google_travel_time.get_transit_times/index.html",children:"获取公交出行时间"}),"：使用公共交通检索两个地点之间的路线备选方案和出行时间。"]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fgoogle_travel_time.get_travel_times.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"获取行程时间",headingTitle:"获取行程时间",frontmatter:{title:"获取行程时间",action:"google_travel_time.get_travel_times",domain:"google_travel_time",response:"required",description:"获取两个地点之间的路线备选方案和行程时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["google_travel_time.get_transit_times"],search:!1},description:"获取两个地点之间的路线备选方案和行程时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);