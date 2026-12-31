"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7qa"],{AF(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"获取-recorder-历史记录",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取-recorder-历史记录",children:"#"}),"获取 Recorder 历史记录"]}),`
`,(0,i.jsx)(s.p,{children:"使用此动作可以检索一个或多个实体在一段时间内的已记录状态历史。当自动化或脚本需要原始的历史状态转换时，这非常有用，例如用于检测序列、计算持续时间，或基于过去的状态应用自定义逻辑。"}),`
`,(0,i.jsx)(s.p,{children:"此动作将结果返回到响应变量中，您可以在同一自动化或脚本的后续步骤中使用它。"}),`
`,(0,i.jsx)(s.p,{children:"只有拥有管理员权限的用户才能运行此动作。"}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
历史记录从 recorder 数据库中检索，并受您的 recorder 保留期限限制（`,(0,i.jsx)(s.a,{href:"/home-assistant/integrations/recorder/index.html#purge_keep_days",children:(0,i.jsx)(s.code,{children:"purge_keep_days"})}),"，默认为 10 天）。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(s.p,{children:"要从自动化或脚本中获取历史记录："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,i.jsx)(s.strong,{children:"Create automation"})," > ",(0,i.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,i.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["从动作列表中搜索并选择 ",(0,i.jsx)(s.strong,{children:"Get Recorder history"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"设置您想要使用的选项。"}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Response variable"})," 中，输入一个变量名来存储结果，例如 ",(0,i.jsx)(s.code,{children:"entity_history"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Entities"})}),"：要返回历史记录的实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Start time"})}),"：返回历史记录的时间段的开始时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"End time"})}),"（可选）：返回历史记录的时间段的结束时间。如果省略，则返回从开始时间起的所有历史记录。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Allow truncation"})}),"（可选）：当实体超过已记录状态更改的限制时，截断返回的历史记录而不是引发错误。该限制适用于已记录的状态更改，而不是返回的片段。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,i.jsx)(s.code,{children:"recorder.get_history"}),"。将结果存储在响应变量中，以便在后续步骤中使用："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: recorder.get_history"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - input_boolean.away_mode"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - sensor.hvac_action"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    start_time: "2025-10-06 11:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    end_time: "2025-10-06 12:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: entity_history"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"entity_id"})}),"（",(0,i.jsx)(s.code,{children:"list"}),"，必需）：要返回历史记录的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"start_time"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：历史记录查询的开始时间，例如 2025-10-06 11:00:00。必须是过去的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"end_time"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：历史记录查询的结束时间。如果省略，则返回从开始时间起的所有历史记录。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"allow_truncation"})}),"（",(0,i.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,i.jsx)(s.code,{children:"false"}),"）：当实体超过已记录状态更改的限制时，截断返回的历史记录而不是引发错误。该限制适用于已记录的状态更改，而不是返回的片段。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"响应数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,i.jsxs)(s.p,{children:["此动作返回一个嵌套的 ",(0,i.jsx)(s.code,{children:"history"})," 映射，其中仅包含有可用已记录历史的实体和时间跨度。每个实体包含一个状态片段列表："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"start"}),"：状态片段的开始时间戳（ISO 8601 UTC）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"end"}),"：状态片段的结束时间戳（ISO 8601 UTC）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state"}),"：此片段期间的状态值。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当启用 ",(0,i.jsx)(s.code,{children:"allow_truncation: true"})," 时，响应还会包含一个 ",(0,i.jsx)(s.code,{children:"truncated"})," 列表，其中包含其已记录历史被截断的实体的实体 ID（如果没有实体被截断，则为空列表）。"]}),`
`,(0,i.jsx)(s.p,{children:"响应示例如下："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"history"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  input_boolean.away_mode"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"start"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-10-06T11:00:00+00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      end"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-10-06T11:02:30.052671+00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"start"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-10-06T11:02:30.052671+00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      end"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-10-06T12:00:00+00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sensor.hvac_action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"start"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-10-06T11:00:00+00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      end"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2025-10-06T12:00:00+00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "idle"'})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"须知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"连续重复状态：在 Home Assistant 重启或频繁的传感器报告期间记录的连续重复状态值会被合并为一个连续的状态跨度。"}),`
`,(0,i.jsxs)(s.li,{children:["时间戳钳制：如果实体在 ",(0,i.jsx)(s.code,{children:"start_time"})," 之前就已建立状态，其 ",(0,i.jsx)(s.code,{children:"start"})," 时间戳会被钳制为 ",(0,i.jsx)(s.code,{children:"start_time"}),"，以便所有返回的片段都整齐地落在请求的时间窗口内。"]}),`
`,(0,i.jsxs)(s.li,{children:["限制与截断：每个实体的上限为 1,000 条记录。为防止自动化在部分数据上静默运行，如果数据库查询超过 1,000 条已记录更改，此动作默认会引发错误。当设置 ",(0,i.jsx)(s.code,{children:"allow_truncation: true"})," 时，结果会在限制处被截断，这可能仅覆盖请求时间窗口的较早部分，并且在合并重复状态后导致少于 1,000 个片段。"]}),`
`,(0,i.jsxs)(s.li,{children:["强制更新：使用 ",(0,i.jsx)(s.a,{href:"https://contributors.home-assistant.io/core/entities/state-updates/#force-update",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.code,{children:"force_update"})})," 的实体在每次更新时都会记录一行，即使其状态没有变化。它们会比其返回的历史记录所显示的更早达到限制，这可能导致返回的片段远少于 1,000 个。"]}),`
`,(0,i.jsx)(s.li,{children:"属性：仅返回状态值；不包含状态属性。"}),`
`,(0,i.jsxs)(s.li,{children:["统计数据与状态历史：要检索周期性聚合的统计数据（例如最小值、最大值、平均值或总和）而不是原始状态转换，请改用 ",(0,i.jsx)(s.a,{href:"/home-assistant/actions/recorder.get_statistics/index.html",children:(0,i.jsx)(s.code,{children:"recorder.get_statistics"})})," 动作。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/recorder.get_statistics/index.html",children:"获取 Recorder 统计数据"}),"：获取一个或多个实体的长期统计数据。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/recorder.purge/index.html",children:"清理 Recorder 数据库"}),"：从 Recorder 数据库中清理旧数据。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/recorder.purge_entities/index.html",children:"清除 Recorder 实体"}),"：删除特定实体、域或匹配模式所对应的已记录数据。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/recorder.enable/index.html",children:"启用 Recorder"}),"：恢复将事件和状态变化记录到数据库。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/recorder.disable/index.html",children:"禁用 Recorder"}),"：停止将事件和状态变更记录到数据库中。"]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Factions%2Frecorder.get_history.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"须知",text:"须知",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"获取 Recorder 历史记录",headingTitle:"获取 Recorder 历史记录",frontmatter:{title:"获取 Recorder 历史记录",action:"recorder.get_history",domain:"recorder",description:"检索一个或多个实体的状态历史记录。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["recorder.get_statistics","recorder.purge","recorder.purge_entities","recorder.enable","recorder.disable"],search:!1},description:"检索一个或多个实体的状态历史记录。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);