"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["g8"],{DCr(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"句子",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#句子",children:"#"}),"句子"]}),`
`,(0,i.jsxs)(e.p,{children:["当您想通过语音或向 Assist 输入文字来启动自动化时，",(0,i.jsx)(e.strong,{children:"句子"}),'触发器非常有用。您可以选择一个或多个句子，当您说出或输入其中之一时，触发器就会做出反应。例如，您可以说"it\'s party time"来启动派对场景，或者询问"is the garage door open"并让 Assist 回答。']}),`
`,(0,i.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsx)(e.p,{children:"要在自动化中使用此触发器："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化，或选择",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"当"}),"部分，选择",(0,i.jsx)(e.strong,{children:"添加触发器"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["搜索并选择",(0,i.jsx)(e.strong,{children:"句子"}),"触发器。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"添加句子"}),"中，输入应启动自动化的句子，然后选择",(0,i.jsx)(e.strong,{children:"添加句子"}),` [mdi:plus]。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"不要使用标点符号，例如问号。"}),`
`,(0,i.jsx)(e.li,{children:"要添加更多句子，请重复此步骤。每个句子都会启动自动化。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["可选：要让 Assist 回答，请添加",(0,i.jsx)(e.a,{href:"/home-assistant/actions/set_conversation_response/index.html",children:(0,i.jsx)(e.strong,{children:"设置对话响应"})}),"动作。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Add sentence"})}),"（必需）：启动自动化的句子。您可以添加多个句子。不要使用标点符号。要删除句子，请选择其旁边的",(0,i.jsx)(e.strong,{children:"删除句子"})," [mdi:close]。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"编写句子",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#编写句子",children:"#"}),"编写句子"]}),`
`,(0,i.jsxs)(e.p,{children:["句子使用与自定义句子相同的",(0,i.jsx)(e.a,{href:"https://contributors.home-assistant.io/translate/voice/template-syntax/",rel:"noopener noreferrer",target:"_blank",children:"模板句子语法"}),"。使用方括号表示可选词，使用带 ",(0,i.jsx)(e.code,{children:"|"})," 的圆括号表示备选项："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: conversation"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  command:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - "[it\'s ]party time"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - "happy (new year|birthday)"'})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:'第一个句子同时匹配"party time"和"it\'s party time"。第二个句子同时匹配"happy new year"和"happy birthday"。当 Assist 匹配句子时，它会忽略标点符号和大小写。'}),`
`,(0,i.jsxs)(e.h3,{id:"句子通配符",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#句子通配符",children:"#"}),"句子通配符"]}),`
`,(0,i.jsxs)(e.p,{children:["您可以使用列表作为通配符来从匹配的句子中捕获文本。捕获的文本可在 ",(0,i.jsx)(e.code,{children:"trigger.slots"})," 中使用。例如，对于句子 ",(0,i.jsx)(e.code,{children:"play {album} by {artist}"}),"，",(0,i.jsx)(e.code,{children:"trigger.slots.album"})," 包含专辑名称。有关完整数据（包括 ",(0,i.jsx)(e.code,{children:"trigger.details"}),"），请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#sentence-triggers",children:"句子触发器"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"通配符采用贪婪匹配。如果通配符捕获的文本比您预期的多，请在通配符周围添加单词以使句子更具体。"}),`
`,(0,i.jsxs)(e.h3,{id:"内联数字范围",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#内联数字范围",children:"#"}),"内联数字范围"]}),`
`,(0,i.jsxs)(e.p,{children:["要匹配数字，请使用类似 ",(0,i.jsx)(e.code,{children:"{0..100:brightness}"})," 的范围。这会匹配从 ",(0,i.jsx)(e.code,{children:"0"})," 到 ",(0,i.jsx)(e.code,{children:"100"})," 的数字，并将值存储在 ",(0,i.jsx)(e.code,{children:"brightness"})," 槽位中。它适用于数字和单词，因此句子 ",(0,i.jsx)(e.code,{children:"set brightness to {0..100:brightness} percent"}),' 同时匹配"set brightness to 50 percent"和"set brightness to fifty percent"。']}),`
`,(0,i.jsxs)(e.p,{children:["在这两种情况下，",(0,i.jsx)(e.code,{children:"trigger.slots.brightness"})," 都是 ",(0,i.jsx)(e.code,{children:"50"}),"。要获取说出或输入的文本，请使用 ",(0,i.jsx)(e.code,{children:"trigger.details"}),"，例如 ",(0,i.jsx)(e.code,{children:"trigger.details.brightness.text"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(e.code,{children:"trigger: conversation"}),"。一个基本示例如下所示："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: conversation"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  command: "[it\'s ]party time"'})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:'当您说出或输入"party time"或"it\'s party time"时，此配置会运行。'}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"trigger"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：触发器类型。对于此触发器，请使用 ",(0,i.jsx)(e.code,{children:"conversation"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"command"})}),"（",(0,i.jsx)(e.code,{children:"[string, list]"}),"，必需）：启动自动化的句子或句子列表。请使用",(0,i.jsx)(e.a,{href:"https://contributors.home-assistant.io/translate/voice/template-syntax/",rel:"noopener noreferrer",target:"_blank",children:"模板句子语法"}),"，并且不要使用标点符号。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"谨记",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#谨记",children:"#"}),"谨记"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["此触发器适用于您通过 assistant 与之对话的每个 对话代理。例如，它也适用于 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google_generative_ai_conversation/index.html",children:"Google Gemini"})," 集成的对话代理。Home Assistant 会在对话代理获取句子之前检查您的句子触发器。这不依赖于",(0,i.jsx)(e.strong,{children:"优先在本地处理命令"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于 Home Assistant 以外的对话代理，句子触发器在两种情况下不会运行。当您直接调用对话代理时（例如使用 ",(0,i.jsx)(e.code,{children:"conversation.process"})," 动作），它们不会运行。当您回答对话代理的后续问题时，它们也不会运行。"]}),`
`,(0,i.jsx)(e.li,{children:'Home Assistant 会在内置句子之前检查句子触发器。如果您的句子同时匹配内置命令（例如"turn on the kitchen lights"），则您的自动化会代替内置命令运行。'}),`
`,(0,i.jsxs)(e.li,{children:["多个自动化可以使用相同的句子。它们都会运行。Assist 会使用其中一个自动化通过",(0,i.jsx)(e.strong,{children:"设置对话响应"}),'设置的第一个响应进行回答。如果它们都没有设置响应，Assist 会回答"Done"。']}),`
`,(0,i.jsxs)(e.li,{children:["有关此触发器传递给您的条件和动作的数据（例如 ",(0,i.jsx)(e.code,{children:"trigger.sentence"})," 和 ",(0,i.jsx)(e.code,{children:"trigger.slots"}),"），请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#sentence-triggers",children:"句子触发器"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"自己动手试试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,i.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["对于此触发器，打开 Assist 并说出或输入您的句子之一。有关完整的操作步骤，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/voice_control/custom_sentences/index.html",children:"添加自定义句子以触发自动化"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化回答车库门是否打开",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化回答车库门是否打开",children:"#"}),"自动化：回答车库门是否打开"]}),`
`,(0,i.jsx)(e.p,{children:'当您询问 Assist"Is the garage door open?"时，此自动化会以车库门的当前状态进行回答，例如"The garage door is closed."。'}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：句子
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"句子"}),"：",(0,i.jsx)(e.code,{children:"Is the garage door open"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：设置对话响应
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设置对话响应"}),"：",(0,i.jsx)(e.code,{children:"The garage door is {{ states('cover.garage_door') }}."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"回答车库门是否开启的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Answer whether the garage door is open"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: conversation"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      command: "Is the garage door open"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - set_conversation_response: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        The garage door is {{ states('cover.garage_door') }}."})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化播放某位艺术家的专辑",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化播放某位艺术家的专辑",children:"#"}),"自动化：播放某位艺术家的专辑"]}),`
`,(0,i.jsxs)(e.p,{children:['当您说出"play"加上专辑名称、"by"以及艺术家名称时，在客厅音箱上播放该专辑。通配符会捕获这两个名称。此示例使用 ',(0,i.jsx)(e.a,{href:"/home-assistant/integrations/music_assistant/index.html",children:"Music Assistant"})," 集成的",(0,i.jsx)(e.strong,{children:"播放媒体"}),"动作，该集成可以按名称查找专辑。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：句子
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"句子"}),"：",(0,i.jsx)(e.code,{children:"play {album} by {artist}"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：播放媒体（Music Assistant）
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：客厅音箱（",(0,i.jsx)(e.code,{children:"media_player.living_room_speaker"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"媒体 ID"}),"：",(0,i.jsx)(e.code,{children:"{{ trigger.slots.album }}"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"媒体类型"}),"：专辑"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"艺术家名称"}),"：",(0,i.jsx)(e.code,{children:"{{ trigger.slots.artist }}"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"播放某位艺术家的专辑的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Play an album by an artist"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: conversation"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      command: "play {album} by {artist}"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: music_assistant.play_media"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.living_room_speaker"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        media_id: "{{ trigger.slots.album }}"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        media_type: album"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        artist: "{{ trigger.slots.artist }}"'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,i.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,i.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/triggers/event/index.html",children:"收到手动事件"}),"：当 Home Assistant 事件总线上触发某个事件时触发。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/triggers/webhook/index.html",children:"Webhook"}),"：当 Home Assistant 收到发送到 webhook 地址的网络请求时触发。"]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fconversation.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"编写句子",text:"编写句子",depth:2},{id:"句子通配符",text:"句子通配符",depth:3},{id:"内联数字范围",text:"内联数字范围",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"谨记",text:"谨记",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化回答车库门是否打开",text:"自动化：回答车库门是否打开",depth:3},{id:"自动化播放某位艺术家的专辑",text:"自动化：播放某位艺术家的专辑",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"句子",headingTitle:"句子",frontmatter:{title:"句子",trigger:"conversation",domain:"conversation",description:"当 Assist 匹配到您说出或输入的句子时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["event","webhook"],search:!1},description:"当 Assist 匹配到您说出或输入的句子时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);