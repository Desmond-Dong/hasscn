"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xuu"],{KQJ(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function l(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"别名---实体区域和楼层",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#别名---实体区域和楼层",children:"#"}),"别名 - 实体、区域和楼层"]}),`
`,(0,n.jsx)(e.p,{children:`Assist 会使用您的实体、区域和楼层的名称，以及您配置的任何别名。
如果您设置了 Google Home 或 Amazon Alexa，它们会使用实体的第一个别名作为其名称。
Google Home 还会将其他别名作为备选名称。`}),`
`,(0,n.jsx)(e.p,{children:"当您用多个名称称呼同一个设备，或者同时使用多种语言的语音助手时，这些别名会非常有用。"}),`
`,(0,n.jsxs)(e.h2,{id:"为实体添加别名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为实体添加别名",children:"#"}),"为实体添加别名"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`打开该实体的对话框。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，在仪表盘上选择该实体。或者前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 并选择该实体。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在对话框的右上角，选择 ",(0,n.jsx)(e.strong,{children:"Settings"})," [mdi:cog-outline]。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Voice assistants"}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assist_aliases_02.png",alt:"实体设置界面的截图，其中 Voice assistants 条目列出了该实体的别名"})]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Aliases"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"Add alias"}),`，并输入别名。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"要添加更多别名，请重复此步骤。"}),`
`,(0,n.jsxs)(e.li,{children:[`结果：当您离开该输入框时，Home Assistant 会保存该别名。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assist_aliases.png",alt:"实体语音助手设置界面的截图，Aliases 列表中有三个别名"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果该实体已经暴露给某个语音助手，您也可以从 ",(0,n.jsx)(e.strong,{children:"Expose"})," 标签页开始。前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"。在 ",(0,n.jsx)(e.strong,{children:"Expose"})," 标签页上，选择该实体。会打开相同的设置界面，其中包含 ",(0,n.jsx)(e.strong,{children:"Aliases"})," 列表。"]}),`
`,(0,n.jsxs)(e.h3,{id:"默认名称和别名的顺序",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认名称和别名的顺序",children:"#"}),"默认名称和别名的顺序"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Aliases"})," 列表以实体的默认名称开头，例如 ",(0,n.jsx)(e.code,{children:"Coffee machine Power"}),`。
当旁边的开关打开时，默认名称会被用作第一个别名。`]}),`
`,(0,n.jsx)(e.p,{children:"对于某些语音助手来说，顺序很重要："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Assist 平等地使用所有别名。"}),`
`,(0,n.jsx)(e.li,{children:"Google Home 使用第一个别名作为主要名称，其他别名作为备选。"}),`
`,(0,n.jsx)(e.li,{children:"Amazon Alexa 只使用第一个别名。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"重命名实体、其设备或其区域不会改变您添加的别名。只有列表中的默认名称会跟随新名称。"}),`
`,(0,n.jsxs)(e.h3,{id:"为语音助手使用不同的名称",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为语音助手使用不同的名称",children:"#"}),"为语音助手使用不同的名称"]}),`
`,(0,n.jsxs)(e.p,{children:["语音助手不必使用 Home Assistant 显示的名称。例如，您可能希望 Amazon Alexa 将某个设备称为 ",(0,n.jsx)(e.code,{children:"Kitchen light"}),"，而 Home Assistant 将其显示为 ",(0,n.jsx)(e.code,{children:"Ceiling light"}),"。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#adding-an-alias-of-an-entity",children:"添加您想要的名称作为该实体的别名"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Aliases"})," 列表中，关闭默认名称旁边的开关。"]}),`
`,(0,n.jsxs)(e.li,{children:[`将您的别名拖到列表顶部。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：使用第一个别名的语音助手（例如 Amazon Alexa）现在会将您的别名用作该实体的名称。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"为区域添加别名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为区域添加别名",children:"#"}),"为区域添加别名"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["要为区域添加别名，请前往 ",(0,n.jsx)(e.strong,{children:"Settings"})," > ",(0,n.jsx)(e.strong,{children:"Areas, labels & zones"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"在您感兴趣的区域卡片上，选择铅笔按钮。"}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add alias"}),"，并输入您想为该区域使用的别名。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Save"})," 您的更改。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"为楼层添加别名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为楼层添加别名",children:"#"}),"为楼层添加别名"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["要为楼层添加别名，请前往 ",(0,n.jsx)(e.strong,{children:"Settings"})," > ",(0,n.jsx)(e.strong,{children:"Areas, labels & zones"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在您感兴趣的楼层旁边，选择三个点 [mdi:dots-vertical]，然后选择 ",(0,n.jsx)(e.strong,{children:"Edit floor"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add alias"}),"，并输入您想为该楼层使用的别名。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Save"})," 您的更改。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"已分配区域的实体的无区域别名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已分配区域的实体的无区域别名",children:"#"}),"已分配区域的实体的无区域别名"]}),`
`,(0,n.jsxs)(e.p,{children:[`Assist 可以从您正在对话的卫星设备推断出区域，也可以从您的句子中获取区域。
因此实体名称不需要包含区域，如`,(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#recommendations-on-entity-naming-and-related-elements",children:"命名建议"}),`中所述。
如果实体名称包含区域，例如 `,(0,n.jsx)(e.code,{children:"Living room lamp"}),"，请添加一个简化的别名，例如 ",(0,n.jsx)(e.code,{children:"Lamp"}),`。
这样您就可以说“打开客厅的灯”，或者当您在与客厅中的卫星设备对话时，直接说“打开灯”。`]}),`
`,(0,n.jsx)(e.p,{children:"如果您还有一个卧室灯，也不用担心。您同样可以为它添加别名 Lamp，因为它只会在与区域名称（客厅或卧室）结合使用时才会被匹配。"}),`
`,(0,n.jsxs)(e.h2,{id:"当名称同时描述一种设备类型时",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当名称同时描述一种设备类型时",children:"#"}),"当名称同时描述一种设备类型时"]}),`
`,(0,n.jsxs)(e.p,{children:["如果实体的名称同时描述了一种设备类型，例如 ",(0,n.jsx)(e.code,{children:"Light"})," 或 ",(0,n.jsx)(e.code,{children:"Fan"}),"，Assist 会首先控制您的句子所指向的区域中匹配的实体。只有当该实体位于该区域中，或者该区域没有匹配的实体时，它才会使用具有该名称的实体。"]}),`
`,(0,n.jsxs)(e.p,{children:["例如，如果厨房里的一盏灯被称为 ",(0,n.jsx)(e.code,{children:"Light"}),"，“打开灯”可能指那盏灯，也可能指某个区域中的灯。"]}),`
`,(0,n.jsx)(e.p,{children:"为了确定您的句子指向哪个区域，Assist 会按以下顺序检查："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果您说出了某个区域或楼层，Assist 会使用该区域或楼层。"}),`
`,(0,n.jsx)(e.li,{children:"如果没有，Assist 会使用您正在对话的语音卫星设备所在的区域。"}),`
`,(0,n.jsx)(e.li,{children:"如果没有可用的区域，例如语音卫星设备没有分配区域，Assist 会使用名称匹配的实体。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果实体本身没有区域，Assist 会使用其设备所在的区域。如果两者都没有区域，Assist 会将该实体视为位于其他区域。"}),`
`,(0,n.jsxs)(e.p,{children:["例如，您在厨房有一盏名为 ",(0,n.jsx)(e.code,{children:"Light"})," 的灯，在卧室还有其他灯。您在与卧室中的语音卫星设备对话："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["“打开灯”会打开卧室的灯，而不是厨房里名为 ",(0,n.jsx)(e.code,{children:"Light"})," 的那盏灯。"]}),`
`,(0,n.jsxs)(e.li,{children:["“打开厨房的灯”会打开厨房里名为 ",(0,n.jsx)(e.code,{children:"Light"})," 的那盏灯。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果卧室没有灯，“打开灯”会打开厨房里名为 ",(0,n.jsx)(e.code,{children:"Light"})," 的那盏灯。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果厨房在楼下楼层，“打开楼下的灯”会打开厨房里名为 ",(0,n.jsx)(e.code,{children:"Light"})," 的那盏灯。如果名为 ",(0,n.jsx)(e.code,{children:"Light"})," 的灯在楼上，同一句话则会打开楼下的灯。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["要能够从任何地方控制某个实体，请给它起一个不描述设备类型的名称或别名，例如 ",(0,n.jsx)(e.code,{children:"Desk lamp"}),"。Assist 总是会使用具有此类名称的实体。"]}),`
`,(0,n.jsxs)(e.p,{children:["这仅适用于内置句子。您自己的",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/custom_sentences/index.html",children:"自定义句子"}),"不受影响。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Faliases.md"]={toc:[{id:"为实体添加别名",text:"为实体添加别名",depth:2},{id:"默认名称和别名的顺序",text:"默认名称和别名的顺序",depth:3},{id:"为语音助手使用不同的名称",text:"为语音助手使用不同的名称",depth:3},{id:"为区域添加别名",text:"为区域添加别名",depth:2},{id:"为楼层添加别名",text:"为楼层添加别名",depth:2},{id:"已分配区域的实体的无区域别名",text:"已分配区域的实体的无区域别名",depth:3},{id:"当名称同时描述一种设备类型时",text:"当名称同时描述一种设备类型时",depth:2}],title:"别名 - 实体、区域和楼层",headingTitle:"别名 - 实体、区域和楼层",frontmatter:{title:"别名 - 实体、区域和楼层",related:[{docs:"/docs/organizing/areas/"},{title:"区域"},{docs:"/docs/organizing/floors/"},{title:"楼层"},{docs:"/voice_control/custom_sentences/"},{title:"Assist - 自定义句子"}],description:"Assist 会使用您的实体、区域和楼层的名称，以及您配置的任何别名。 如果您设置了 Google Home 或 Amazon Alexa，它们会使用实体的第一个别名作为其名称。 Google Home 还会将其他别名作为备选名称。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Assist 会使用您的实体、区域和楼层的名称，以及您配置的任何别名。 如果您设置了 Google Home 或 Amazon Alexa，它们会使用实体的第一个别名作为其名称。 Google Home 还会将其他别名作为备选名称。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);