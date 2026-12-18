"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["86k"],{ac1(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"grandstream-主页",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#grandstream-主页",children:"#"}),"Grandstream 主页"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Grandstream Home"})," 集成 集成允许您将 ",(0,i.jsx)(e.a,{href:"https://www.grandstream.com/",rel:"noopener noreferrer",target:"_blank",children:"Grandstream"})," 设备与 Home Assistant 集成以进行监控。此集成支持门禁控制系统（GDS372x、GSC356X）。"]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"此集成支持以下 Grandstream 设备类型："}),`
`,(0,i.jsxs)(e.h3,{id:"gdsgsc-系列---门禁控制系统",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gdsgsc-系列---门禁控制系统",children:"#"}),"GDS/GSC 系列 - 门禁控制系统"]}),`
`,(0,i.jsx)(e.p,{children:"具有 SIP 通话功能的门禁控制设备。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"GDS372x 系列设备"}),`
`,(0,i.jsx)(e.li,{children:"GSC356X 系列设备"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"Grandstream 设备已连接到您的本地网络"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"gdsha"})," 账户的设备管理员凭据"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"设备必须可从您的 Home Assistant 实例访问"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"必须在设备上启用 Home Assistant 控制（适用于 GDS/GSC 设备）："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"登录设备网页界面。"}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.strong,{children:"Access Control Settings"})," > ",(0,i.jsx)(e.strong,{children:"Basic Settings"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["启用 ",(0,i.jsx)(e.strong,{children:"Home Assistant"})," 选项并保存。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Grandstream 主页 device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=grandstream_home",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.p,{children:[`Grandstream 主页 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 `,(0,i.jsx)(e.strong,{children:"已发现"}),"。然后您就可以立即进行设置。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果没有被自动发现，别担心！您可以设置一个
手动集成条目：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=grandstream_home",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Grandstream 主页"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Host"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：您的 Grandstream 设备的 IP 地址或主机名。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Password"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：您的设备的管理员密码。用户名固定为 ",(0,i.jsx)(e.code,{children:"gdsha"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Port"})}),"（",(0,i.jsx)(e.code,{children:"integer"}),"，可选）：您的设备的 HTTPS 端口。此字段会预填设备发现时获取的端口，默认为 443。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Verify SSL certificate"})}),"（",(0,i.jsx)(e.code,{children:"boolean"}),"，可选）：验证您的设备的 SSL 证书。由于 Grandstream 设备使用自签名证书，此选项默认禁用。如果您的设备拥有有效证书，请启用它。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"此集成提供以下传感器实体："}),`
`,(0,i.jsxs)(e.h4,{id:"gdsgsc-设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gdsgsc-设备",children:"#"}),"GDS/GSC 设备"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备状态"}),` - 设备的整体状态，显示为：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"available"})," - 设备空闲且有可用账户"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"busy"})," - 设备当前正在通话中"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"ringing"})," - 设备正在响铃"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"preview"})," - 设备处于通话预览状态"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"no_available_account"})," - 设备上没有可用账户"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"offline"})," - 设备无法访问"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"初始版本仅支持传感器。"}),`
`,(0,i.jsx)(e.li,{children:"设备发现需要您的网络上启用 mDNS/Zeroconf。"}),`
`,(0,i.jsx)(e.li,{children:"某些较旧的设备固件版本可能功能有限。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"无法连接到设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到设备",children:"#"}),"无法连接到设备"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"设置期间出现连接错误"}),`
`,(0,i.jsx)(e.p,{children:"在设置集成时，配置失败并出现“无法连接”错误，或设备显示为不可用。"}),`
`,(0,i.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"确认设备已通电并连接到网络。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"检查 IP 地址是否正确。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"确认您的 Home Assistant 实例可以访问该设备："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ping"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"device-i"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器未更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器未更新",children:"#"}),"传感器未更新"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"传感器数值过时或未更新"}),`
`,(0,i.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"检查设备是否在线且可访问。"}),`
`,(0,i.jsx)(e.li,{children:"确认设备固件为最新版本。"}),`
`,(0,i.jsxs)(e.li,{children:[`检查 Home Assistant 日志中的错误：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.strong,{children:"Settings"})," > ",(0,i.jsx)(e.strong,{children:"System"})," > ",(0,i.jsx)(e.strong,{children:"Logs"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`尝试重新加载集成：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["找到 ",(0,i.jsx)(e.strong,{children:"Grandstream Home"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"选择三个点 [mdi:dots-vertical] 菜单。"}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Reload"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"身份验证错误",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证错误",children:"#"}),"身份验证错误"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"身份验证无效错误"}),`
`,(0,i.jsx)(e.p,{children:"在设置集成期间或正常运行期间，设备因身份验证错误而变得不可用。"}),`
`,(0,i.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["确认密码正确（默认用户名：",(0,i.jsx)(e.code,{children:"gdsha"}),"）。"]}),`
`,(0,i.jsx)(e.li,{children:"确认该账户未因多次登录失败而被锁定。"}),`
`,(0,i.jsx)(e.li,{children:"如有必要，重置设备密码。"}),`
`,(0,i.jsxs)(e.li,{children:["确认在设备网页界面的 ",(0,i.jsx)(e.strong,{children:"Access Control Settings"})," > ",(0,i.jsx)(e.strong,{children:"Basic Settings"})," 下已启用 ",(0,i.jsx)(e.strong,{children:"Home Assistant"})," 选项。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"home-assistant-控制已禁用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-控制已禁用",children:"#"}),"Home Assistant 控制已禁用"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"Home Assistant 控制已禁用错误"}),`
`,(0,i.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"登录设备网页界面。"}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.strong,{children:"Access Control Settings"})," > ",(0,i.jsx)(e.strong,{children:"Basic Settings"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["启用 ",(0,i.jsx)(e.strong,{children:"Home Assistant"})," 选项。"]}),`
`,(0,i.jsx)(e.li,{children:"保存设置并重试集成设置。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"安全注意事项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全注意事项",children:"#"}),"安全注意事项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"此集成将凭据本地存储在 Home Assistant 的配置存储中。请确保保护好您的备份，并限制对 Home Assistant 系统的访问。"}),`
`,(0,i.jsx)(e.li,{children:"与设备的通信默认使用 HTTPS（端口 443）。"}),`
`,(0,i.jsx)(e.li,{children:"尽可能保持 SSL 证书验证处于启用状态。如果您的设备使用自签名证书，您可以禁用验证，但这会降低安全性，仅在您了解相关风险的情况下才应使用。"}),`
`,(0,i.jsx)(e.li,{children:"完整功能需要管理员密码。"}),`
`,(0,i.jsx)(e.li,{children:"必须在设备上显式启用 Home Assistant 控制。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgrandstream_home.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"gdsgsc-系列---门禁控制系统",text:"GDS/GSC 系列 - 门禁控制系统",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"gdsgsc-设备",text:"GDS/GSC 设备",depth:4},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接到设备",text:"无法连接到设备",depth:3},{id:"传感器未更新",text:"传感器未更新",depth:3},{id:"身份验证错误",text:"身份验证错误",depth:3},{id:"home-assistant-控制已禁用",text:"Home Assistant 控制已禁用",depth:3},{id:"安全注意事项",text:"安全注意事项",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Grandstream 主页",headingTitle:"Grandstream 主页",frontmatter:{title:"Grandstream 主页",ha_categories:["security_safety.doorbells_intercoms"],ha_release:2026.11,ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@wtxu-gs"],ha_domain:"grandstream_home",ha_platforms:["sensor"],ha_integration_type:"device",ha_quality_scale:"bronze",ha_zeroconf:!0,ha_category:["Doorbells & intercoms"],description:"有关如何将 Grandstream 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Grandstream 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);