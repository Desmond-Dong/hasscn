"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jqr"],{SM(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"获取空气质量预报",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取空气质量预报",children:"#"}),"获取空气质量预报"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"获取空气质量预报"}),"动作返回某个位置预报的美国 EPA 空气质量指数，可按小时获取最多 85 小时，或按天获取四天。在该指数中，数值越高表示空气越差，50 以内的数值被视为良好。完整量表请参阅 AirNow 上的 ",(0,i.jsx)(s.a,{href:"https://www.airnow.gov/aqi/aqi-basics/",rel:"noopener noreferrer",target:"_blank",children:"AQI basics"}),"。例如，可以在空气清洁时给房屋通风，或在臭氧或颗粒物浓度升高之前提醒敏感人群。"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 不将预报保存在实体中，因此未来数小时和数天的数据可通过",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"响应数据"}),"获取。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{id:"targets"}),`
`,(0,i.jsx)(s.a,{id:"targets-of-the-action"})]}),`
`,(0,i.jsxs)(s.h2,{id:"动作的目标",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,i.jsx)(s.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Foreca weather entity 运行动作。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：一个特定的 Foreca weather entity，例如 ",(0,i.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备"}),"：属于某设备的所有 Foreca weather entity。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 Foreca weather entity。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 Foreca weather entity。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 Foreca weather entity。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,i.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["要排除其中某些实体，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 Foreca weather entity。"]}),`
`,(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(s.p,{children:"要从自动化或脚本中获取空气质量预报："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(s.strong,{children:"Create automation"})," > ",(0,i.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果你在创建新的自动化，请在 ",(0,i.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择要读取的数据。在 ",(0,i.jsx)(s.strong,{children:"By target"})," 下（参见",(0,i.jsx)(s.a,{href:"#targets",children:"目标"}),"），选择你想要获取预报的位置对应的 Foreca 天气实体。你也可以选择一个区域、设备或标签。"]}),`
`,(0,i.jsxs)(s.li,{children:["在该目标显示的动作中，选择 ",(0,i.jsx)(s.strong,{children:"Get air quality forecast"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择要获取的 ",(0,i.jsx)(s.strong,{children:"Forecast type"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Response variable"})," 字段中，输入一个用于存储数据的名称，例如 ",(0,i.jsx)(s.code,{children:"air_quality"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Forecast type"})}),"（必需）：要返回的预报。",(0,i.jsx)(s.strong,{children:"Daily"})," 或 ",(0,i.jsx)(s.strong,{children:"Hourly"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,i.jsx)(s.code,{children:"foreca.get_air_quality_forecast"}),"。由于该动作会返回数据，请使用 ",(0,i.jsx)(s.code,{children:"response_variable"})," 来捕获结果。一个基本示例如下："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: foreca.get_air_quality_forecast"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: weather.home"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    type: hourly"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: air_quality"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"type"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：要返回的预报。",(0,i.jsx)(s.code,{children:"daily"})," 或 ",(0,i.jsx)(s.code,{children:"hourly"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"响应数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,i.jsxs)(s.p,{children:["响应是一个以目标天气实体为键的映射，每个实体包含一个 ",(0,i.jsx)(s.code,{children:"forecast"})," 字段。",(0,i.jsx)(s.code,{children:"forecast"})," 字段是一个列表，每小时（最多 85 小时）或每天（四天）一个条目。API 返回的没有有效时间的某小时或某天会被省略，因此列表可能会更短。每个条目包括："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"datetime"}),"：该小时的开始时间，或你 Home Assistant 时区中该天的开始时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"aqi"}),"：总体空气质量指数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dominant_pollutant"}),"：决定该指数的污染物：",(0,i.jsx)(s.code,{children:"carbon_monoxide"}),"、",(0,i.jsx)(s.code,{children:"nitrogen_dioxide"}),"、",(0,i.jsx)(s.code,{children:"ozone"}),"、",(0,i.jsx)(s.code,{children:"pm10"}),"、",(0,i.jsx)(s.code,{children:"pm25"})," 或 ",(0,i.jsx)(s.code,{children:"sulphur_dioxide"}),"。当 Foreca 未指明污染物或指明的污染物不在此列表中时，该值为 ",(0,i.jsx)(s.code,{children:"null"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"aqi_co"}),"、",(0,i.jsx)(s.code,{children:"aqi_no2"}),"、",(0,i.jsx)(s.code,{children:"aqi_o3"}),"、",(0,i.jsx)(s.code,{children:"aqi_so2"}),"、",(0,i.jsx)(s.code,{children:"aqi_pm10"})," 和 ",(0,i.jsx)(s.code,{children:"aqi_pm25"}),"：每种污染物的指数。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["对于 ",(0,i.jsx)(s.code,{children:"hourly"})," 预报，响应类似于："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  weather.home:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    forecast:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      - datetime: "2026-11-09T16:00:00+02:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        aqi: 31"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        dominant_pollutant: ozone"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        aqi_co: 1"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        aqi_no2: 4"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        aqi_o3: 31"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        aqi_so2: 0"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        aqi_pm10: 9"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        aqi_pm25: 17"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"注意事项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"每次调用都会从 Foreca Weather API 请求最新数据：它所针对的每个 Foreca 天气实体会产生一个请求，并计入你套餐的每日请求限额。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"亲自试一试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fforeca.get_air_quality_forecast.md"]={toc:[{id:"动作的目标",text:"动作的目标",depth:2},{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"获取空气质量预报",headingTitle:"获取空气质量预报",frontmatter:{title:"获取空气质量预报",action:"foreca.get_air_quality_forecast",domain:"foreca",description:"获取 Foreca 空气质量指数预报，可按小时获取最多 85 小时，或按天获取四天。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"获取 Foreca 空气质量指数预报，可按小时获取最多 85 小时，或按天获取四天。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);