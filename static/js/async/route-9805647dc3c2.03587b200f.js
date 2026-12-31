"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xuv"],{nlK(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"apple-icloud",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apple-icloud",children:"#"}),"Apple iCloud"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Apple iCloud"})," 集成 集成允许您通过 ",(0,i.jsx)(s.a,{href:"https://www.icloud.com/",rel:"noopener noreferrer",target:"_blank",children:"iCloud"})," 服务检测是否在家。iCloud 允许用户在 iOS 设备上追踪自己的位置。"]}),`
`,(0,i.jsx)(s.p,{children:"目前 Home Assistant 支持以下平台："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#button",children:"按钮"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#calendar",children:"日历"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#device-tracker",children:"设备追踪器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#to-do-list",children:"待办事项列表"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["它要求您的设备已在 ",(0,i.jsx)(s.a,{href:"https://www.apple.com/icloud/find-my/",rel:"noopener noreferrer",target:"_blank",children:"Find My"})," 服务中注册。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Apple iCloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=icloud",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=icloud",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Apple iCloud"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(d.P,{type:"warning",title:"Warning",children:[(0,i.jsxs)(s.p,{children:[`
如果集成配置不当，您可能会收到 Apple 反复发来的电子邮件和通知，提示有人登录了您的账户。如果发生这种情况，请在您的 iOS 设备上选择 `,(0,i.jsx)(s.code,{children:"Don't Allow"}),"，并在收到提示时重新配置集成凭据。"]}),(0,i.jsx)(s.p,{children:"对于通知，请按“允许”，然后按“好”。"})]}),`
`,(0,i.jsx)(s.p,{children:"为防止电池过度消耗，系统会为每台设备使用动态间隔，而不是为同一账户关联的所有设备使用固定间隔。动态间隔基于设备当前所在的地理位置区域（zone）、与家的距离以及设备的电池电量。"}),`
`,(0,i.jsx)(s.p,{children:"如果您从 Apple 账户中移除某台设备，或者 Apple 不再列出该设备，Home Assistant 会在账户下次更新时自动移除该设备及其所有实体。如果该设备之后再次被列出，它会以之前的区域、名称、标签和实体设置恢复。"}),`
`,(0,i.jsxs)(s.h2,{id:"双重认证",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#双重认证",children:"#"}),"双重认证"]}),`
`,(0,i.jsx)(s.p,{children:"设置集成时请使用您的常规 Apple 账户密码。如果 Apple 要求双重认证（two-factor authentication），Home Assistant 会要求您输入在您某台受信任的 Apple 设备上显示的、或发送到您受信任电话号码的六位验证码。"}),`
`,(0,i.jsxs)(s.p,{children:["如果您没有收到验证码，请在验证步骤中选择",(0,i.jsx)(s.strong,{children:"请求新的验证码"}),"，让 Apple 再发送一个验证码。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排查",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,i.jsxs)(s.p,{children:["删除集成的配置（最有可能位于 ",(0,i.jsx)(s.code,{children:"/config/.storage/icloud"}),"），然后重试。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,i.jsx)(s.p,{children:"该集成提供以下配置选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Include completed reminders"})}),"：同时获取已完成的提醒和未完成的提醒。默认为 ",(0,i.jsx)(s.code,{children:"false"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"平台",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台",children:"#"}),"平台"]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"iCloud 集成为您 Apple 账户上的每台设备添加以下二进制传感器。某些二进制传感器只有在设备支持时才会添加。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"在线"}),"：设备当前是否可以联系到。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"丢失模式"}),"：丢失模式是否已开启。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"低电量模式"}),"：低电量模式是否已开启。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"激活锁"}),"：激活锁是否已开启。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"定位服务"}),"：定位服务是否已开启。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"位置当前"}),"：当 Apple 将最后已知位置标记为过时时显示",(0,i.jsx)(s.strong,{children:"问题"}),"，否则显示",(0,i.jsx)(s.strong,{children:"正常"}),"。仅为报告位置的设备添加。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"位置精确"}),"：当 Apple 将最后已知位置标记为不精确时显示",(0,i.jsx)(s.strong,{children:"问题"}),"，否则显示",(0,i.jsx)(s.strong,{children:"正常"}),"。仅为报告位置的设备添加。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"正在抹除"}),"：设备当前是否正在执行抹除操作。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"远程锁定"}),"：Apple 是否已接受尚未应用到设备上的远程锁定请求。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"正在定位"}),"：设备当前是否正在被定位。该集成在每次更新时都会向 Apple 请求位置，因此该实体大部分时间处于开启状态，并且",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsx)(s.p,{children:"iCloud 集成为每台可以播放声音的设备添加一个按钮。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"播放声音"}),"：在设备上播放“查找设备”的声音，有助于找到放错位置的设备。即使设备被设置为",(0,i.jsx)(s.strong,{children:"静音"}),"或",(0,i.jsx)(s.strong,{children:"勿扰模式"}),"，设备也会响铃。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"日历",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,i.jsx)(s.p,{children:"iCloud 集成为您的每个 iCloud 日历添加一个日历实体，显示正在进行的事件或下一个即将开始的事件。日历为只读，因此无法从 Home Assistant 创建或编辑事件。"}),`
`,(0,i.jsxs)(s.h3,{id:"设备追踪器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器",children:"#"}),"设备追踪器"]}),`
`,(0,i.jsx)(s.p,{children:"iCloud 集成将追踪您 iCloud 账户上的可用设备。"}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"iCloud 集成为您 Apple 账户上的每台设备添加以下传感器。某些传感器只有在设备支持时才会添加。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电池"}),"：设备的电池电量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电池状态"}),"：电池是正在充电、已充满还是未充电。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"状态"}),"：Apple 报告的设备状态，例如在线、离线或待定。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"所有者"}),"：设备所属的家庭成员，如果您未通过家庭共享设置集成，则为 Apple 账户的所有者。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最后定位时间"}),"：设备最后一次被定位的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"位置类型"}),"：位置的确定方式，例如 GPS、Wi-Fi 或蜂窝网络。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"位置精度"}),"：位置的精确程度，单位为米。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"海拔"}),"：位置的海拔高度，单位为米。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"楼层"}),"：位置的楼层，仅当 Apple 报告时才有。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最后锁定时间"}),"：设备最后一次被锁定的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最后丢失时间"}),"：设备最后一次被置于丢失模式的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最后抹除时间"}),"：设备最后一次被抹除的时间。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["位置传感器仅为报告位置的设备添加，而锁定、丢失模式和抹除传感器仅为支持相应功能的设备添加。",(0,i.jsx)(s.strong,{children:"楼层"}),"、",(0,i.jsx)(s.strong,{children:"最后锁定时间"}),"、",(0,i.jsx)(s.strong,{children:"最后丢失时间"}),"和",(0,i.jsx)(s.strong,{children:"最后抹除时间"}),"实体默认禁用。"]}),`
`,(0,i.jsxs)(s.h3,{id:"待办事项列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#待办事项列表",children:"#"}),"待办事项列表"]}),`
`,(0,i.jsxs)(s.p,{children:["iCloud 集成为您的每个 Apple 提醒事项列表添加一个待办事项列表实体。您可以添加、编辑、完成和删除提醒，包括其截止日期和备注。更改会同步回您的 Apple 设备。默认情况下，仅获取未完成的提醒。要同时获取已完成的提醒，请在",(0,i.jsx)(s.a,{href:"#configuration-options",children:"配置选项"}),"中启用",(0,i.jsx)(s.strong,{children:"Include completed reminders"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"提醒分组包含的是其他列表而非提醒，因此它们不会显示为待办事项列表。Home Assistant 的待办事项列表是扁平的，因此子任务会显示为普通项目，而不是嵌套在父任务之下。它们会直接列在所属提醒的下方，就像您在 Apple 设备上的“提醒事项”中看到的那样。"}),`
`,(0,i.jsx)(d.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
如果您开启了`,(0,i.jsx)(s.a,{href:"https://support.apple.com/en-us/102651",rel:"noopener noreferrer",target:"_blank",children:"高级数据保护"}),"，您的提醒事项将进行端到端加密，Home Assistant 暂时无法读取它们。这些提醒事项不会包含在待办事项列表中，因此列表在 Home Assistant 中可能看起来比在您的 Apple 设备上要短。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"媒体源",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体源",children:"#"}),"媒体源"]}),`
`,(0,i.jsx)(s.p,{children:"iCloud 相册和共享相簿流会显示在媒体浏览器中的“媒体” > “iCloud”下。这里会显示已配置的 iCloud 账户列表，选择账户后可以选择“相册”或“共享相簿流”。选择后会显示可用的照片相册列表，再选择相册即可显示该相册的当前内容。"}),`
`,(0,i.jsxs)(s.h2,{id:"诊断",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断",children:"#"}),"诊断"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成提供",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#download-diagnostics",children:"诊断"}),"功能以帮助排查问题。有两种下载："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"集成下载包含账户信息以及 Apple 为每台设备报告的数据。"}),`
`,(0,i.jsx)(s.li,{children:"每个设备页面都有自己的下载，包含 Apple 为该设备报告的数据。对于 Apple 不再报告的设备，下载内容会回退为账户信息。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"您的用户名和密码、设备和个人标识符、位置坐标、家庭成员姓名，以及丢失模式的联系电话和消息都会被脱敏。设备名称会保留，以便您区分不同的下载内容。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ficloud.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"双重认证",text:"双重认证",depth:2},{id:"故障排查",text:"故障排查",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"平台",text:"平台",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"日历",text:"日历",depth:3},{id:"设备追踪器",text:"设备追踪器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"待办事项列表",text:"待办事项列表",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"媒体源",text:"媒体源",depth:2},{id:"诊断",text:"诊断",depth:2}],title:"Apple iCloud",headingTitle:"Apple iCloud",frontmatter:{title:"Apple iCloud",ha_release:.1,ha_domain:"icloud",ha_integration_type:"hub",ha_category:["Phones & companion apps","Calendars & to-dos","Documents & photos"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@Quentame","@nzapponi","@timlaing"],ha_platforms:["binary_sensor","button","calendar","device_tracker","diagnostics","sensor","todo"],description:"有关如何在 Home Assistant 中使用 iCloud 追踪设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中使用 iCloud 追踪设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);