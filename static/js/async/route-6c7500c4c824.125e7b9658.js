"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ywm"],{hTl(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"one-time-password-otp",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#one-time-password-otp",children:"#"}),"One-Time Password (OTP)"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"一次性密码（One-Time Password, OTP）"}),"集成集成根据 ",(0,r.jsx)(e.a,{href:"https://tools.ietf.org/html/rfc6238",rel:"noopener noreferrer",target:"_blank",children:"RFC6238"})," 生成一次性密码，与大多数现有的 OTP 生成器兼容，包括 Google Authenticator。在构建自定义安全方案并希望使用每 30 秒变化一次的“滚动码”时，可以使用此集成。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 One-Time Password (OTP) helper 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=otp",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在屏幕顶部，选择标签页：",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Helpers in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=otp",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Create helper in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"One-Time Password (OTP)"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"生成令牌",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生成令牌",children:"#"}),"生成令牌"]}),`
`,(0,r.jsxs)(e.p,{children:["为新传感器生成 ",(0,r.jsx)(e.code,{children:"token"})," 的一种简单方法是在 Home Assistant 虚拟环境中运行以下 Python 代码片段："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"shell",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pip3"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pyotp"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" python3"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -c"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'import pyotp; print(\"Token:\", pyotp.random_base32())'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Token:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" IHEDPEBEVA2WVHB7"})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"在 Docker 容器中运行："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"shell",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" docker"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -it"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" home-assistant"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" python"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -c"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'import pyotp; print(\"Token:\", pyotp.random_base32())'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Token:"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" IHEDPEBEVA2WVHB7"})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"将令牌复制并粘贴到你的 Home Assistant 配置中，并将其添加到你的 OTP 生成器中。确认两者生成相同的代码。"}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsx)(e.p,{children:`
Home Assistant 实例和 OTP 生成器设备（例如你的手机）上的系统时钟都必须准确，这一点至关重要。否则，生成的代码将无法匹配！在提交问题之前，请确保 NTP 正在运行并正确同步时间。`})})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fotp.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"生成令牌",text:"生成令牌",depth:2}],title:"One-Time Password (OTP)",headingTitle:"One-Time Password (OTP)",frontmatter:{title:"One-Time Password (OTP)",ha_release:.49,ha_domain:"otp",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"helper",ha_category:["Helpers"],ha_iot_class:"Local Polling",ha_quality_scale:"internal",ha_config_flow:!0,ha_platforms:["sensor"],description:"关于如何将一次性密码（OTP）传感器添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将一次性密码（OTP）传感器添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);