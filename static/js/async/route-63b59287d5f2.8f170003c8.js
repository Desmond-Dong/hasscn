"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lai"],{um(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),o=i.r("A");function t(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"将媒体上传到-google-photos",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将媒体上传到-google-photos",children:"#"}),"将媒体上传到 Google Photos"]}),`
`,(0,r.jsx)(s.p,{children:"使用此动作（action）将运行 Home Assistant 的机器上的照片或视频上传到您的 Google Photos 媒体库。您可以一次上传单个文件或多个文件，并将它们放入您选择的相册中。这对于自动备份摄像头快照或将媒体分享到 Google Photos 相册非常方便。"}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["在使用此动作之前，请确保您上传的文件路径已添加到 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_dirs",children:(0,r.jsx)(s.code,{children:"allowlist_external_dirs"})})," 中。否则，Home Assistant 无法读取这些文件，动作将返回错误。"]}),`
`,(0,r.jsx)(s.p,{children:"每个文件必须是图像或视频，并且有最大文件大小限制。如果文件过大、不是图像或视频，或者不存在，动作将返回错误。"}),`
`,(0,r.jsx)(s.p,{children:"此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。"}),`
`,(0,r.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(s.p,{children:"要从自动化（automation）或脚本（script）上传媒体："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,r.jsx)(s.strong,{children:"创建自动化"})," > ",(0,r.jsx)(s.strong,{children:"创建新的自动化"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,r.jsx)(s.strong,{children:"当"})," 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在搜索框中搜索并选择 ",(0,r.jsx)(s.strong,{children:"Google Photos: 将媒体上传到 Google Photos"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择要上传到的 ",(0,r.jsx)(s.strong,{children:"Google Photos 条目"}),"。这是您在 Home Assistant 中设置的 Google Photos 账户。如果您添加了多个账户，请选择您想要的那个。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入要上传文件的 ",(0,r.jsx)(s.strong,{children:"文件名"}),"，以及要上传到的 ",(0,r.jsx)(s.strong,{children:"相册"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"响应变量"})," 字段中，输入一个用于存储数据的名称，例如 ",(0,r.jsx)(s.code,{children:"upload"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"保存"}),"。```"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"此动作不支持目标（target）。在 UI 中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签。"}),`
`,(0,r.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(s.p,{children:[`{% options_ui %}
Google Photos entry:
description: 要上传到的 Google Photos 账户。这是您在 Home Assistant 中设置的账户。如果您添加了多个账户，请选择您想要的那个。
required: true
Filename:
description: 要上传文件的完整路径。该路径必须在 `,(0,r.jsx)(s.code,{children:"allowlist_external_dirs"}),` 中被允许。您可以提供单个路径或路径列表，以一次上传多个文件。
required: true
Album:
description: 要将文件上传到的相册名称。
required: true
{% endoptions_ui %}`]}),`
`,(0,r.jsx)(s.p,{children:"{% include actions/yaml_header.md %}"}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此动作称为 ",(0,r.jsx)(s.code,{children:"google_photos.upload"}),"。一个基本示例如下："]}),`
`,(0,r.jsx)(s.p,{children:`{% example %}
action: |
action: google_photos.upload
data:
config_entry_id: a1bee602deade2b09bc522749bbce48e
filename: /config/www/images/snapshot.jpg
album: Home Assistant
response_variable: upload
{% endexample %}`}),`
`,(0,r.jsxs)(s.p,{children:["这会将单张图像上传到 ",(0,r.jsx)(s.strong,{children:"Home Assistant"})," 相册。"]}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(s.p,{children:[`{% options_yaml %}
config_entry_id:
description: >
要上传到的 Google Photos 配置条目的 ID。这是您在
Home Assistant 中设置的账户。
required: true
type: string
filename:
description: >
要上传文件的完整路径。该路径必须在
`,(0,r.jsx)(s.code,{children:"allowlist_external_dirs"}),` 中被允许。您可以提供单个路径或路径
列表，以一次上传多个文件。
required: true
type: [string, list]
album:
description: 要将文件上传到的相册名称。
required: true
type: string
{% endoptions_yaml %}`]}),`
`,(0,r.jsxs)(s.h2,{id:"响应数据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,r.jsx)(s.p,{children:"{% include actions/response.md %}"}),`
`,(0,r.jsx)(s.p,{children:"响应包含已上传的媒体。"}),`
`,(0,r.jsx)(s.p,{children:"响应包含以下字段："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"media_items"}),"：已上传项目的列表，每项都有一个在 Google Photos 中标识它的 ",(0,r.jsx)(s.code,{children:"media_item_id"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"album_id"}),"：文件上传到的相册的 ID。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"响应的简化示例如下："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"media_items"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"media_item_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" AGj1epU-abc123"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"media_item_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" AGj1epU-def456"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"album_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" AHfP9hco-xyz789"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"亲自试一试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(o.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fgoogle_photos.upload.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"将媒体上传到 Google Photos",headingTitle:"将媒体上传到 Google Photos",frontmatter:{title:"将媒体上传到 Google Photos",action:"google_photos.upload",domain:"google_photos",response:"optional",description:"将一个或多个照片或视频从 Home Assistant 上传到 Google Photos。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将一个或多个照片或视频从 Home Assistant 上传到 Google Photos。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);