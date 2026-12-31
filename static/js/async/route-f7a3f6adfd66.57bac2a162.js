"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xk4"],{zb(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"获取能源价格",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取能源价格",children:"#"}),"获取能源价格"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"EnergyZero: Get energy prices"})," 动作会从 EnergyZero 获取您所选时段的动态能源价格。"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以按小时或每 15 分钟的间隔获取市场电价或全包电价。默认情况下，无论您在",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/energyzero/index.html#options",children:"集成选项"}),"中选择了哪种",(0,n.jsx)(s.strong,{children:"电价间隔"}),"，该动作都会返回每小时的市场价格。为此动作选择价格类型或间隔不会更改您的集成选项或传感器。"]}),`
`,(0,n.jsx)(s.p,{children:"例如，您可以使用结果在模板传感器中显示价格。"}),`
`,(0,n.jsx)(s.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要在自动化或脚本中获取能源价格："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(s.strong,{children:"Create automation"})," > ",(0,n.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在创建新的自动化，请在 ",(0,n.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(s.strong,{children:"EnergyZero: Get energy prices"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择要使用的 ",(0,n.jsx)(s.strong,{children:"Config entry"}),"，并选择是否包含增值税（VAT）。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：选择 ",(0,n.jsx)(s.strong,{children:"Price type"})," 和 ",(0,n.jsx)(s.strong,{children:"Interval"}),"，并设置 ",(0,n.jsx)(s.strong,{children:"Start"})," 和 ",(0,n.jsx)(s.strong,{children:"End"}),"。例如，选择 ",(0,n.jsx)(s.strong,{children:"All-in"})," 和 ",(0,n.jsx)(s.strong,{children:"Quarter-hourly"})," 以获取每 15 分钟的全包价格。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。"}),`
`,(0,n.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Config entry"})}),"（必需）：用于此动作的 EnergyZero 配置条目。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Including VAT"})}),"（必需）：打开以在所选的市场价格或全包价格中包含增值税。默认启用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Price type"})}),"（可选）：选择 ",(0,n.jsx)(s.strong,{children:"Market"}),"（默认）以获取市场价格，或选择 ",(0,n.jsx)(s.strong,{children:"All-in"})," 以获取 EnergyZero 的全包价格。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Interval"})}),"（可选）：选择 ",(0,n.jsx)(s.strong,{children:"Hourly"}),"（默认）以获取每小时价格，或选择 ",(0,n.jsx)(s.strong,{children:"Quarter-hourly"})," 以获取每 15 分钟的价格。这与为您的传感器配置的间隔无关。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Start"})}),"（可选）：获取价格的起始日期和时间。如果省略，默认为今天。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"End"})}),"（可选）：获取价格的截止日期和时间。如果省略，默认为今天。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,n.jsx)(s.code,{children:"energyzero.get_energy_prices"}),"。请将结果存储在响应变量中，以便在后续步骤中使用："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: energyzero.get_energy_prices"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    config_entry: YOUR_CONFIG_ENTRY_ID"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    incl_vat: true"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: energy_prices"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["这会获取今天的每小时市场价格（包含增值税）。要获取每 15 分钟的全包价格，请在 ",(0,n.jsx)(s.code,{children:"data"})," 下添加 ",(0,n.jsx)(s.code,{children:"price_type: all_in"})," 和 ",(0,n.jsx)(s.code,{children:"interval: quarter"}),"。将 ",(0,n.jsx)(s.code,{children:"incl_vat: false"})," 设置为在任一价格类型中排除增值税。"]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"config_entry"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：用于此动作的 EnergyZero 配置条目。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"incl_vat"})}),"（",(0,n.jsx)(s.code,{children:"boolean"}),"，必需，默认 ",(0,n.jsx)(s.code,{children:"true"}),"）：设置为 true 以在所选的市场价格或全包价格中包含增值税，设置为 false 以排除增值税。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"price_type"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(s.code,{children:"market"}),"）：要获取的电价类型：",(0,n.jsx)(s.code,{children:"market"})," 表示市场价格，",(0,n.jsx)(s.code,{children:"all_in"})," 表示 EnergyZero 的全包价格。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"interval"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(s.code,{children:"hour"}),"）：电价间隔：",(0,n.jsx)(s.code,{children:"hour"})," 表示每小时价格，",(0,n.jsx)(s.code,{children:"quarter"})," 表示每 15 分钟的价格。这与为您的传感器配置的间隔无关。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"start"})}),"（",(0,n.jsx)(s.code,{children:"datetime"}),"，可选）：获取价格的起始日期和时间。如果省略，默认为今天。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"end"})}),"（",(0,n.jsx)(s.code,{children:"datetime"}),"，可选）：获取价格的截止日期和时间。如果省略，默认为今天。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"响应数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,n.jsxs)(s.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["响应包含所选价格类型和间隔的 ",(0,n.jsx)(s.code,{children:"prices"})," 列表。每个条目包含以下字段："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"timestamp"}),": 价格适用的日期和时间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"price"}),": 该时间戳的能源价格。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"响应的简短示例如下："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"prices"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"timestamp"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2023-09-25 03:00:00+00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    price"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.05"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"timestamp"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2023-09-25 04:00:00+00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    price"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.12"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"亲自试一试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,n.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,n.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/energyzero.get_gas_prices/index.html",children:"获取燃气价格"}),"：从 EnergyZero 请求燃气价格。"]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fenergyzero.get_energy_prices.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"获取能源价格",headingTitle:"获取能源价格",frontmatter:{title:"获取能源价格",action:"energyzero.get_energy_prices",domain:"energyzero",response:"required",description:"从 EnergyZero 请求能源价格。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["energyzero.get_gas_prices"],search:!1},description:"从 EnergyZero 请求能源价格。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);