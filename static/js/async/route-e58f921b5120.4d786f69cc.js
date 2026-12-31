"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[89],{hB(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"igloohome",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#igloohome",children:"#"}),"igloohome"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"igloohome"})," 集成 通过 ",(0,r.jsx)(s.a,{href:"https://igloocompany.stoplight.io/docs/igloohome-api/1w1cuv56ge5xq-overview",rel:"noopener noreferrer",target:"_blank",children:"igloodeveloper API"})," 让 Home Assistant 能够访问已配对的",(0,r.jsx)(s.a,{href:"https://www.igloohome.co/#products",rel:"noopener noreferrer",target:"_blank",children:"智能门禁设备"}),"。此集成的功能包括："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["对于 ",(0,r.jsx)(s.a,{href:"https://www.igloohome.co/products/bridge",rel:"noopener noreferrer",target:"_blank",children:"Bridge"})," 拥有者："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"上锁/解锁/打开已连接到 Bridge 的锁。"}),`
`,(0,r.jsx)(s.li,{children:"定期更新所有已连接设备的电池电量。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"对于没有 Bridge 的用户："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`定期更新设备最近已知的电池电量。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"电池电量通过使用 igloohome 移动应用中的同步功能与设备进行更新。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"您拥有 igloohome 设备，并已将其配对到某个账户。"}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.a,{href:"https://access.igloocompany.co/register",rel:"noopener noreferrer",target:"_blank",children:"iglooaccess"})," 上使用同一账户拥有有效订阅。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"设置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,r.jsxs)(s.p,{children:["在您注册并激活 ",(0,r.jsx)(s.a,{href:"https://access.igloocompany.co/register",rel:"noopener noreferrer",target:"_blank",children:"iglooaccess"})," 账户后："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"https://access.igloocompany.co/login",rel:"noopener noreferrer",target:"_blank",children:"登录"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["跳转到 ",(0,r.jsx)(s.a,{href:"https://access.igloocompany.co/api-access",rel:"noopener noreferrer",target:"_blank",children:"API 访问"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["创建一个名为 ",(0,r.jsx)(s.code,{children:"Home Assistant"})," 的凭据。"]}),`
`,(0,r.jsxs)(s.li,{children:["复制 ",(0,r.jsx)(s.code,{children:"Client ID"})," 和 ",(0,r.jsx)(s.code,{children:"Client Secret"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"请妥善保管这些凭据，切勿与他人分享。"}),`
`,(0,r.jsx)(s.li,{children:"将此集成添加到您的 Home Assistant 实例。"}),`
`,(0,r.jsxs)(s.li,{children:["当集成提示时，将 ",(0,r.jsx)(s.code,{children:"Client ID"})," 和 ",(0,r.jsx)(s.code,{children:"Client Secret"})," 复制到相应的文本字段中。"]}),`
`,(0,r.jsx)(s.li,{children:"该集成将检索您账户下的设备，并在 Home Assistant 中为其创建条目。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 igloohome hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=igloohome",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=igloohome",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"igloohome"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Client ID"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：由您的 iglooaccess 账户提供的 Client ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Client secret"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：由您的 iglooaccess 账户提供的 Client Secret。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"该集成每小时 轮询 igloohome 云端以获取电池电量。锁实体会显示假定的锁定状态。"}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(s.p,{children:"一些通用的故障排除步骤："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"确保您的订阅仍然有效。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"电池电量未更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池电量未更新",children:"#"}),"电池电量未更新"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果您使用 Bridge，请确保它已连接到正确的设备。"}),`
`,(0,r.jsx)(s.li,{children:"如果您没有 Bridge。请使用 igloohome 移动应用同步设备，然后重新加载与该设备关联的配置条目。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"身份验证问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证问题",children:"#"}),"身份验证问题"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["验证您的 ",(0,r.jsx)(s.a,{href:"https://access.igloocompany.co/api-access",rel:"noopener noreferrer",target:"_blank",children:"API 凭据"})," 是否填写正确。"]}),`
`,(0,r.jsx)(s.li,{children:"确保您的 API 凭据未过期或未被撤销。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"无法上锁解锁打开锁",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法上锁解锁打开锁",children:"#"}),"无法上锁/解锁/打开锁"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`验证 Bridge 是否：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"已通电"}),`
`,(0,r.jsx)(s.li,{children:"具有有效的互联网连接"}),`
`,(0,r.jsx)(s.li,{children:"并且处于锁的蓝牙范围内"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"如果您更改了 Bridge 与锁之间的连接，请重新加载配置条目。"}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Figloohome.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"电池电量未更新",text:"电池电量未更新",depth:3},{id:"身份验证问题",text:"身份验证问题",depth:3},{id:"无法上锁解锁打开锁",text:"无法上锁/解锁/打开锁",depth:3}],title:"igloohome",headingTitle:"igloohome",frontmatter:{title:"igloohome",ha_release:2025.2,ha_domain:"igloohome",ha_integration_type:"hub",ha_category:["Locks & access"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@keithle888"],ha_platforms:["lock","sensor"],description:"集成 igloohome 智能门禁设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"集成 igloohome 智能门禁设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);