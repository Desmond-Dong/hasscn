"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fj"],{E2(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"在-assist-卫星上提问",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-assist-卫星上提问",children:"#"}),"在 Assist 卫星上提问"]}),`
`,(0,n.jsx)(e.p,{children:"使用此动作在 Assist 卫星上提问，监听响应，并将其与可能的答案列表进行匹配。匹配到的答案会返回到响应变量中，以便你决定在自动化或脚本中接下来要做什么。"}),`
`,(0,n.jsxs)(e.p,{children:["如果你以文本形式提供问题，卫星会使用其配置的",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"管道"}),"的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/tts/index.html",children:"文本转语音"}),"系统将其转换为音频。响应会使用同一管道的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/stt/index.html",children:"语音转文本"}),"系统进行转写。"]}),`
`,(0,n.jsx)(e.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,n.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要从自动化或脚本中提问："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开现有自动化或脚本，或选择 ",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果你要设置新自动化，请在 ",(0,n.jsx)(e.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"则执行"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["搜索并选择 ",(0,n.jsx)(e.strong,{children:"在 Assist 卫星上提问"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择要在其上提问的 ",(0,n.jsx)(e.strong,{children:"实体"}),"，设置 ",(0,n.jsx)(e.strong,{children:"问题"}),"，并添加可能的 ",(0,n.jsx)(e.strong,{children:"答案"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["此动作不支持目标。在 UI 中，你在 ",(0,n.jsx)(e.strong,{children:"实体"})," 字段中选择卫星。"]}),`
`,(0,n.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"实体"})}),"（必需）：要在其上提问的 Assist 卫星。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"问题"})}),"（可选）：要提问的问题。卫星会使用文本转语音将其朗读出来。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"问题媒体 ID"})}),"（可选）：用于代替文本转语音来提问的媒体 ID。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"答案"})}),"（可选）：用于与响应进行匹配的可能答案。每个答案都有一个 ID 和一组句子模板。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"预播报"})}),"（可选）：在提问前播放声音。默认开启。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"预播报媒体 ID"})}),"（可选）：用于在提问前代替默认提示音播放的自定义媒体 ID。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此动作称为 ",(0,n.jsx)(e.code,{children:"assist_satellite.ask_question"}),"。将卫星作为 ",(0,n.jsx)(e.code,{children:"entity_id"})," 传入，并将结果存储在响应变量中："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: assist_satellite.ask_question"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: assist_satellite.kitchen"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    question: What kind of music would you like to listen to?"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    answers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - id: jazz"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        sentences:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          - "[some] jazz [music] [please]"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - something spicy"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - id: rock"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        sentences:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          - "[some] rock [music] [please]"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - something with a beat"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: answer"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这会在 ",(0,n.jsx)(e.code,{children:"assist_satellite.kitchen"})," 上提问，并将匹配到的答案存储在 ",(0,n.jsx)(e.code,{children:"answer"})," 响应变量中。"]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"entity_id"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，必需）：要在其上提问的 Assist 卫星。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"question"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：要提问的问题。卫星会使用文本转语音将其朗读出来。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"question_media_id"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：用于代替文本转语音来提问的媒体 ID。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"answers"})}),"（",(0,n.jsx)(e.code,{children:"list"}),"，可选）：用于与响应进行匹配的可能答案。每个答案都有一个 id 和一组句子。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"preannounce"})}),"（",(0,n.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"true"}),"）：在提问前播放声音。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"preannounce_media_id"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：用于在提问前代替默认提示音播放的自定义媒体 ID。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"answers"})," 中的每个条目具有以下结构："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"id"}),"：答案的唯一标识符，当响应匹配时会返回该标识符。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"sentences"}),"：用于与响应进行匹配的",(0,n.jsx)(e.a,{href:"https://contributors.home-assistant.io/translate/voice/template-syntax/#template-syntax",rel:"noopener noreferrer",target:"_blank",children:"句子模板"}),"列表。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["句子模板可以包含通配符 ",(0,n.jsx)(e.code,{children:"{slots}"}),"，用于捕获响应的一部分。例如，",(0,n.jsx)(e.code,{children:"play {album} by {artist}"}),' 会匹配 "play the white album by the beatles"，将 "the white album" 存储在 ',(0,n.jsx)(e.code,{children:"slots.album"}),' 中，并将 "the beatles" 存储在 ',(0,n.jsx)(e.code,{children:"slots.artist"})," 中。"]}),`
`,(0,n.jsxs)(e.h2,{id:"响应数据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,n.jsxs)(e.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"此动作会在响应变量中返回匹配到的答案，包含以下字段："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"id"}),"：匹配答案的 ID，如果没有匹配项则为空。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"sentence"}),"：响应的转写文本。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"slots"}),"：匹配句子中任何通配符 ",(0,n.jsx)(e.code,{children:"{slots}"})," 捕获的值。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果省略 ",(0,n.jsx)(e.code,{children:"answers"}),"，此动作不会尝试匹配任何内容，转写后的响应可在 ",(0,n.jsx)(e.code,{children:"sentence"})," 中获取。"]}),`
`,(0,n.jsxs)(e.h2,{id:"注意事项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["默认会在提问前播放提示音。要使用自己的声音，请设置预播报媒体 ID。要关闭提示音，请将 preannounce 设置为 ",(0,n.jsx)(e.code,{children:"false"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["与大多数动作不同，此动作将卫星作为 ",(0,n.jsx)(e.code,{children:"entity_id"})," 值，而不是目标。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/assist_satellite.announce/index.html",children:"在卫星设备上播报"}),"：在 Assist 卫星设备上播报一条消息。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/assist_satellite.start_conversation/index.html",children:"在卫星设备上开始对话"}),"：从 Assist 卫星设备开始一段对话。"]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fassist_satellite.ask_question.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"在 Assist 卫星上提问",headingTitle:"在 Assist 卫星上提问",frontmatter:{title:"在 Assist 卫星上提问",action:"assist_satellite.ask_question",domain:"assist_satellite",response:"required",description:"在 Assist 卫星上提问并获取响应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["assist_satellite.announce","assist_satellite.start_conversation"],search:!1},description:"在 Assist 卫星上提问并获取响应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);