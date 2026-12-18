"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n7i"],{ZxF(s,e,n){n.N(e);var i=n.r("X1"),t=n.r("l");function r(s){let e={a:"a",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...t.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"适用于每个-home-assistant-的常见任务",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#适用于每个-home-assistant-的常见任务",children:"#"}),"适用于每个 Home Assistant 的常见任务"]}),`
`,(0,i.jsx)(e.p,{children:"本节提供的任务不依赖于特定的 Home Assistant 安装类型或特定的集成。它们可能会在其他操作流程中被引用。"}),`
`,(0,i.jsxs)(e.h2,{id:"备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份",children:"#"}),"备份"]}),`
`,(0,i.jsxs)(e.p,{children:["要创建、存储、下载或恢复备份，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"备份"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"启用或禁用实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用或禁用实体",children:"#"}),"启用或禁用实体"]}),`
`,(0,i.jsx)(e.p,{children:"某些 实体 默认处于禁用状态。添加设备时，许多集成会禁用其中一些较少使用的实体，例如信号强度。"}),`
`,(0,i.jsxs)(e.p,{children:["要逐个或批量启用或禁用实体，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"禁用或启用实体"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"integrations",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#integrations",children:"#"}),"Integrations"]}),`
`,(0,i.jsxs)(e.p,{children:["To add an integration, add another instance of an integration, or remove an integration instance, refer to ",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/integrations/index.html",children:"Integrations"}),"."]}),`
`,(0,i.jsxs)(e.h2,{id:"defining-a-custom-polling-interval",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#defining-a-custom-polling-interval",children:"#"}),"Defining a custom polling interval"]}),`
`,(0,i.jsxs)(e.h3,{id:"什么是数据轮询",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#什么是数据轮询",children:"#"}),"什么是数据轮询？"]}),`
`,(0,i.jsx)(e.p,{children:"数据轮询是指以固定间隔查询设备或服务，以检查更新或获取数据的过程。通过定义自定义轮询间隔，您可以控制系统检查新数据的频率，这有助于优化性能并减少不必要的网络流量。"}),`
`,(0,i.jsxs)(e.h3,{id:"为什么使用自动化而不是更改集成的轮询配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么使用自动化而不是更改集成的轮询配置",children:"#"}),"为什么使用自动化而不是更改集成的轮询配置？"]}),`
`,(0,i.jsx)(e.p,{children:"为轮询创建自动化可以让您更灵活地控制轮询时机："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["并非所有集成都具有可配置的轮询间隔。",(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,i.jsx)(e.strong,{children:"更新实体"})}),"动作适用于大多数集成。"]}),`
`,(0,i.jsx)(e.li,{children:"自动化允许您在任意时间进行轮询。例如，如果您的太阳能面板服务商有每日请求次数限制，您可能希望减少轮询频率或在夜间停止轮询，而在白天增加轮询频率。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"定义自定义轮询间隔",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,i.jsx)(e.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,i.jsx)(e.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,i.jsxs)(e.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(e.strong,{children:"系统选项"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["关闭",(0,i.jsx)(e.strong,{children:"启用变更轮询"}),"，然后选择",(0,i.jsx)(e.strong,{children:"更新"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"添加动作"}),"，选择",(0,i.jsx)(e.strong,{children:"按类型"}),"，选择",(0,i.jsx)(e.strong,{children:"执行动作"}),"，然后选择",(0,i.jsx)(e.strong,{children:"执行动作"}),"旁边的 ",(0,i.jsx)(e.strong,{children:"+"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"动作"}),"下，搜索并选择",(0,i.jsx)(e.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,i.jsx)(e.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,i.jsxs)(e.h2,{id:"检查实体如何获取数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查实体如何获取数据",children:"#"}),"检查实体如何获取数据"]}),`
`,(0,i.jsx)(e.p,{children:`原则上，如果提供实体的集成定期向设备或服务请求数据，则该实体通过轮询获取数据。
当设备或服务主动发送数据时，实体通过推送获取数据。
要了解实体是轮询还是推送数据，请查看提供它的集成：`}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["找到实体所属的集成。前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 并查看 ",(0,i.jsx)(e.strong,{children:"Integration"})," 列。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/index.html",children:"集成文档"}),"中打开该集成的页面。"]}),`
`,(0,i.jsx)(e.li,{children:"在页面上找到它的 IoT class。以 Push 结尾的类别（例如 Local Push）表示该集成主要接收数据。以 Polling 结尾的类别（例如 Cloud Polling）表示它会请求数据。请将 IoT class 作为集成如何获取数据的一般性参考，它不一定描述每个实体的行为。"}),`
`,(0,i.jsxs)(e.li,{children:["如果页面有 ",(0,i.jsx)(e.strong,{children:"Data updates"})," 部分，请阅读该部分以了解实体特定的行为，包括实体是支持轮询、推送更新，还是两者都支持。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fcommon-tasks%2Fgeneral.md"]={toc:[{id:"备份",text:"备份",depth:2},{id:"启用或禁用实体",text:"启用或禁用实体",depth:2},{id:"integrations",text:"Integrations",depth:2},{id:"defining-a-custom-polling-interval",text:"Defining a custom polling interval",depth:2},{id:"什么是数据轮询",text:"什么是数据轮询？",depth:3},{id:"为什么使用自动化而不是更改集成的轮询配置",text:"为什么使用自动化而不是更改集成的轮询配置？",depth:3},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:3},{id:"检查实体如何获取数据",text:"检查实体如何获取数据",depth:2}],title:"适用于每个 Home Assistant 的常见任务",headingTitle:"适用于每个 Home Assistant 的常见任务",frontmatter:{title:"适用于每个 Home Assistant 的常见任务",description:"在所有 Home Assistant 安装上都相同的任务：管理用户、创建备份、配置访问令牌以及类似的日常维护工作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",installation_name:"Installation independent",search:!1},description:"在所有 Home Assistant 安装上都相同的任务：管理用户、创建备份、配置访问令牌以及类似的日常维护工作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);