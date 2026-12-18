"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["09q"],{CI(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"onedrive",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#onedrive",children:"#"}),"OneDrive"]}),`
`,(0,r.jsxs)(s.p,{children:["本集成允许您使用 ",(0,r.jsx)(s.a,{href:"https://www.microsoft.com/en-us/microsoft-365/onedrive/online-cloud-storage",rel:"noopener noreferrer",target:"_blank",children:"OneDrive"})," 进行 ",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"Home Assistant 备份"}),"，以及将通用文件上传到您的 OneDrive。"]}),`
`,(0,r.jsxs)(s.p,{children:["备份加密默认启用，可以按照",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/backups/index.html#to-define-the-backup-location-for-automatic-backups",children:"备份文档"}),"中的说明将其禁用。"]}),`
`,(0,r.jsxs)(s.p,{children:["默认情况下，备份将创建在 OneDrive 的 ",(0,r.jsx)(s.code,{children:"App Folder"})," 中一个名为 ",(0,r.jsx)(s.code,{children:"Home Assistant\\backups_<id>"}),` 的文件夹内。
`,(0,r.jsx)(s.code,{children:"id"})," 是 Home Assistant 实例唯一标识的一部分，以便多个实例的备份可以存放到同一个 OneDrive 账户中。"]}),`
`,(0,r.jsxs)(s.p,{children:["该集成只能访问 ",(0,r.jsx)(s.code,{children:"App Folder"})," 中一个应用专属的 ",(0,r.jsx)(s.code,{children:"Home Assistant"})," 文件夹，无法访问您 OneDrive 的任何其他部分。"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsxs)(s.p,{children:[`
由于 Microsoft API 中的一个已知问题，该应用专属文件夹通常被命名为 `,(0,r.jsx)(s.code,{children:"Graph"})," 而不是 ",(0,r.jsx)(s.code,{children:"Home Assistant"}),"。更多信息请见",(0,r.jsx)(s.a,{href:"#backup-folder-is-called-graph",children:"下文"}),"。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 OneDrive service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=onedrive",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=onedrive",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"OneDrive"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Client ID"})}),"：要与集成一起使用的应用注册的应用程序 ID。默认使用 Home Assistant 提供的。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Client secret"})}),"：应用注册的应用程序密钥。默认使用 Home Assistant 提供的。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Folder name"})}),"：实例专属",(0,r.jsx)(s.a,{href:"#backup-folder",children:"备份文件夹"}),"的名称。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(s.p,{children:"要为 OneDrive 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"如果配置了多个 OneDrive 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,r.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Delete files permanently"})}),"：默认情况下，文件被删除时会放入回收站，并在其中再保留 30 天。如果启用此选项，文件在被备份系统清理时将立即被删除。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"备份文件夹",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份文件夹",children:"#"}),"备份文件夹"]}),`
`,(0,r.jsxs)(s.p,{children:["备份文件夹为 ",(0,r.jsx)(s.code,{children:"root:\\Apps\\[Home Assistant | Graph]\\backups_{id}"}),"。此项不可配置，否则该集成将需要写入您整个云盘的权限。不过，您可以重命名 OneDrive 中名为 ",(0,r.jsx)(s.code,{children:"Home Assistant"})," 或 ",(0,r.jsx)(s.code,{children:"Graph"})," 的应用文件夹。"]}),`
`,(0,r.jsxs)(s.p,{children:["层级结构中的最后一个文件夹（",(0,r.jsx)(s.code,{children:"backups_{id}"}),"）始终是每个 Home Assistant 实例专属的唯一文件夹，以确保不同实例的备份不会混在一起。此文件夹的名称可以在集成设置时指定，之后可以通过重新配置集成或在 OneDrive 中重命名该文件夹来更改。"]}),`
`,(0,r.jsxs)(s.h3,{id:"备份文件夹被命名为-graph",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份文件夹被命名为-graph",children:"#"}),"备份文件夹被命名为 ",(0,r.jsx)(s.code,{children:"Graph"})]}),`
`,(0,r.jsxs)(s.p,{children:["本集成使用 Microsoft 的 Graph API 与您的 OneDrive 通信。由于该 API 中的一个",(0,r.jsx)(s.a,{href:"https://github.com/OneDrive/onedrive-api-docs/issues/1866",rel:"noopener noreferrer",target:"_blank",children:"问题"}),"，应用文件夹通常不会以应用程序的名称（",(0,r.jsx)(s.code,{children:"Home Assistant"}),"）命名，而是被命名为 ",(0,r.jsx)(s.code,{children:"Graph"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["不同的应用程序不会在 ",(0,r.jsx)(s.code,{children:"Graph"})," 文件夹中混在一起，如果您已经因为其他应用程序而拥有一个 ",(0,r.jsx)(s.code,{children:"Graph"})," 文件夹，接下来的文件夹将依次被命名为 ",(0,r.jsx)(s.code,{children:"Graph 1"}),"、",(0,r.jsx)(s.code,{children:"Graph 2"})," 等等。"]}),`
`,(0,r.jsx)(s.p,{children:"您应该可以手动将该文件夹重命名为其他名称，而不会导致集成失效。"}),`
`,(0,r.jsxs)(s.h2,{id:"集成所请求的权限",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成所请求的权限",children:"#"}),"集成所请求的权限"]}),`
`,(0,r.jsx)(s.p,{children:"为了正常工作，该集成将在您的 OneDrive 上请求以下权限："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Files.ReadWrite.AppFolder"}),"：授予应用程序在其位于您 OneDrive 内的专属应用文件夹中读取和写入的权限"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"offline_access"}),"：授予应用程序刷新其身份验证令牌的权限，无需您手动干预"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"openid"}),"：授予应用程序读取基本信息的权限，例如您是否拥有 OneDrive"]}),`
`]}),`
`,(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/onedrive/onedrive-permissions.png",alt:"应用程序将请求的权限列表。"}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供以下传感器，每 5 分钟更新一次："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"总可用存储空间"}),"：您的云盘的总大小（",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"已用存储空间"}),"：您已使用的存储量"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"剩余存储空间"}),"：云盘中剩余的存储量"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"云盘状态"}),"：根据剩余存储空间计算出的云盘状态。可能的值：",(0,r.jsx)(s.code,{children:"Normal"}),"、",(0,r.jsx)(s.code,{children:"Nearing limit"}),"、",(0,r.jsx)(s.code,{children:"Critical"}),"、",(0,r.jsx)(s.code,{children:"Exceeded"})]}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
处于 `,(0,r.jsx)(s.strong,{children:"云盘状态"})," ",(0,r.jsx)(s.code,{children:"Exceeded"})," 的云盘将被自动冻结（即您无法再上传任何备份和文件），直到您清理出足够的存储空间。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"自动化",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,r.jsx)(s.p,{children:"通过以下自动化示例快速上手。"}),`
`,(0,r.jsxs)(s.h3,{id:"当云盘接近存储上限时发送警报",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当云盘接近存储上限时发送警报",children:"#"}),"当云盘接近存储上限时发送警报"]}),`
`,(0,r.jsx)(s.p,{children:"当云盘使用量接近存储上限并需要清理时，发送警报。"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Alert when OneDrive is close to storage limit"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Send notification to phone when drive needs cleanup."})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.my_drive_drive_state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "normal"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "nearing"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.my_drive_drive_state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "nearing"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "critical"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" OneDrive is almost full!"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        OneDrive has used up {{ states('sensor.my_drive_used_storage') }} of {{"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        states('sensor.my_drive_total_available') }}GB.  Only {{ states('sensor.my_drive_remaining_storage') }}GB remaining."})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"获取应用程序凭据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取应用程序凭据",children:"#"}),"获取应用程序凭据"]}),`
`,(0,r.jsxs)(s.p,{children:["本集成通过 Home Assistant 账户链接提供了一组预定义的",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用程序凭据"}),"。这意味着您无需提供凭据，而是会被重定向到 Microsoft 的登录页面。"]}),`
`,(0,r.jsxs)(s.p,{children:["即使您使用默认凭据，除了您自己，任何人都无法访问您的数据，因为该应用自身没有任何操作权限。它仅在有用户登录的情况下工作（它只有 ",(0,r.jsx)(s.code,{children:"delegated"})," 权限，而非 ",(0,r.jsx)(s.code,{children:"application permissions"}),"）。"]}),`
`,(0,r.jsxs)(s.p,{children:["不过，如果您想使用自己的凭据，请按照",(0,r.jsx)(s.a,{href:"https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app?tabs=certificate",rel:"noopener noreferrer",target:"_blank",children:"此指南"}),"创建您自己的客户端 ID 和密钥。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
您需要一个拥有有效 Azure 订阅的 Azure 租户才能创建自己的客户端凭据。`})}),`
`,(0,r.jsx)(s.p,{children:"请确保在应用注册中配置以下设置："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"受支持的账户类型"}),"：仅限个人 Microsoft 账户"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"重定向 URI"}),"：类型：",(0,r.jsx)(s.code,{children:"Web"}),"，URL：",(0,r.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})]}),`
`]}),`
`,(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/onedrive/onedrive-app-registration.png",alt:"配置自定义应用。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
如果您先使用默认凭据设置集成，之后切换到自定义凭据，您的备份文件夹在 OneDrive 中的位置将会改变，您需要手动将现有备份从旧文件夹复制到新文件夹。`})}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"目前仅支持个人 OneDrive。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"添加集成时出现未知错误"}),`
`,(0,r.jsx)(s.p,{children:"请确保您的 OneDrive 未被冻结。如果您长时间未使用它，或者超出了数据配额，就可能会发生这种情况。"}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"默认凭据不可用"}),`
`,(0,r.jsxs)(s.p,{children:["如果集成要求您提供 ",(0,r.jsx)(s.code,{children:"client ID"})," 和 ",(0,r.jsx)(s.code,{children:"client secret"}),"，这很可能意味着您在 Home Assistant 配置中禁用了 ",(0,r.jsx)(s.code,{children:"default_config"})," 的部分内容。要使账户链接正常工作，您需要加载 ",(0,r.jsx)(s.code,{children:"my"})," 和 ",(0,r.jsx)(s.code,{children:"cloud"})," 集成。"]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fonedrive.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"备份文件夹",text:"备份文件夹",depth:2},{id:"备份文件夹被命名为-graph",text:"备份文件夹被命名为 `Graph`",depth:3},{id:"集成所请求的权限",text:"集成所请求的权限",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"自动化",text:"自动化",depth:2},{id:"当云盘接近存储上限时发送警报",text:"当云盘接近存储上限时发送警报",depth:3},{id:"获取应用程序凭据",text:"获取应用程序凭据",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"故障排除",text:"故障排除",depth:2}],title:"OneDrive",headingTitle:"OneDrive",frontmatter:{title:"OneDrive",ha_release:2025.2,ha_domain:"onedrive",related:[{docs:"/common-tasks/general/backups/"},{title:"备份"}],ha_integration_type:"service",ha_category:["Documents & photos"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@zweckj"],ha_platforms:["diagnostics","sensor"],description:"有关如何设置 OneDrive 以配合备份使用的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何设置 OneDrive 以配合备份使用的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);