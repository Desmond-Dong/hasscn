"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["m3"],{Rl(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),c=i.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"搜索-music-assistant",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#搜索-music-assistant",children:"#"}),"搜索 Music Assistant"]}),`
`,(0,n.jsx)(e.p,{children:"使用此动作可同时搜索 Music Assistant 资料库及所有已连接的提供方。这使你可以通过编程方式访问音乐提供方的完整目录，从而构建一个可以查找并播放任意曲目的仪表盘。"}),`
`,(0,n.jsx)(e.p,{children:"此动作不会对播放器进行任何更改。"}),`
`,(0,n.jsx)(e.p,{children:"此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。"}),`
`,(0,n.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要从自动化或脚本中进行搜索："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果你要设置新的自动化，请在 ",(0,n.jsx)(e.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"然后执行"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(e.strong,{children:"Music Assistant: Search Music Assistant"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"填写你要使用的选项。"}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"响应变量"})," 字段中，输入一个用于存储影片数据的名称，例如 ",(0,n.jsx)(e.code,{children:"search_results"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。你可以改为通过 ",(0,n.jsx)(e.strong,{children:"Music Assistant 实例"})," 选项来选择 Music Assistant 实例。"]}),`
`,(0,n.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Music Assistant instance"})}),"：要执行搜索的 Music Assistant 实例。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Search name"})}),"：要搜索的名称或标题。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Media type(s)"})}),"：要搜索的内容类型，例如艺术家、专辑、曲目、电台或播放列表。省略时为所有类型。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Artist name"})}),"：在搜索名称字段中指定曲目或专辑名称时，可以选择按此艺术家名称限制结果。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Album name"})}),"：在搜索名称字段中指定曲目名称时，可以选择按此专辑名称限制结果。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Limit"})}),"：每种媒体类型返回的最大条目数。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Only library items"})}),"：仅包含资料库中的结果。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Username"})}),"：在此 Music Assistant 用户的资料库中搜索。如果指定用户配置了提供方过滤，结果将相应地进行过滤。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，此动作写作 ",(0,n.jsx)(e.code,{children:"music_assistant.search"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: music_assistant.search"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    name: "We Are The Champions"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: search_results"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"config_entry_id"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，必需）：要执行搜索的 Music Assistant 实例的 ID。在可视化编辑器的下拉菜单中选择实例，然后切换到 YAML 读取该值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"name"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，必需）：要搜索的名称或标题。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"media_type"})}),"（",(0,n.jsx)(e.code,{children:"[string, list]"}),"，可选）：要搜索的内容类型。以下一项或多项：",(0,n.jsx)(e.code,{children:"artist"}),"、",(0,n.jsx)(e.code,{children:"album"}),"、",(0,n.jsx)(e.code,{children:"audiobook"}),"、",(0,n.jsx)(e.code,{children:"playlist"}),"、",(0,n.jsx)(e.code,{children:"podcast"}),"、",(0,n.jsx)(e.code,{children:"track"})," 或 ",(0,n.jsx)(e.code,{children:"radio"}),"。省略时为所有类型。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"artist"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：在 ",(0,n.jsx)(e.code,{children:"name"})," 字段中指定曲目或专辑名称时，可以选择按此艺术家名称限制结果。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"album"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：在 ",(0,n.jsx)(e.code,{children:"name"})," 字段中指定曲目名称时，可以选择按此专辑名称限制结果。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"limit"})}),"（",(0,n.jsx)(e.code,{children:"integer"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"5"}),"）：每种媒体类型返回的最大条目数。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"library_only"})}),"（",(0,n.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"false"}),"）：仅包含资料库中的结果。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"username"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：在此 Music Assistant 用户的资料库中搜索。如果指定用户配置了提供方过滤，结果将相应地进行过滤。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"响应数据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,n.jsxs)(e.p,{children:["此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/action/index.html#action-response-data",children:"动作响应数据"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["此动作返回按媒体类型分组的匹配条目列表：",(0,n.jsx)(e.code,{children:"artists"}),"、",(0,n.jsx)(e.code,{children:"albums"}),"、",(0,n.jsx)(e.code,{children:"tracks"}),"、",(0,n.jsx)(e.code,{children:"playlists"}),"、",(0,n.jsx)(e.code,{children:"radio"}),"、",(0,n.jsx)(e.code,{children:"audiobooks"})," 和 ",(0,n.jsx)(e.code,{children:"podcasts"}),"。每个条目包含其名称和 URI 等详细信息，你可以将其传递给",(0,n.jsx)(e.a,{href:"/home-assistant/actions/music_assistant.play_media/index.html",children:"播放媒体"}),"动作。"]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,n.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(c.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/music_assistant.get_library/index.html",children:"获取媒体库项目"}),"：从 Music Assistant 媒体库中检索项目。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/actions/music_assistant.play_media/index.html",children:"播放媒体"}),"：在 Music Assistant 播放器上播放媒体，并提供精细的控制选项。"]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fmusic_assistant.search.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"搜索 Music Assistant",headingTitle:"搜索 Music Assistant",frontmatter:{title:"搜索 Music Assistant",action:"music_assistant.search",domain:"music_assistant",response:"required",description:"在 Music Assistant 资料库及所有提供方上执行全局搜索。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["music_assistant.get_library","music_assistant.play_media"],search:!1},description:"在 Music Assistant 资料库及所有提供方上执行全局搜索。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);