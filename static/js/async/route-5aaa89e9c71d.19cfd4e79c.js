"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wj9"],{i63(s,e,i){i.N(e);var n=i.r("X1"),t=i.r("l");function r(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...t.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:["本页面帮助您找出 Assist 为什么没有按预期工作，以及如何修复。请从调试信息或句子测试开始。它们会显示 Assist 听到了什么、如何理解您的句子，以及它做了什么。然后查看",(0,n.jsx)(e.a,{href:"#common-problems",children:"常见问题"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"查看调试信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看调试信息",children:"#"}),"查看调试信息"]}),`
`,(0,n.jsx)(e.p,{children:"调试信息显示某个 assistant（助手）的每次近期运行。对于每次运行，您可以看到助手听到了什么、如何理解该句子、它针对了哪些实体，以及它是如何响应的。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在您的助手旁边，选择三个点 [mdi:dots-vertical]，然后选择 ",(0,n.jsx)(e.strong,{children:"Debug"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在页面顶部，选择您感兴趣的运行。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["列表显示每次运行的日期和时间。要逐个查看运行，请选择 ",(0,n.jsx)(e.strong,{children:"Older run"})," [mdi:ray-end-arrow] 或 ",(0,n.jsx)(e.strong,{children:"Newer run"})," [mdi:ray-start-arrow]。"]}),`
`,(0,n.jsx)(e.li,{children:"结果：页面显示该运行的每个阶段，例如语音转文字、自然语言处理和文字转语音。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assistant-debug-02.png",alt:"Screenshot of a debug run with the speech-to-text stage"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果页面显示 ",(0,n.jsx)(e.strong,{children:"No runs found"}),"，说明助手没有收到任何内容。请检查您的设备或 Assist 对话框是否使用了这个助手。"]}),`
`,(0,n.jsxs)(e.h2,{id:"不运行的情况下测试句子",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不运行的情况下测试句子",children:"#"}),"不运行的情况下测试句子"]}),`
`,(0,n.jsx)(e.p,{children:"要了解 Assist 是否理解某个句子，请使用句子解析器。它显示内置对话代理（conversation agent）如何理解该句子，但不会运行该命令。您的设备不会发生变化。"}),`
`,(0,n.jsxs)(e.p,{children:["句子解析器只测试内置的 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 对话代理。如果您的助手使用其他 对话代理，请改为",(0,n.jsx)(e.a,{href:"#testing-a-sentence-with-an-assistant",children:"使用您的助手测试句子"}),"。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_assist/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_assist.svg",alt:"Open Settings > Tools > Assist in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"Language"})," 下，选择句子的语言。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"Sentences"})," 下，输入您要测试的句子。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"要一次测试多个句子，请每个句子单独占一行。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Parse sentences"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：对于每个句子，您会看到最匹配它的意图（intent）、它针对的实体，以及其中哪些匹配了。"}),`
`,(0,n.jsxs)(e.li,{children:["如果结果显示 ",(0,n.jsx)(e.strong,{children:"No intent matched"}),"，说明 Assist 不理解这个句子。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果结果显示 ",(0,n.jsx)(e.code,{children:"match: false"}),"，说明 Assist 识别出了命令类型，但没有识别整个句子。",(0,n.jsx)(e.code,{children:"unmatched_slots"})," 显示它没有识别的部分。例如，一个不存在的区域名称。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assistant-debug-06.png",alt:"Screenshot of the sentence parser with a result"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"使用助手测试句子",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用助手测试句子",children:"#"}),"使用助手测试句子"]}),`
`,(0,n.jsx)(e.p,{children:"要使用特定助手及其对话代理测试句子，请从调试视图运行它。与句子解析器不同，这会运行该命令。例如，如果您测试“打开厨房的灯”，厨房的灯就会打开。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"#viewing-debug-information",children:"打开您的助手的调试信息"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在右上角，选择 ",(0,n.jsx)(e.strong,{children:"Start debug run"})," [mdi:microphone-message]。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assistant-debug-04.png",alt:"Screenshot of the debug page with the Start debug run button"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"选择您要测试的助手。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Run text pipeline"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assistant-debug-pipeline-01.png",alt:"Screenshot of the Run text pipeline button"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"Input text"})," 下，输入您要测试的句子，然后选择 ",(0,n.jsx)(e.strong,{children:"Run"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"检查结果。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：您会看到该运行的每个阶段，包括助手的响应。"}),`
`,(0,n.jsxs)(e.li,{children:["要继续对话，请在 ",(0,n.jsx)(e.strong,{children:"Response"})," 下输入您的回复，然后选择 ",(0,n.jsx)(e.strong,{children:"Send"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assistant-debug-pipeline-03.png",alt:"Screenshot of the result of a text pipeline run"})}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果句子不起作用，请尝试以下方法："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"尝试该句子的变体。例如，如果“关闭灯”不起作用，请尝试“关闭厨房的灯”。"}),`
`,(0,n.jsxs)(e.li,{children:["如果您的助手使用内置的 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 对话代理，请检查该句子是否",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/builtin_sentences/index.html",children:"受内置句子支持"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["使用与 Home Assistant 中定义完全一致的实体和区域名称。例如，如果您的区域名为“Bathroom”，那么句子“打开浴室的灯”就不会起作用。要使用其他名称，请",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/aliases/index.html",children:"添加别名"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"常见问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"设置 > 语音助手 下没有助手"}),`
`,(0,n.jsxs)(e.h3,{id:"症状settings--voice-assistants-下没有助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状settings--voice-assistants-下没有助手",children:"#"}),"症状：Settings > Voice assistants 下没有助手"]}),`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})})," 下，您看不到任何助手。或者整个 ",(0,n.jsx)(e.strong,{children:"Assist"})," 部分都不见了。"]}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(e.p,{children:["助手来自 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/assist_pipeline/index.html",children:"Assist pipeline"})," 集成。它是 Home Assistant 默认配置的一部分。如果您从 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中移除了 ",(0,n.jsx)(e.code,{children:"default_config:"}),"，Home Assistant 就不会加载它。"]}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.p,{children:["将以下内容添加到您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中，然后重启 Home Assistant："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"assist_pipeline"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"助手设置中缺少文本转语音或语音转文本服务"}),`
`,(0,n.jsxs)(e.h3,{id:"症状缺少文字转语音或语音转文字服务",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状缺少文字转语音或语音转文字服务",children:"#"}),"症状：缺少文字转语音或语音转文字服务"]}),`
`,(0,n.jsx)(e.p,{children:"在您的助手设置中，文字转语音或语音转文字服务不在选项列表中。例如，缺少 Home Assistant Link。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 不会将已禁用的实体列为选项。每个服务都有一个 ",(0,n.jsx)(e.code,{children:"tts"})," 或 ",(0,n.jsx)(e.code,{children:"stt"})," 实体。例如，Home Assistant Link 拥有 ",(0,n.jsx)(e.code,{children:"tts.home_assistant_link"})," 和 ",(0,n.jsx)(e.code,{children:"stt.home_assistant_link"}),"。如果您在它更名之前设置了 Home Assistant Link，则实体为 ",(0,n.jsx)(e.code,{children:"tts.home_assistant_cloud"})," 和 ",(0,n.jsx)(e.code,{children:"stt.home_assistant_cloud"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Filters"})," 中，在 ",(0,n.jsx)(e.strong,{children:"Status"})," 下选择 ",(0,n.jsx)(e.strong,{children:"Disabled"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["查找该服务的 ",(0,n.jsx)(e.code,{children:"tts"})," 或 ",(0,n.jsx)(e.code,{children:"stt"})," 实体。如果它在那里，请",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用它"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Assist 不理解我关于天气的问题"}),`
`,(0,n.jsxs)(e.h3,{id:"症状assist-不理解我关于天气的问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状assist-不理解我关于天气的问题",children:"#"}),"症状：Assist 不理解我关于天气的问题"]}),`
`,(0,n.jsx)(e.p,{children:"您向 Assist 询问天气，但它不理解您，或者回答了错误地点的天气。同样的检查也适用于其他实体。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Assist 只能回答已暴露给它的天气实体。它通过实体的确切名称或别名来识别它们。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["确保您拥有一个",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/index.html#weather",children:"天气集成"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["默认情况下，Home Assistant 会设置 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/met/index.html",children:"Met.no"})," 集成。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"确保您拥有针对您所关注位置的天气实体。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"例如，如果您关注柏林的天气，请为柏林添加一个实体。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/metno_weather_entity.png",alt:"Screenshot of the Met.no setup with a location"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"确保该天气实体已暴露给 Assist。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["有关步骤，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"向语音助手暴露实体"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"与 Assist 对话时使用实体的确切名称。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要查看名称，请检查 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 下的列表。"]}),`
`,(0,n.jsx)(e.li,{children:"例如，如果实体名为“Forecast Berlin”，请说“What is the weather like in Forecast Berlin”。Assist 无法识别“What is the weather like in Berlin”。"}),`
`,(0,n.jsxs)(e.li,{children:["要改用“Berlin”，请将其添加为实体的别名。有关步骤，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/aliases/index.html#adding-an-alias-of-an-entity",children:"添加实体的别名"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果您有多个天气实体，并且在询问“What is the weather”时没有指定名称，Assist 会用其中一个来回答。您无法选择是哪一个。"}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Assist 经常听不懂我说的话"}),`
`,(0,n.jsxs)(e.h3,{id:"症状assist-经常不理解我说的话",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状assist-经常不理解我说的话",children:"#"}),"症状：Assist 经常不理解我说的话"]}),`
`,(0,n.jsx)(e.p,{children:"当您与 voice satellite（语音卫星）对话时，Assist 经常听错您的话。在调试信息中，语音转文字下的文本不是您所说的内容。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"语音转文字只能理解麦克风拾取到的内容。背景噪音或音量过低可能会使您的声音难以识别。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`检查语音转文字理解了什么。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#viewing-debug-information",children:"打开助手的调试信息"}),"，并选择该次运行。查看语音转文字下的文本。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`收听 Home Assistant 从设备接收到的内容。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["有关步骤，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/assist_pipeline/index.html#recording-voice-commands-for-debugging",children:"录制语音命令以进行调试"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"如果录音中您的声音很清晰，但语音转文字仍然识别错误，那么问题出在语音转文字，而不是设备。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["完成后，请",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/assist_pipeline/index.html#turning-off-debug-recording",children:"关闭调试录音"}),"，并删除录音。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Assist 理解了命令，但没有语音回复"}),`
`,(0,n.jsxs)(e.h3,{id:"症状没有语音响应",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状没有语音响应",children:"#"}),"症状：没有语音响应"]}),`
`,(0,n.jsx)(e.p,{children:"您的语音卫星理解了您并运行了命令，但您听不到语音响应。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-4",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"text-to-speech（文字转语音）集成在 Home Assistant 中创建语音响应。然后语音卫星从 Home Assistant 下载音频文件并播放。为此，Home Assistant 会将自己的 URL 告知设备。如果您的网络设置复杂，或者您过去更改过此设置，那么该 URL 可能是错误的。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-4",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open Settings > System > Network in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"Home Assistant URL"})," 下，检查 ",(0,n.jsx)(e.strong,{children:"Local network"})," URL。它必须指向 Home Assistant，并且设备必须能够在您的网络中访问它。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在大多数情况下，",(0,n.jsx)(e.strong,{children:"Automatic"})," 即可正常工作。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/local_url.png",alt:"Screenshot of the Local network URL setting"})}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Ftroubleshooting.md"]={toc:[{id:"查看调试信息",text:"查看调试信息",depth:2},{id:"不运行的情况下测试句子",text:"不运行的情况下测试句子",depth:2},{id:"使用助手测试句子",text:"使用助手测试句子",depth:2},{id:"常见问题",text:"常见问题",depth:2},{id:"症状settings--voice-assistants-下没有助手",text:"症状：Settings > Voice assistants 下没有助手",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状缺少文字转语音或语音转文字服务",text:"症状：缺少文字转语音或语音转文字服务",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状assist-不理解我关于天气的问题",text:"症状：Assist 不理解我关于天气的问题",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状assist-经常不理解我说的话",text:"症状：Assist 经常不理解我说的话",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"症状没有语音响应",text:"症状：没有语音响应",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方法-4",text:"解决方法",depth:4}],title:"Assist 故障排除",headingTitle:"",frontmatter:{title:"Assist 故障排除",description:"本页面帮助您找出 Assist 为什么没有按预期工作，以及如何修复。请从调试信息或句子测试开始。它们会显示 Assist 听到了什么、如何理解您的句子，以及它做了什么。然后查看[常见问题](#common-problems)。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"本页面帮助您找出 Assist 为什么没有按预期工作，以及如何修复。请从调试信息或句子测试开始。它们会显示 Assist 听到了什么、如何理解您的句子，以及它做了什么。然后查看[常见问题](#common-problems)。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);