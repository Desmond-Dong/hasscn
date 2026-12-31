"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vvu"],{Ef(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function a(s){let e={a:"a",abbr:"abbr",blockquote:"blockquote",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"fish-audio",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fish-audio",children:"#"}),"Fish Audio"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Fish Audio"})," 集成 为 Home Assistant 带来高质量的声音克隆和丰富多样的公共语音。它提供文本转语音（",(0,r.jsx)(e.abbr,{title:"text-to-speech",children:"TTS"}),"）服务，让你能够创建富有表现力、类人的语音。"]}),`
`,(0,r.jsxs)(e.p,{children:["Fish Audio 支持 ",(0,r.jsx)(e.code,{children:"s2-pro"})," 和 ",(0,r.jsx)(e.code,{children:"s2.1-pro"})," 模型，这些模型支持情感和语气标记，可让语音听起来更自然。"]}),`
`,(0,r.jsxs)(e.h2,{id:"先决条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["需要一个 ",(0,r.jsx)(e.a,{href:"https://fish.audio",rel:"noopener noreferrer",target:"_blank",children:"Fish Audio"})," 账户。"]}),`
`,(0,r.jsxs)(e.li,{children:["你需要一个 API 密钥，可在你的 ",(0,r.jsx)(e.a,{href:"https://fish.audio/app/api-keys",rel:"noopener noreferrer",target:"_blank",children:"Fish Audio API 密钥仪表板"})," 中创建。"]}),`
`,(0,r.jsx)(e.li,{children:"你的 Home Assistant 实例必须能够访问互联网，以连接到 Fish Audio API。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Fish Audio service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fish_audio",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fish_audio",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Fish Audio"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"设置过程分为两步。首先，使用你的 API 密钥配置集成，然后你可以添加一个或多个语音。"}),`
`,(0,r.jsxs)(e.h3,{id:"初始设置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#初始设置",children:"#"}),"初始设置"]}),`
`,(0,r.jsxs)(e.p,{children:["系统会要求你提供 ",(0,r.jsx)(e.a,{href:"https://fish.audio",rel:"noopener noreferrer",target:"_blank",children:"Fish Audio"})," API 密钥。提供后，集成将被添加。"]}),`
`,(0,r.jsxs)(e.h3,{id:"添加语音",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加语音",children:"#"}),"添加语音"]}),`
`,(0,r.jsxs)(e.p,{children:["要添加文本转语音（TTS）语音，请选择集成卡片上的 ",(0,r.jsx)(e.strong,{children:"添加 TTS 语音"})," 按钮。你可以重复此过程以添加多个语音。"]}),`
`,(0,r.jsx)(e.p,{children:"添加语音的过程包括两步："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`语音筛选：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"首先，你将选择是仅查看你的私有克隆语音，还是也查看 Fish Audio 推荐的公共语音。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`语音配置：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据你的筛选选择，你将在下一个屏幕上看到以下选项：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"语音"}),"：从可用语音的下拉列表中选择一个语音。你也可以输入来自 Fish Audio 网站的自定义语音 ID。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"AI 语音模型"}),"：选择默认后端模型。",(0,r.jsx)(e.code,{children:"s2-pro"})," 是最新且最先进的模型。",(0,r.jsx)(e.code,{children:"s2-pro"})," 和 ",(0,r.jsx)(e.code,{children:"s1"})," 模型都支持",(0,r.jsx)(e.a,{href:"#using-with-large-language-models-llms",children:"情感标记"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"延迟模式"}),"：在 ",(0,r.jsx)(e.code,{children:"normal"}),"（质量更好）和 ",(0,r.jsx)(e.code,{children:"balanced"}),"（延迟更低）之间选择。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"语速"}),"：设置语音说话的速度，从 ",(0,r.jsx)(e.code,{children:"0.5"}),"（较慢）到 ",(0,r.jsx)(e.code,{children:"2.0"}),"（较快）。默认值为 ",(0,r.jsx)(e.code,{children:"1.0"}),"。此设置按语音存储，因此当你在 Assist 管道中使用该语音时也会应用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"名称"}),"：设置将要创建的 TTS 实体的名称。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"你添加的每个语音都会创建一个新的 TTS 实体。"}),`
`,(0,r.jsxs)(e.h3,{id:"语言和口音",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语言和口音",children:"#"}),"语言和口音"]}),`
`,(0,r.jsx)(e.p,{children:"Fish Audio 根据输入文本确定口语语言，而不是为语音设置固定语言。这意味着你可以将英文文本提供给西班牙语语音，它会用西班牙语口音说英语。同样，将西班牙语文本提供给英语语音，会用英语口音说西班牙语。"}),`
`,(0,r.jsx)(e.p,{children:"当前支持的语言包括："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"阿拉伯语"}),`
`,(0,r.jsx)(e.li,{children:"中文"}),`
`,(0,r.jsx)(e.li,{children:"英语"}),`
`,(0,r.jsx)(e.li,{children:"法语"}),`
`,(0,r.jsx)(e.li,{children:"德语"}),`
`,(0,r.jsx)(e.li,{children:"日语"}),`
`,(0,r.jsx)(e.li,{children:"韩语"}),`
`,(0,r.jsx)(e.li,{children:"西班牙语"}),`
`,(0,r.jsxs)(e.li,{children:["任意：选择 ",(0,r.jsx)(e.strong,{children:"任意"})," 可让 Fish Audio 根据输入文本自动确定口语语言，从而实现上述跨语言口音行为。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"文本转语音tts",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本转语音tts",children:"#"}),"文本转语音（TTS）"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"tts.speak"})," 服务允许你在自动化和脚本中使用 Fish Audio 语音。选择 ",(0,r.jsx)(e.code,{children:"tts.fish_audio"})," 实体，选择一个媒体播放器，然后输入你的消息。"]}),`
`,(0,r.jsxs)(e.p,{children:["YAML 中 ",(0,r.jsx)(e.code,{children:"tts.speak"})," 动作的示例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tts.speak"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tts.fish_audio"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      media_player_entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.living_room_speaker"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Hello, this is a test of my new voice!"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      options"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        voice_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "802e3bc2b27e49c2995d23ef70e6ac89"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        backend"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "s2-pro"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        latency"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "normal"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        speed"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.15"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"在-assist-管道中使用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-assist-管道中使用",children:"#"}),"在 Assist 管道中使用"]}),`
`,(0,r.jsx)(e.p,{children:"你创建的 TTS 实体可以设置为 Assist 管道的语音。这允许你的语音助手使用高质量的 Fish Audio 语音进行回复。"}),`
`,(0,r.jsx)(e.p,{children:"要进行配置："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"选择你要配置的助手。"}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"文本转语音"})," 部分，从下拉菜单中选择你创建的语音之一。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"你的助手现在将使用你为 Fish Audio 集成配置的默认语音和模型来进行语音回复。"}),`
`,(0,r.jsxs)(e.h3,{id:"与大型语言模型llm配合使用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#与大型语言模型llm配合使用",children:"#"}),"与大型语言模型（LLM）配合使用"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"s2-pro"}),"、",(0,r.jsx)(e.code,{children:"s1"})," 和 ",(0,r.jsx)(e.code,{children:"v1.6"})," 模型能够通过使用特殊的情感和语气标记来进行高度富有表现力的语音表达。要与大型语言模型（LLM）配合使用此功能，你可以在提示词中添加指令，引导 LLM 在其响应中生成这些标记。有关可用标记的完整列表和更高级的示例，你可以参考",(0,r.jsx)(e.a,{href:"https://docs.fish.audio/developer-guide/core-features/emotions",rel:"noopener noreferrer",target:"_blank",children:"情感控制文档"}),"，以帮助你根据自己的需求编写完美的提示词。"]}),`
`,(0,r.jsx)(e.p,{children:"例如，你可以将主要请求与一组给 LLM 的指令组合起来，如下所示："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"提示词："})}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"宣布房子现在处于电影模式。灯光已调暗，百叶窗已关闭。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"给 LLM 的指令："})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Apply emotion control by inserting markers before text."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- Use emotion markers: (angry), (sad), (excited), (surprised), (sarcastic), (joyful), (empathetic)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- Use tone markers: (in a hurry tone), (shouting), (screaming), (whispering), (soft tone)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- Use special markers: (laughing), (chuckling), (sobbing), (sighing), (panting), (crowd laughing)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'- Optionally add onomatopoeia with markers, for example: "Ha,ha,ha" for laughter.'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- Place markers immediately before the dialogue they modify."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- Default to neutral if no marker is specified."})})]})})}),`
`,(0,r.jsx)(e.p,{children:"然后，LLM 可能会生成如下响应："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.code,{children:"(soft tone) Movie mode has been activated. The lights are dimmed, and the blinds are closed. (empathetic) Enjoy the show."})}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"不显示私有语音",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不显示私有语音",children:"#"}),"不显示私有语音"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状没有可用的私有语音",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状没有可用的私有语音",children:"#"}),"症状：“没有可用的私有语音”"]}),`
`,(0,r.jsx)(e.p,{children:"当尝试在启用“仅私有模型”选项的情况下添加语音时，你的克隆语音不会出现在语音选择列表中。"}),`
`,(0,r.jsxs)(e.h4,{id:"描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"这意味着你在 Fish Audio 账户中创建的私有语音尚未通过 API 提供，或者尚未创建。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["确保你已在你的 ",(0,r.jsx)(e.a,{href:"https://fish.audio/app/my-voices/",rel:"noopener noreferrer",target:"_blank",children:"Fish Audio 账户"})," 中创建克隆语音。"]}),`
`,(0,r.jsx)(e.li,{children:"确保语音已完全处理并可供使用。"}),`
`,(0,r.jsx)(e.li,{children:"创建后，请等待几分钟，让新语音通过 API 可用。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"tts-实体显示为重复名称",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tts-实体显示为重复名称",children:"#"}),"TTS 实体显示为重复名称"]}),`
`,(0,r.jsx)(e.p,{children:"如果某个 TTS 实体名为“Adam”，它在界面中可能会显示为“Adam Adam”。这是一个已知问题。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffish_audio.md"]={toc:[{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"初始设置",text:"初始设置",depth:3},{id:"添加语音",text:"添加语音",depth:3},{id:"语言和口音",text:"语言和口音",depth:3},{id:"文本转语音tts",text:"文本转语音（TTS）",depth:2},{id:"在-assist-管道中使用",text:"在 Assist 管道中使用",depth:3},{id:"与大型语言模型llm配合使用",text:"与大型语言模型（LLM）配合使用",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"不显示私有语音",text:"不显示私有语音",depth:3},{id:"症状没有可用的私有语音",text:"症状：“没有可用的私有语音”",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"tts-实体显示为重复名称",text:"TTS 实体显示为重复名称",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Fish Audio",headingTitle:"Fish Audio",frontmatter:{title:"Fish Audio",ha_release:2026.1,ha_domain:"fish_audio",ha_integration_type:"service",ha_category:["Speech"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@noambav"],ha_platforms:["tts"],description:"有关如何在 Home Assistant 中设置 Fish Audio 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中设置 Fish Audio 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);