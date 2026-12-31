"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cbj"],{Gu(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h2,{id:"快讯简报技能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快讯简报技能",children:"#"}),"快讯简报技能"]}),`
`,(0,n.jsxs)(s.p,{children:["从 ",(0,n.jsx)(s.a,{href:"/blog/2016/10/22/flash-briefing-updater-hacktoberfest/",children:"0.31"})," 版本开始，Home Assistant 支持新的 ",(0,n.jsx)(s.a,{href:"https://developer.amazon.com/docs/flashbriefing/understand-the-flash-briefing-skill-api.html",rel:"noopener noreferrer",target:"_blank",children:"Alexa 快讯简报技能 API"}),"。快讯简报技能会新增一个由 Home Assistant 生成的快讯简报来源。"]}),`
`,(0,n.jsxs)(s.h3,{id:"要求",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求",children:"#"}),"要求"]}),`
`,(0,n.jsxs)(s.p,{children:["Amazon 要求技能端点必须通过 SSL 托管。自签名证书是可以的，因为我们的技能只会在开发模式下运行。请阅读",(0,n.jsx)(s.a,{href:"/blog/2015/12/13/setup-encryption-using-lets-encrypt/",children:"我们的博客"}),"，了解如何为 Home Assistant 设置加密。使用 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/addons/lets_encrypt/",rel:"noopener noreferrer",target:"_blank",children:"Let's Encrypt"})," 和 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/addons/duckdns/",rel:"noopener noreferrer",target:"_blank",children:"Duck DNS"})," 应用是最简单的方法。如果你无法让 HTTPS 正常运行，可以考虑使用",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io/t/5230",rel:"noopener noreferrer",target:"_blank",children:"这个适用于 Alexa 技能的 AWS Lambda 代理"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"此外，请注意在撰写本文时，你的 Alexa 技能端点_必须_通过 443 端口接受请求。Home Assistant HTTP 服务器的默认端口是 8123。你可以通过两种方式处理这一点："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在你的路由器中，将外部端口 443 转发到 Home Assistant HTTP 服务器端口。"}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 的 ",(0,n.jsx)(s.strong,{children:"HTTP 服务器"})," 部分中，将 Home Assistant HTTP 服务器端口更改为 443。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"在-home-assistant-中配置快讯简报技能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中配置快讯简报技能",children:"#"}),"在 Home Assistant 中配置快讯简报技能"]}),`
`,(0,n.jsxs)(s.p,{children:["你可以为 ",(0,n.jsx)(s.code,{children:"title"}),"、",(0,n.jsx)(s.code,{children:"audio"}),"、",(0,n.jsx)(s.code,{children:"text"})," 和 ",(0,n.jsx)(s.code,{children:"display_url"})," 配置参数使用[模板]。"]}),`
`,(0,n.jsx)(s.p,{children:"下面是一个快讯简报技能的示例配置，它会告诉你谁在家："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alexa"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  flash_briefings"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    password"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_PASSWORD"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    whoishome"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Who's at home?"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        text"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- if is_state('device_tracker.paulus', 'home') and"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"                 is_state('device_tracker.anne_therese', 'home') -%}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            You are both home, you silly"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {%- else -%}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            Anne Therese is at {{ states("device_tracker.anne_therese") }}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            and Paulus is at {{ states("device_tracker.paulus") }}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {% endif %}"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"如果你愿意，可以为同一个信息源添加多个条目。Amazon 要求的 UID 和时间戳会在启动时随机生成，并在每次 Home Assistant 重启时发生变化。"}),`
`,(0,n.jsxs)(s.p,{children:["有关允许的配置参数和格式的更多信息，请参阅 ",(0,n.jsx)(s.a,{href:"https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/flash-briefing-skill-api-feed-reference",rel:"noopener noreferrer",target:"_blank",children:"Amazon 文档"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"配置你的快讯简报技能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置你的快讯简报技能",children:"#"}),"配置你的快讯简报技能"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["登录 ",(0,n.jsx)(s.a,{href:"https://developer.amazon.com/alexa",rel:"noopener noreferrer",target:"_blank",children:"Amazon 开发者控制台"})]}),`
`,(0,n.jsx)(s.li,{children:"点击“Create Alexa Skills”按钮"}),`
`,(0,n.jsx)(s.li,{children:"点击右上角的蓝色“Console”按钮"}),`
`,(0,n.jsxs)(s.li,{children:[`点击右上角的浅蓝色“Create Skill”按钮
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`技能信息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"你可以输入任意名称"}),`
`,(0,n.jsx)(s.li,{children:"在“Choose a model”中选择“Flash Briefing”"}),`
`,(0,n.jsx)(s.li,{children:"点击右上角的“Create Skill”"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`快讯简报
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"输入自定义错误消息，例如“This skill is currently not available.”"}),`
`,(0,n.jsxs)(s.li,{children:[`添加新信息源
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在 Preamble 中，输入“From Home Assistant”（或任何你喜欢的内容）"}),`
`,(0,n.jsx)(s.li,{children:"在 Name 中，输入“Home Assistant”"}),`
`,(0,n.jsx)(s.li,{children:"选择内容类型“Text”"}),`
`,(0,n.jsx)(s.li,{children:"选择一个流派，例如“Other”"}),`
`,(0,n.jsxs)(s.li,{children:["在 Feed 中，输入 ",(0,n.jsx)(s.code,{children:"https://YOUR_HOST/api/alexa/flash_briefings/BRIEFING_ID?password=YOUR_PASSWORD"}),"，其中 ",(0,n.jsx)(s.code,{children:"BRIEFING_ID"})," 是你在配置中输入的键（例如上面示例中的 ",(0,n.jsx)(s.code,{children:"whoishome"}),"）。",(0,n.jsx)(s.strong,{children:"注意："})," 不要使用非标准的 HTTP 或 HTTPS 端口，AWS 不会连接到它。"]}),`
`,(0,n.jsxs)(s.li,{children:["你可以使用这个",(0,n.jsx)(s.a,{href:"/images/integrations/alexa/alexa-512x512.png",children:"专门尺寸的 Home Assistant 徽标"}),"作为信息源图标"]}),`
`,(0,n.jsx)(s.li,{children:"点击“Add”"}),`
`,(0,n.jsx)(s.li,{children:"点击右上角的“Save”"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`测试
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"通过所有验证进入此界面后，你现在可以点击“< Back to All Skills”，因为你的快讯简报现在已作为“Development”服务提供。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要调用你的快讯简报，请在手机上打开 Alexa 应用，或访问 ",(0,n.jsx)(s.a,{href:"https://alexa.amazon.com/",rel:"noopener noreferrer",target:"_blank",children:"Alexa 设置站点"}),"，打开“Skills”配置部分，选择“Your Skills”，滚动到底部，点击你刚刚创建的快讯简报技能，启用它，然后管理快讯简报并按需调整顺序。最后，向你的 Echo 询问你的“news”、“flash briefing”或“briefing”。"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Falexa.flash_briefings.md"]={toc:[{id:"快讯简报技能",text:"快讯简报技能",depth:2},{id:"要求",text:"要求",depth:3},{id:"在-home-assistant-中配置快讯简报技能",text:"在 Home Assistant 中配置快讯简报技能",depth:3},{id:"配置你的快讯简报技能",text:"配置你的快讯简报技能",depth:3}],title:"Amazon Alexa 快讯简报",headingTitle:"",frontmatter:{title:"Amazon Alexa 快讯简报",ha_release:.31,ha_domain:"alexa",ha_integration_type:"system",ha_iot_class:"Cloud Push",ha_codeowners:["@home-assistant/cloud","@ochlocracy","@jbouwh"],ha_platforms:["diagnostics"],description:"有关如何使用 Home Assistant 创建快讯简报技能的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何使用 Home Assistant 创建快讯简报技能的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);