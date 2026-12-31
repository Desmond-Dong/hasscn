"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["m3u"],{Xnz(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"certificate-expiry",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#certificate-expiry",children:"#"}),"Certificate Expiry"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Certificate Expiry"}),"（证书过期）集成 监控已配置主机的 SSL/TLS 证书的过期日期。这对于跟踪证书何时需要续期非常有用，例如，用于您自己的网站或 Home Assistant 的远程访问证书。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Certificate Expiry service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=cert_expiry",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=cert_expiry",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Certificate Expiry"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：要检查证书的主机名，例如 ",(0,r.jsx)(e.code,{children:"home-assistant.io"}),"。不要包含 ",(0,r.jsx)(e.code,{children:"https://"})," 或计算机上文件的路径。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Port"})}),"：要连接的端口。默认值为 ",(0,r.jsx)(e.code,{children:"443"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"该集成会为每个已配置的主机创建一个传感器。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"证书过期"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：主机 SSL/TLS 证书的过期日期和时间。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备类"}),"：时间戳。状态是一个 UTC 日期时间，而不是天数。Home Assistant 界面可能会将其显示为“X 天后”，但这只是一种显示格式。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"该传感器还提供以下属性："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"is_valid"})}),"：证书是否已通过验证（",(0,r.jsx)(e.code,{children:"true"})," 或 ",(0,r.jsx)(e.code,{children:"false"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"error"})}),"：如果证书被视为无效，则为人类可读的错误描述；如果证书有效，则为 ",(0,r.jsx)(e.code,{children:"None"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(t.P,{type:"tip",title:"Tip",children:[(0,r.jsxs)(e.p,{children:[`
要在模板或自动化中计算证书到期前的天数，请使用 `,(0,r.jsx)(e.code,{children:"as_datetime()"})," 转换状态并减去 ",(0,r.jsx)(e.code,{children:"now()"}),"。例如："]}),(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"value_template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    (as_datetime(states('sensor.cert_expiry_timestamp_example_com'))"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - now()).days"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }}"})})]})})})]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:["该集成每 12 小时轮询一次证书。要触发立即检查，请使用 ",(0,r.jsxs)(e.a,{href:"/home-assistant/integrations/homeassistant/index.html#action-update-entity",children:[(0,r.jsx)(e.code,{children:"homeassistant.update_entity"})," 动作"]}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(e.p,{children:"该集成在读取证书过期日期之前会先验证服务器的证书。自签名证书和由私有证书颁发机构颁发的证书无法使用，除非 Home Assistant 信任它们。该集成没有禁用证书验证或配置自定义证书颁发机构的选项。"}),`
`,(0,r.jsxs)(e.p,{children:["如果证书验证失败，您仍然可以完成集成的设置。传感器状态为 ",(0,r.jsx)(e.code,{children:"unknown"}),"，",(0,r.jsx)(e.code,{children:"is_valid"})," 属性为 ",(0,r.jsx)(e.code,{children:"false"}),"，",(0,r.jsx)(e.code,{children:"error"})," 属性描述验证失败的原因。"]}),`
`,(0,r.jsx)(e.p,{children:"该集成仅提供证书过期日期。它不提供签发日期、证书有效期、续期窗口或任何 ACME 相关信息。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcert_expiry.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Certificate Expiry",headingTitle:"Certificate Expiry",frontmatter:{title:"Certificate Expiry",ha_release:.44,ha_domain:"cert_expiry",ha_integration_type:"service",ha_category:["Monitoring"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@jjlawren"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中设置 HTTPS (SSL) 证书过期传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 HTTPS (SSL) 证书过期传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);