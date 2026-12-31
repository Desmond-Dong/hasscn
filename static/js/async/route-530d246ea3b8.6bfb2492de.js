"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["axk"],{TLr(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"litellm",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#litellm",children:"#"}),"LiteLLM"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"https://www.litellm.ai/",rel:"noopener noreferrer",target:"_blank",children:"LiteLLM"})," 集成 允许您在 Home Assistant 中将 LiteLLM 代理用作对话代理、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/stt/index.html",children:"语音转文本"}),"服务、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/tts/index.html",children:"文本转语音"}),"服务或 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/ai_task/index.html",children:"AI 任务"}),"评估服务。"]}),`
`,(0,n.jsx)(e.p,{children:"LiteLLM 在众多模型提供商之前提供一个统一的 OpenAI 兼容 API，因此您可以通过一个端点使用几乎任何模型。这类似于 OpenRouter 这样的服务，额外的好处是如果您希望一切都在自己的掌控之下，可以自行运行 LiteLLM。此集成让您可以将 Home Assistant 指向任何 LiteLLM 代理，无论是托管实例还是您自托管的实例。"}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 会列出 LiteLLM 返回的所有模型，并根据每个模型定义的模式（mode）进行筛选。为对话代理选择支持聊天补全（chat completions）的模型，为语音转文本服务选择支持音频转录的模型，为文本转语音服务选择支持语音生成的模型，或为 AI 任务评估选择 ",(0,n.jsx)(e.code,{children:"decisions"})," 或 ",(0,n.jsx)(e.code,{children:"evaluation"})," 模式。代理的设置可能与模型后端实际具备的能力不匹配，因此 LiteLLM 或模型后端可能会拒绝不兼容的请求。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(e.p,{children:"在添加此集成之前，您需要满足以下条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"一个 Home Assistant 可以访问的 LiteLLM 代理。"})," 这是集成连接的端点。您可以使用托管的 LiteLLM 代理，也可以",(0,n.jsx)(e.a,{href:"https://docs.litellm.ai/docs/simple_proxy",rel:"noopener noreferrer",target:"_blank",children:"自行运行一个"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"代理上至少配置了一个模型。"})," 当您添加对话代理、语音转文本服务、文本转语音服务或 AI 任务评估时，集成会发现可用的模型。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"一个 API 密钥（如果您的代理需要身份验证）。"})," 它用于授权 Home Assistant 向代理发出的请求。如果您的代理不需要身份验证，可以将其留空。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 LiteLLM service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=litellm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=litellm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"LiteLLM"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"URL"})}),"：您的 LiteLLM 代理的基础 URL，包括主机和端口。如果缺少 OpenAI 的 ",(0,n.jsx)(e.code,{children:"/v1"})," 路径，集成会自动附加。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"API key"})}),"：可选的 LiteLLM API 密钥或虚拟密钥。如果您的代理不需要身份验证，请将其留空。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"添加对话代理",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加对话代理",children:"#"}),"添加对话代理"]}),`
`,(0,n.jsx)(e.p,{children:"集成设置完成后，为您想使用的模型添加一个对话代理："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择您的 LiteLLM 条目。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add conversation agent"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"填写以下字段："}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Model"})}),"：用于对话代理的模型。该列表是从您的 LiteLLM 代理中发现的。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Instructions"})}),"：指示 LLM 应如何响应。此字段支持",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"AI tools"})}),"：",(0,n.jsx)(e.strong,{children:"Device control"})," 仅访问您",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给语音助手的实体。",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 可访问所有内容，且仅适用于管理员，不适用于语音卫星设备。详情请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。如果您不希望代理控制 Home Assistant，请将其留空。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["之后若要更改模型、指令或工具，请选择该对话代理并选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure conversation agent"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"添加语音转文本服务",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加语音转文本服务",children:"#"}),"添加语音转文本服务"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择您的 LiteLLM 条目。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add speech-to-text service"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["填写以下字段。如果您开启 ",(0,n.jsx)(e.strong,{children:"Custom prompt/keywords"}),"，请选择 ",(0,n.jsx)(e.strong,{children:"Submit"})," 以显示 ",(0,n.jsx)(e.strong,{children:"Prompt"})," 和 ",(0,n.jsx)(e.strong,{children:"Keywords"})," 字段。"]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Model"})}),"：用于转录语音的模型。该列表是从您的 LiteLLM 代理中发现的。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Custom prompt/keywords"})}),"：开启后可发送可选的提示和关键词提示。并非每个后端都支持它们。如果后端不支持某个参数，它会拒绝请求，Assist 将无法转录您的语音。要解决此问题，请清空该字段或关闭此选项。关闭此选项也会移除已保存的提示和关键词。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Prompt"})}),"：可选的转录上下文或指令，需与音频使用相同的语言。支持",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Keywords"})}),"：以逗号分隔的单词或短语（例如名称），以帮助模型识别它们。支持",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["该服务会显示为一个以模型命名的语音转文本实体。在 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/assist_pipeline/index.html",children:"Assist 管道"}),"中选择它。Home Assistant 发送管道语言时不带地区信息。例如，",(0,n.jsx)(e.code,{children:"en-US"})," 会作为 ",(0,n.jsx)(e.code,{children:"en"})," 发送。"]}),`
`,(0,n.jsxs)(e.p,{children:["之后若要更改这些设置，请选择该语音转文本服务并选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure speech-to-text service"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"添加文本转语音服务",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加文本转语音服务",children:"#"}),"添加文本转语音服务"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择您的 LiteLLM 条目。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add text-to-speech service"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"填写以下字段："}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Model"})}),"：用于生成语音的模型。该列表是从您的 LiteLLM 代理中发现的。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Voice"})}),"：用于朗读的语音。列表中显示的是 OpenAI 的语音。对于其他后端，请输入该后端的语音名称，例如 Kokoro 的 ",(0,n.jsx)(e.code,{children:"af_bella"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["该服务会显示为一个以模型命名的文本转语音实体。在 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/assist_pipeline/index.html",children:"Assist 管道"}),"中选择它，或将其与 ",(0,n.jsx)(e.code,{children:"tts.speak"})," 动作一起使用。要为单条消息使用不同的语音，请在该动作的 ",(0,n.jsx)(e.code,{children:"options"})," 中设置 ",(0,n.jsx)(e.code,{children:"voice"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["之后若要更改这些设置，请选择该文本转语音服务并选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure text-to-speech service"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"添加-ai-任务评估",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加-ai-任务评估",children:"#"}),"添加 AI 任务评估"]}),`
`,(0,n.jsxs)(e.p,{children:["AI 任务评估使用决策模型回答问题，例如通过 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/ai_task.evaluate/index.html",children:"Evaluate"})," 动作。LiteLLM 通过其 ",(0,n.jsx)(e.code,{children:"/v1/decisions"})," 端点将问题发送给决策模型。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择您的 LiteLLM 条目。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add AI task evaluation"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"选择模型："}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Model"})}),"：用于回答问题的决策模型。该列表是从您的 LiteLLM 代理中发现的。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["该服务会显示为一个以模型命名的 AI 任务实体。要在动作未指定实体时使用它，请在 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/ai_task/index.html",children:"AI 任务"}),"设置的 ",(0,n.jsx)(e.strong,{children:"Decisions"})," 下选择它。您可以为评估任务附加 JPEG、PNG、WebP 和 GIF 图像。其他附件类型会被拒绝。"]}),`
`,(0,n.jsxs)(e.p,{children:["之后若要更改模型，请选择该 AI 任务评估并选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure AI task evaluation"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"模型列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模型列表",children:"#"}),"模型列表"]}),`
`,(0,n.jsx)(e.p,{children:"当您添加或重新配置服务时，Home Assistant 会从 LiteLLM 读取每个模型的模式，并仅列出模式匹配的模型："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"对话代理"}),"：",(0,n.jsx)(e.code,{children:"chat"})," 或 ",(0,n.jsx)(e.code,{children:"responses"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"语音转文本服务"}),"：",(0,n.jsx)(e.code,{children:"audio_transcription"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"文本转语音服务"}),"：",(0,n.jsx)(e.code,{children:"audio_speech"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"AI 任务评估"}),"：",(0,n.jsx)(e.code,{children:"decisions"})," 或 ",(0,n.jsx)(e.code,{children:"evaluation"})]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["LiteLLM 知道大多数托管模型的模式。自定义模型（例如您自己服务器上的语音模型）通常没有模式。没有模式的模型会出现在每个列表中。若要使其仅显示在正确的列表中，请在您的 LiteLLM 代理配置中的 ",(0,n.jsx)(e.code,{children:"model_info"})," 下设置 ",(0,n.jsx)(e.code,{children:"mode"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"model_list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"model_name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" local-whisper"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    litellm_params"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      model"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" openai/Systran/faster-whisper-small"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      api_base"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" http://192.168.1.10:8000/v1"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    model_info"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" audio_transcription"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["如果 Home Assistant 无法从代理读取模式，每个列表都会显示所有模型。当您的 API 密钥无权访问 ",(0,n.jsx)(e.code,{children:"/model/info"})," 端点时，可能会发生这种情况。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.p,{children:["对于您添加的每个对话代理，您可以像使用其他任何对话代理一样在 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"})," 中使用它。您可以在 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/assist_pipeline/index.html",children:"Assist 管道"}),"中选择语音转文本和文本转语音实体。AI 任务评估实体只能由 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/ai_task.evaluate/index.html",children:"Evaluate"})," 动作使用。它们不能用于生成数据或图像。"]}),`
`,(0,n.jsxs)(e.p,{children:["当您在 ",(0,n.jsx)(e.strong,{children:"AI tools"})," 中选择工具时，代理可以调用它们来与您的设备和实体交互。要选择 ",(0,n.jsx)(e.strong,{children:"Device control"})," 可以访问哪些设备和实体，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"向 Assist 公开实体"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flitellm.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"添加对话代理",text:"添加对话代理",depth:3},{id:"添加语音转文本服务",text:"添加语音转文本服务",depth:3},{id:"添加文本转语音服务",text:"添加文本转语音服务",depth:3},{id:"添加-ai-任务评估",text:"添加 AI 任务评估",depth:3},{id:"模型列表",text:"模型列表",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"LiteLLM",headingTitle:"LiteLLM",frontmatter:{title:"LiteLLM",ha_release:2026.8,ha_domain:"litellm",ha_integration_type:"service",ha_category:["AI models"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@luismalves"],ha_platforms:["ai_task","conversation","stt","tts"],description:"关于如何在 Home Assistant 中将 LiteLLM 代理集成为对话代理、语音转文本、文本转语音以及 AI 任务评估服务的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中将 LiteLLM 代理集成为对话代理、语音转文本、文本转语音以及 AI 任务评估服务的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);