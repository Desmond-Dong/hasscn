"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4ot"],{iia(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function a(s){let e={a:"a",br:"br",code:"code",div:"div",em:"em",h1:"h1",h2:"h2",img:"img","lite-youtube":"lite-youtube",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...n.R(),...s.components},r=e["lite-youtube"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"打造-ai-驱动的本地智能家居",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打造-ai-驱动的本地智能家居",children:"#"}),"打造 AI 驱动的本地智能家居"]}),`
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2025-09-ai/art.webp",style:{border:"0",boxShadow:"none"},alt:"Building the AI-powered local smart home"}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
从 Home Assistant 2026.11 开始，HACS 已作为`,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/marketplace/index.html",children:"市场"}),"内置于 Home Assistant 中。本文描述的是撰写时的 HACS。"]})}),`
`,(0,i.jsxs)(e.p,{children:["去年，我们阐述了",(0,i.jsx)(e.a,{href:"/home-assistant/blog/2024-06-07-ai-agents-for-the-smart-home/index.html",children:"我们对智能家居中 AI 的愿景"}),"，为在 Home Assistant 中试验 AI 打开了大门。在那次更新中，我们让集成各类本地和云端 AI 工具变得更加容易，并提供了使用它们来控制和自动化您家庭的方式。一年过去了，AI 领域发生了许多变化，而我们的社区也确保 Home Assistant 始终站在前沿。"]}),`
`,(0,i.jsx)(e.p,{children:"我们抢在了大型科技公司前面；我们是第一个让 AI 在家庭中真正有用的。我们的做法是让社区完全掌控如何以及何时使用 AI，使 AI 成为家庭中强大的_工具_，而不是接管您家庭的东西。我们的社区正在利用 AI 的独特能力（例如图像识别或总结技能），同时也可以将其排除在他们不希望 AI 处理的关键任务之外。最棒的是，这一切都可以在本地运行，任何数据都不会离开您的家！"}),`
`,(0,i.jsx)(e.p,{children:"此外，如果用户不想要家中有 AI，那是他们的选择，他们可以选择不启用任何这些功能。我希望看到大型科技公司采取如此审慎的方式，但从他们最近几场主题演讲来看，我不抱太大期望。"}),`
`,(0,i.jsx)(e.p,{children:"在过去一年中，我们添加了许多新的 AI 功能，并让它们可以直接通过 Home Assistant 的用户界面轻松使用。我们紧跟 AI 领域的所有发展，并使用最新的标准来集成比以往更多的模型和工具。我们还在持续对本地和云端模型进行基准测试，让用户了解什么效果最好。请继续阅读，了解所有新内容，也许您可以让您的智能家居学会一些酷炫的新技巧。"}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
    `,(0,i.jsx)(r,{videoid:"iZ-JdpxEx3o",videotitle:"Multiple commands with Ollama"}),`
    本地 AI 让控制家庭变得非常自然
`]}),`
`,(0,i.jsxs)(e.p,{children:["非常感谢我们的 AI 社区贡献者团队：",(0,i.jsx)(e.br,{}),`
`,(0,i.jsx)(e.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@AllenPorter"}),"、",(0,i.jsx)(e.a,{href:"https://github.com/shulyaka",rel:"noopener noreferrer",target:"_blank",children:"@shulyaka"}),"、",(0,i.jsx)(e.a,{href:"https://github.com/tronikos",rel:"noopener noreferrer",target:"_blank",children:"@tronikos"}),"、",(0,i.jsx)(e.a,{href:"https://github.com/IvanLH",rel:"noopener noreferrer",target:"_blank",children:"@IvanLH"}),"、",(0,i.jsx)(e.a,{href:"https://github.com/Joostlek",rel:"noopener noreferrer",target:"_blank",children:"@Joostlek"}),"！"]}),`
`,`
`,(0,i.jsxs)(e.h2,{id:"用-ai-超级增强语音控制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用-ai-超级增强语音控制",children:"#"}),"用 AI 超级增强语音控制"]}),`
`,(0,i.jsxs)(e.p,{children:["在 AI 还不流行的时候，我们就在做语音助手了。2023 年，我们启动了",(0,i.jsx)(e.a,{href:"/home-assistant/blog/2022-12-20-year-of-voice/index.html",children:"语音之年"}),"。从那时起，我们一直朝着构建本地、开放且私密的语音助手所需的所有组件这一目标努力。当 AI 大热时，我们迅速将其集成进来。"]}),`
`,(0,i.jsxs)(e.p,{children:["如今，用户可以与集成到 Home Assistant 中的任何大语言模型（LLM）对话，无论是云端的，还是通过 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"})," 等服务在本地运行的。",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"})," 是我们自研的（非 AI）语音助手代理，专注于一组预定义的、以家庭控制为主的命令；而 AI 则允许您提出更开放的问题。总结您",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"暴露给 Assist"})," 的智能家居传感器上正在发生的事情，或者回答一些冷知识问题。您甚至可以",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html",children:"给您的 LLM 赋予个性"}),"！"]}),`
`,(0,i.jsxs)(e.p,{children:['用户还可以借助 AI 的力量，按照_自己的说话方式_进行交流，因为 LLM 在理解话语背后的意图方面要出色得多。默认情况下，Assist 会先处理命令。只有它无法理解的问题或命令才会被发送给您设置的 AI。例如，_"打开厨房的灯"',(0,i.jsx)(e.em,{children:"可以由 Assist 处理，而"}),'"厨房里很暗，你能帮忙吗？"_则可以由 AI 处理。这加快了简单命令的响应速度，也让语音助手更加可持续。']}),`
`,(0,i.jsxs)(e.p,{children:['过去一年的另一个强大新增功能是代理之间的上下文共享。您的 Assist 代理可以与您选择的 AI 代理共享最近的命令。通过这种共享上下文，您可以说_"把牛奶加到我的购物清单上"',(0,i.jsx)(e.em,{children:"，Assist 会执行该操作；要添加更多物品，只需说"}),'"加上大米"_。AI 代理会理解这些命令是相关联的，并相应地执行。']}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
    `,(0,i.jsx)(r,{videoid:"mLtFUG4YG1A",videotitle:"Current state of conversational AI - September 2025"}),`
    这里有一段关于 JLo 的 AI 驱动家庭的精彩演示视频，展示了其中许多新功能的实际应用
`]}),`
`,(0,i.jsxs)(e.p,{children:['另一个实用的改进让对话得以延续；如果 LLM 向您提问，您的 Assist 硬件会聆听您的回答。如果您说"很暗"，它可能会问您是否想打开一些灯，您可以告诉它继续执行。我们在这方面的实现甚至超越了其他语音助手，因为现在您可以让 Home Assistant 主动发起对话。例如，您可以设置一个自动化，检测车库门何时打开并询问您是否想关闭它（不过这也可以在不使用 AI 的情况下，通过一个非常巧妙的',(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprint_import?blueprint_url=https%3A%2F%2Fwww.home-assistant.io%2Fblueprints%2Fblog%2F2025-07%2Fask_yes_no_question.yaml",rel:"noopener noreferrer",target:"_blank",children:"蓝图"}),"来实现）。"]}),`
`,(0,i.jsxs)(e.p,{children:["AI 促使我们彻底改造了文本转语音（TTS）系统，以利用 LLM 的流式响应。虽然本地 AI 模型可能较慢，但我们使用一个简单的技巧让延迟几乎察觉不到。现在，",(0,i.jsx)(e.a,{href:"https://github.com/OHF-Voice/piper1-gpl",rel:"noopener noreferrer",target:"_blank",children:"Piper"}),"（我们的本地 TTS）和 ",(0,i.jsx)(e.a,{href:"/home-assistant/cloud/index.html",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud）的 TTS 都可以在 LLM 生成前几个词时立即开始生成音频，将语音响应的速度提升了十倍。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:'提示词："给我讲一个关于青蛙的长故事"'})}),`

























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:(0,i.jsx)(e.strong,{children:"配置"})}),(0,i.jsx)(e.th,{children:(0,i.jsx)(e.strong,{children:"开始说话的时间"})})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Link，非流式"}),(0,i.jsx)(e.td,{children:"6.62 秒"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Link，流式"}),(0,i.jsx)(e.td,{children:"0.51 秒（快 13 倍）"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Piper，非流式"}),(0,i.jsx)(e.td,{children:"5.31 秒"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:"Piper，流式"}),(0,i.jsx)(e.td,{children:"0.56 秒（快 9.5 倍）"})]})]})]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.em,{children:"RTX 3090 上的 Ollama gemma3:4b，以及 i5 上的 Piper"})}),`
`,(0,i.jsxs)(e.h2,{id:"适合与-ai-协作的出色硬件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#适合与-ai-协作的出色硬件",children:"#"}),"适合与 AI 协作的出色硬件"]}),`
`,(0,i.jsxs)(e.p,{children:["人们制作了一些非常酷的语音硬件，从固定电话到会说话的小机器人，但它过于 DIY 的特性始终是一道入门门槛。为了让我们的语音助手面向所有人，我们发布了 ",(0,i.jsx)(e.a,{href:"/home-assistant/blog/2024-12-19-voice-preview-edition-the-era-of-open-voice/index.html",children:"Home Assistant Voice Preview Edition"}),"。这是体验 Home Assistant Voice 的一种简单且实惠的方式。它时尚的外壳内装有一些非常强大的音频处理硬件。如果您还在犹豫是否要尝试语音功能，这确实是",(0,i.jsx)(e.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"最佳的入门方式"}),"。"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
    `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2025-09-ai/voice-pe.webp",style:{border:"0",boxShadow:"none"},alt:"Home Assistant Voice Preview Edition"}),`
    Voice Preview Edition 不仅开放且强大，外观和手感也非常出色！
`]}),`
`,(0,i.jsxs)(e.p,{children:["现在，通过我们的",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:"语音助手"}),"设置页面，设置您的 Assist 硬件与 LLM 协作比以往任何时候都更加容易，您甚至可以为每台设备分配不同的 LLM。LLM 可以识别它所在的房间以及房间内的设备，使其响应更加贴合实际。Assist 的设计初衷是作为控制家中设备的好方法，但有了 AI，它的作用远不止于此。"]}),`
`,(0,i.jsxs)(e.h2,{id:"ai-驱动的建议",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-驱动的建议",children:"#"}),"AI 驱动的建议"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/blog/2025-08-06-release-20258/index.html",children:"上个月"}),"，Home Assistant 推出了一项新的可选功能，在使用 Home Assistant 进行自动化时借助 AI 的力量。其目标是缩短从一张白纸到完成您的想法的旅程。"]}),`
`,(0,i.jsxs)(e.p,{children:['在保存自动化或脚本时，用户现在可以使用新的"建议"按钮：',(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2025-09-ai/suggest.webp",style:{border:"0",boxShadow:"none"}})," 点击后，它会将您的自动化配置以及现有自动化的标题和标签发送给 AI，为您的新自动化建议名称、描述、类别和标签。在接下来的几个月里，我们将探索还有哪些功能可以从 AI 建议中受益。"]}),`
`,(0,i.jsxs)(e.div,{className:"contain nb",children:[`
    `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2025-09-ai/suggest-button.webp",alt:"A rename modal open with the new Suggest button top right"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要启用此功能，您需要执行两个步骤。首先，您需要配置一个提供 ",(0,i.jsxs)(e.a,{href:"/home-assistant/integrations/index.html?cat=ai",children:[(0,i.jsx)(e.em,{children:"AI Tasks"})," 实体"]}),"的集成。对于本地 AI，您可以配置 Ollama，也可以使用基于云端的 AI，如 Google、OpenAI 或 Anthropic。配置完成后，您需要前往 ",(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.em,{children:"系统 -> 通用"})})," 下新的 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_ai_task/",rel:"noopener noreferrer",target:"_blank",children:"AI Task 偏好设置面板"}),'，并选择用于在界面中提供建议的 AI Task 实体。如果您没有配置 AI Tasks 实体，"建议"按钮将不会显示。']}),`
`,(0,i.jsxs)(e.div,{className:"contain nb",children:[`
    `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2025-09-ai/ai-suggestions.webp",alt:"The AI Suggestions setting within Home Assistant"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"ai-tasks-完成任务",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-tasks-完成任务",children:"#"}),"AI Tasks 完成任务"]}),`
`,(0,i.jsxs)(e.p,{children:["启用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/ai_task/index.html",children:"AI Tasks"})," 不仅仅是快速为您的自动化添加标签和摘要；它真正的超能力是让 AI 在模板、脚本和自动化中易于使用。AI Tasks 允许其他代码利用 AI 生成数据，包括附加文件以及定义您希望数据如何输出（例如 JSON 模式）的选项。"]}),`
`,(0,i.jsxs)(e.p,{children:["我们都见过那些令人惊叹的社区作品，用户利用 AI 图像识别和分析来",(0,i.jsx)(e.a,{href:"https://www.reddit.com/r/homeassistant/comments/1lytyv9/parking_spot_detection/",rel:"noopener noreferrer",target:"_blank",children:"检测可用的停车位"}),"或",(0,i.jsx)(e.a,{href:"https://houndhillhomestead.com/google-gemini-powered-goose-coop-door/",rel:"noopener noreferrer",target:"_blank",children:"统计鸡舍里鸡的数量"}),"。现在，AI Tasks 很可能可以帮助您在 Home Assistant 中轻松实现这些，而无需复杂的脚本、额外的附加组件或 HACS 集成。"]}),`
`,(0,i.jsx)(e.p,{children:"下面是一个模板实体，它通过一组简短而简单的指令来统计视频画面中鸡的数量。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"     - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"       event"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"     - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"       minutes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/5"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"   actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"     - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ai_task.generate_data"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"       data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"         task_name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Count chickens"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"         instructions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"           This is the inside of my coop. How many birds (chickens, geese, and"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"           ducks) are inside the coop?"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"         structure"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"           birds"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"             selector"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"               number"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"         attachments"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"           media_content_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media-source://camera/camera.chicken_coop"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"           media_content_type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" image/jpeg"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"       response_variable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" result"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"   sensor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"     - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Chickens"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"       state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ result.data.birds }}"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"       state_class"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" total"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"这个模板将摄像头的快照发送给 AI，要求它分析正在发生的情况。它定义了输出应始终是一个数字，因为我们想在 Home Assistant 中使用该信息。所有这些都嵌入在一个每 5 分钟自动更新的模板实体中。AI Task 也可以嵌入到自动化、脚本或任何其他可以执行动作的地方。"}),`
`,(0,i.jsxs)(e.div,{className:"contain",children:[`
    `,(0,i.jsx)(e.img,{src:"/home-assistant/images/blog/2025-09-ai/activity.webp",alt:"Activity view in Home Assistant of the doorbell image analyzed by AI Tasks"}),`
    一个自动化触发 AI Task 来识别是什么导致摄像头检测到移动。
`]}),`
`,(0,i.jsx)(e.p,{children:"最后，用户可以设置默认的 AI Task 实体。这让用户在创建 AI 自动化时无需再选择实体 ID。它还让您只需单击一下，即可将所有使用 AI Tasks 的内容迁移到最新模型。这也使得分享利用 AI Tasks 的蓝图变得容易，例如这个在检测到移动时分析摄像头快照的蓝图："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.h2,{id:"mcp-开启全新世界",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mcp-开启全新世界",children:"#"}),"MCP 开启全新世界"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mcp/index.html",children:"Model Context Protocol"}),"（MCP）是一个轻量层，允许 LLM 集成_任何东西_。当该规范发布时，我们迅速跟进并将其集成到 Home Assistant 中。实际上，这些服务器让 Home Assistant 的 Assist 对话代理可以访问各种新工具。您可以连接让 Assist 访问最新新闻、您的待办事项列表的服务器，或者一个为您的黑胶唱片编目的服务器，让您进行更丰富的对话（",(0,i.jsx)(e.em,{children:'"好的 Nabu，我有哪些 The Replacements 的专辑，哪些不在我的待购黑胶清单上？"'}),"）。"]}),`
`,(0,i.jsxs)(e.p,{children:["反过来，您也可以",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mcp_server/index.html",children:"将 Home Assistant 变成 MCP 服务器"}),"，允许 AI 系统访问您家庭的信息。例如，您可以创建一个擅长制作 Home Assistant 自动化的本地 AI，它可以包含您所有的实体名称或可用动作。MCP 获得的支持越来越多，目前已有一些出色的云端和自托管解决方案。"]}),`
`,(0,i.jsxs)(e.h2,{id:"如何选择模型",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何选择模型",children:"#"}),"如何选择模型"]}),`
`,(0,i.jsxs)(e.p,{children:["可用的模型非常多，很难知道从哪里开始。幸运的是，Home Assistant 的常驻 AI 大师 ",(0,i.jsx)(e.a,{href:"https://github.com/allenporter",rel:"noopener noreferrer",target:"_blank",children:"@AllenPorter"})," 来帮忙了。他整理了一个非常有用的 ",(0,i.jsx)(e.a,{href:"https://github.com/allenporter/home-assistant-datasets/tree/main/reports",rel:"noopener noreferrer",target:"_blank",children:"Home LLM 排行榜"}),"。该数据集包括他对云端和本地 LLM 选项的广泛测试，甚至还有一些让小型本地 LLM 也有机会一较高下的测试（参见 ",(0,i.jsx)(e.a,{href:"https://github.com/allenporter/home-assistant-datasets/tree/main/reports#assist-mini",rel:"noopener noreferrer",target:"_blank",children:"assist-mini"}),"）。"]}),`
`,(0,i.jsx)(e.p,{children:"目前，榜单显示各大云端厂商的最新模型排名相当接近，而使用 8GB 或更多显存的最新本地模型也几乎不相上下。过去，大多数模型之间存在巨大差距，但现在很难选错。"}),`
`,(0,i.jsxs)(e.p,{children:["这一点尤其有帮助，因为随着 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/open_router.html",children:"OpenRouter"}),"（一个 LLM 的统一接口）的加入，Home Assistant 中的 LLM 选项刚刚呈指数级增长。借助 OpenRouter，用户可以在 Home Assistant 中访问 400 多个新模型，并且它从第一天起就支持 AI Tasks。我们真是选择多到眼花缭乱。"]}),`
`,(0,i.jsxs)(e.h2,{id:"未来是开放的也是开源的",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未来是开放的也是开源的",children:"#"}),"未来是开放的，也是开源的"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 是开放的。我们相信您应该掌控您的数据和您的智能家居。全部掌控。本地 LLM 以及我们构建 Home Assistant 的架构方式将这种选择延伸到了 AI 领域，同时保护您的隐私。"}),`
`,(0,i.jsxs)(e.p,{children:["最关键的是，我们将这一切开源。我们由社区驱动，与社区共同开发。开放家庭基金会（Open Home Foundation）没有投资者，只对我们的用户负责。我们的工作通过硬件销售和 ",(0,i.jsx)(e.a,{href:"/home-assistant/cloud/index.html",children:"Home Assistant Link"})," 订阅获得资金支持，这让我们能够将构建的所有技术免费开放。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2025-09-11-ai-in-home-assistant.md"]={toc:[{id:"用-ai-超级增强语音控制",text:"用 AI 超级增强语音控制",depth:2},{id:"适合与-ai-协作的出色硬件",text:"适合与 AI 协作的出色硬件",depth:2},{id:"ai-驱动的建议",text:"AI 驱动的建议",depth:2},{id:"ai-tasks-完成任务",text:"AI Tasks 完成任务",depth:2},{id:"mcp-开启全新世界",text:"MCP 开启全新世界",depth:2},{id:"如何选择模型",text:"如何选择模型",depth:2},{id:"未来是开放的也是开源的",text:"未来是开放的，也是开源的",depth:2}],title:"打造 AI 驱动的本地智能家居",headingTitle:"打造 AI 驱动的本地智能家居",frontmatter:{title:"打造 AI 驱动的本地智能家居",description:"过去一年，我们在让 AI 成为家中的强大工具方面取得了重大进展 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"过去一年，我们在让 AI 成为家中的强大工具方面取得了重大进展 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:o})}}]);