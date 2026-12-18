"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["i6v"],{BiM(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),a=n.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"获取天气预报",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取天气预报",children:"#"}),"获取天气预报"]}),`
`,(0,r.jsx)(s.p,{children:"使用此动作可以从 Environment Canada 获取你的某个天气实体的原始天气预报数据。它会同时返回每日天气预报和每小时天气预报，你可以在同一个自动化或脚本的后续步骤中使用这些数据，例如构建一个包含即将到来天气状况的模板传感器。"}),`
`,(0,r.jsx)(s.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,r.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要在自动化或脚本中获取天气预报："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,r.jsx)(s.strong,{children:"Create automation"})," > ",(0,r.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果你正在设置新的自动化，请在 ",(0,r.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择你想要控制的对象。在 ",(0,r.jsx)(s.strong,{children:"By target"})," 下（参见",(0,r.jsx)(s.a,{href:"#targets",children:"目标（Targets）"}),"），选择你想要读取的天气实体。"]}),`
`,(0,r.jsxs)(s.li,{children:["在该目标显示的动作中，在 ",(0,r.jsx)(s.strong,{children:"Environment Canada"})," 下，选择 ",(0,r.jsx)(s.strong,{children:"Get forecasts"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Response variable"})," 字段中，输入一个用于存储数据的名称，例如 ",(0,r.jsx)(s.code,{children:"forecasts"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsx)(s.p,{children:"此动作在 UI 中没有其他选项。"}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,r.jsx)(s.code,{children:"environment_canada.get_forecasts"}),"。将结果存储在响应变量中，以便在后续步骤中使用："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: environment_canada.get_forecasts"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: weather.home"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: forecasts"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["这会将 ",(0,r.jsx)(s.code,{children:"weather.home"})," 的每日和每小时天气预报存储在 ",(0,r.jsx)(s.code,{children:"forecasts"})," 中。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{id:"targets"}),`
`,(0,r.jsx)(s.a,{id:"targets-of-the-action"})]}),`
`,(0,r.jsxs)(s.h2,{id:"动作的目标",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,r.jsx)(s.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 weather 实体 运行动作。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：一个特定的 weather 实体，例如 ",(0,r.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备"}),"：属于某设备的所有 weather 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 weather 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 weather 实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 weather 实体。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,r.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["要排除其中某些实体，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 weather 实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"响应数据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,r.jsxs)(s.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"响应以每个目标天气实体的实体 ID 为键。对于每个实体，响应包含两个列表："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"daily_forecast"}),"：每日天气预报条目。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"hourly_forecast"}),"：每小时天气预报条目。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["每个条目都有一个 ",(0,r.jsx)(s.code,{children:"timestamp"})," 字段，以及 Environment Canada 提供的天气预报字段，例如 ",(0,r.jsx)(s.code,{children:"text_summary"}),"、",(0,r.jsx)(s.code,{children:"temperature"})," 和降水概率。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"weather.home"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  daily_forecast"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"timestamp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2024-01-01T12:00:00+00:00"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text_summary"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Sunny"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      temperature"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  hourly_forecast"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"timestamp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2024-01-01T13:00:00+00:00"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      temperature"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"亲自试一试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(a.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/environment_canada.get_alerts/index.html",children:"获取预警"}),"：获取某个 Environment Canada 位置的当前天气预警。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/environment_canada.get_precipitation_forecast/index.html",children:"获取降水预报"}),"：检索某个 Environment Canada 位置的降水预报序列。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/environment_canada.set_radar_type/index.html",children:"设置雷达类型"}),"：设置 Environment Canada 雷达摄像头显示的雷达图像类型。"]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fenvironment_canada.get_forecasts.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"动作的目标",text:"动作的目标",depth:2},{id:"响应数据",text:"响应数据",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"获取天气预报",headingTitle:"获取天气预报",frontmatter:{title:"获取天气预报",action:"environment_canada.get_forecasts",domain:"environment_canada",response:"required",description:"从 Environment Canada 获取原始的每日和每小时天气预报数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["environment_canada.get_alerts","environment_canada.get_precipitation_forecast","environment_canada.set_radar_type"],search:!1},description:"从 Environment Canada 获取原始的每日和每小时天气预报数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:l})}}]);