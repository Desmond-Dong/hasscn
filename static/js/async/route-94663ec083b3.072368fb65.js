"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jhd"],{VZC(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.p,{children:["此集成为基于 ",(0,i.jsx)(s.a,{href:"https://www.frontiersmart.com/solution/solutions-for-digital-radio/",rel:"noopener noreferrer",target:"_blank",children:"Frontier Silicon 芯片组"}),"的网络收音机提供支持。基于这些芯片提供产品的制造商包括 Hama、Medion、Silvercrest、Auna、TechniSat、Revo 和 Pinell。这些设备通常使用 OKTIV 或 UNDOK 应用进行控制。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的型号",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的型号",children:"#"}),"支持的型号"]}),`
`,(0,i.jsx)(s.p,{children:"Frontier Silicon 被许多不同品牌的收音机制造商使用。"}),`
`,(0,i.jsx)(s.p,{children:"支持的设备包括但不限于："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Hama：",(0,i.jsx)(s.a,{href:"https://support.hama.com/00054840/hama-internetradio-ir50-wifi",rel:"noopener noreferrer",target:"_blank",children:"IR50"}),"、",(0,i.jsx)(s.a,{href:"https://www.hama.com/00054823/hama-ir110ms-internet-radio-multiroom-app-control-black",rel:"noopener noreferrer",target:"_blank",children:"IR110"}),"、",(0,i.jsx)(s.a,{href:"https://www.hama.com/00054824/hama-dir3110ms-digital-radio-fm-dab-dab+-internet-radio-app-multiroom-white",rel:"noopener noreferrer",target:"_blank",children:"DIR3110"}),"、[DIR355BT]"]}),`
`,(0,i.jsxs)(s.li,{children:["Medion：",(0,i.jsx)(s.a,{href:"https://www.medion.com/de/shop/internetradios",rel:"noopener noreferrer",target:"_blank",children:"Medion 收音机"})]}),`
`,(0,i.jsxs)(s.li,{children:["Silvercrest：",(0,i.jsx)(s.a,{href:"https://web.archive.org/web/20191011141311/https://www.silvercrest-multiroom.de/produkte/stereo-internet-radio/",rel:"noopener noreferrer",target:"_blank",children:"SIRD 14 C2（存档网站）"})]}),`
`,(0,i.jsxs)(s.li,{children:["Teufel：",(0,i.jsx)(s.a,{href:"https://teufel.de/radio-3sixty-2019-105437000",rel:"noopener noreferrer",target:"_blank",children:"Radio 3sixty (2019)"})]}),`
`,(0,i.jsxs)(s.li,{children:["Roberts：",(0,i.jsx)(s.a,{href:"https://www.robertsradio.com/en-gb/stream-94i",rel:"noopener noreferrer",target:"_blank",children:"Roberts Stream 94i"})]}),`
`,(0,i.jsxs)(s.li,{children:["TechniSat：",(0,i.jsx)(s.a,{href:"https://www.technisat.com/en_XX/DIGITRADIO-10-IR/352-10774-22920/",rel:"noopener noreferrer",target:"_blank",children:"DIGITRADIO 10 IR"})," 及其他一些型号"]}),`
`,(0,i.jsx)(s.li,{children:"来自以下品牌的部分型号：Auna、Revo、Pinell、Como Audio"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["此集成基于 ",(0,i.jsx)(s.a,{href:"https://www.robertsradio.com/en-gb/stream-94i",rel:"noopener noreferrer",target:"_blank",children:"Roberts Stream 94i"})," 开发和测试。"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的设备受 OKTIV 或 UNDOK 应用支持，那么它也受此集成支持。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成支持自动发现您的网络收音机。如果您需要手动设置设备，请提供设备的 IP 地址。某些型号使用单独的端口（2244）进行 API 访问，可以通过访问 ",(0,i.jsx)(s.code,{children:"http://[host]:[port]/device"})," 来验证。"]}),`
`,(0,i.jsxs)(s.p,{children:[`基于 Frontier Silicon 的设备的默认 PIN 码为 1234。您可以（视制造商而定）在以下位置设置设备的 PIN 码：
`,(0,i.jsx)(s.em,{children:"MENU 按钮 > Main Menu > System setting > Network > NetRemote PIN setup"})]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Frontier Silicon device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=frontier_silicon",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=frontier_silicon",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Frontier Silicon"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的设备（友好名称）名为 ",(0,i.jsx)(s.em,{children:"badezimmer"}),"，则示例自动化可以如下所示："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml automation"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bathroom Motion Detected"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.motion_sensor_166d0001171111"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.turn_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "media_player.badezimmer"'})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"截图",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#截图",children:"#"}),"截图："]}),`
`,(0,i.jsx)(s.p,{children:"DAB+（Badezimmer）和 Spotify（Küche）概览："}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/screenshots/frontier_silicon_overview.png"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"信息对话框概览："}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/screenshots/frontier_silicon_info_dialog.png"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"要移除此集成，请按照标准的集成移除步骤操作。无需额外的步骤。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"注意事项和限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项和限制",children:"#"}),"注意事项和限制"]}),`
`,(0,i.jsxs)(t.P,{type:"warning",title:"Warning",children:[(0,i.jsx)(s.p,{children:`
某些较旧的设备可能需要建立会话才能处理请求。底层库会自动检测这一点。始终只有一个用户（会话）控制设备，这意味着一旦 Home Assistant 连接到设备，所有其他会话都将失效。`}),(0,i.jsx)(s.p,{children:"这使得在这些较旧的设备上几乎无法使用 [UNDOK]，因为 Home Assistant 集成每 30 秒轮询一次设备状态，或通过创建新会话来发出命令。在这种情况下，如果您想使用 UNDOK，则必须禁用此集成。"})]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffrontier_silicon.md"]={toc:[{id:"支持的型号",text:"支持的型号",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"截图",text:"截图：",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"注意事项和限制",text:"注意事项和限制",depth:2}],title:"Frontier Silicon",headingTitle:"",frontmatter:{title:"Frontier Silicon",ha_release:.4,ha_domain:"frontier_silicon",ha_integration_type:"device",ha_category:["Speakers & audio"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@wlcrs"],ha_platforms:["diagnostics","media_player","switch"],description:"如何将 Frontier Silicon 网络收音机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Frontier Silicon 网络收音机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);