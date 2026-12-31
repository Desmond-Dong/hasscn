"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["oxv"],{diU(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",picture:"picture",pre:"pre",source:"source",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"github",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#github",children:"#"}),"GitHub"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"GitHub"})," 集成 集成允许您监控您喜爱的 ",(0,i.jsx)(s.a,{href:"https://github.com/",rel:"noopener noreferrer",target:"_blank",children:"GitHub"})," 公共仓库。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 GitHub service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=github",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=github",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"GitHub"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当您设置此集成时，首先会引导您允许该集成代表您使用 ",(0,i.jsx)(s.a,{href:"https://docs.github.com/en/rest",rel:"noopener noreferrer",target:"_blank",children:"GitHub API"}),"。如果您还没有 ",(0,i.jsx)(s.a,{href:"https://github.com/",rel:"noopener noreferrer",target:"_blank",children:"GitHub"})," 账户，系统会在集成配置过程中提示您创建一个。"]}),`
`,(0,i.jsxs)(s.p,{children:["在您授权该集成后，您可以选择要监控的仓库，列表中包含您在 GitHub 上使用自己的账户创建和",(0,i.jsx)(s.a,{href:"https://github.com/stars",rel:"noopener noreferrer",target:"_blank",children:"加星标"}),"的仓库。"]}),`
`,(0,i.jsx)(s.p,{children:"该集成通过订阅仓库上的事件来为实体提供类似推送的体验，这意味着当创建了新的 issue、有人提交了包含修复的 pull request，或者您期待已久的新版本刚刚发布时，此集成都会帮助您在事件发生的第一时间获取信息。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除授权",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除授权",children:"#"}),"移除授权"]}),`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 中移除该集成后，您需要手动撤销 OAuth 应用的授权。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往您的 ",(0,i.jsx)(s.a,{href:"https://github.com/settings/applications",rel:"noopener noreferrer",target:"_blank",children:"Authorized OAuth Apps"})]}),`
`,(0,i.jsx)(s.li,{children:'找到 "Home Assistant GitHub Integration" 应用'}),`
`,(0,i.jsxs)(s.li,{children:["点击名称右侧的 3 个点（",(0,i.jsx)(s.code,{children:"..."}),"）"]}),`
`,(0,i.jsx)(s.li,{children:'选择 "Revoke"'}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsxs)(s.p,{children:["当您配置一个仓库以供此集成跟踪时，它将在设备面板中表示为一个服务，与该仓库相关的所有实体都会嵌套在该设备之下。该设备还提供指向 GitHub 上该仓库的链接，以及下载该服务",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断信息"}),"的选项。"]}),`
`,(0,i.jsxs)(s.picture,{children:[`
  `,(0,i.jsx)(s.source,{srcSet:"/home-assistant/images/integrations/github/service_dark.png",media:"(prefers-color-scheme: dark)"}),`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/github/service_light.png"}),`
  `,(0,i.jsx)(s.p,{children:`

`}),(0,i.jsxs)(s.h2,{id:"提供的实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提供的实体",children:"#"}),"提供的实体"]}),`
`,(0,i.jsxs)(s.h3,{id:"最新提交latest-commit",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最新提交latest-commit",children:"#"}),"最新提交（Latest commit）"]}),`
`,(0,i.jsx)(s.p,{children:"此传感器以默认分支中最新提交的消息作为状态。"}),`
`,(0,i.jsx)(s.p,{children:"该传感器为最新提交提供以下附加属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"sha"}),"：该提交的 SHA"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"url"}),"：一个 URL，可在 GitHub 上向您显示该提交"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"最新讨论latest-discussion",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最新讨论latest-discussion",children:"#"}),"最新讨论（Latest discussion）"]}),`
`,(0,i.jsx)(s.p,{children:"此传感器以最新创建的讨论的标题作为状态。"}),`
`,(0,i.jsx)(s.p,{children:"该传感器为最新讨论提供以下附加属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"number"}),"：该讨论被分配的数字 ID"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"url"}),"：一个 URL，可在 GitHub 上向您显示该讨论"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"最新-issuelatest-issue",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最新-issuelatest-issue",children:"#"}),"最新 issue（Latest issue）"]}),`
`,(0,i.jsx)(s.p,{children:"此传感器以最新创建的 issue 的标题作为状态。"}),`
`,(0,i.jsx)(s.p,{children:"该传感器为最新 issue 提供以下附加属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"number"}),"：该 issue 被分配的数字 ID"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"url"}),"：一个 URL，可在 GitHub 上向您显示该 issue"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"最新-pull-requestlatest-pull-request",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最新-pull-requestlatest-pull-request",children:"#"}),"最新 pull request（Latest pull request）"]}),`
`,(0,i.jsx)(s.p,{children:"此传感器以最新创建的 pull request 的标题作为状态。"}),`
`,(0,i.jsx)(s.p,{children:"该传感器为最新 pull request 提供以下附加属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"number"}),"：该 pull request 被分配的数字 ID"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"url"}),"：一个 URL，可在 GitHub 上向您显示该 pull request"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"最新发布latest-release",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最新发布latest-release",children:"#"}),"最新发布（Latest release）"]}),`
`,(0,i.jsx)(s.p,{children:"此传感器显示仓库中最新创建的发布的标题。"}),`
`,(0,i.jsx)(s.p,{children:"该传感器为最新发布提供以下附加属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"tag"}),"：该发布所对应的标签名称"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"url"}),"：一个 URL，可在 GitHub 上向您显示该发布"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"最新标签latest-tag",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最新标签latest-tag",children:"#"}),"最新标签（Latest tag）"]}),`
`,(0,i.jsx)(s.p,{children:"此传感器显示仓库中最新创建的标签的标题。"}),`
`,(0,i.jsx)(s.p,{children:"该传感器为最新标签提供以下附加属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"url"}),"：一个 URL，可在 GitHub 上向您显示该标签所对应的提交"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"诊断实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断实体",children:"#"}),"诊断实体"]}),`
`,(0,i.jsx)(s.p,{children:"这些实体是较为简单的诊断实体，没有任何附加属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Discussions"}),"：显示讨论的数量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Forks"}),"：显示 fork 的数量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Issues"}),"：显示打开的 issue 的数量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Latest release downloads"}),"：显示最新发布所附带文件的下载总次数（当发布没有附带文件时不可用）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Merged pull requests"}),"：显示已合并的 pull request 的数量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Pull requests"}),"：显示打开的 pull request 的数量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Stars"}),"：显示星标的数量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Watchers"}),"：显示关注者的数量"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"用户实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户实体",children:"#"}),"用户实体"]}),`
`,(0,i.jsx)(s.p,{children:"除了每个被跟踪仓库的实体之外，该集成还提供一个代表您已认证的 GitHub 用户账户的设备。该设备以您的 GitHub 账户命名。此设备包含以下传感器，默认情况下处于禁用状态："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Followers"}),"：显示关注您账户的人数"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Following"}),"：显示您关注的账户数量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Public gists"}),"：显示您账户上公开 gist 的数量"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Public repositories"}),"：显示您账户上公开仓库的数量"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["要使用其中某个传感器，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 并选择该实体。点击齿轮图标 [mdi:cog-outline] 并",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity",rel:"noopener noreferrer",target:"_blank",children:"启用它"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"自动化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,i.jsx)(s.p,{children:"以下是一些小示例，展示如何使用此集成提供的实体进行自动化。"}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
请记住，这些示例中使用的动作名称和实体 ID 同样只是示例，
您需要将其替换为您自己安装中实际拥有的动作和实体。`})}),`
`,(0,i.jsxs)(s.h3,{id:"通知新发布",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知新发布",children:"#"}),"通知新发布"]}),`
`,(0,i.jsxs)(s.p,{children:["此示例使用此集成提供的 ",(0,i.jsx)(s.a,{href:"#latest-release",children:"Latest release"})," 实体，以及一个 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/notify.html",children:"notify"})," 动作，"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.awesome_repository_latest_release"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "New github/repository release"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        Link to the new release:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        https://github.com/github/repository/releases/{{ trigger.to_state.state }}"})}),`
`,(0,i.jsx)(s.span,{className:"line"})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"通知新星标",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知新星标",children:"#"}),"通知新星标"]}),`
`,(0,i.jsxs)(s.p,{children:["此示例使用此集成提供的 ",(0,i.jsx)(s.a,{href:"#diagnostic-entities",children:"Stars"})," 诊断实体，以及一个 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/notify.html",children:"notify"})," 动作，"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.awesome_repository_stars"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "New github/repository new star"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        github/repository was starred again!"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        Total stars are now: {{ trigger.to_state.state }}"})})]})})})]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgithub.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"移除授权",text:"移除授权",depth:2},{id:"动作",text:"动作",depth:2},{id:"提供的实体",text:"提供的实体",depth:2},{id:"最新提交latest-commit",text:"最新提交（Latest commit）",depth:3},{id:"最新讨论latest-discussion",text:"最新讨论（Latest discussion）",depth:3},{id:"最新-issuelatest-issue",text:"最新 issue（Latest issue）",depth:3},{id:"最新-pull-requestlatest-pull-request",text:"最新 pull request（Latest pull request）",depth:3},{id:"最新发布latest-release",text:"最新发布（Latest release）",depth:3},{id:"最新标签latest-tag",text:"最新标签（Latest tag）",depth:3},{id:"诊断实体",text:"诊断实体",depth:3},{id:"用户实体",text:"用户实体",depth:3},{id:"自动化",text:"自动化",depth:2},{id:"通知新发布",text:"通知新发布",depth:3},{id:"通知新星标",text:"通知新星标",depth:3}],title:"GitHub",headingTitle:"GitHub",frontmatter:{title:"GitHub",ha_release:.88,ha_domain:"github",ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@timmo001","@ludeeus"],ha_platforms:["diagnostics","sensor"],description:"将 GitHub 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 GitHub 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);