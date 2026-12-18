"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[363],{SB(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",h1:"h1",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"为什么这个实体没有唯一-id",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么这个实体没有唯一-id",children:"#"}),"为什么这个实体没有唯一 ID？"]}),`
`,(0,r.jsxs)(s.p,{children:["当你打开某个实体的设置时，可能会看到这条消息：",(0,r.jsx)(s.strong,{children:"该实体（'climate.bath'）没有唯一 ID，因此无法在用户界面中管理其设置。"})]}),`
`,(0,r.jsx)(s.p,{children:"在以下地方你也可能看到类似的消息："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["为 Assist 添加别名时：",(0,r.jsx)(s.strong,{children:"不支持为没有唯一 ID 的实体添加别名。"})]}),`
`,(0,r.jsxs)(s.li,{children:["为自动化、脚本、场景或辅助元素（helper）分配类别时，例如：",(0,r.jsx)(s.strong,{children:"要为自动化分配类别，它必须具有唯一 ID。"})]}),`
`,(0,r.jsxs)(s.li,{children:["在自动化列表中，对于没有唯一 ID 的自动化：",(0,r.jsx)(s.strong,{children:"只有分配了唯一 ID 的自动化才可以调试。"})]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"唯一 ID 是一种永久标识符（例如序列号），保证永远不会改变。如果没有唯一 ID，Home Assistant 就无法安全地允许你在用户界面中重命名实体或更改其设置，因为将没有可靠的方法来跟踪你所指的是哪个实体。"}),`
`,(0,r.jsxs)(s.p,{children:["你通常会在以下实体上看到这种情况：你在 YAML 中手动创建的实体，或者来自无法确定底层设备唯一 ID 的集成的实体。这不是错误，而是集成的限制。要了解你是否可以自己添加唯一 ID，请参阅",(0,r.jsx)(s.a,{href:"#can-i-add-a-unique-id-myself",children:"我可以自己添加唯一 ID 吗？"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"每个-id-的用途",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每个-id-的用途",children:"#"}),"每个 ID 的用途"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"唯一 ID："})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"仅在 Home Assistant 内部使用。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"实体 ID："})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"具有唯一 ID 的实体：实体 ID 仅用作引用，例如在自动化或仪表盘中。"}),`
`,(0,r.jsx)(s.li,{children:"没有唯一 ID 的实体：实体 ID 既充当缺失的唯一 ID 的替代品，_又_用作自动化或仪表盘中的引用。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"这些-id-可以更改吗",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#这些-id-可以更改吗",children:"#"}),"这些 ID 可以更改吗？"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"唯一 ID："})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"不可以。它是一个静态标识符。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"实体 ID："})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["具有唯一 ID 的实体：实体 ID 可以自由更改，只要它遵循 ",(0,r.jsx)(s.code,{children:"<domain>.<id>"})," 格式且不与其他实体冲突即可。如果你更改了实体 ID，请记得更新自动化和仪表盘中的引用。"]}),`
`,(0,r.jsx)(s.li,{children:"没有唯一 ID 的实体：实体 ID 被视为固定标识符，无法更改。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["如果你的实体没有唯一 ID，你仍然可以通过 YAML 中的",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html",children:"手动自定义选项"}),"调整某些属性。"]}),`
`,(0,r.jsxs)(s.h3,{id:"如何删除没有唯一-id-的实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何删除没有唯一-id-的实体",children:"#"}),"如何删除没有唯一 ID 的实体？"]}),`
`,(0,r.jsx)(s.p,{children:"没有唯一 ID 的实体不会存储在实体注册表中，因此你无法从用户界面中删除它们。要删除此类实体，需要删除或更改创建该实体的配置。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果你在 YAML 中手动创建了该实体，请删除其配置。然后前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_yaml/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_yaml.svg",alt:"Open Settings > Tools > YAML in your Home Assistant instance."})}),"，如果列出了受影响的配置，则重新加载它。否则，重启 Home Assistant。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果该实体由某个集成创建，请前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择该集成，然后重新配置或删除提供该实体的来源。可用选项取决于具体的集成，详情请查看其文档。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"我可以自己添加唯一-id-吗",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我可以自己添加唯一-id-吗",children:"#"}),"我可以自己添加唯一 ID 吗？"]}),`
`,(0,r.jsx)(s.p,{children:"这取决于集成。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果你在 YAML 中创建了该实体，请查看其集成的文档中是否有 ",(0,r.jsx)(s.code,{children:"unique_id"})," 选项。一些集成（例如 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"Template"})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT"}),"）允许你自己设置唯一 ID。一旦实体具有了唯一 ID，你就可以在用户界面中重命名它并更改其设置。"]}),`
`,(0,r.jsx)(s.li,{children:"如果集成不提供该选项，你就无法自己添加唯一 ID。它必须来自集成，因为每次 Home Assistant 启动时，它都需要识别相同的设备或服务。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["如果某个集成不提供唯一 ID，可以对其进行改进以支持此功能。欢迎贡献。请参阅",(0,r.jsx)(s.a,{href:"https://contributors.home-assistant.io/core/",rel:"noopener noreferrer",target:"_blank",children:"开发者文档"}),"开始上手，并参阅",(0,r.jsx)(s.a,{href:"https://contributors.home-assistant.io/core/entities/registry/",rel:"noopener noreferrer",target:"_blank",children:"实体注册表文档"}),"了解更多关于唯一 ID 的信息。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ffaq%2Funique_id.md"]={toc:[{id:"每个-id-的用途",text:"每个 ID 的用途",depth:3},{id:"这些-id-可以更改吗",text:"这些 ID 可以更改吗？",depth:3},{id:"如何删除没有唯一-id-的实体",text:"如何删除没有唯一 ID 的实体？",depth:3},{id:"我可以自己添加唯一-id-吗",text:"我可以自己添加唯一 ID 吗？",depth:3}],title:"为什么这个实体没有唯一 ID？",headingTitle:"为什么这个实体没有唯一 ID？",frontmatter:{title:"为什么这个实体没有唯一 ID？",description:"唯一 ID 是一种永久标识符（例如序列号），有些实体没有唯一 ID。没有唯一 ID，你就无法在用户界面中重命名该实体。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"唯一 ID 是一种永久标识符（例如序列号），有些实体没有唯一 ID。没有唯一 ID，你就无法在用户界面中重命名该实体。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);