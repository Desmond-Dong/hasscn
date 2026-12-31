"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cks"],{TZv(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",h2:"h2",h3:"h3",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Smappee"})," 集成 集成允许用户通过",(0,n.jsx)(s.a,{href:"https://smappee.atlassian.net/wiki/spaces/DEVAPI/overview",rel:"noopener noreferrer",target:"_blank",children:"官方云 API"})," 或有限的本地选项，将他们的 Smappee 监视器、Smappee Comfort Plug 和 Smappee Switch 集成到 Home Assistant 中。"]}),`
`,(0,n.jsxs)(s.h2,{id:"smappee-监视器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#smappee-监视器",children:"#"}),"Smappee 监视器"]}),`
`,(0,n.jsx)(s.p,{children:"下表总结了针对每种 Smappee 监视器类型，在 Home Assistant 中启动 Smappee 集成的可用选项。"}),`


















































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"监视器类型"}),(0,n.jsx)(s.th,{children:"本地发现"}),(0,n.jsx)(s.th,{children:"云 API"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Smappee Energy"}),(0,n.jsx)(s.td,{children:"是"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Smappee Solar"}),(0,n.jsx)(s.td,{children:"是"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Smappee Plus"}),(0,n.jsx)(s.td,{children:"是"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Smappee Pro"}),(0,n.jsx)(s.td,{children:"是"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Smappee Genius"}),(0,n.jsx)(s.td,{children:"是"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Smappee Connect"}),(0,n.jsx)(s.td,{children:"否"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Smappee Wi-Fi Connect"}),(0,n.jsx)(s.td,{children:"否"}),(0,n.jsx)(s.td,{children:"是"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Smappee P1/S1 module"}),(0,n.jsx)(s.td,{children:"否"}),(0,n.jsx)(s.td,{children:"是"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"本地发现",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地发现",children:"#"}),"本地发现"]}),`
`,(0,n.jsx)(s.p,{children:`在大多数情况下，Smappee Energy、Solar、Plus、Pro 和 Genius 监视器会被 Home Assistant 通过网络扫描自动发现。
这些自动发现的 Smappee 设备会列在集成页面上，无需任何额外详细信息即可进行配置。
这只会为你提供数量有限的实体。
如果你的家庭网络不支持 mDNS，你仍然可以通过选择 LOCAL 选项并在配置流程中输入 Smappee 监视器的 IP 地址来手动启动 Smappee 集成。`}),`
`,(0,n.jsx)(s.p,{children:'技术说明：Smappee 设备的自动发现要求其 mDNS 名称和密码保持出厂默认值。这些值通常可以在设备专家网页门户（本地地址为 http://[IP-Address]/smappee.html）上访问。如果你更改了 mDNS 名称，它通常是 "Smappee[serialnumber]"。'}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"系统会为当前有功功率使用量添加一个传感器实体。如果有太阳能发电，还会添加一个有功发电功率实体。"}),`
`,(0,n.jsx)(s.p,{children:"Smappee Genius 设备还会为每个已配置的负载（子电表）提供无功功率、每相电压以及当前有功功率的实体。"}),`
`,(0,n.jsxs)(s.h3,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsx)(s.p,{children:"系统会为每个 Smappee Switch 和 Smappee Comfort Plug 创建开关实体。"}),`
`,(0,n.jsxs)(s.h2,{id:"云-api-配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#云-api-配置",children:"#"}),"云 API 配置"]}),`
`,(0,n.jsxs)(s.p,{children:["要使用 Smappee 云集成，你需要一个个人 ",(0,n.jsx)(s.code,{children:"client_id"})," 和 ",(0,n.jsx)(s.code,{children:"client_secret"}),"，并将它们添加到你的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中。对于个人使用，访问该 API 是免费的，可以通过联系 ",(0,n.jsx)(s.a,{href:"mailto:support@smappee.com",children:"support@smappee.com"})," 获取凭据。对于商业用途，则基于周期性收费，可以通过联系 ",(0,n.jsx)(s.a,{href:"mailto:info@smappee.com",children:"info@smappee.com"}),` 获取凭据。
有关 API 使用的任何信息，请参阅 `,(0,n.jsx)(s.a,{href:"https://smappee.atlassian.net/wiki/spaces/DEVAPI/overview",rel:"noopener noreferrer",target:"_blank",children:"Smappee API 空间"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"smappee"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  client_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CLIENT_ID"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  client_secret"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CLIENT_SECRET"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 重启后，前往 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"设备与服务"}),"，并选择 Smappee 集成。你将被重定向到登录页面，并可以选择你想在 Home Assistant 中使用的位置。"]}),`
`,(0,n.jsx)(s.p,{children:"使用 Smappee 云集成可以让你从本地网络之外访问你的 Smappee 监视器和其他共享设备。此外，还会有多个（二进制）传感器实体可用。"}),`
`,(0,n.jsxs)(s.h3,{id:"传感器-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器-1",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:`系统会为当前有功功率使用量、
常载有功功率、今日总消耗量、
当前小时总消耗量、最近 5 分钟总消耗量
以及今日常载（待机）消耗量添加传感器实体。如果有太阳能发电，还会添加有功发电功率、今日太阳能总发电量
以及当前小时太阳能发电量的实体。`}),`
`,(0,n.jsx)(s.p,{children:"Smappee Pro、Plus、Genius 和 Connect 设备会为每个已配置的负载（子电表）创建当前有功功率实体。"}),`
`,(0,n.jsx)(s.p,{children:"如果同时安装了 Smappee 燃气表和/或水表，则会提供一个显示今日消耗量的实体。"}),`
`,(0,n.jsx)(s.p,{children:"此外，Smappee、Genius 和 Connect 设备还会提供线电压和相电压（针对每一相）的实体。"}),`
`,(0,n.jsxs)(s.h3,{id:"开关-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关-1",children:"#"}),"开关"]}),`
`,(0,n.jsx)(s.p,{children:"系统会为每个 Smappee Switch、Smappee Comfort Plug 和 Smappee Output 模块创建开关实体。"}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsx)(s.p,{children:"对于每个发现的 NILM 电器，都会添加一个二进制传感器，用于显示该电器的当前状态。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"client_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 你的 Smappee API 客户端 ID。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"client_secret"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 你的 Smappee API 客户端密钥。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsmappee.md"]={toc:[{id:"smappee-监视器",text:"Smappee 监视器",depth:2},{id:"本地发现",text:"本地发现",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"云-api-配置",text:"云 API 配置",depth:2},{id:"传感器-1",text:"传感器",depth:3},{id:"开关-1",text:"开关",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3}],title:"Smappee",headingTitle:"",frontmatter:{title:"Smappee",ha_release:.64,ha_domain:"smappee",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"hub",ha_category:["Meters & monitoring","Plugs & switches","Meters & leak detection"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@bsmappee"],ha_platforms:["binary_sensor","sensor","switch"],description:"在 Home Assistant 中设置 Smappee 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Smappee 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);