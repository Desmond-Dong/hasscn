"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wbn"],{GO(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),d=i.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"更新每日任务",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新每日任务",children:"#"}),"更新每日任务"]}),`
`,(0,r.jsx)(e.p,{children:"使用此动作可为选定的 Habitica 角色更新特定的每日任务。"}),`
`,(0,r.jsx)(e.p,{children:"此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。"}),`
`,(0,r.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(e.p,{children:"要从自动化或脚本中更新每日任务："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,r.jsx)(e.strong,{children:"创建自动化"})," > ",(0,r.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果你正在设置新的自动化，请在 ",(0,r.jsx)(e.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器。它们在其它对象调用时运行。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"则执行"})," 部分，选择 ",(0,r.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在搜索框中，搜索并选择 ",(0,r.jsx)(e.strong,{children:"Habitica：更新每日任务"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择角色的 ",(0,r.jsx)(e.strong,{children:"配置条目"})," 以及要更新的每日任务的 ",(0,r.jsx)(e.strong,{children:"任务名称"}),"。然后设置你想要更改的值。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。"}),`
`,(0,r.jsxs)(e.h2,{id:"界面中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"选择角色"})}),"（必需）：拥有该每日任务的 Habitica 角色。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"任务名称"})}),"（必需）：要更新的每日任务，可通过名称、任务 ID 或别名指定。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"重命名"})}),"（可选）：该每日任务的新标题。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"备注"})}),"（可选）：该每日任务的新备注。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"添加清单项"})}),"（可选）：要添加到每日任务清单的项目。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"删除项"})}),"（可选）：从每日任务的清单中移除项目。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"完成项"})}),"（可选）：将每日任务清单中的项目标记为已完成。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"取消完成项"})}),"（可选）：撤销每日任务清单中项目的完成状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"折叠/展开清单"})}),"（可选）：清单是显示为折叠还是展开。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"难度"})}),"（可选）：更新每日任务的难度。可为 trivial、easy、medium 或 hard 之一。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"开始日期"})}),"（可选）：每日任务生效的日期，以及它重复的日期。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"重复间隔"})}),"（可选）：每日任务的重复间隔。可为 daily、weekly、monthly 或 yearly 之一。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"每 X 次重复"})}),"（可选）：根据所选的频率，每日任务每隔多少个间隔重复一次。值为 0 会使每日任务处于非活动状态（灰色每日任务）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"每周重复日"})}),"（可选）：每日任务在一周中重复的日期。当频率为每周时适用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"每月重复日"})}),"（可选）：根据开始日期，每月每日任务是在同一日历日（",(0,r.jsx)(e.code,{children:"day_of_month"}),"）还是同一月的同一星期几（",(0,r.jsx)(e.code,{children:"day_of_week"}),"）重复。当频率为每月时适用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"添加提醒"})}),"（可选）：为每日任务添加提醒。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"移除提醒"})}),"（可选）：从每日任务中移除特定提醒。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"清除所有提醒"})}),"（可选）：从每日任务中移除所有提醒。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"添加标签"})}),"（可选）：为每日任务添加标签。如果标签尚不存在，则会创建它。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"移除标签"})}),"（可选）：从每日任务中移除标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"调整连续记录"})}),"（可选）：调整或重置每日任务的连续记录计数器。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"任务别名"})}),"（可选）：用于代替名称或任务 ID 的别名。仅支持短划线、下划线和字母数字字符。该别名在你所有任务中必须唯一。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，将此动作称为 ",(0,r.jsx)(e.code,{children:"habitica.update_daily"}),"："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: habitica.update_daily"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    task: "Brush teeth"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    priority: medium"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"yaml-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"config_entry"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：拥有该每日任务的 Habitica 角色。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"task"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：要更新的每日任务，可通过名称、任务 ID 或别名指定。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"rename"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：该每日任务的新标题。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"notes"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：该每日任务的新备注。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"add_checklist_item"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：要添加到每日任务清单的项目。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"remove_checklist_item"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：从每日任务的清单中移除项目。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"score_checklist_item"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：将每日任务清单中的项目标记为已完成。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"unscore_checklist_item"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：撤销每日任务清单中项目的完成状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"collapse_checklist"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：清单是显示为折叠还是展开。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"priority"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：更新每日任务的难度。可为 trivial、easy、medium 或 hard 之一。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"start_date"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：每日任务生效的日期，以及它重复的日期。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"frequency"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：每日任务的重复间隔。可为 daily、weekly、monthly 或 yearly 之一。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"every_x"})}),"（",(0,r.jsx)(e.code,{children:"integer"}),"，可选）：根据所选的频率，每日任务每隔多少个间隔重复一次。值为 0 会使每日任务 处于非活动状态（灰色每日任务）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"repeat"})}),"（",(0,r.jsx)(e.code,{children:"list"}),"，可选）：每日任务在一周中重复的日期。当频率为每周时适用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"repeat_monthly"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：根据开始日期，每月每日任务是在同一日历日（day_of_month）还是同一月的 同一星期几（day_of_week）重复。当频率为每月时适用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"reminder"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：为每日任务添加提醒。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"remove_reminder"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：从每日任务中移除特定提醒。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"clear_reminder"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：从每日任务中移除所有提醒。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"tag"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：为每日任务添加标签。如果标签尚不存在，则会创建它。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"remove_tag"})}),"（",(0,r.jsx)(e.code,{children:"[string, list]"}),"，可选）：从每日任务中移除标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"streak"})}),"（",(0,r.jsx)(e.code,{children:"integer"}),"，可选）：调整或重置每日任务的连续记录计数器。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"alias"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：用于代替名称或任务 ID 的别名。仅支持短划线、下划线和字母数字字符。 该别名在你所有任务中必须唯一。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"响应数据",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,r.jsxs)(e.p,{children:["此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"亲自试一试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(d.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fhabitica.update_daily.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:2},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:2},{id:"响应数据",text:"响应数据",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"更新每日任务",headingTitle:"更新每日任务",frontmatter:{title:"更新每日任务",action:"habitica.update_daily",domain:"habitica",response:"optional",description:"为你的 Habitica 角色更新现有的每日任务。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"为你的 Habitica 角色更新现有的每日任务。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:c})}}]);