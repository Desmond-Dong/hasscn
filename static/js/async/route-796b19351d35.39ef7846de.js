"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["d2"],{PG(e,r,n){n.N(r);var s=n.r("X1"),t=n.r("l");function i(e){let r={a:"a",center:"center",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components},n=r["lite-youtube"];return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"20258ai-之夏-️",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#20258ai-之夏-️",children:"#"}),"2025.8：AI 之夏 ☀️"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(n,{videoid:"gNtNOtsTH1w",videotitle:"Home Assistant 2025.8 Release Party"})}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 2025.8！🎉"}),`
`,(0,s.jsxs)(r.p,{children:["在世界大部分地区，夏季模式正全面展开！☀️ ",(0,s.jsx)(r.a,{href:"https://www.openhomefoundation.org/",rel:"noopener noreferrer",target:"_blank",children:"Open Home Foundation"})," 的许多成员以及我们的许多贡献者正在享受工作与开源之外的应得假期。希望你也正在享受一个应得的假期！🏖️"]}),`
`,(0,s.jsxs)(r.p,{children:["无论是否有暑假，我们目前都在为下一次",(0,s.jsx)(r.strong,{children:"产品发布"}),"而忙碌！如果你错过了消息，本周三，8 月 13 日（太平洋时间 12:00，美国东部时间 15:00，欧洲中部时间 21:00），我们将进行",(0,s.jsx)(r.a,{href:"https://www.youtube.com/watch?v=Z-pUkM6XIuA",rel:"noopener noreferrer",target:"_blank",children:"一场额外的直播，宣布 Home Assistant Connect 系列中的下一个重磅产品"}),"！记得",(0,s.jsx)(r.a,{href:"https://www.youtube.com/watch?v=Z-pUkM6XIuA",rel:"noopener noreferrer",target:"_blank",children:"前往 YouTube 点击提醒按钮"}),"，以免错过！",(0,s.jsx)(r.strong,{children:"Z-Wave 并没有消亡！"}),"🌊"]}),`
`,(0,s.jsx)(r.p,{children:"好了，进入正题！我们在夏天也没有停下脚步，很高兴为大家带来 Home Assistant 的 8 月版本！"}),`
`,(0,s.jsx)(r.p,{children:"先从这个版本中我个人最喜欢的功能说起：查看分组（例如灯光分组辅助元素）时的改进体验。💡 在查看此类分组实体时，你现在可以直接在该对话框中控制该分组的各个成员。超级实用！我很确定在我们家会经常用到它。"}),`
`,(0,s.jsxs)(r.p,{children:["但正如版本标题所示，本次发布为 Home Assistant 带来了新 AI 机遇的重要基石：",(0,s.jsx)(r.strong,{children:"AI 任务（AI Tasks）"}),`。
可以把它看作是一种将任务委托给 AI 并以结构化方式返回任务结果以便使用的方法。听起来有点抽象？
那就深入阅读下面的发布说明吧！`]}),`
`,(0,s.jsx)(r.p,{children:"祝使用愉快！"}),`
`,(0,s.jsx)(r.p,{children:"../Frenck"}),`
`,`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"#ai-in-home-assistant-in-2025",children:"2025 年 Home Assistant 中的 AI"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#streaming-text-to-speech-for-home-assistant-link",children:"Home Assistant Link 的流式文本转语音"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#integrate-ai-into-your-workflow-using-ai-task",children:"使用 AI 任务将 AI 集成到你的工作流中"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#work-faster-with-suggest-with-ai-buttons",children:'使用"AI 建议"按钮更快地工作'})}),`
`]}),`
`]}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#area-dashboard-improvements",children:"区域仪表盘改进"})}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"#integrations",children:"集成"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#new-integrations",children:"新集成"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#noteworthy-improvements-to-existing-integrations",children:"现有集成的显著改进"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#integration-quality-scale-achievements",children:"集成质量分级成就"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#now-available-to-set-up-from-the-ui",children:"现已支持从 UI 设置"})}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"#other-noteworthy-changes",children:"其他显著变化"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#control-individual-members-of-a-group",children:"控制分组的各个成员"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#weekdays-in-time-trigger",children:"时间触发器中的星期几"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#energy-flow-on-your-energy-dashboard",children:"能源仪表盘上的能源流向"})}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"#patch-releases",children:"补丁版本"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#202581---august-11",children:"2025.8.1 - 8 月 11 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#202582---august-15",children:"2025.8.2 - 8 月 15 日"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#202583---august-21",children:"2025.8.3 - 8 月 21 日"})}),`
`]}),`
`]}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#need-help-join-the-community",children:"需要帮助？加入社区！"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#backward-incompatible-changes",children:"向后不兼容的变更"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"#all-changes",children:"全部变更"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"2025-年-home-assistant-中的-ai",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2025-年-home-assistant-中的-ai",children:"#"}),"2025 年 Home Assistant 中的 AI"]}),`
`,(0,s.jsxs)(r.p,{children:["我们在 Home Assistant 2023.2 中推出了首个 AI 集成，用户可以让 OpenAI 处理他们与 Home Assistant Voice 的交互。从那时起，AI 在 Home Assistant 社区中因",(0,s.jsx)(r.em,{children:"各种各样"}),"的使用场景而大受欢迎。洗衣完成时的有趣通知、分析摄像头上正在发生的事情，或者在 AI 判断出",(0,s.jsx)(r.a,{href:"https://www.reddit.com/r/homeautomation/comments/1at0re0/out_of_my_42_automations_this_is_my_best_one_by/",rel:"noopener noreferrer",target:"_blank",children:"这是一首乡村歌曲"}),"时跳过它 😅。"]}),`
`,(0,s.jsx)(r.p,{children:"尽管 AI 让许多人兴奋不已，但仍有一些人不希望在自己的智能家居中使用这项技术。我们希望尊重每个人的选择，无论是否使用 AI。除非你设置了 AI 集成并配置了某些特定设置，否则这些功能不会出现。"}),`
`,(0,s.jsxs)(r.p,{children:["去年，我们坐下来研究如何让所有这些复杂难实现的使用场景对每个人都触手可及。由此产生的第一个成果是",(0,s.jsx)(r.a,{href:"/home-assistant/blog/2025-07-02-release-20257/index.html#integration-sub-entries",children:"集成子条目"}),"，我们在上一个版本中发布了它。它允许用户",(0,s.jsx)(r.em,{children:"只需一次"}),"配置 Ollama 服务器或 OpenAI 的 API 密钥，然后使用不同的模型或配置创建多个不同的代理。在本版本中，我们通过这些新的 AI 集成子条目构建了两项可选启用的新功能：",(0,s.jsx)(r.em,{children:"AI 任务"}),"和",(0,s.jsx)(r.em,{children:"AI 建议"}),"。我们还推出了一个新集成 OpenRouter，它是一个统一的 LLM 接口，可访问 400 多个额外的 LLM 模型。"]}),`
`,(0,s.jsxs)(r.p,{children:["非常感谢我们的 AI 社区贡献者：",(0,s.jsx)(r.a,{href:"https://github.com/AllenPorter",rel:"noopener noreferrer",target:"_blank",children:"@AllenPorter"}),"、",(0,s.jsx)(r.a,{href:"https://github.com/shulyaka",rel:"noopener noreferrer",target:"_blank",children:"@shulyaka"}),"、",(0,s.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"}),"、",(0,s.jsx)(r.a,{href:"https://github.com/IvanLH",rel:"noopener noreferrer",target:"_blank",children:"@IvanLH"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"}),"！"]}),`
`,(0,s.jsxs)(r.h3,{id:"home-assistant-link-的流式文本转语音",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-link-的流式文本转语音",children:"#"}),"Home Assistant Link 的流式文本转语音"]}),`
`,(0,s.jsx)(r.p,{children:"当你使用 Home Assistant Voice 与 AI 对话时，能做的远不止控制你的家。LLM 可以总结你家的状态，而且使用 Google 和 OpenAI 的 LLM 时，它们可以搜索网络，用最新的信息回答你的问题。这很棒，但这些回答可能会相当长。以前，语音响应要等 AI 生成完整个答案后才会开始，因此较长的回复意味着更长的等待时间才能听到任何内容。"}),`
`,(0,s.jsxs)(r.p,{children:["当用户等待 Home Assistant Voice 响应时，漫长的等待时间会严重影响体验。我们全面改造了 Home Assistant，使我们的文本转语音系统可以在完整响应生成完毕之前就开始生成响应音频。上个版本我们为本地文本转语音系统 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/create-link/?redirect=supervisor_addon&addon=core_piper",rel:"noopener noreferrer",target:"_blank",children:"Piper"})," 推出了此功能。在本版本中，我们将此功能提供给 ",(0,s.jsx)(r.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud）中包含的语音——这是支持 Home Assistant 项目的最佳方式。"]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(n,{videoid:"AZ0-8wW0UL4",videotitle:"Streaming Text-to-Speech with Home Assistant Link by Nabu Casa"})}),`
`,(0,s.jsx)(r.p,{children:"这项改进将特别惠及使用本地 AI（生成响应可能较慢）的用户，或在扬声器上播放长公告的用户。"}),`
`,(0,s.jsxs)(r.h3,{id:"使用-ai-任务将-ai-集成到你的工作流中",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-ai-任务将-ai-集成到你的工作流中",children:"#"}),"使用 AI 任务将 AI 集成到你的工作流中"]}),`
`,(0,s.jsxs)(r.p,{children:['AI 任务是一个新集成，允许你使用 AI 生成数据。在你选择的 AI 中添加"AI 任务"子条目后，该实体将出现在集成中。这让你可以附加文件或摄像头，并询问它正在发生什么。输出可以是文本，也可以按你选择的数据结构进行格式化。所有这些都可以通过新的 ',(0,s.jsx)(r.code,{children:"ai_task.generate_data"})," 动作来使用，它可以嵌入到自动化、脚本和模板实体中。"]}),`
`,(0,s.jsxs)(r.p,{children:["下面是一个模板实体的示例，它每五分钟更新一次，并统计鸡舍中鸡的数量。",(0,s.jsx)(r.a,{href:"https://houndhillhomestead.com/google-gemini-powered-goose-coop-door/",rel:"noopener noreferrer",target:"_blank",children:"示例灵感来自这篇博客文章。"})]}),`
`,(0,s.jsx)(s.Fragment,{children:(0,s.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,s.jsxs)(r.code,{children:[(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        minutes"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/5"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ai_task.generate_data"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"          task_name"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Count chickens"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"          instructions"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"            This is the inside of my goose coop. How many birds (chickens, geese, and"})}),`
`,(0,s.jsx)(r.span,{className:"line",children:(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"            ducks) are inside the coop?"})}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"          structure"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            birds"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"              selector"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"                number"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"          attachments"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            media_content_id"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media-source://camera/camera.chicken_coop"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"            media_content_type"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" image/jpeg"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        response_variable"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" result"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sensor"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Chickens"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ result.data.birds }}"'})]}),`
`,(0,s.jsxs)(r.span,{className:"line",children:[(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state_class"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,s.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" total"})]})]})})}),`
`,(0,s.jsx)(r.p,{children:"为了帮助你入门 AI 任务，我们准备了一个用于分析摄像头画面的蓝图："}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(r.h3,{id:"使用ai-建议按钮更快地工作",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用ai-建议按钮更快地工作",children:"#"}),'使用"AI 建议"按钮更快地工作']}),`
`,(0,s.jsxs)(r.p,{children:["AI 任务集成还有一个额外的功能：默认实体。你可以前往 ",(0,s.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(r.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System > General in your Home Assistant instance."})})," 配置想要用作默认的 AI 任务实体。设置默认值后，你在生成数据时就不再需要指定实体，这也让蓝图更易于分享。"]}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the generic setting where you can set the default AI task entity to use",src:"/home-assistant/images/blog/2025-08/ai-suggestions.png"}),`
`,(0,s.jsx)(r.p,{children:"设置默认值还有更多作用：当配置了默认值时（且仅在此情况下），一种新类型的按钮将开始出现在 Home Assistant 的不同位置："}),`
`,(0,s.jsxs)(r.center,{children:[`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Image of the new Suggest with AI button which you can find in Home Assistant now",src:"/home-assistant/images/blog/2025-08/suggest-with-ai.png"}),`
`]}),`
`,(0,s.jsx)(r.p,{children:'此按钮默认不可见，只有当你在"AI 建议"设置中启用它后才会出现。在本版本中，该按钮已被添加到自动化和脚本的保存对话框中。它会考虑你当前的标签以及其他自动化/脚本名称，帮助用户想出名称、描述、类别和标签。请记住，生成这些文本会将自动化或脚本的完整内容，连同你其他自动化/脚本的名称和标签一起发送给 LLM。因此，这可能是一项你希望交给你闪亮的新本地 LLM 来完成的任务。'}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the new AI suggestions button in the save automation dialog and the suggestions it made for this automation",src:"/home-assistant/images/blog/2025-08/save-automation.png"}),`
`,(0,s.jsxs)(r.h2,{id:"区域仪表盘改进",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域仪表盘改进",children:"#"}),"区域仪表盘改进"]}),`
`,(0,s.jsx)(r.p,{children:`根据大家的反馈，我们为区域仪表盘添加了一个小改进。你现在可以在区域仪表盘编辑器中选择显示区域中的第一个摄像头，或其图像或图标。
这是一种让某些区域卡片更加突出的简单方式——尤其适合想要更快地以视觉方式查看特定空间的情况。`}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screen recording showing the area dashboard editor with options to display camera feeds, images, or icons in area cards",src:"/home-assistant/images/blog/2025-08/area-dashboard-settings.gif"}),`
`,(0,s.jsxs)(r.h2,{id:"集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成",children:"#"}),"集成"]}),`
`,(0,s.jsx)(r.p,{children:`感谢我们的社区紧跟新 集成
的步伐以及对现有集成的改进！你们都太棒了 🥰`}),`
`,(0,s.jsxs)(r.h3,{id:"新集成",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新集成",children:"#"}),"新集成"]}),`
`,(0,s.jsx)(r.p,{children:"我们欢迎本版本中的以下新集成："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/open_router",children:"OpenRouter"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"}),` 添加
通过 OpenRouter API 访问 400 多种不同的大语言模型，为自动化中的 AI 集成提供统一接口。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/airos",children:"Ubiquiti UISP airOS"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"@CoMPaTech"}),` 添加
通过本地 API 监控和管理 airOS 设备，为你的无线点对点基础设施提供性能指标和设备状态信息。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/uptime_kuma",children:"Uptime Kuma"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"}),` 添加
使用 Uptime Kuma 监控你的服务和网站的运行时间与状态，直接在 Home Assistant 中掌握基础设施的健康状况。`]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/volvo",children:"Volvo"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/thomasddn",rel:"noopener noreferrer",target:"_blank",children:"@thomasddn"}),` 添加
将你的 Volvo 汽车连接到 Home Assistant，远程监控电池状态、位置和其他车辆信息。`]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"本版本还有新的虚拟集成。虚拟集成是由其他（现有）集成处理的存根，用于帮助提高可发现性。以下是新增的虚拟集成："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/bauknecht",children:"Bauknecht"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/whirlpool",children:"Whirlpool Appliances"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/thost96",rel:"noopener noreferrer",target:"_blank",children:"@thost96"})," 添加"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/zbox_hub",children:"Z-Box Hub"})}),"，由 ",(0,s.jsx)(r.a,{href:"/integrations/fibaro",children:"Fibaro"})," 提供，由 ",(0,s.jsx)(r.a,{href:"https://github.com/rappenze",rel:"noopener noreferrer",target:"_blank",children:"@rappenze"})," 添加"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"现有集成的显著改进",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现有集成的显著改进",children:"#"}),"现有集成的显著改进"]}),`
`,(0,s.jsx)(r.p,{children:`本版本不仅添加了新的 集成；现有
集成也在不断改进。以下是一些对现有集成的显著
变更：`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/playstation_network",children:"PlayStation Network"})," 集成从 ",(0,s.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/JackJPowell",rel:"noopener noreferrer",target:"_blank",children:"@JackJPowell"})," 那里获得了重大更新，添加了用于跟踪你和好友在线状态、当前游玩游戏以及最后在线时间的传感器。还添加了用于 PS Plus 订阅状态的二进制传感器以及一个通知平台。现在还支持 PS Vita！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/reolink",children:"Reolink"})," 摄像头从 ",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," 那里获得了多项增强：IP 摄像头的 WiFi 信号传感器、录制后时间控制以及预录制实体。"]}),`
`,(0,s.jsxs)(r.li,{children:["得益于 ",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"，",(0,s.jsx)(r.a,{href:"/integrations/ai_task",children:"AI Task"})," 和 ",(0,s.jsx)(r.a,{href:"/integrations/openai_conversation",children:"OpenAI Conversation"})," 集成现在支持摄像头和文件附件。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/yolink",children:"YoLink"})," 设备支持得到扩展，",(0,s.jsx)(r.a,{href:"https://github.com/matrixd2",rel:"noopener noreferrer",target:"_blank",children:"@matrixd2"})," 添加了对 YS8009、YS7A12 和 YS6614 设备的支持。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/ricohageman",rel:"noopener noreferrer",target:"_blank",children:"@ricohageman"})," 为 ",(0,s.jsx)(r.a,{href:"/integrations/awair",children:"Awair"})," 集成添加了露点传感器。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," 为 ",(0,s.jsx)(r.a,{href:"/integrations/gios",children:"GIOS"})," 和 ",(0,s.jsx)(r.a,{href:"/integrations/imgw_pib",children:"IMGW PIB"})," 集成增强了新传感器，包括 IMGW PIB 的水流监测。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/wiz",children:"WiZ"})," 现在支持风扇，由 ",(0,s.jsx)(r.a,{href:"https://github.com/arturpragacz",rel:"noopener noreferrer",target:"_blank",children:"@arturpragacz"})," 添加。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/switchbot_cloud",children:"SwitchBot Cloud"})," 从 ",(0,s.jsx)(r.a,{href:"https://github.com/XiaoLing-git",rel:"noopener noreferrer",target:"_blank",children:"@XiaoLing-git"})," 那里获得了风扇平台支持。"]}),`
`,(0,s.jsxs)(r.li,{children:["带雨量传感器的 ",(0,s.jsx)(r.a,{href:"/integrations/velux",children:"Velux"})," 窗户现在可以检测降水，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/wollew",rel:"noopener noreferrer",target:"_blank",children:"@wollew"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/smartthings",children:"SmartThings"})," 添加了吸尘器支持，由 ",(0,s.jsx)(r.a,{href:"https://github.com/jennoian",rel:"noopener noreferrer",target:"_blank",children:"@jennoian"})," 实现。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/amberelectric",children:"AmberElectric"})," 现在提供预报服务，由 ",(0,s.jsx)(r.a,{href:"https://github.com/madpilot",rel:"noopener noreferrer",target:"_blank",children:"@madpilot"})," 添加。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/osoenergy",children:"OSO Energy"})," 从 ",(0,s.jsx)(r.a,{href:"https://github.com/osohotwateriot",rel:"noopener noreferrer",target:"_blank",children:"@osohotwateriot"})," 那里获得了度假模式服务和自定义离家模式功能。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/nordpool",children:"Nord Pool"})," 添加了归一化价格指数服务，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"}),"。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/matter",children:"Matter"})," 继续扩展，",(0,s.jsx)(r.a,{href:"https://github.com/lboue",rel:"noopener noreferrer",target:"_blank",children:"@lboue"})," 添加了微波炉和温控设备支持。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/noahhusby",rel:"noopener noreferrer",target:"_blank",children:"@noahhusby"})," 为 ",(0,s.jsx)(r.a,{href:"/integrations/russound_rio",children:"Russound RIO"})," 添加了播放媒体支持。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/pi_hole",children:"Pi-hole"})," 用户现在可以使用 API v6 功能，由 ",(0,s.jsx)(r.a,{href:"https://github.com/HarvsG",rel:"noopener noreferrer",target:"_blank",children:"@HarvsG"})," 启用。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/immich",children:"Immich"})," 用户现在可以通过新动作直接上传文件，由 ",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," 实现。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/knx",children:"KNX"})," 现在包含一个改进了过滤和搜索选项的新分组监视器，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/philippwaller",rel:"noopener noreferrer",target:"_blank",children:"@philippwaller"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"集成质量分级成就",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成质量分级成就",children:"#"}),"集成质量分级成就"]}),`
`,(0,s.jsx)(r.p,{children:"在 Home Assistant 中，让我们无比自豪的事情之一就是我们的[集成质量分级]。该分级帮助我和我们的贡献者确保集成具有高质量、可维护，并提供最佳的用户体验。"}),`
`,(0,s.jsx)(r.p,{children:`本版本中，我们庆祝多个 集成
提升了其质量分级：`}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"5 个集成达到白金级"})," 🏆"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/airgradient",children:"AirGradient"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/discovergy",children:"inexogy"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/jpbede",rel:"noopener noreferrer",target:"_blank",children:"@jpbede"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/eheimdigital",children:"EHEIM Digital"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/autinerd",rel:"noopener noreferrer",target:"_blank",children:"@autinerd"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/pegel_online",children:"Pegel Online"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/tankerkoenig",children:"Tankerkönig"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"3 个集成达到银级"})," 🥈"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/alexa_devices",children:"Amazon Alexa Devices"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/homee",children:"Homee"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/Taraman17",rel:"noopener noreferrer",target:"_blank",children:"@Taraman17"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/mealie",children:"Mealie"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/andrew-codechimp",rel:"noopener noreferrer",target:"_blank",children:"@andrew-codechimp"})]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.li,{children:[`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"2 个集成达到铜级"})," 🥉"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/onkyo",children:"Onkyo"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/arturpragacz",rel:"noopener noreferrer",target:"_blank",children:"@arturpragacz"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/ring",children:"Ring"}),"，感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/sdb9696",rel:"noopener noreferrer",target:"_blank",children:"@sdb9696"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsx)(r.p,{children:"对于这些集成及其维护者来说，这是一项巨大的成就。达到这些质量水平需要付出大量的努力和奉献，因为它涉及大量的测试、文档、错误处理，以及通常需要对集成的部分内容进行完全重写。"}),`
`,(0,s.jsx)(r.p,{children:"向所有参与的贡献者致以衷心的感谢！👏"}),`
`,(0,s.jsxs)(r.h3,{id:"现已支持从-ui-设置",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#现已支持从-ui-设置",children:"#"}),"现已支持从 UI 设置"]}),`
`,(0,s.jsx)(r.p,{children:`虽然大多数 集成 可以直接从 Home Assistant
用户界面设置，但仍有一些只能通过 YAML 配置使用。我们会继续将更多集成迁移到 UI，
让每个人都能更轻松地设置和使用。`}),`
`,(0,s.jsx)(r.p,{children:"以下集成现可通过 Home Assistant UI 使用："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:(0,s.jsx)(r.a,{href:"/integrations/datadog",children:"Datadog"})}),"，由 ",(0,s.jsx)(r.a,{href:"https://github.com/avedor",rel:"noopener noreferrer",target:"_blank",children:"@avedor"})," 完成"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"其他显著变化",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他显著变化",children:"#"}),"其他显著变化"]}),`
`,(0,s.jsx)(r.p,{children:"本次发布还包含许多其他改进；以下是一些其他值得关注的变更："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["Home Assistant 的界面为提升无障碍性进行了刷新！主色调和按钮颜色已更新，以符合 ",(0,s.jsx)(r.a,{href:"https://www.w3.org/WAI/WCAG2AA-Conformance",rel:"noopener noreferrer",target:"_blank",children:"WCAG AA 无障碍标准"}),"，提升了整个界面的对比度和可读性。所有按钮都经过重新设计，具有不同的样式、尺寸和视觉优先级变体，使主要、次要和次要操作之间的区分更加容易。这标志着一项更广泛工作的开始，旨在更新其他 UI 组件，以提升 Home Assistant 的无障碍性和一致性。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," 为",(0,s.jsx)(r.strong,{children:"绝对湿度"}),"添加了新的设备类，同时支持传感器和数字实体 实体。不错！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 改进了分组管理，添加了在组内重新排序成员的功能，让您可以完全按照自己的意愿组织设备分组。谢谢！"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," 扩展了系统诊断功能，添加了设备分析数据转储下载功能。太棒了！"]}),`
`,(0,s.jsxs)(r.li,{children:["感谢 ",(0,s.jsx)(r.a,{href:"https://github.com/karwosts",rel:"noopener noreferrer",target:"_blank",children:"@karwosts"}),"，",(0,s.jsx)(r.a,{href:"/integrations/history_stats",children:"History Stats"})," 集成 现在在选项流程中包含预览。这让配置历史统计更加容易。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/integrations/template",children:"Template"})," 集成 收到了来自 ",(0,s.jsx)(r.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"@Petro31"}),` 的大规模更新！以下是新增内容：
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"基于触发器的数字传感器现在可以设置为未知状态"}),`
`,(0,s.jsx)(r.li,{children:"窗帘、风扇、灯光、锁和吸尘器平台现在支持在 UI 中使用"}),`
`,(0,s.jsx)(r.li,{children:"所有可用平台现在都支持在 UI 中使用可用性模板"}),`
`,(0,s.jsx)(r.li,{children:"报警控制面板和选择平台在 UI 中添加了预览实体"}),`
`,(0,s.jsx)(r.li,{children:"模板锁现在支持打开状态"}),`
`,(0,s.jsx)(r.li,{children:"报警控制面板、风扇、灯光、锁、开关和吸尘器平台现在支持所有乐观 YAML 模式"}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"控制分组中的单个成员",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制分组中的单个成员",children:"#"}),"控制分组中的单个成员"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"/home-assistant/integrations/group.html",children:"分组"}),`是同时控制多个 实体
的好方法，但有时您想控制分组中的单个成员。`]}),`
`,(0,s.jsxs)(r.p,{children:["因此，在本次发布中，",(0,s.jsx)(r.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 和 ",(0,s.jsx)(r.a,{href:"https://github.com/MindFreeze",rel:"noopener noreferrer",target:"_blank",children:"@MindFreeze"})," 改进了实体信息对话框，以显示灯光组和窗帘组的单个成员，让您可以直接从该对话框中控制它们。非常实用！"]}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the control of the individual group members when viewing a group helper entity in Home Assistant",src:"/home-assistant/images/blog/2025-08/group-control-more-info.png"}),`
`,(0,s.jsxs)(r.h3,{id:"时间触发器中的星期几",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间触发器中的星期几",children:"#"}),"时间触发器中的星期几"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.a,{href:"/home-assistant/docs/automation/trigger/index.html#time-trigger",children:"时间触发器"}),`已经非常
实用，但 `,(0,s.jsx)(r.a,{href:"https://github.com/hmmbob",rel:"noopener noreferrer",target:"_blank",children:"@hmmbob"})," 提出了[一个功能请求]，可以让它变得更好。"]}),`
`,(0,s.jsx)(r.p,{children:`他建议添加在时间触发器中指定星期几的功能，
允许用户创建仅在一周中特定日子的特定时间
触发的自动化。`}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the new weekday option when using the time trigger",src:"/home-assistant/images/blog/2025-08/time-trigger-weekday.png"}),`
`,(0,s.jsx)(r.p,{children:`此功能已在本次发布中实现，允许您在时间触发器中指定
星期几。这对于需要在特定日子（例如工作日或周末）
运行的自动化尤其有用。`}),`
`,(0,s.jsxs)(r.h3,{id:"能源仪表盘上的能源流向",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘上的能源流向",children:"#"}),"能源仪表盘上的能源流向"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 的能源仪表盘已经很棒了，但从本次发布开始它又更好了一点！"}),`
`,(0,s.jsxs)(r.p,{children:["基于 [Sankey Chart 自定义卡片]，",(0,s.jsx)(r.a,{href:"https://github.com/MindFreeze",rel:"noopener noreferrer",target:"_blank",children:"@MindFreeze"}),` 为能源仪表盘添加了新的
能源流向可视化，可以准确显示您的能源来自哪里以及去向何方。`]}),`
`,(0,s.jsx)(r.img,{className:"no-shadow",alt:"Screenshot showing the new energy flow on the Home Assistant energy dashboard",src:"/home-assistant/images/blog/2025-08/energy-dashboard-energy-flow.png"}),`
`,(0,s.jsxs)(r.p,{children:["这是能源仪表盘上非常酷的补充，",(0,s.jsx)(r.a,{href:"https://github.com/MindFreeze",rel:"noopener noreferrer",target:"_blank",children:"@MindFreeze"}),"！"]}),`
`,(0,s.jsxs)(r.h2,{id:"补丁版本",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#补丁版本",children:"#"}),"补丁版本"]}),`
`,(0,s.jsx)(r.p,{children:`我们还将在 8 月为 Home Assistant 2025.8 发布补丁版本。
这些补丁版本仅包含错误修复。我们的目标是每周发布一个补丁
版本，目标定在周五。`}),`
`,(0,s.jsxs)(r.h3,{id:"202581---8-月-11-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202581---8-月-11-日",children:"#"}),"2025.8.1 - 8 月 11 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["使 Tuya 复杂类型处理显式化 (",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/149677",rel:"noopener noreferrer",target:"_blank",children:"#149677"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Enigma2 启动挂起问题 (",(0,s.jsx)(r.a,{href:"https://github.com/BlackBadPinguin",rel:"noopener noreferrer",target:"_blank",children:"@BlackBadPinguin"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/149756",rel:"noopener noreferrer",target:"_blank",children:"#149756"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Sonos Arc Ultra 的对话增强开关 (",(0,s.jsx)(r.a,{href:"https://github.com/PeteRager",rel:"noopener noreferrer",target:"_blank",children:"@PeteRager"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150116",rel:"noopener noreferrer",target:"_blank",children:"#150116"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ZHA 升级到 0.0.67 (",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150132",rel:"noopener noreferrer",target:"_blank",children:"#150132"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 airOS 升级到 0.2.6，改进设备类匹配以支持更多设备 (",(0,s.jsx)(r.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"@CoMPaTech"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150134",rel:"noopener noreferrer",target:"_blank",children:"#150134"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["处理 HusqvarnaWSClientError (",(0,s.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150145",rel:"noopener noreferrer",target:"_blank",children:"#150145"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Progettihwsw 配置流程 (",(0,s.jsx)(r.a,{href:"https://github.com/gaspa85",rel:"noopener noreferrer",target:"_blank",children:"@gaspa85"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150149",rel:"noopener noreferrer",target:"_blank",children:"#150149"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 imgw_pib 升级到 1.5.3 版本 (",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150178",rel:"noopener noreferrer",target:"_blank",children:"#150178"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 ",(0,s.jsx)(r.code,{children:"button.press"})," 动作的描述 (",(0,s.jsx)(r.a,{href:"https://github.com/NoRi2909",rel:"noopener noreferrer",target:"_blank",children:"@NoRi2909"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150181",rel:"noopener noreferrer",target:"_blank",children:"#150181"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["仅在 Uptime Kuma 中存在 monitor_id 时迁移 unique_id (",(0,s.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150197",rel:"noopener noreferrer",target:"_blank",children:"#150197"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["为内置集成静默吸尘器电池弃用警告 (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150204",rel:"noopener noreferrer",target:"_blank",children:"#150204"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ZHA 升级到 0.0.68 (",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150208",rel:"noopener noreferrer",target:"_blank",children:"#150208"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 hass-nabucasa 从 0.111.1 升级到 0.111.2 (",(0,s.jsx)(r.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"@ludeeus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150209",rel:"noopener noreferrer",target:"_blank",children:"#150209"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 ZHA 诊断下载的 JSON 序列化 (",(0,s.jsx)(r.a,{href:"https://github.com/puddly",rel:"noopener noreferrer",target:"_blank",children:"@puddly"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150210",rel:"noopener noreferrer",target:"_blank",children:"#150210"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["忽略 MQTT 吸尘器电池警告 (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150211",rel:"noopener noreferrer",target:"_blank",children:"#150211"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["处理 Unifi Protect 在 API 密钥创建期间的 BadRequest 异常 (",(0,s.jsx)(r.a,{href:"https://github.com/RaHehl",rel:"noopener noreferrer",target:"_blank",children:"@RaHehl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150223",rel:"noopener noreferrer",target:"_blank",children:"#150223"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Tibber 协调器的 ContextVar 警告 (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150229",rel:"noopener noreferrer",target:"_blank",children:"#150229"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Squeezebox 中零音量错误的处理 (",(0,s.jsx)(r.a,{href:"https://github.com/peteS-UK",rel:"noopener noreferrer",target:"_blank",children:"@peteS-UK"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150265",rel:"noopener noreferrer",target:"_blank",children:"#150265"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Squeezebox 未安装 Apps 或 Radio 插件时启动时的错误 (",(0,s.jsx)(r.a,{href:"https://github.com/peteS-UK",rel:"noopener noreferrer",target:"_blank",children:"@peteS-UK"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150267",rel:"noopener noreferrer",target:"_blank",children:"#150267"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Volvo：修复缺失的充电功率选项 (",(0,s.jsx)(r.a,{href:"https://github.com/thomasddn",rel:"noopener noreferrer",target:"_blank",children:"@thomasddn"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150272",rel:"noopener noreferrer",target:"_blank",children:"#150272"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 num2words 约束到 0.5.14 (",(0,s.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150276",rel:"noopener noreferrer",target:"_blank",children:"#150276"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Volvo：修复电池剩余续航距离 (",(0,s.jsx)(r.a,{href:"https://github.com/thomasddn",rel:"noopener noreferrer",target:"_blank",children:"@thomasddn"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150278",rel:"noopener noreferrer",target:"_blank",children:"#150278"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["添加 GPT-5 支持 (",(0,s.jsx)(r.a,{href:"https://github.com/shulyaka",rel:"noopener noreferrer",target:"_blank",children:"@Shulyaka"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150281",rel:"noopener noreferrer",target:"_blank",children:"#150281"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Volvo：跳过不支持的 API 字段 (",(0,s.jsx)(r.a,{href:"https://github.com/thomasddn",rel:"noopener noreferrer",target:"_blank",children:"@thomasddn"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150285",rel:"noopener noreferrer",target:"_blank",children:"#150285"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:['从 Launch Library 配置中移除误导性的 "the" (',(0,s.jsx)(r.a,{href:"https://github.com/NoRi2909",rel:"noopener noreferrer",target:"_blank",children:"@NoRi2909"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150288",rel:"noopener noreferrer",target:"_blank",children:"#150288"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["为 Volvo 能源/燃油消耗传感器设置建议的显示精度 (",(0,s.jsx)(r.a,{href:"https://github.com/steinmn",rel:"noopener noreferrer",target:"_blank",children:"@steinmn"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150296",rel:"noopener noreferrer",target:"_blank",children:"#150296"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 airOS 升级到 0.2.7，支持固件 8.7.11 (",(0,s.jsx)(r.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"@CoMPaTech"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150298",rel:"noopener noreferrer",target:"_blank",children:"#150298"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 knx-frontend 更新到 2025.8.9.63154 (",(0,s.jsx)(r.a,{href:"https://github.com/philippwaller",rel:"noopener noreferrer",target:"_blank",children:"@philippwaller"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150323",rel:"noopener noreferrer",target:"_blank",children:"#150323"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将前端更新到 20250811.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150404",rel:"noopener noreferrer",target:"_blank",children:"#150404"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["处理 Tuya 中空的电力 RAW 传感器 (",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150406",rel:"noopener noreferrer",target:"_blank",children:"#150406"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["降低 Z-Wave 固件检查延迟 (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150411",rel:"noopener noreferrer",target:"_blank",children:"#150411"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Tuya 建议单位的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150414",rel:"noopener noreferrer",target:"_blank",children:"#150414"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"202582---8-月-15-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202582---8-月-15-日",children:"#"}),"2025.8.2 - 8 月 15 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["将 pymodbus 添加到包约束中 (",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150420",rel:"noopener noreferrer",target:"_blank",children:"#150420"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 enphase_envoy 首次配置时不存在的 via 设备警告。(",(0,s.jsx)(r.a,{href:"https://github.com/catsmanac",rel:"noopener noreferrer",target:"_blank",children:"@catsmanac"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/149010",rel:"noopener noreferrer",target:"_blank",children:"#149010"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["正确处理非流式 TTS 情况 (",(0,s.jsx)(r.a,{href:"https://github.com/synesthesiam",rel:"noopener noreferrer",target:"_blank",children:"@synesthesiam"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150218",rel:"noopener noreferrer",target:"_blank",children:"#150218"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Pi_hole - 处理不应成功却成功的身份验证 (",(0,s.jsx)(r.a,{href:"https://github.com/HarvsG",rel:"noopener noreferrer",target:"_blank",children:"@HarvsG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150413",rel:"noopener noreferrer",target:"_blank",children:"#150413"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 habiticalib 升级到 0.4.2 版本 (",(0,s.jsx)(r.a,{href:"https://github.com/tr4nt0r",rel:"noopener noreferrer",target:"_blank",children:"@tr4nt0r"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150417",rel:"noopener noreferrer",target:"_blank",children:"#150417"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复模板实体的乐观模式设置为 false 的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"@Petro31"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150421",rel:"noopener noreferrer",target:"_blank",children:"#150421"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Powerfox 集成与新的 Powerfox FLOW 适配器结合使用时的错误 (",(0,s.jsx)(r.a,{href:"https://github.com/DavidCraftDev",rel:"noopener noreferrer",target:"_blank",children:"@DavidCraftDev"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150429",rel:"noopener noreferrer",target:"_blank",children:"#150429"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 python-snoo 升级到 0.7.0 (",(0,s.jsx)(r.a,{href:"https://github.com/kevin-david",rel:"noopener noreferrer",target:"_blank",children:"@kevin-david"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150434",rel:"noopener noreferrer",target:"_blank",children:"#150434"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复白色颜色模式下未发送亮度命令的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/wedsa5",rel:"noopener noreferrer",target:"_blank",children:"@wedsa5"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150439",rel:"noopener noreferrer",target:"_blank",children:"#150439"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 cookidoo-api 升级到 0.14.0 (",(0,s.jsx)(r.a,{href:"https://github.com/miaucl",rel:"noopener noreferrer",target:"_blank",children:"@miaucl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150450",rel:"noopener noreferrer",target:"_blank",children:"#150450"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 YoLink 阀门在设备以 A 类模式运行时的状态 (",(0,s.jsx)(r.a,{href:"https://github.com/matrixd2",rel:"noopener noreferrer",target:"_blank",children:"@matrixd2"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150456",rel:"noopener noreferrer",target:"_blank",children:"#150456"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["额外修复 Squeezebox 未安装 Apps 或 Radio 插件时启动时的错误 (",(0,s.jsx)(r.a,{href:"https://github.com/peteS-UK",rel:"noopener noreferrer",target:"_blank",children:"@peteS-UK"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150475",rel:"noopener noreferrer",target:"_blank",children:"#150475"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Volvo 集成的重新身份验证流程 (",(0,s.jsx)(r.a,{href:"https://github.com/thomasddn",rel:"noopener noreferrer",target:"_blank",children:"@thomasddn"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150478",rel:"noopener noreferrer",target:"_blank",children:"#150478"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["改进 Z-Wave 手动配置流程步骤描述 (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150479",rel:"noopener noreferrer",target:"_blank",children:"#150479"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["为 Miele 灶具添加缺失的 boost2 代码 (",(0,s.jsx)(r.a,{href:"https://github.com/astrandb",rel:"noopener noreferrer",target:"_blank",children:"@astrandb"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150481",rel:"noopener noreferrer",target:"_blank",children:"#150481"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 airOS 升级到 0.2.8 (",(0,s.jsx)(r.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"@CoMPaTech"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150504",rel:"noopener noreferrer",target:"_blank",children:"#150504"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiowebostv 升级到 0.7.5 (",(0,s.jsx)(r.a,{href:"https://github.com/thecode",rel:"noopener noreferrer",target:"_blank",children:"@thecode"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150514",rel:"noopener noreferrer",target:"_blank",children:"#150514"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 bleak-retry-connector 升级到 4.0.1 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150515",rel:"noopener noreferrer",target:"_blank",children:"#150515"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiodhcpwatcher 升级到 1.2.1 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150519",rel:"noopener noreferrer",target:"_blank",children:"#150519"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 python-snoo 升级到 0.8.1 (",(0,s.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150530",rel:"noopener noreferrer",target:"_blank",children:"#150530"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 uv 升级到 0.8.9 (",(0,s.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150542",rel:"noopener noreferrer",target:"_blank",children:"#150542"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 python-snoo 升级到 0.8.2 (",(0,s.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150569",rel:"noopener noreferrer",target:"_blank",children:"#150569"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 Snoo 改为使用 MQTT 而非 PubNub (",(0,s.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150570",rel:"noopener noreferrer",target:"_blank",children:"#150570"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["确保在 philips_js 发现中更新 API 版本 (",(0,s.jsx)(r.a,{href:"https://github.com/elupus",rel:"noopener noreferrer",target:"_blank",children:"@elupus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150604",rel:"noopener noreferrer",target:"_blank",children:"#150604"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pymiele 升级到 0.5.3 (",(0,s.jsx)(r.a,{href:"https://github.com/astrandb",rel:"noopener noreferrer",target:"_blank",children:"@astrandb"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150216",rel:"noopener noreferrer",target:"_blank",children:"#150216"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pymiele 升级到 0.5.4 (",(0,s.jsx)(r.a,{href:"https://github.com/astrandb",rel:"noopener noreferrer",target:"_blank",children:"@astrandb"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150605",rel:"noopener noreferrer",target:"_blank",children:"#150605"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 airOS 升级到 0.2.11 (",(0,s.jsx)(r.a,{href:"https://github.com/CoMPaTech",rel:"noopener noreferrer",target:"_blank",children:"@CoMPaTech"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150627",rel:"noopener noreferrer",target:"_blank",children:"#150627"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 uiprotect 升级到 7.21.1 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150657",rel:"noopener noreferrer",target:"_blank",children:"#150657"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 onvif-zeep-async 升级到 4.0.3 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150663",rel:"noopener noreferrer",target:"_blank",children:"#150663"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 python-snoo 升级到 0.8.3 (",(0,s.jsx)(r.a,{href:"https://github.com/Lash-L",rel:"noopener noreferrer",target:"_blank",children:"@Lash-L"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150670",rel:"noopener noreferrer",target:"_blank",children:"#150670"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 workday 中 subdiv 缺失标签的问题 (",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150684",rel:"noopener noreferrer",target:"_blank",children:"#150684"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["改进 rest 中解码错误的处理 (",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150699",rel:"noopener noreferrer",target:"_blank",children:"#150699"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h3,{id:"202583---8-月-21-日",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#202583---8-月-21-日",children:"#"}),"2025.8.3 - 8 月 21 日"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["将 zcc-helper 升级到 ==3.6 (",(0,s.jsx)(r.a,{href:"https://github.com/markhannon",rel:"noopener noreferrer",target:"_blank",children:"@markhannon"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150608",rel:"noopener noreferrer",target:"_blank",children:"#150608"}),") (",(0,s.jsx)(r.a,{href:"/integrations/zimi/",children:"zimi docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["fix(amberelectric)：添加请求超时 (",(0,s.jsx)(r.a,{href:"https://github.com/JP-Ellis",rel:"noopener noreferrer",target:"_blank",children:"@JP-Ellis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150613",rel:"noopener noreferrer",target:"_blank",children:"#150613"}),") (",(0,s.jsx)(r.a,{href:"/integrations/amberelectric/",children:"amberelectric docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 renault-api 升级到 0.4.0 (",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150624",rel:"noopener noreferrer",target:"_blank",children:"#150624"}),") (",(0,s.jsx)(r.a,{href:"/integrations/renault/",children:"renault docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["更新 hassfest 包例外 (",(0,s.jsx)(r.a,{href:"https://github.com/cdce8p",rel:"noopener noreferrer",target:"_blank",children:"@cdce8p"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150744",rel:"noopener noreferrer",target:"_blank",children:"#150744"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 boschshcpy 升级到 0.2.107 (",(0,s.jsx)(r.a,{href:"https://github.com/tschamm",rel:"noopener noreferrer",target:"_blank",children:"@tschamm"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150754",rel:"noopener noreferrer",target:"_blank",children:"#150754"}),") (",(0,s.jsx)(r.a,{href:"/integrations/bosch_shc/",children:"bosch_shc docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 bosch_shc：'device_registry.async_get_or_create' 引用了不存在的 'via_device' (",(0,s.jsx)(r.a,{href:"https://github.com/tschamm",rel:"noopener noreferrer",target:"_blank",children:"@tschamm"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150756",rel:"noopener noreferrer",target:"_blank",children:"#150756"}),") (",(0,s.jsx)(r.a,{href:"/integrations/bosch_shc/",children:"bosch_shc docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Squeezebox 媒体播放器中的音量步进错误 (",(0,s.jsx)(r.a,{href:"https://github.com/peteS-UK",rel:"noopener noreferrer",target:"_blank",children:"@peteS-UK"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150760",rel:"noopener noreferrer",target:"_blank",children:"#150760"}),") (",(0,s.jsx)(r.a,{href:"/integrations/squeezebox/",children:"squeezebox docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Volvo 集成在未充电时将充电功率显示为 0 (",(0,s.jsx)(r.a,{href:"https://github.com/thomasddn",rel:"noopener noreferrer",target:"_blank",children:"@thomasddn"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150797",rel:"noopener noreferrer",target:"_blank",children:"#150797"}),") (",(0,s.jsx)(r.a,{href:"/integrations/volvo/",children:"volvo docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 gql 固定到 3.5.3 (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150800",rel:"noopener noreferrer",target:"_blank",children:"#150800"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 opower 升级到 0.15.2 (",(0,s.jsx)(r.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150809",rel:"noopener noreferrer",target:"_blank",children:"#150809"}),") (",(0,s.jsx)(r.a,{href:"/integrations/opower/",children:"opower docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["在 Withings 诊断中包含设备数据 (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150816",rel:"noopener noreferrer",target:"_blank",children:"#150816"}),") (",(0,s.jsx)(r.a,{href:"/integrations/withings/",children:"withings docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["使用用户流程中止 Nanoleaf 发现流程 (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150818",rel:"noopener noreferrer",target:"_blank",children:"#150818"}),") (",(0,s.jsx)(r.a,{href:"/integrations/nanoleaf/",children:"nanoleaf docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 yt-dlp 升级到 2025.08.11 (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150821",rel:"noopener noreferrer",target:"_blank",children:"#150821"}),") (",(0,s.jsx)(r.a,{href:"/integrations/media_extractor/",children:"media_extractor docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["初始化协调器的数据以包含 data.options。(",(0,s.jsx)(r.a,{href:"https://github.com/LG-ThinQ-Integration",rel:"noopener noreferrer",target:"_blank",children:"@LG-ThinQ-Integration"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150839",rel:"noopener noreferrer",target:"_blank",children:"#150839"}),") (",(0,s.jsx)(r.a,{href:"/integrations/lg_thinq/",children:"lg_thinq docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["处理 Z-Wave RssiErrorReceived (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150846",rel:"noopener noreferrer",target:"_blank",children:"#150846"}),") (",(0,s.jsx)(r.a,{href:"/integrations/zwave_js/",children:"zwave_js docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["为 Imeon 逆变器传感器使用正确的单位和类 (",(0,s.jsx)(r.a,{href:"https://github.com/Imeon-Energy",rel:"noopener noreferrer",target:"_blank",children:"@Imeon-Energy"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150847",rel:"noopener noreferrer",target:"_blank",children:"#150847"}),") (",(0,s.jsx)(r.a,{href:"/integrations/imeon_inverter/",children:"imeon_inverter docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 holidays 升级到 0.79 (",(0,s.jsx)(r.a,{href:"https://github.com/gjohansson-ST",rel:"noopener noreferrer",target:"_blank",children:"@gjohansson-ST"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150857",rel:"noopener noreferrer",target:"_blank",children:"#150857"}),") (",(0,s.jsx)(r.a,{href:"/integrations/workday/",children:"workday docs"}),") (",(0,s.jsx)(r.a,{href:"/integrations/holiday/",children:"holiday docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 aiorussound 升级到 4.8.1 (",(0,s.jsx)(r.a,{href:"https://github.com/noahhusby",rel:"noopener noreferrer",target:"_blank",children:"@noahhusby"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150858",rel:"noopener noreferrer",target:"_blank",children:"#150858"}),") (",(0,s.jsx)(r.a,{href:"/integrations/russound_rio/",children:"russound_rio docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将缺失的不支持原因添加到列表中 (",(0,s.jsx)(r.a,{href:"https://github.com/agners",rel:"noopener noreferrer",target:"_blank",children:"@agners"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150866",rel:"noopener noreferrer",target:"_blank",children:"#150866"}),") (",(0,s.jsx)(r.a,{href:"/integrations/hassio/",children:"hassio docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 icloud 服务调用 (",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150881",rel:"noopener noreferrer",target:"_blank",children:"#150881"}),") (",(0,s.jsx)(r.a,{href:"/integrations/icloud/",children:"icloud docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pysmartthings 升级到 3.2.9 (",(0,s.jsx)(r.a,{href:"https://github.com/joostlek",rel:"noopener noreferrer",target:"_blank",children:"@joostlek"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150892",rel:"noopener noreferrer",target:"_blank",children:"#150892"}),") (",(0,s.jsx)(r.a,{href:"/integrations/smartthings/",children:"smartthings docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 PWA 主题颜色以匹配 2025.8 中更深的蓝色配色方案 (",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150896",rel:"noopener noreferrer",target:"_blank",children:"#150896"}),") (",(0,s.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 bleak-retry-connector 升级到 4.0.2 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150899",rel:"noopener noreferrer",target:"_blank",children:"#150899"}),") (",(0,s.jsx)(r.a,{href:"/integrations/bluetooth/",children:"bluetooth docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 pyatmo 更新到 v9.2.3 (",(0,s.jsx)(r.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"@cgtobi"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150900",rel:"noopener noreferrer",target:"_blank",children:"#150900"}),") (",(0,s.jsx)(r.a,{href:"/integrations/netatmo/",children:"netatmo docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 OpenAI 的结构化输出对象选择器转换 (",(0,s.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150916",rel:"noopener noreferrer",target:"_blank",children:"#150916"}),") (",(0,s.jsx)(r.a,{href:"/integrations/openai_conversation/",children:"openai_conversation docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["Matter 阀门 Open 命令不支持 TargetLevel=0 (",(0,s.jsx)(r.a,{href:"https://github.com/kepstin",rel:"noopener noreferrer",target:"_blank",children:"@kepstin"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150922",rel:"noopener noreferrer",target:"_blank",children:"#150922"}),") (",(0,s.jsx)(r.a,{href:"/integrations/matter/",children:"matter docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ESPHome 最低稳定 BLE 版本提升到 2025.8.0 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150924",rel:"noopener noreferrer",target:"_blank",children:"#150924"}),") (",(0,s.jsx)(r.a,{href:"/integrations/esphome/",children:"esphome docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 imgw-pib 升级到 1.5.4 版本 (",(0,s.jsx)(r.a,{href:"https://github.com/bieniu",rel:"noopener noreferrer",target:"_blank",children:"@bieniu"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150930",rel:"noopener noreferrer",target:"_blank",children:"#150930"}),") (",(0,s.jsx)(r.a,{href:"/integrations/imgw_pib/",children:"imgw_pib docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["修复 Imeon 逆变器集成的更新重试 (",(0,s.jsx)(r.a,{href:"https://github.com/Imeon-Energy",rel:"noopener noreferrer",target:"_blank",children:"@Imeon-Energy"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150936",rel:"noopener noreferrer",target:"_blank",children:"#150936"}),") (",(0,s.jsx)(r.a,{href:"/integrations/imeon_inverter/",children:"imeon_inverter docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 python-mystrom 升级到 2.5.0 (",(0,s.jsx)(r.a,{href:"https://github.com/elsi06",rel:"noopener noreferrer",target:"_blank",children:"@elsi06"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150947",rel:"noopener noreferrer",target:"_blank",children:"#150947"}),") (",(0,s.jsx)(r.a,{href:"/integrations/mystrom/",children:"mystrom docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["如果缺少国家信息，则询问用户 Z-Wave RF 区域 (",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150959",rel:"noopener noreferrer",target:"_blank",children:"#150959"}),") (",(0,s.jsx)(r.a,{href:"/integrations/zwave_js/",children:"zwave_js docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 onvif-zeep-async 升级到 4.0.4 (",(0,s.jsx)(r.a,{href:"https://github.com/bdraco",rel:"noopener noreferrer",target:"_blank",children:"@bdraco"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150969",rel:"noopener noreferrer",target:"_blank",children:"#150969"}),") (",(0,s.jsx)(r.a,{href:"/integrations/onvif/",children:"onvif docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将 ujson 排除在许可证检查之外 (",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150980",rel:"noopener noreferrer",target:"_blank",children:"#150980"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["在 Alexa Devices 中启用国家站点自动检测 (",(0,s.jsx)(r.a,{href:"https://github.com/chemelli74",rel:"noopener noreferrer",target:"_blank",children:"@chemelli74"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150989",rel:"noopener noreferrer",target:"_blank",children:"#150989"}),") (",(0,s.jsx)(r.a,{href:"/integrations/alexa_devices/",children:"alexa_devices docs"}),")"]}),`
`,(0,s.jsxs)(r.li,{children:["将前端更新到 20250811.1 (",(0,s.jsx)(r.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/151005",rel:"noopener noreferrer",target:"_blank",children:"#151005"}),") (",(0,s.jsx)(r.a,{href:"/integrations/frontend/",children:"frontend docs"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"需要帮助加入社区",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要帮助加入社区",children:"#"}),"需要帮助？加入社区！"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 拥有一个非常棒的用户社区，大家都非常乐于互相帮助。所以，快来加入我们吧！"}),`
`,(0,s.jsxs)(r.p,{children:["我们非常活跃的 ",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/join-chat",rel:"noopener noreferrer",target:"_blank",children:"Discord 聊天服务器"})," 是一个绝佳的去处，别忘了加入我们精彩的",(0,s.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["发现了 bug 或问题？请在我们的 ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"issue 跟踪器"}),"中报告，以便得到修复！或者查看",(0,s.jsx)(r.a,{href:"/home-assistant/help.html",children:"我们的帮助页面"}),"，了解还有哪些可以求助的地方。"]}),`
`,(0,s.jsxs)(r.p,{children:["你更喜欢电子邮件？",(0,s.jsx)(r.a,{href:"https://www.home-assistant.io/newsletter",rel:"noopener noreferrer",target:"_blank",children:"订阅 Open Home Foundation 通讯"}),"，将有关新功能、社区动态以及支持开放家庭的其他项目的最新消息直接送到你的收件箱。"]}),`
`,(0,s.jsxs)(r.h2,{id:"不向后兼容的变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不向后兼容的变更",children:"#"}),"不向后兼容的变更"]}),`
`,(0,s.jsx)(r.p,{children:"我们尽力避免对现有功能进行可能会意外影响你的 Home Assistant 安装的更改。遗憾的是，有时这是不可避免的。"}),`
`,(0,s.jsx)(r.p,{children:"我们始终确保记录这些变更，以便让过渡尽可能轻松。本版本包含以下不向后兼容的变更："}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Android Debug Bridge (ADB)"}),`
`,(0,s.jsx)(r.p,{children:"Android Debug Bridge 媒体播放器实体现在报告为关闭状态，而之前报告为待机状态。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你的自动化或脚本依赖于 Android Debug Bridge 媒体播放器报告的待机状态，则需要更新它们以使用新的 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148130",rel:"noopener noreferrer",target:"_blank",children:"#148130"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/androidtv.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Apple TV"}),`
`,(0,s.jsx)(r.p,{children:"Apple TV 媒体播放器实体现在报告为关闭状态，而之前报告为待机状态。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你的自动化或脚本依赖于 Apple TV 媒体播放器报告的待机状态，则需要更新它们以使用新的 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148132",rel:"noopener noreferrer",target:"_blank",children:"#148132"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/apple_tv.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Cambridge Audio"}),`
`,(0,s.jsx)(r.p,{children:"Cambridge Audio 媒体播放器实体现在报告为关闭状态，而之前报告为待机状态。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你的自动化或脚本依赖于 Cambridge Audio 媒体播放器报告的待机状态，则需要更新它们以使用新的 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148133",rel:"noopener noreferrer",target:"_blank",children:"#148133"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/cambridge_audio.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Ecovacs"}),`
`,(0,s.jsx)(r.p,{children:"吸尘器实体上的电池属性正在从 Home Assistant 中移除。因此，该属性现已从此集成中移除，并由电池电量传感器取代。"}),`
`,(0,s.jsx)(r.p,{children:"请检查你的自动化、脚本或使用电池属性的卡片，并更新代码以改用电池传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/mib1185",rel:"noopener noreferrer",target:"_blank",children:"@mib1185"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/149084",rel:"noopener noreferrer",target:"_blank",children:"#149084"}),") (",(0,s.jsx)(r.a,{href:"https://github.com/edenhaus",rel:"noopener noreferrer",target:"_blank",children:"@edenhaus"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/149581",rel:"noopener noreferrer",target:"_blank",children:"#149581"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/ecovacs.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Husqvarna Automower"}),`
`,(0,s.jsx)(r.p,{children:"Husqvarna Automower 日历平台提供的日历事件的 summary 字段已更新为包含设备名称作为前缀。此更改在使用多台割草机时提高了清晰度，但可能会影响依赖先前 summary 格式的自动化。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/Thomas55555",rel:"noopener noreferrer",target:"_blank",children:"@Thomas55555"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/147405",rel:"noopener noreferrer",target:"_blank",children:"#147405"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/husqvarna_automower.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"LOOKin"}),`
`,(0,s.jsx)(r.p,{children:"LOOKin 媒体播放器实体现在报告为关闭状态，而之前报告为待机状态。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你的自动化或脚本依赖于 LOOKin 媒体播放器报告的待机状态，则需要更新它们以使用新的 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148134",rel:"noopener noreferrer",target:"_blank",children:"#148134"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/lookin.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Matter"}),`
`,(0,s.jsx)(r.p,{children:"吸尘器实体上的电池属性正在从 Home Assistant 中移除。因此，该属性现已从此集成中移除，并由电池电量传感器取代。"}),`
`,(0,s.jsx)(r.p,{children:"请检查你的自动化、脚本或使用电池属性的卡片，并更新代码以改用电池传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150061",rel:"noopener noreferrer",target:"_blank",children:"#150061"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/matter.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Mediaroom"}),`
`,(0,s.jsx)(r.p,{children:"Mediaroom 媒体播放器实体现在报告为关闭状态，而之前报告为待机状态。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你的自动化或脚本依赖于 Mediaroom 媒体播放器报告的待机状态，则需要更新它们以使用新的 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148135",rel:"noopener noreferrer",target:"_blank",children:"#148135"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/mediaroom.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Miele"}),`
`,(0,s.jsx)(r.p,{children:"吸尘器实体上的电池属性正在从 Home Assistant 中移除。因此，该属性现已从此集成中移除，并由电池电量传感器取代。"}),`
`,(0,s.jsx)(r.p,{children:"请检查你的自动化、脚本或使用电池属性的卡片，并更新代码以改用电池传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/astrandb",rel:"noopener noreferrer",target:"_blank",children:"@astrandb"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148765",rel:"noopener noreferrer",target:"_blank",children:"#148765"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/miele.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Reolink"}),`
`,(0,s.jsx)(r.p,{children:"Reolink Wi-Fi 信号强度传感器已从 0 到 4 之间的指示值（信号格数）更改为 -85 dBm 到 -30 dBm 之间的 dBm 值。"}),`
`,(0,s.jsx)(r.p,{children:"请注意，此范围内的所有值都可能出现，但大致上旧值可以这样转换："}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"0 > -85 dBm"}),`
`,(0,s.jsx)(r.li,{children:"1 > -75 dBm"}),`
`,(0,s.jsx)(r.li,{children:"2 > -65 dBm"}),`
`,(0,s.jsx)(r.li,{children:"3 > -55 dBm"}),`
`,(0,s.jsx)(r.li,{children:"4 > -45 dBm"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/starkillerOG",rel:"noopener noreferrer",target:"_blank",children:"@starkillerOG"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/149191",rel:"noopener noreferrer",target:"_blank",children:"#149191"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/reolink.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Roborock"}),`
`,(0,s.jsx)(r.p,{children:"吸尘器实体上的电池属性正在从 Home Assistant 中移除。因此，该属性现已从此集成中移除，并由电池电量传感器取代。"}),`
`,(0,s.jsx)(r.p,{children:"请检查你的自动化、脚本或使用电池属性的卡片，并更新代码以改用电池传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/luca-angemi",rel:"noopener noreferrer",target:"_blank",children:"@luca-angemi"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150126",rel:"noopener noreferrer",target:"_blank",children:"#150126"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/roborock.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Roku"}),`
`,(0,s.jsx)(r.p,{children:"Roku 媒体播放器实体现在报告为关闭状态，而之前报告为待机状态。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你的自动化或脚本依赖于 Roku 媒体播放器报告的待机状态，则需要更新它们以使用新的 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148137",rel:"noopener noreferrer",target:"_blank",children:"#148137"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/roku.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Snapcast"}),`
`,(0,s.jsx)(r.p,{children:"Snapcast 媒体播放器实体现在报告为关闭状态，而之前报告为待机状态。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你的自动化或脚本依赖于 Snapcast 媒体播放器报告的待机状态，则需要更新它们以使用新的 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148138",rel:"noopener noreferrer",target:"_blank",children:"#148138"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/snapcast.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Sony PlayStation 4"}),`
`,(0,s.jsx)(r.p,{children:"Sony PlayStation 4 媒体播放器实体现在报告为关闭状态，而之前报告为待机状态。"}),`
`,(0,s.jsxs)(r.p,{children:["如果你的自动化或脚本依赖于 Sony PlayStation 4 媒体播放器报告的待机状态，则需要更新它们以使用新的 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"@emontnemery"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/148136",rel:"noopener noreferrer",target:"_blank",children:"#148136"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/ps4.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"模板"}),`
`,(0,s.jsxs)(r.p,{children:["模板二进制传感器的状态模板返回 ",(0,s.jsx)(r.code,{children:"None"})," 现在被解释为 ",(0,s.jsx)(r.code,{children:"unknown"})," 状态，而不是 ",(0,s.jsx)(r.code,{children:"off"})," 状态。"]}),`
`,(0,s.jsxs)(r.p,{children:["如果不希望出现此行为，你需要调整模板以显式返回 ",(0,s.jsx)(r.code,{children:"False"}),"。"]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/128861",rel:"noopener noreferrer",target:"_blank",children:"#128861"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/template.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Tuya"}),`
`,(0,s.jsx)(r.p,{children:"吸尘器实体上的电池属性正在从 Home Assistant 中移除。因此，该属性现已从此集成中移除，并由电池电量传感器取代。"}),`
`,(0,s.jsx)(r.p,{children:"请检查你的自动化、脚本或使用电池属性的卡片，并更新代码以改用电池传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/epenet",rel:"noopener noreferrer",target:"_blank",children:"@epenet"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/150086",rel:"noopener noreferrer",target:"_blank",children:"#150086"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/tuya.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"UniFi Protect"}),`
`,(0,s.jsx)(r.p,{children:"已移除对运行 6.0.0 以下版本的 UniFi Protect 安装的支持。"}),`
`,(0,s.jsx)(r.p,{children:"此更改是必要的，因为我们正在将 Home Assistant 集成迁移到使用新的 UniFi Protect Public API，该 API 仅在当前版本中可用。"}),`
`,(0,s.jsx)(r.p,{children:"如果你运行的是较旧版本的 UniFi Protect，则需要至少升级到 6.0.0 版本才能继续使用此集成。"}),`
`,(0,s.jsxs)(r.p,{children:[`你可以在 Ubiquiti 的官方博客文章中阅读有关 6.0 版本的更多信息：
🔗 `,(0,s.jsx)(r.a,{href:"https://blog.ui.com/article/introducing-protect-6-0",rel:"noopener noreferrer",target:"_blank",children:"Introducing Protect 6.0"})]}),`
`,(0,s.jsx)(r.p,{children:`关于未来更新的说明：
Public API 仍在积极开发中，可能会随时间变化。随着我们继续将集成的更多功能迁移到 Public API，在即将发布的 Home Assistant 版本中，UniFi Protect 的最低要求版本很可能会进一步提高。随着 API 的发展和新功能的推出，我们将逐步进行这些更改。`}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.strong,{children:"我需要做什么？"})}),`
`,(0,s.jsx)(r.p,{children:"将你的 UniFi Protect 安装升级到 6.0.0 或更高版本。"}),`
`,(0,s.jsx)(r.p,{children:"请为将来可能进一步提高的最低版本要求做好准备。"}),`
`,(0,s.jsx)(r.p,{children:"如果你已经在使用 6.0.0 或更新版本，并且所使用的用户具有足够的权限，集成将尝试自动创建新的 API 密钥。如果成功，则无需进一步操作。如果失败，将触发重新认证，需要你重新输入密码并手动提供 API 密钥。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/RaHehl",rel:"noopener noreferrer",target:"_blank",children:"@RaHehl"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/149126",rel:"noopener noreferrer",target:"_blank",children:"#149126"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/unifiprotect.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Whirlpool Appliances"}),`
`,(0,s.jsx)(r.p,{children:"洗衣机/烘干机的门状态现在作为二进制传感器报告，而不是作为主机器状态传感器的一部分，后者现在仅报告洗涤周期状态。在自动化或脚本中依赖此状态的用户需要更新其配置以使用新的二进制传感器。"}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/144078",rel:"noopener noreferrer",target:"_blank",children:"#144078"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/whirlpool.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.details,{children:[`
`,(0,s.jsx)(r.summary,{children:"Z-Wave"}),`
`,(0,s.jsx)(r.p,{children:"在此版本中，你需要更新你的 zwave-js-server 实例。你必须使用 zwave-js-server 3.2.1 或更高版本（schema 44）。"}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:"如果你使用 Z-Wave JS 附加组件，你需要至少 0.20.0 版本。"}),`
`,(0,s.jsxs)(r.li,{children:["如果你使用 Z-Wave JS UI 附加组件，你需要至少 ",(0,s.jsx)(r.a,{href:"https://github.com/hassio-addons/addon-zwave-js-ui/releases/tag/v4.8.0",rel:"noopener noreferrer",target:"_blank",children:"4.8.0"})," 版本。"]}),`
`,(0,s.jsxs)(r.li,{children:["如果你使用 Z-Wave JS UI Docker 容器，你需要至少 ",(0,s.jsx)(r.a,{href:"https://github.com/zwave-js/zwave-js-ui/releases/tag/v10.11.0",rel:"noopener noreferrer",target:"_blank",children:"10.11.0"})," 版本。"]}),`
`,(0,s.jsx)(r.li,{children:"如果你运行自己的 Docker 容器或使用其他安装方法，你需要将你的 zwave-js-server 实例更新到至少 3.2.1。"}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["(",(0,s.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,s.jsx)(r.a,{href:"https://github.com/home-assistant/core/pull/149616",rel:"noopener noreferrer",target:"_blank",children:"#149616"}),") (",(0,s.jsx)(r.a,{href:"/home-assistant/integrations/zwave_js.html",children:"文档"}),")"]}),`
`]}),`
`,(0,s.jsxs)(r.p,{children:["如果你是自定义集成开发者，并且想了解可用于你的集成的变更和新功能：请务必关注我们的",(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/",rel:"noopener noreferrer",target:"_blank",children:"开发者博客"}),"。以下是本版本中最值得注意的变更："]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/07/14/home-assistant-os-16-open-file-limit/",rel:"noopener noreferrer",target:"_blank",children:"Handling open file limit in add-ons since OS 16"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/07/16/media-player-standby-state-deprecated",rel:"noopener noreferrer",target:"_blank",children:"The media player STANDBY state is deprecated"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/07/31/result-removed-from-flowresult/",rel:"noopener noreferrer",target:"_blank",children:"The result attribute has been removed from the FlowResult typed dict"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/07/18/updated-pattern-for-helpers-linking-to-devices",rel:"noopener noreferrer",target:"_blank",children:"Updated guidelines for helper integrations linking to other integration's device"})}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.a,{href:"https://developers.home-assistant.io/blog/2025/07/02/vacuum-battery-properties-deprecated/",rel:"noopener noreferrer",target:"_blank",children:"Vacuum battery properties are deprecated"})}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"所有变更",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,s.jsxs)(r.p,{children:["当然，本版本还包含更多内容。你可以在此处找到所有变更的列表：",(0,s.jsx)(r.a,{href:"/home-assistant/changelogs/core-2025.8.html",children:"Home Assistant Core 2025.8 完整变更日志"})]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2025-08-06-release-20258.md"]={toc:[{id:"2025-年-home-assistant-中的-ai",text:"2025 年 Home Assistant 中的 AI",depth:2},{id:"home-assistant-link-的流式文本转语音",text:"Home Assistant Link 的流式文本转语音",depth:3},{id:"使用-ai-任务将-ai-集成到你的工作流中",text:"使用 AI 任务将 AI 集成到你的工作流中",depth:3},{id:"使用ai-建议按钮更快地工作",text:'使用"AI 建议"按钮更快地工作',depth:3},{id:"区域仪表盘改进",text:"区域仪表盘改进",depth:2},{id:"集成",text:"集成",depth:2},{id:"新集成",text:"新集成",depth:3},{id:"现有集成的显著改进",text:"现有集成的显著改进",depth:3},{id:"集成质量分级成就",text:"集成质量分级成就",depth:3},{id:"现已支持从-ui-设置",text:"现已支持从 UI 设置",depth:3},{id:"其他显著变化",text:"其他显著变化",depth:2},{id:"控制分组中的单个成员",text:"控制分组中的单个成员",depth:3},{id:"时间触发器中的星期几",text:"时间触发器中的星期几",depth:3},{id:"能源仪表盘上的能源流向",text:"能源仪表盘上的能源流向",depth:3},{id:"补丁版本",text:"补丁版本",depth:2},{id:"202581---8-月-11-日",text:"2025.8.1 - 8 月 11 日",depth:3},{id:"202582---8-月-15-日",text:"2025.8.2 - 8 月 15 日",depth:3},{id:"202583---8-月-21-日",text:"2025.8.3 - 8 月 21 日",depth:3},{id:"需要帮助加入社区",text:"需要帮助？加入社区！",depth:2},{id:"不向后兼容的变更",text:"不向后兼容的变更",depth:2},{id:"所有变更",text:"所有变更",depth:2}],title:"2025.8：AI 之夏 ☀️",headingTitle:"2025.8：AI 之夏 ☀️",frontmatter:{title:"2025.8：AI 之夏 ☀️",description:"AI Tasks 现已推出！体验流式文本转语音（Text-to-Speech）带来的更快速语音响应，直接在对话框中控制群组的单个成员，时间触发器现已支持星期几，区域仪表盘的摄像头预览选项也得到改进，还有更多精彩功能！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"AI Tasks 现已推出！体验流式文本转语音（Text-to-Speech）带来的更快速语音响应，直接在对话框中控制群组的单个成员，时间触发器现已支持星期几，区域仪表盘的摄像头预览选项也得到改进，还有更多精彩功能！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:o})}}]);