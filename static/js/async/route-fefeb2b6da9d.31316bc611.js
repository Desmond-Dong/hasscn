"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2sa"],{La(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"recovery-mode",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#recovery-mode",children:"#"}),"Recovery mode"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"恢复模式（Recovery mode）"}),"集成是一个内部集成，在极少数情况下，当某些意外情况导致 Home Assistant 无法正常启动时，它会自动激活。它是一道安全网。Home Assistant 的设计使其能够在无需恢复模式的情况下处理更新、配置更改和日常运行，因此在实际使用中，您几乎不太可能见到它。"]}),`
`,(0,n.jsx)(s.p,{children:"当需要时，恢复模式会为您提供一个精简但可正常工作的 Home Assistant，让您可以排查并修复问题，而无需直接编辑磁盘上的文件。"}),`
`,(0,n.jsx)(s.p,{children:"您无需安装或配置此集成。Home Assistant 会在需要时自动为您启动它。"}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
恢复模式不会删除、重置或修改您的配置、实体或历史记录。您的数据是安全的。恢复模式仅以最小的一组集成启动，以便您可以访问 UI 并修复出现的问题。`})}),`
`,(0,n.jsxs)(s.h2,{id:"home-assistant-何时以恢复模式启动",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-何时以恢复模式启动",children:"#"}),"Home Assistant 何时以恢复模式启动"]}),`
`,(0,n.jsx)(s.p,{children:"恢复模式很少被用到。只有当某些意外情况导致无法正常启动时，Home Assistant 才会回退到恢复模式，例如："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件因 YAML 语法错误而无法解析。"]}),`
`,(0,n.jsx)(s.li,{children:"手动编辑的配置文件包含已失效的选项。"}),`
`,(0,n.jsx)(s.li,{children:"一个或多个核心集成（如前端）由于意外的环境问题而无法加载。"}),`
`,(0,n.jsx)(s.li,{children:"配置存储损坏，例如在突然断电之后。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["当恢复模式处于活动状态时，Home Assistant 仅加载一组最小的系统集成（如前端、备份和云），并跳过所有用户配置的集成。当您登录时，会在仪表盘上看到一条 ",(0,n.jsx)(s.strong,{children:"Recovery Mode"}),"（恢复模式）通知。"]}),`
`,(0,n.jsxs)(s.h2,{id:"处于恢复模式时该怎么做",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#处于恢复模式时该怎么做",children:"#"}),"处于恢复模式时该怎么做"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > **Logs in your Home Assistant instance."})}),"，查找导致问题的错误。日志条目通常会指向 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中的确切行，或指出加载失败的集成。"]}),`
`,(0,n.jsxs)(s.li,{children:[`修复报告的问题。这通常意味着：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["修正 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中的 YAML 语法错误。"]}),`
`,(0,n.jsxs)(s.li,{children:["删除或更新已更改的配置选项。如果问题是在更新后出现的，请查看最近版本的",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/blog/categories/core/",rel:"noopener noreferrer",target:"_blank",children:"不向后兼容的更改"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["恢复问题出现之前的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/backup/index.html",children:"备份"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["从 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open Settings > System in your Home Assistant instance."})})," 中选择 ",(0,n.jsx)(s.strong,{children:"Restart Home Assistant"})," 重启 Home Assistant，或者重启您的主机。"]}),`
`,(0,n.jsx)(s.li,{children:"如果 Home Assistant 正常启动，则问题已解决。如果恢复模式再次激活，则说明根本问题仍然存在。请再次查看日志以获取当前的错误。"}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
如果您不确定如何修复该错误，可以复制相关的日志行，并在 `,(0,n.jsx)(s.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 社区论坛"}),"中搜索。许多恢复模式错误，尤其是更新后出现的错误，已被其他用户报告并解决。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"常见原因",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见原因",children:"#"}),"常见原因"]}),`
`,(0,n.jsx)(s.p,{children:"当恢复模式确实发生时，以下是最常见的原因："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"YAML 语法错误"}),"：",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 或任何被包含的 YAML 文件中存在错误的缩进、缺少冒号或引号不匹配。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"缺少被包含的文件"}),"：",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中的 ",(0,n.jsx)(s.code,{children:"!include"})," 引用指向一个已不存在的文件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"更新后的不向后兼容更改"}),"：某个手动配置的选项在某个版本中被更改或移除。请查看您升级到版本的发行说明中的",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/blog/categories/core/",rel:"noopener noreferrer",target:"_blank",children:"不向后兼容的更改"}),"部分。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"配置存储损坏"}),"：可能在写入过程中突然断电后发生。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知的限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知的限制",children:"#"}),"已知的限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在恢复模式下，您的集成、设备、自动化和脚本均未激活。恢复模式仅用于修复问题，而不是用于继续运行 Home Assistant。"}),`
`,(0,n.jsx)(s.li,{children:"一旦 Home Assistant 再次正常启动，恢复模式通知就会消失。"}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frecovery_mode.md"]={toc:[{id:"home-assistant-何时以恢复模式启动",text:"Home Assistant 何时以恢复模式启动",depth:2},{id:"处于恢复模式时该怎么做",text:"处于恢复模式时该怎么做",depth:2},{id:"常见原因",text:"常见原因",depth:2},{id:"已知的限制",text:"已知的限制",depth:2}],title:"Recovery mode",headingTitle:"Recovery mode",frontmatter:{title:"Recovery mode",ha_release:.105,ha_domain:"recovery_mode",related:[{docs:"/docs/troubleshooting_general/"},{title:"常规故障排除"},{docs:"/docs/configuration/troubleshooting/#debug-logs-and-diagnostics"},{title:"调试日志和诊断"}],ha_integration_type:"system",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"当配置无法加载时，Home Assistant 如何以恢复模式启动。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"当配置无法加载时，Home Assistant 如何以恢复模式启动。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);