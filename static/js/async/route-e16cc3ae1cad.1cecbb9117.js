"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["v48"],{b2J(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"egauge",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#egauge",children:"#"}),"eGauge"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"eGauge"})," 集成 集成用于与 ",(0,i.jsx)(s.a,{href:"https://www.egauge.net",rel:"noopener noreferrer",target:"_blank",children:"eGauge 能源监测器"})," 集成。eGauge 为住宅和商业应用提供能源监测器，通常与太阳能装置配合使用。eGauge 集成可以将 eGauge 设备的传感器读数接入 Home Assistant，包括可与能源仪表盘配合使用的电表。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成支持所有运行 4.2 或更新固件版本的 eGauge 能源监测器。有关如何检查和升级 eGauge 设备固件的说明，请参阅 ",(0,i.jsx)(s.a,{href:"https://kb.egauge.net/configuration/how-to-check-and-upgrade-firmware",rel:"noopener noreferrer",target:"_blank",children:"eGauge 知识库"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.h3,{id:"为-home-assistant-创建只读用户账户",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-home-assistant-创建只读用户账户",children:"#"}),"为 Home Assistant 创建只读用户账户"]}),`
`,(0,i.jsx)(s.p,{children:"此设置是可选的，但作为安全最佳实践推荐执行。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"进入 eGauge 的网页仪表盘。"}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置），然后选择 ",(0,i.jsx)(s.strong,{children:"Access Control"}),"（访问控制）。"]}),`
`,(0,i.jsxs)(s.li,{children:["添加一个新用户，权限设置为 ",(0,i.jsx)(s.strong,{children:"Allowed to view all data and settings"}),"（允许查看所有数据和设置）。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Save"}),"（保存）。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Change Password"}),"（更改密码）为新账户创建密码。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"配置-egauge-寄存器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-egauge-寄存器",children:"#"}),"配置 eGauge 寄存器"]}),`
`,(0,i.jsx)(s.p,{children:"此设置是可选的，但若要与能源仪表盘集成则必须执行。"}),`
`,(0,i.jsx)(s.p,{children:"虽然 eGauge 电表通常配置为测量净用电量，但 Home Assistant 需要单独的传感器来分别测量消耗和产生的电能。本节介绍如何针对常见安装方式配置 eGauge 以产生这些测量数据。"}),`
`,(0,i.jsxs)(s.p,{children:["请查阅 ",(0,i.jsx)(s.a,{href:"https://www.egauge.net/media/support/docs/config-guide.pdf",rel:"noopener noreferrer",target:"_blank",children:"eGauge 配置指南"})," 或咨询您的安装人员，以确定您使用的是哪种安装类型。首先，按照指南中的基本配置说明操作。然后，您需要创建 ",(0,i.jsx)(s.code,{children:"grid_in"})," 和 ",(0,i.jsx)(s.code,{children:"grid_out"})," 寄存器供 Home Assistant 使用。请注意，您可以随意命名这些寄存器；您将在能源仪表盘的配置界面中选择它们。"]}),`
`,(0,i.jsxs)(s.h4,{id:"分相反向馈电split-phase-back-fed",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#分相反向馈电split-phase-back-fed",children:"#"}),"分相反向馈电（Split-phase back-fed）"]}),`
`,(0,i.jsx)(s.p,{children:"在这种安装方式中，太阳能逆变器接入您的配电盘。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:'grid_in  = [= ] [Power (W)] max(0, $"grid")'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:'grid_out = [= ] [Power (W)] max(0, -$"grid")'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"直接馈电direct-feed",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#直接馈电direct-feed",children:"#"}),"直接馈电（Direct-feed）"]}),`
`,(0,i.jsx)(s.p,{children:"在这种安装方式中，太阳能逆变器直接馈入电网。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:'grid_in = [= ] [Power (W)] max(0, $"grid"-$"solar")'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:'grid_out = [= ] [Power (W)] max(0, $"solar"-$"grid")'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"其他安装方式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他安装方式",children:"#"}),"其他安装方式"]}),`
`,(0,i.jsxs)(s.p,{children:["有关其他安装类型的前提条件，请查阅 ",(0,i.jsx)(s.a,{href:"https://www.egauge.net/media/support/docs/config-guide.pdf",rel:"noopener noreferrer",target:"_blank",children:"eGauge 配置指南"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 eGauge device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=egauge",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=egauge",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"eGauge"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：eGauge 设备的主机名或 IP 地址。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：Home Assistant 用于访问 eGauge 设备的用户名。该用户必须具有查看数据和设置的权限。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：所配置用户的密码。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Uses an SSL certificate"})}),"：使用 SSL 与 eGauge 设备建立安全连接。如果不确定，请保持开启。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Verify SSL certificate"})}),"：验证 eGauge 设备的 SSL 证书是否由受信任的证书颁发机构签名。默认情况下，eGauge 设备使用自签名证书，因此除非您已向 eGauge 上传了自定义证书，否则请保持关闭。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"eGauge"})," 集成提供以下实体："]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"功率和电能"}),"：eGauge 上的每个功率寄存器都会显示为两个 Home Assistant 传感器：一个报告当前功率，另一个报告累计总用电量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电压"}),`：eGauge 上的每个电压寄存器都会显示为一个 Home Assistant 传感器，以伏特（V）为单位报告电压。
`,(0,i.jsx)(s.strong,{children:"电流"}),"：eGauge 上的每个电流寄存器都会显示为一个 Home Assistant 传感器，以安培（A）为单位报告电流。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"eGauge"})," 集成每 30 秒轮询一次设备。"]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["此集成目前仅支持部分寄存器类型。支持的类型列表请参阅",(0,i.jsx)(s.a,{href:"#sensors",children:"传感器"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"此集成目前为只读，无法修改 eGauge 设备上的设置。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法设置设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置设备",children:"#"}),"无法设置设备"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状failed-to-connect连接失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状failed-to-connect连接失败",children:"#"}),'症状："Failed to connect"（连接失败）']}),`
`,(0,i.jsx)(s.p,{children:'尝试设置集成时，表单显示 "Failed to connect" 消息。'}),`
`,(0,i.jsxs)(s.h5,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"这意味着 Home Assistant 无法在所配置的主机上找到 eGauge 设备。请仔细检查主机名或 IP 地址，并确保可以从您的 Home Assistant 服务器访问它。您还可以检查“Verify SSL certificate”（验证 SSL 证书）是否已关闭，或者 eGauge 是否已配置为由 Home Assistant 服务器信任的证书颁发机构签名的自定义证书。"}),`
`,(0,i.jsxs)(s.h4,{id:"症状invalid-authentication身份验证无效",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状invalid-authentication身份验证无效",children:"#"}),'症状："Invalid authentication"（身份验证无效）']}),`
`,(0,i.jsx)(s.p,{children:'尝试设置集成时，表单显示 "Invalid authentication" 消息。'}),`
`,(0,i.jsxs)(s.h5,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"这意味着 Home Assistant 使用提供的用户名和密码进行身份验证失败。请仔细检查所提供的凭据是否正确，以及所配置的用户是否具有查看数据和设置的权限。"}),`
`,(0,i.jsxs)(s.h3,{id:"传感器数值异常",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器数值异常",children:"#"}),"传感器数值异常"]}),`
`,(0,i.jsx)(s.p,{children:"请检查您的 eGauge 寄存器是否已针对您的安装方式正确配置。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fegauge.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"为-home-assistant-创建只读用户账户",text:"为 Home Assistant 创建只读用户账户",depth:3},{id:"配置-egauge-寄存器",text:"配置 eGauge 寄存器",depth:3},{id:"分相反向馈电split-phase-back-fed",text:"分相反向馈电（Split-phase back-fed）",depth:4},{id:"直接馈电direct-feed",text:"直接馈电（Direct-feed）",depth:4},{id:"其他安装方式",text:"其他安装方式",depth:4},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置设备",text:"无法设置设备",depth:3},{id:"症状failed-to-connect连接失败",text:'症状："Failed to connect"（连接失败）',depth:4},{id:"症状invalid-authentication身份验证无效",text:'症状："Invalid authentication"（身份验证无效）',depth:4},{id:"传感器数值异常",text:"传感器数值异常",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"eGauge",headingTitle:"eGauge",frontmatter:{title:"eGauge",ha_release:2026.1,ha_domain:"egauge",related:[{url:"https://www.egauge.net/"},{title:"eGauge 主页"}],ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@neggert"],ha_platforms:["sensor"],description:"eGauge 能源监测器 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"eGauge 能源监测器 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);