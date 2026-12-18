"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0d"],{tD(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),d=i.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"解析食材",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析食材",children:"#"}),"解析食材"]}),`
`,(0,n.jsx)(s.p,{children:"使用此动作解析来自 Mealie 的食材，使用选项中设置的识别方法，尝试在您的食品项目中找到匹配项并识别数量和单位。"}),`
`,(0,n.jsx)(s.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(s.p,{children:"要从自动化或脚本中解析食材："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,n.jsx)(s.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在搜索框中，搜索并选择 ",(0,n.jsx)(s.strong,{children:"Mealie: Parse ingredient"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您要使用的 ",(0,n.jsx)(s.strong,{children:"Mealie 实例"}),"，并输入您要解析的食材，例如 ",(0,n.jsx)(s.code,{children:"1 kg bananas"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"响应变量"})," 字段中，输入一个名称来存储数据，例如 ",(0,n.jsx)(s.code,{children:"ingredient"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Mealie instance"})}),"：用于解析食材的 Mealie 实例。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Ingredient"})}),"（必需）：要在您的食品项目中查找匹配项并识别数量和单位的食材。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，此动作称为 ",(0,n.jsx)(s.code,{children:"mealie.parse_ingredient"}),"。将结果存储在响应变量中，以便您可以在后续步骤中使用它："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: mealie.parse_ingredient"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    config_entry_id: YOUR_MEALIE_CONFIG_ENTRY_ID"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    ingredient: "1 kg bananas"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: ingredient"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["这将解析与 ",(0,n.jsx)(s.code,{children:"1 kg bananas"})," 匹配的食品、单位和数量，并附带匹配准确度的置信度评分，然后将其存储在 ",(0,n.jsx)(s.code,{children:"ingredient"})," 响应变量中。"]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"config_entry_id"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：用于解析食材的 Mealie 配置条目的 ID。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"ingredient"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，必需）：要在您的食品项目中查找匹配项并识别数量和单位的食材。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"响应数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,n.jsxs)(s.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"此动作返回解析后的食材、Mealie 对匹配的置信度，以及您发送的文本。最有用的键包括："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"input"}),"：您发送的文本，例如 ",(0,n.jsx)(s.code,{children:"1 kg bananas"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"ingredient.quantity"}),"：数量，例如 ",(0,n.jsx)(s.code,{children:"1.0"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"ingredient.unit.name"}),"：单位，例如 ",(0,n.jsx)(s.code,{children:"kg"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"ingredient.food.name"}),"：匹配的食品，例如 ",(0,n.jsx)(s.code,{children:"bananas"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"ingredient.display"}),"：Mealie 显示的完整食材。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"confidence.average"}),"：Mealie 对匹配的置信度，范围从 ",(0,n.jsx)(s.code,{children:"0"})," 到 ",(0,n.jsx)(s.code,{children:"1"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"confidence.acceptable_confidence"}),"：如果置信度足够高，Mealie 待办事项列表会将该项目作为食品而不是备注添加，则为 ",(0,n.jsx)(s.code,{children:"true"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"了解更多",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["此动作使用 Mealie 集成选项中设置的 ",(0,n.jsx)(s.strong,{children:"识别方法"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"acceptable_confidence"})," 使用与 Mealie 待办事项列表相同的检查。当 ",(0,n.jsx)(s.strong,{children:"识别新项目中的食品"})," 开启时，只有当 ",(0,n.jsx)(s.code,{children:"acceptable_confidence"})," 为 ",(0,n.jsx)(s.code,{children:"true"})," 时，项目才会作为带有单独数量和单位的食品添加。否则，它将作为备注添加。"]}),`
`,(0,n.jsx)(s.li,{children:"如果 Mealie 完全无法解析文本，此动作将失败并显示消息“Mealie could not parse the ingredient.”。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,n.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/mealie.add_ingredient/index.html",children:"添加食材"}),"：向 Mealie 添加一种食材。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/mealie.get_recipe/index.html",children:"获取食谱"}),"：通过 ID 或 slug 获取 Mealie 食谱。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/mealie.get_shopping_list_items/index.html",children:"获取购物清单项目"}),"：获取 Mealie 购物清单上的项目。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/todo.add_item/index.html",children:"添加待办列表项"}),"：向待办列表添加一个新项目。"]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fmealie.parse_ingredient.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"了解更多",text:"了解更多",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"解析食材",headingTitle:"解析食材",frontmatter:{title:"解析食材",action:"mealie.parse_ingredient",domain:"mealie",response:"required",description:"解析来自 Mealie 的食材，尝试匹配食品项目、数量和单位。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["mealie.add_ingredient","mealie.get_recipe","mealie.get_shopping_list_items","todo.add_item"],search:!1},description:"解析来自 Mealie 的食材，尝试匹配食品项目、数量和单位。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);