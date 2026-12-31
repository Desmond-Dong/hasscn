"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tmz"],{Jt(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"folder",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#folder",children:"#"}),"Folder"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"文件夹"}),"（Folder） 集成 会监控运行 Home Assistant 的系统上的文件夹。它会创建一个传感器，用于显示该文件夹中文件的总大小，因此例如可以在备份或录制文件夹变得过大时收到通知。"]}),`
`,(0,r.jsx)(s.p,{children:"您可以多次添加同一个文件夹，每次使用不同的筛选器。例如，您可以在跟踪文件夹中所有文件总大小的同时，仅跟踪视频文件的大小。"}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["您要监控的文件夹必须位于 Home Assistant 允许访问的文件夹列表中。配置文件夹内的 ",(0,r.jsx)(s.code,{children:"www"})," 文件夹和您的媒体文件夹默认允许访问。对于任何其他文件夹，请将其添加到 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_dirs",children:(0,r.jsx)(s.code,{children:"allowlist_external_dirs"})}),"，并在添加集成之前重启 Home Assistant。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Folder service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=folder",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=folder",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Folder"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"文件夹路径"})}),"：要监控的文件夹的完整路径，从根目录开始。例如，",(0,r.jsx)(s.code,{children:"/config"})," 或 ",(0,r.jsx)(s.code,{children:"/media/recordings"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"筛选器"})}),"：仅统计与此模式匹配的文件。例如，",(0,r.jsx)(s.code,{children:"*.txt"})," 仅统计文本文件。该筛选器使用 ",(0,r.jsx)(s.a,{href:"https://docs.python.org/3/library/glob.html",rel:"noopener noreferrer",target:"_blank",children:"Unix shell 风格通配符"}),"。默认值为 ",(0,r.jsx)(s.code,{children:"*"}),"，它会统计所有文件，但名称以点（",(0,r.jsx)(s.code,{children:"."}),"）开头的隐藏文件除外。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsxs)(s.p,{children:["添加集成后，您可以更改筛选器。要更改它，请转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(s.strong,{children:"文件夹"}),"，然后选择文件夹旁边的齿轮 [mdi:cog-outline]。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"筛选器"})}),"：仅统计与此模式匹配的文件。例如，",(0,r.jsx)(s.code,{children:"*.txt"})," 仅统计文本文件。默认值为 ",(0,r.jsx)(s.code,{children:"*"}),"，它会统计所有文件，但名称以点（",(0,r.jsx)(s.code,{children:"."}),"）开头的隐藏文件除外。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.p,{children:["您添加的每个文件夹都会显示为以该文件夹命名的服务。例如，",(0,r.jsx)(s.code,{children:"/media/recordings"})," 会显示为 ",(0,r.jsx)(s.strong,{children:"recordings"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"大小"}),"：该传感器以文件夹命名，并显示该文件夹中与筛选器匹配的文件的总大小，单位为兆字节（MB）。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"该传感器还具有以下属性："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"路径"}),"：受监控文件夹的路径。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"筛选器"}),"：所应用的筛选器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"文件数"}),"：与筛选器匹配的文件数量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"字节数"}),"：匹配文件的总大小，单位为字节。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"文件列表"}),"：匹配文件的路径列表。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"该集成每分钟检查一次文件夹。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["该集成不会自动查看子文件夹内部。仅当筛选器指向子文件夹中的文件时，才会包含这些文件，例如 ",(0,r.jsx)(s.code,{children:"recordings/*.mp4"}),"。与筛选器匹配的子文件夹会包含在 ",(0,r.jsx)(s.strong,{children:"文件数"})," 和 ",(0,r.jsx)(s.strong,{children:"文件列表"})," 中，但不计入大小。"]}),`
`,(0,r.jsxs)(s.li,{children:["文件数量非常多的文件夹会使 ",(0,r.jsx)(s.strong,{children:"文件列表"})," 属性变得很大，这可能会增加数据库的大小。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"症状configured-path-is-not-in-allowlist",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状configured-path-is-not-in-allowlist",children:"#"}),"症状：“Configured path is not in allowlist”"]}),`
`,(0,r.jsx)(s.p,{children:"添加集成时，表单会显示消息“Configured path is not in allowlist”。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 无权访问您输入的文件夹。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["将该文件夹添加到 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_dirs",children:(0,r.jsx)(s.code,{children:"allowlist_external_dirs"})}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"重启 Home Assistant。"}),`
`,(0,r.jsx)(s.li,{children:"再次添加该集成。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"症状configured-path-is-not-a-directory或configured-path-is-not-readable",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状configured-path-is-not-a-directory或configured-path-is-not-readable",children:"#"}),"症状：“Configured path is not a directory”或“Configured path is not readable”"]}),`
`,(0,r.jsx)(s.p,{children:"添加集成时，表单会显示其中一条消息。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"您输入的路径不存在、是文件而不是文件夹，或者 Home Assistant 没有读取它的权限。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["检查您输入的完整路径是否从根目录开始，例如 ",(0,r.jsx)(s.code,{children:"/media/recordings"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"检查该文件夹是否存在于运行 Home Assistant 的系统上。"}),`
`,(0,r.jsx)(s.li,{children:"检查 Home Assistant 是否有读取该文件夹的权限。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准集成移除流程。无需额外步骤。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffolder.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状configured-path-is-not-in-allowlist",text:"症状：“Configured path is not in allowlist”",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状configured-path-is-not-a-directory或configured-path-is-not-readable",text:"症状：“Configured path is not a directory”或“Configured path is not readable”",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Folder",headingTitle:"Folder",frontmatter:{title:"Folder",ha_release:.64,ha_domain:"folder",ha_integration_type:"service",ha_category:["Monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"legacy",ha_config_flow:!0,ha_platforms:["sensor"],description:"关于如何在 Home Assistant 中监控文件夹大小和内容的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中监控文件夹大小和内容的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);