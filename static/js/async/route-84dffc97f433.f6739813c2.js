"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2vn"],{vRT(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),a=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"ai-task",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-task",children:"#"}),"AI Task"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"AI 任务"}),"集成集成让您的自动化、脚本和 Home Assistant 界面能够使用 AI 完成单个任务。例如，描述摄像头看到的画面、生成图像，或判断门口是否有快递员。"]}),`
`,(0,i.jsxs)(a.P,{type:"note",title:"Note",children:[(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.strong,{children:"构建块集成"})]}),(0,i.jsx)(e.p,{children:"此 ai task 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,i.jsx)(e.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 ai task 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,i.jsx)(e.p,{children:"如果您的某个集成具有此构建块，本页面将记录 ai task 构建块所提供的功能。"})]}),`
`,(0,i.jsxs)(e.p,{children:["AI 任务实体实体来自 AI 集成。例如，OpenAI、Google Gemini 和 Ollama 会添加它们。有关 AI 集成的完整列表，请参阅 ",(0,i.jsx)(e.a,{href:"https://www.home-assistant.io/integrations/category/ai_voice/ai_models/",rel:"noopener noreferrer",target:"_blank",children:"AI 集成"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"使用-ai-任务的方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-ai-任务的方式",children:"#"}),"使用 AI 任务的方式"]}),`
`,(0,i.jsx)(e.p,{children:"您可以通过以下方式使用 AI 任务："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在自动化和脚本中，使用 AI 任务动作。通过它们，您可以生成文本或结构化数据、生成图像以及评估问题。有关所有动作，请参阅",(0,i.jsx)(e.a,{href:"#list-of-actions",children:"动作列表"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 Home Assistant 界面中，使用",(0,i.jsx)(e.strong,{children:"建议"}),"按钮。例如，当您保存自动化时，它会建议一个名称、描述、类别和标签。只有在您设置了 AI 集成后，该按钮才会出现。有关详细信息，请参阅",(0,i.jsx)(e.a,{href:"#getting-ai-suggestions",children:"获取 AI 建议"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"并非每个 AI 任务都支持所有动作。例如，某些 AI 任务可以生成数据，但不能生成图像。"}),`
`,(0,i.jsxs)(e.h2,{id:"ai-任务ai-工具和对话代理",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-任务ai-工具和对话代理",children:"#"}),"AI 任务、AI 工具和对话代理"]}),`
`,(0,i.jsx)(e.p,{children:"AI 任务和 AI 工具的工作方向相反："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"使用 AI 工具时，对话代理对话代理或 AI app 会使用 Home Assistant。在对话过程中，它会决定调用哪些 AI 工具。例如，它调用一个 AI 工具来关闭灯。"}),`
`,(0,i.jsxs)(e.li,{children:["使用 AI 任务时，Home Assistant 会使用 AI 集成的 AI 模型。您的自动化、脚本或",(0,i.jsx)(e.strong,{children:"建议"}),"按钮向 AI 任务发送单个任务，并获取结果。例如，当有人按门铃时，您的自动化会询问 AI 任务摄像头画面中是否显示快递员。没有对话，AI 任务也不会使用 AI 工具。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["因此，AI 任务无法控制您的设备。要使用 AI 控制设备，请使用启用了",(0,i.jsx)(e.strong,{children:"设备控制"})," AI 工具集的对话代理。有关详细信息，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"选择首选-ai-任务实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择首选-ai-任务实体",children:"#"}),"选择首选 AI 任务实体"]}),`
`,(0,i.jsxs)(e.p,{children:["当动作未指定 AI 任务实体时，Home Assistant 会使用首选实体。",(0,i.jsx)(e.strong,{children:"建议"}),"按钮也会使用首选 AI 任务实体来生成数据。您可以为每种任务类型选择不同的实体。例如，用一个快速模型生成文本，用另一个能够生成图像的模型。"]}),`
`,(0,i.jsx)(e.p,{children:"前提条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 中的管理员账户。"}),`
`,(0,i.jsxs)(e.li,{children:["一个会添加 AI 任务的 AI 集成。例如，",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"要选择首选 AI 任务实体："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_ai/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_ai.svg",alt:"Open Settings > System > AI in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"AI 建议"}),"卡片上，在",(0,i.jsx)(e.strong,{children:"数据生成任务"}),`下，选择一个 AI 任务实体。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该列表仅显示能够生成数据的 AI 任务。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["可选：在",(0,i.jsx)(e.strong,{children:"图像生成任务"}),"下，选择一个能够生成图像的 AI 任务实体。"]}),`
`,(0,i.jsxs)(e.li,{children:["可选：在",(0,i.jsx)(e.strong,{children:"决策"}),"下，选择一个能够评估问题的 AI 任务实体。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["结果：当您没有自行选择时，动作和",(0,i.jsx)(e.strong,{children:"建议"}),"按钮将使用这些 AI 任务实体。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"获取-ai-建议",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取-ai-建议",children:"#"}),"获取 AI 建议"]}),`
`,(0,i.jsx)(e.p,{children:"当您保存自动化、脚本或场景时，AI 可以建议如何描述它。例如，它会根据自动化的触发器和动作，为您的自动化建议一个名称和描述。您可以在保存之前修改每项建议。"}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"建议"}),"按钮默认不存在。只有在您设置了会添加 AI 任务的 AI 集成，并选择其某个 AI 任务用于建议后，它才会出现。"]}),`
`,(0,i.jsxs)(e.p,{children:[`:::important
`,(0,i.jsx)(e.strong,{children:"与 AI 提供商共享私人信息的风险"})]}),`
`,(0,i.jsx)(e.p,{children:"为了生成建议，AI 任务会向其 AI 提供商发送信息。对于自动化、脚本或场景，这包括其配置以及您其他自动化、脚本或场景的名称，及其类别和标签。对于区域，它包括您其他区域的名称，及其楼层和标签。这些信息可能是私密的。例如，一个自动化可能包含您家中居住者的姓名，或他们通常离家和回家的时间。它还可能显示您家的安全状况。例如，它可能显示当所有人都离开时您的警报器会开启。"}),`
`,(0,i.jsx)(e.p,{children:"为避免这种情况："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["仅在您需要建议时才选择",(0,i.jsx)(e.strong,{children:"建议"}),"。在您选择之前不会发送任何内容。"]}),`
`,(0,i.jsxs)(e.li,{children:["要将这些信息保留在您的网络内，请使用本地 AI 集成的 AI 任务，例如 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"}),`。这需要一台性能强大的计算机。
:::`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"前提条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 中的管理员账户。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"要获取 AI 建议："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果尚未设置，请设置一个会添加 AI 任务的 AI 集成。例如，设置 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您不需要对话代理或 AI 应用。"}),`
`,(0,i.jsxs)(e.li,{children:["某些 AI 集成在设置时不会添加 AI 任务。例如，在 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html#configuration-options",children:"Ollama"})," 中，您需要通过",(0,i.jsx)(e.strong,{children:"添加 AI 任务"}),"来添加。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["为数据生成选择一个首选 AI 任务实体。有关步骤，请参阅",(0,i.jsx)(e.a,{href:"#choosing-the-preferred-ai-task-entities",children:"选择首选 AI 任务实体"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["否则，",(0,i.jsx)(e.strong,{children:"建议"}),"按钮不会出现。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`打开您想要获取建议的对象的对话框：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["对于自动化、脚本或场景：前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并打开它。在右上角，选择",(0,i.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,i.jsx)(e.strong,{children:"重命名"}),"。对于新建的对象，首次保存时会打开该对话框。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于区域：前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})}),"，并打开该区域。选择",(0,i.jsx)(e.strong,{children:"区域设置"})," [mdi:pencil]。对于新区域，选择",(0,i.jsx)(e.strong,{children:"创建区域"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在对话框中，选择",(0,i.jsx)(e.strong,{children:"建议"}),` [mdi:star-four-points]。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：AI 会用其建议填充各个字段。"}),`
`,(0,i.jsx)(e.li,{children:"对于自动化、脚本或场景，它会建议一个名称、描述、类别和标签。"}),`
`,(0,i.jsx)(e.li,{children:"对于区域，它会建议标签和楼层。如果名称为空，它还会建议一个名称。"}),`
`,(0,i.jsx)(e.li,{children:"AI 只会建议您已经创建的类别、标签和楼层。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"检查建议，并根据需要进行修改。"}),`
`,(0,i.jsxs)(e.li,{children:["要保存，请根据对话框选择",(0,i.jsx)(e.strong,{children:"重命名"}),"、",(0,i.jsx)(e.strong,{children:"保存"}),"或",(0,i.jsx)(e.strong,{children:"创建"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"ai-任务状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-任务状态",children:"#"}),"AI 任务状态"]}),`
`,(0,i.jsxs)(e.p,{children:["AI 任务实体的状态是一个时间戳，显示 AI 任务上次使用的日期和时间。Home Assistant 以 UTC 格式存储该时间戳，例如 ",(0,i.jsx)(e.code,{children:"2026-01-01T12:00:00.123456+00:00"}),"。Home Assistant 界面会以您本地的日期和时间格式显示它。"]}),`
`,(0,i.jsx)(e.p,{children:"此外，该实体还可能具有以下状态。每一项显示界面标签，后跟存储的状态："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"不可用"}),"（",(0,i.jsx)(e.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"未知"}),"（",(0,i.jsx)(e.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化在前门感谢快递员",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在前门感谢快递员",children:"#"}),"自动化：在前门感谢快递员"]}),`
`,(0,i.jsxs)(e.p,{children:["当有人按门铃时，使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/ai_task.evaluate/index.html",children:"评估"}),"检查摄像头快照中是否有快递员。如果估计概率至少为 90%，则使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/tts.speak/index.html",children:"播报"}),"通过门铃扬声器播放感谢信息。"]}),`
`,(0,i.jsx)(e.p,{children:"前提条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["一个带摄像头的门铃，以及一个支持",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/doorbell.rang/index.html",children:"门铃响起"}),"触发器的门铃事件实体。"]}),`
`,(0,i.jsxs)(e.li,{children:["一个作为媒体播放器公开、支持文本转语音播放的门铃扬声器，例如受支持的 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/unifiprotect/index.html",children:"UniFi Protect"})," 门铃。并非每个门铃都支持此功能。"]}),`
`,(0,i.jsxs)(e.li,{children:["一个已配置的",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/tts/index.html",children:"文本转语音"}),"实体，以及一个支持图像附件的首选 AI 任务评估实体。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"在自动化编辑器中，使用以下序列："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["添加一个",(0,i.jsx)(e.strong,{children:"门铃响起"}),"触发器，并选择您的前门门铃。"]}),`
`,(0,i.jsxs)(e.li,{children:["添加一个",(0,i.jsx)(e.strong,{children:"评估"}),"动作，包含一个名为 ",(0,i.jsx)(e.code,{children:"delivery_driver"})," 的问题：“前门的人是正在投递包裹的快递员吗？”使用 ",(0,i.jsx)(e.code,{children:"noul"})," 问题类型，附加前门摄像头，并将响应存储在 ",(0,i.jsx)(e.code,{children:"delivery"})," 中。"]}),`
`,(0,i.jsxs)(e.li,{children:["添加一个",(0,i.jsx)(e.strong,{children:"如果-则"}),"动作，使用模板条件检查 ",(0,i.jsx)(e.code,{children:"delivery.answers.delivery_driver.noul"})," 是否至少为 ",(0,i.jsx)(e.code,{children:"0.9"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"则"}),"分支中，添加",(0,i.jsx)(e.strong,{children:"播报"}),"，选择您的文本转语音实体和门铃媒体播放器，并输入“感谢您投递包裹！”。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["下面的示例包含问题格式和条件。请将事件、摄像头、媒体播放器和文本转语音实体 ID 替换为您自己的。它使用您的首选评估实体；您也可以在",(0,i.jsx)(e.strong,{children:"评估"}),"动作的数据中设置 ",(0,i.jsx)(e.code,{children:"entity_id"}),"。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"感谢配送员的 YAML 示例"}),`
`,(0,i.jsx)(e.p,{children:"将此内容粘贴到新自动化的 YAML 编辑器中："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Thank a delivery driver at the front door"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: doorbell.rang"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.front_door_doorbell"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: ai_task.evaluate"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        task_name: "Check for a delivery driver"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        questions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          delivery_driver:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            type: noul"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            instructions: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              Is the person at the front door a delivery driver delivering"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              a package? Use visible evidence, such as a package being"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              carried or placed by the door."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        attachments:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - media_content_id: media-source://camera/camera.front_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            media_content_type: image/jpeg"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      response_variable: delivery"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - if: "{{ delivery.answers.delivery_driver.noul >= 0.9 }}"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      then:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: tts.speak"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id: tts.home_assistant_cloud"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            media_player_entity_id: media_player.front_door_doorbell"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            message: "Thank you for delivering the package!"'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"noul"})," 值是模型的估计概率，并非保证。请根据您的摄像头视角调整 ",(0,i.jsx)(e.code,{children:"0.9"})," 阈值。低于该阈值时，自动化不会播放信息。"]}),`
`,(0,i.jsxs)(e.h3,{id:"模板传感器统计鸡舍中的鸡的数量",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板传感器统计鸡舍中的鸡的数量",children:"#"}),"模板传感器：统计鸡舍中的鸡的数量"]}),`
`,(0,i.jsxs)(e.p,{children:["此模板传感器使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/ai_task.generate_data/index.html",children:"生成数据"}),"来统计鸡舍摄像头快照中鸡的数量。它在 Home Assistant 启动时以及每 5 分钟更新一次。它使用您的首选 AI 任务实体来生成数据。"]}),`
`,(0,i.jsx)(e.p,{children:"您可以将相同的方法用于其他计数。例如，统计停车场的空余车位或房间内的人数。"}),`
`,(0,i.jsxs)(e.p,{children:["将此内容添加到您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中。请将摄像头实体 ID 替换为您自己的。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # Update every 5 minutes"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        minutes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/5"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ai_task.generate_data"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          task_name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ this.entity_id }}"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          instructions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            This is the inside of my chicken coop."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            How many chickens are inside the coop?"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          structure"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            chickens"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              selector"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"                number"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          attachments"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            media_content_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media-source://camera/camera.chicken_coop"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            media_content_type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" image/jpeg"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        response_variable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" result"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sensor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Chickens"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ result.data.chickens }}"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state_class"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" measurement"})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"脚本创建天气和室内舒适度报告",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#脚本创建天气和室内舒适度报告",children:"#"}),"脚本：创建天气和室内舒适度报告"]}),`
`,(0,i.jsxs)(e.p,{children:["此脚本使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/ai_task.generate_data/index.html",children:"生成数据"}),"并带有结构。AI 任务返回两个独立的字段：一段有趣的天气描述和对室内舒适度的评估。然后，脚本在通知中显示这两个字段。"]}),`
`,(0,i.jsx)(e.p,{children:"将此内容粘贴到新脚本的 YAML 编辑器中。请将天气和传感器实体 ID 替换为您自己的。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Weather and comfort report"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  sequence:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: ai_task.generate_data"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        task_name: "Weather comfort report"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        instructions: |"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Based on the current conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - Outdoor temperature:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ states('sensor.outdoor_temperature', with_unit=True) }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - Weather condition: {{ states('weather.home') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - Indoor temperature:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ states('sensor.living_room_temperature', with_unit=True) }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - Indoor humidity:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ states('sensor.living_room_humidity', with_unit=True) }}"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Generate a funny weather description and assess the indoor"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          comfort level."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        structure:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          weather_description:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            description: "A funny description of the weather outside"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            required: true"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            selector:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              text:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          indoor_comfort:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            description: "How comfortable it is inside compared to outside"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            required: true"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            selector:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              text:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      response_variable: comfort_report"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.persistent_notification"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Home climate report"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: |"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          **Weather outside:**"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ comfort_report.data.weather_description }}"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          **Indoor comfort:**"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ comfort_report.data.indoor_comfort }}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化车库门未关时通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化车库门未关时通知",children:"#"}),"自动化：车库门未关时通知"]}),`
`,(0,i.jsxs)(e.p,{children:["当车库门已打开 10 分钟时，此自动化使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/ai_task.generate_data/index.html",children:"生成数据"}),"撰写一条有趣的提醒。在没有结构的情况下，AI 任务返回纯文本。然后，自动化在通知中显示该文本。"]}),`
`,(0,i.jsx)(e.p,{children:"将此内容粘贴到新自动化的 YAML 编辑器中。请将卷帘（cover）实体 ID 替换为您自己的。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Garage door notification"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: cover.garage_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "open"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 10"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: ai_task.generate_data"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        task_name: "Garage door left open comment"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        instructions: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Generate a funny notification that the garage door was left"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          open."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      response_variable: generated_text"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.persistent_notification"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "{{ generated_text.data }}"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"模板图像以图片形式显示当前天气",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板图像以图片形式显示当前天气",children:"#"}),"模板图像：以图片形式显示当前天气"]}),`
`,(0,i.jsxs)(e.p,{children:["当天气变化时以及每小时，此自动化使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/ai_task.generate_image/index.html",children:"生成图像"}),"创建一张显示纽约当前天气的图片。然后，它会触发一个带有图像 URL 的事件。一个模板图像实体响应该事件并显示新图片。此示例使用您的首选 AI 任务实体来生成图像。"]}),`
`,(0,i.jsxs)(e.p,{children:["将此内容添加到您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中。请将天气实体 ID 替换为您自己的。该动作返回的图像 URL 是一个路径，不包含您的 Home Assistant 地址。模板图像会在其前面添加 ",(0,i.jsx)(e.code,{children:"http://localhost:8123"}),"。如果您的 Home Assistant 使用不同的本地地址，请替换该部分。"]}),`
`,(0,i.jsx)(e.p,{children:"图像 URL 仅在一小时内有效。这就是为什么即使天气保持不变，自动化也会每小时创建一张新图片。每张新图片都是对您的 AI 提供商的一次请求，可能会产生费用。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Update the weather image"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" weather.home"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # The image URL expires after one hour"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        hours"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/1"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Generate an image with AI Task"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ai_task.generate_image"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        response_variable"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" generated_image"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          task_name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Weather visualization"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          instructions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            New York when the weather is {{ states('weather.home') }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Send out a manual event to update the image entity"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" new_weather_image"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ generated_image.url }}"'})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Update image when a new weather image is generated"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" new_weather_image"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    image"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "AI generated image of New York"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://localhost:8123{{ trigger.event.data.url }}"'})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"不显示 Suggest 按钮"}),`
`,(0,i.jsxs)(e.h3,{id:"症状没有建议按钮",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状没有建议按钮",children:"#"}),"症状：没有建议按钮"]}),`
`,(0,i.jsxs)(e.p,{children:["在保存或重命名自动化、脚本或场景的对话框中，缺少",(0,i.jsx)(e.strong,{children:"建议"})," [mdi:star-four-points] 按钮。或者在创建或编辑区域的对话框中缺少该按钮。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"建议"}),"按钮默认不存在。只有当您拥有一个会添加 AI 任务的 AI 集成，并且其某个 AI 任务被选为用于数据生成的首选 AI 任务实体时，它才会出现。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果您还没有 AI 集成，请设置一个会添加 AI 任务的集成。例如，设置 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"}),"。有关完整列表，请参阅 ",(0,i.jsx)(e.a,{href:"https://www.home-assistant.io/integrations/category/ai_voice/ai_models/",rel:"noopener noreferrer",target:"_blank",children:"AI 集成"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["检查您的 AI 集成是否具有 AI 任务。前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`，并选择您的 AI 集成。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["某些 AI 集成在设置时不会添加 AI 任务。例如，在 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html#configuration-options",children:"Ollama"})," 中，您需要通过",(0,i.jsx)(e.strong,{children:"添加 AI 任务"}),"来添加。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_ai/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_ai.svg",alt:"Open Settings > System > AI in your Home Assistant instance."})}),"。在 ",(0,i.jsx)(e.strong,{children:"AI 建议"}),"卡片上，检查",(0,i.jsx)(e.strong,{children:"数据生成任务"}),`下是否选择了一个 AI 任务实体。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果未选择任何实体，请选择一个，然后选择",(0,i.jsx)(e.strong,{children:"保存"}),"。有关详细信息，请参阅",(0,i.jsx)(e.a,{href:"#choosing-the-preferred-ai-task-entities",children:"选择首选 AI 任务实体"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`关闭对话框，然后重新打开。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["结果：",(0,i.jsx)(e.strong,{children:"建议"}),"按钮出现在对话框的右上角。"]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fai_task.md"]={toc:[{id:"使用-ai-任务的方式",text:"使用 AI 任务的方式",depth:2},{id:"ai-任务ai-工具和对话代理",text:"AI 任务、AI 工具和对话代理",depth:2},{id:"选择首选-ai-任务实体",text:"选择首选 AI 任务实体",depth:2},{id:"获取-ai-建议",text:"获取 AI 建议",depth:2},{id:"ai-任务状态",text:"AI 任务状态",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"自动化在前门感谢快递员",text:"自动化：在前门感谢快递员",depth:3},{id:"模板传感器统计鸡舍中的鸡的数量",text:"模板传感器：统计鸡舍中的鸡的数量",depth:3},{id:"脚本创建天气和室内舒适度报告",text:"脚本：创建天气和室内舒适度报告",depth:3},{id:"自动化车库门未关时通知",text:"自动化：车库门未关时通知",depth:3},{id:"模板图像以图片形式显示当前天气",text:"模板图像：以图片形式显示当前天气",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状没有建议按钮",text:"症状：没有建议按钮",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4}],title:"AI Task",headingTitle:"AI Task",frontmatter:{title:"AI Task",ha_release:2025.7,ha_domain:"ai_task",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"有关如何在 Home Assistant 中设置 AI 任务实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中设置 AI 任务实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);