"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["o3a"],{QD0(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"向语音助手公开实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向语音助手公开实体",children:"#"}),"向语音助手公开实体"]}),`
`,(0,n.jsxs)(e.p,{children:["Assist 只能看到并控制你向它公开的实体。这样，你可以决定哪些设备可以通过语音控制。有一个例外：选择了 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," AI 工具（AI 工具）集合的对话代理可以访问所有实体，包括你从未公开过或已停止公开的实体。详情请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集合"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"自动公开的实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动公开的实体",children:"#"}),"自动公开的实体"]}),`
`,(0,n.jsxs)(e.p,{children:["在你添加常见设备时，Home Assistant 会自动将它们公开给 Assist。这是 ",(0,n.jsx)(e.strong,{children:"Assist"})," 卡片上的 ",(0,n.jsx)(e.strong,{children:"公开新实体"})," 设置，位于",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"下。该设置默认开启。"]}),`
`,(0,n.jsxs)(e.p,{children:["当 ",(0,n.jsx)(e.strong,{children:"公开新实体"})," 开启时，Home Assistant 会将以下类型的新实体自动公开给 Assist："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"灯、开关、风扇、卷帘、气候设备、加湿器、热水器、吸尘器、媒体播放器、场景和待办事项列表。"}),`
`,(0,n.jsx)(e.li,{children:"用于门、车库门、窗、锁及其他开口的二进制传感器，以及检测运动或存在的二进制传感器。这些传感器只报告状态。Assist 可以告诉你门是否开着，但无法通过它们打开或解锁任何东西。"}),`
`,(0,n.jsx)(e.li,{children:"测量温度、湿度、一氧化碳、二氧化碳、PM2.5、PM10、挥发性有机化合物或空气质量指数的传感器。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["Covers（卷帘）包括车库门和大门，因此 Home Assistant 也会自动公开它们。如果你不想通过语音打开它们，请停止公开。步骤请参阅",(0,n.jsx)(e.a,{href:"#unexposing-entities",children:"取消公开实体"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 从不自动公开其他实体。例如，锁、警报控制面板和脚本会保持未公开状态，直到你自己公开它们。配置实体、诊断实体和隐藏实体也永远不会被自动公开。"}),`
`,(0,n.jsx)(e.p,{children:"实体添加后会保持其设置，直到你更改它。你可以随时公开或停止公开任何实体。"}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Alexa"})," 和 ",(0,n.jsx)(e.strong,{children:"Google Home"})," 卡片有各自的 ",(0,n.jsx)(e.strong,{children:"公开新实体"})," 设置，默认关闭。"]}),`
`,(0,n.jsxs)(e.h2,{id:"alexa-和-google-home",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alexa-和-google-home",children:"#"}),"Alexa 和 Google Home"]}),`
`,(0,n.jsxs)(e.p,{children:["通过 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"}),"，你还可以使用 Alexa 或 Google Home 控制你的实体。它们各自在 ",(0,n.jsx)(e.strong,{children:"语音助手"})," 页面上有自己的卡片，以及各自的公开设置。你向它们公开实体的方式与向 Assist 公开相同。"]}),`
`,(0,n.jsx)(e.p,{children:"要以这种方式使用 Alexa 或 Google Home，你需要满足以下条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"你已登录 Home Assistant Link。"}),`
`,(0,n.jsxs)(e.li,{children:[`Alexa 或 Google Home 已连接到 Home Assistant Link：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["对于 Alexa，需在 Alexa 应用中启用 Home Assistant 技能。步骤请参阅 Home Assistant Link 文档中的 ",(0,n.jsx)(e.a,{href:"https://support.nabucasa.com/hc/articles/25619363899677",rel:"noopener noreferrer",target:"_blank",children:"Alexa"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 Google Home，需在 Google Home 应用中添加 ",(0,n.jsx)(e.strong,{children:"Home Assistant Link by Nabu Casa"})," 服务。步骤请参阅 Home Assistant Link 文档中的 ",(0,n.jsx)(e.a,{href:"https://support.nabucasa.com/hc/articles/25619376817053",rel:"noopener noreferrer",target:"_blank",children:"Google Home"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"下的卡片中，Alexa 或 Google Home 已开启。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果你在没有 Home Assistant Link 的情况下设置 Alexa 或 Google Home，则改为在 YAML 中选择实体。详情请参阅 Alexa 的 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/alexa.smart_home/index.html#configure-filter",children:"Configure filter"})," 以及 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_assistant/index.html",children:"Google Home"}),"集成。"]}),`
`,(0,n.jsxs)(e.h2,{id:"向语音助手公开实体-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向语音助手公开实体-1",children:"#"}),"向语音助手公开实体"]}),`
`,(0,n.jsxs)(e.p,{children:["你可以在 ",(0,n.jsx)(e.strong,{children:"公开"})," 选项卡中一次公开多个实体，或在单个实体的设置中公开单个实体。这两种方式都适用于 Assist、Alexa 和 Google Home。"]}),`
`,(0,n.jsxs)(e.h3,{id:"从公开选项卡公开实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从公开选项卡公开实体",children:"#"}),"从公开选项卡公开实体"]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.strong,{children:"公开"})," 选项卡一次公开多个实体，或公开 Home Assistant 不会自动公开的实体。例如，你添加了一把智能锁，想用 Assist 锁上前门。或者你刚连接了 Alexa，想让它打开客厅的灯。该选项卡还会显示语音助手可以使用哪些实体。"]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一个管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["对于 Alexa 或 Google Home：",(0,n.jsx)(e.a,{href:"#alexa-and-google-home",children:"Alexa 和 Google Home"})," 中的要求。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"从公开选项卡公开实体："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`在语音助手卡片底部，选择显示已公开实体数量的文本。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：",(0,n.jsx)(e.strong,{children:"公开"})," 选项卡打开。它只列出公开给该语音助手的实体。"]}),`
`,(0,n.jsxs)(e.li,{children:["例如，在 ",(0,n.jsx)(e.strong,{children:"Assist"})," 卡片底部，文本显示 ",(0,n.jsx)(e.strong,{children:"12 entities exposed"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 ",(0,n.jsx)(e.strong,{children:"Alexa"})," 或 ",(0,n.jsx)(e.strong,{children:"Google Home"})," 卡片显示的是 ",(0,n.jsx)(e.strong,{children:"Show entities"}),"，则说明你在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中配置了实体过滤器。在这种情况下，你无法在 UI 中更改公开的实体。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在右下角，选择 ",(0,n.jsx)(e.strong,{children:"公开实体"})," [mdi:plus]。"]}),`
`,(0,n.jsxs)(e.li,{children:[`选择要公开的实体。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"要查找实体，请使用搜索框。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"公开"}),`，然后选择实体数量。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：语音助手可以使用这些实体。"}),`
`,(0,n.jsxs)(e.li,{children:["例如，按钮显示 ",(0,n.jsx)(e.strong,{children:"Expose 3 entities"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"从实体设置中公开单个实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从实体设置中公开单个实体",children:"#"}),"从实体设置中公开单个实体"]}),`
`,(0,n.jsxs)(e.p,{children:["当你已经在处理某个实体时，可以使用该实体的设置。例如，你刚安装了一盏新的吸顶灯，并从其设备页面打开了它。你可以直接在那里公开它，而无需前往 ",(0,n.jsx)(e.strong,{children:"公开"})," 选项卡。在同一个对话框中，你还可以添加",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/aliases/index.html",children:"别名"}),"，即语音助手能识别的该实体的其他名称。"]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一个管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["该实体具有",(0,n.jsx)(e.a,{href:"/home-assistant/faq/unique_id/index.html",children:"唯一 ID"}),"。没有唯一 ID 的实体没有语音助手设置。要公开它们，请使用",(0,n.jsx)(e.a,{href:"#exposing-entities-from-the-expose-tab",children:"公开选项卡"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 Alexa 或 Google Home：",(0,n.jsx)(e.a,{href:"#alexa-and-google-home",children:"Alexa 和 Google Home"})," 中的要求。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"从实体设置中公开单个实体："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`打开该实体。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，在",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})}),"下选择它。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果该实体已列在 ",(0,n.jsx)(e.strong,{children:"公开"})," 选项卡上，你也可以在那里选择它，然后继续执行步骤 4。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"设置"})," [mdi:cog-outline]。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"语音助手"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"公开"})," 下，打开你想使用的语音助手。如果你只看到主 ",(0,n.jsx)(e.strong,{children:"公开"})," 开关，请使用",(0,n.jsx)(e.a,{href:"#exposing-entities-from-the-expose-tab",children:"公开选项卡"}),`来选择单个助手。主开关会将实体公开给 UI 中管理的所有受支持的助手。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：更改立即生效。"}),`
`,(0,n.jsxs)(e.li,{children:["例如，打开 ",(0,n.jsx)(e.strong,{children:"Assist"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果某个语音助手显示 ",(0,n.jsx)(e.strong,{children:"Unsupported"}),"，则它无法控制这种类型的实体。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于门、车库门和锁，Google Home 还会显示 ",(0,n.jsx)(e.strong,{children:"Ask for PIN"}),"。如果你打开它，Google Home 会要求输入你在 ",(0,n.jsx)(e.strong,{children:"Google Home"})," 卡片上 ",(0,n.jsx)(e.strong,{children:"安防设备"})," 下设置的 PIN 码。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"取消公开实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#取消公开实体",children:"#"}),"取消公开实体"]}),`
`,(0,n.jsx)(e.p,{children:"当你不再想通过语音控制某个实体时，可以取消公开它。例如，Home Assistant 自动向 Assist 公开了一个新车库门，而你不想通过语音打开它。只有你选择的语音助手会停止使用该实体。取消公开不会从 Home Assistant 中移除该实体。"}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一个管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["对于 Alexa 或 Google Home：",(0,n.jsx)(e.a,{href:"#alexa-and-google-home",children:"Alexa 和 Google Home"})," 中的要求。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"取消公开实体："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`在语音助手卡片底部，选择显示已公开实体数量的文本。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：",(0,n.jsx)(e.strong,{children:"公开"})," 选项卡打开。它只列出公开给该语音助手的实体。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"进入选择模式"})," [mdi:format-list-checks]。"]}),`
`,(0,n.jsx)(e.li,{children:"选择实体。"}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"取消公开"}),"，然后在确认对话框中再次选择 ",(0,n.jsx)(e.strong,{children:"取消公开"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：语音助手不再能使用这些实体。"}),`
`,(0,n.jsxs)(e.li,{children:["选择了 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," AI 工具集合的对话代理仍然可以访问它们。详情请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集合"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要取消公开单个实体，你也可以在该实体的设置中关闭该语音助手，如",(0,n.jsx)(e.a,{href:"#exposing-a-single-entity-from-its-settings",children:"从实体设置中公开单个实体"}),"所述。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"更改公开新实体设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改公开新实体设置",children:"#"}),"更改公开新实体设置"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"公开新实体"})," 决定 Home Assistant 是否在你添加新实体时自动将它们公开给语音助手。每个语音助手都有自己的设置："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["对于 Assist，默认开启。如果你想自己决定每个实体，可以将其关闭。例如，你不想在做出决定之前就公开一个新车库门。关于它公开的实体类型，请参阅",(0,n.jsx)(e.a,{href:"#entities-that-are-exposed-automatically",children:"自动公开的实体"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 Alexa 和 Google Home，默认关闭。如果你想用它们控制每个新实体，可以将其开启。例如，你经常添加新的灯和开关，并希望用 Alexa 控制每一个，而无需自己手动公开。Home Assistant 使用与 Assist 相同的",(0,n.jsx)(e.a,{href:"#entities-that-are-exposed-automatically",children:"自动公开规则"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一个管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["对于 Alexa 或 Google Home：",(0,n.jsx)(e.a,{href:"#alexa-and-google-home",children:"Alexa 和 Google Home"})," 中的要求。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"更改公开新实体设置："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在语音助手卡片上，打开或关闭 ",(0,n.jsx)(e.strong,{children:"公开新实体"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：该设置适用于你从现在开始添加的实体。之前添加的实体保持原样。"}),`
`,(0,n.jsxs)(e.li,{children:["要停止公开已公开的实体，请参阅",(0,n.jsx)(e.a,{href:"#unexposing-entities",children:"取消公开实体"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fvoice_remote_expose_devices.md"]={toc:[{id:"自动公开的实体",text:"自动公开的实体",depth:2},{id:"alexa-和-google-home",text:"Alexa 和 Google Home",depth:2},{id:"向语音助手公开实体-1",text:"向语音助手公开实体",depth:2},{id:"从公开选项卡公开实体",text:"从公开选项卡公开实体",depth:3},{id:"从实体设置中公开单个实体",text:"从实体设置中公开单个实体",depth:3},{id:"取消公开实体",text:"取消公开实体",depth:2},{id:"更改公开新实体设置",text:"更改公开新实体设置",depth:2}],title:"向语音助手公开实体",headingTitle:"向语音助手公开实体",frontmatter:{title:"向语音助手公开实体",description:"关于向 Assist、Alexa 和 Google Home 公切实体的分步说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/voice_control/voice_remote_cloud_assistant/"},{title:"使用 Home Assistant Link 创建助手"},{docs:"/voice_control/voice_remote_local_assistant/"},{title:"创建本地助手"},{docs:"/voice_control/best_practices/"},{title:"Assist 的最佳实践"}],search:!1},description:"关于向 Assist、Alexa 和 Google Home 公切实体的分步说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);