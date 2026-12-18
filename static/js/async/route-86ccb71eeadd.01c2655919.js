"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ca"],{GX(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"backup",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#backup",children:"#"}),"Backup"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Backup"})," 集成 集成可在所有",(0,i.jsx)(e.a,{href:"/home-assistant/installation/index.html#about-installation-types",children:"安装类型"}),"中创建和恢复备份。"]}),`
`,(0,i.jsxs)(e.p,{children:["要了解如何创建和恢复备份，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"常见任务"}),"下的备份部分。"]}),`
`,(0,i.jsxs)(e.p,{children:["您不再需要自己创建自动化来执行备份。您可以改为",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#setting-up-an-automatic-backup-process",children:"从 UI 设置自动备份"}),"。如果您确实想自己触发备份，该集成提供了相应的动作。"]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"恢复备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恢复备份",children:"#"}),"恢复备份"]}),`
`,(0,i.jsxs)(e.p,{children:["要恢复备份，请按照",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"恢复备份"}),"中描述的步骤操作。"]}),`
`,(0,i.jsxs)(e.h2,{id:"事件实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件实体",children:"#"}),"事件实体"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Backup"})," 集成 提供",(0,i.jsx)(e.strong,{children:"自动备份"})," 事件实体（",(0,i.jsx)(e.code,{children:"event.backup_automatic_backup"}),"）。它显示 Home Assistant 创建的上一次备份的状态。尽管名称如此，它也会报告手动备份以及 Home Assistant 在更新前创建的备份。您可以在自动化中使用其属性，例如在备份失败时收到通知。要对备份的结果做出反应，请使用",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:(0,i.jsx)(e.strong,{children:"事件已接收"})}),"触发器，并选择事件类型。"]}),`
`,(0,i.jsx)(e.p,{children:"该事件实体具有以下属性："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"事件类型"}),"（",(0,i.jsx)(e.code,{children:"event_type"}),`）：上一次备份的状态。UI 显示以下值：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"成功完成"}),"（",(0,i.jsx)(e.code,{children:"completed"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"进行中"}),"（",(0,i.jsx)(e.code,{children:"in_progress"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"失败"}),"（",(0,i.jsx)(e.code,{children:"failed"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备份阶段"}),"（",(0,i.jsx)(e.code,{children:"backup_stage"}),"）：正在运行的备份所处的阶段，例如 ",(0,i.jsx)(e.code,{children:"home_assistant"}),"、",(0,i.jsx)(e.code,{children:"addons"})," 或 ",(0,i.jsx)(e.code,{children:"upload_to_agents"}),"。当没有备份正在运行时，它没有值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"失败原因"}),"（",(0,i.jsx)(e.code,{children:"failed_reason"}),`）：上一次备份失败的原因。当备份没有失败时，它没有值。UI 显示以下值：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备份代理错误"}),"（",(0,i.jsx)(e.code,{children:"backup_agent_error"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备份代理不可达"}),"（",(0,i.jsx)(e.code,{children:"backup_agent_unreachable"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备份管理器错误"}),"（",(0,i.jsx)(e.code,{children:"backup_manager_error"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"未找到备份"}),"（",(0,i.jsx)(e.code,{children:"backup_not_found"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备份读取器/写入器错误"}),"（",(0,i.jsx)(e.code,{children:"backup_reader_writer_error"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"不支持下载时解密"}),"（",(0,i.jsx)(e.code,{children:"decrypt_on_download_not_supported"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备份文件名无效"}),"（",(0,i.jsx)(e.code,{children:"invalid_backup_filename"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"多个错误"}),"（",(0,i.jsx)(e.code,{children:"multiple_errors"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"密码不正确"}),"（",(0,i.jsx)(e.code,{children:"password_incorrect"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"未知错误"}),"（",(0,i.jsx)(e.code,{children:"unknown_error"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"上传失败"}),"（",(0,i.jsx)(e.code,{children:"upload_failed"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"备份阶段"}),"和",(0,i.jsx)(e.strong,{children:"失败原因"}),"属性不会保存在历史记录中。您只能使用它们的当前值，例如在响应备份失败的自动化中使用。"]}),`
`,(0,i.jsxs)(e.h2,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Backup"})," 集成 提供以下传感器。"]}),`
`,(0,i.jsxs)(e.h3,{id:"backup-manager-状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#backup-manager-状态",children:"#"}),"Backup Manager 状态"]}),`
`,(0,i.jsx)(e.p,{children:"备份系统正在执行的操作。该传感器具有以下状态之一："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"空闲"}),"：没有正在创建、接收或恢复的备份。"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"正在创建备份"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"正在接收备份"}),"：备份正在上传到 Home Assistant。"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"正在恢复备份"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"已阻塞"}),"：Home Assistant 仍在启动中。在它启动完成之前无法开始备份。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"下一次计划自动备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下一次计划自动备份",children:"#"}),"下一次计划自动备份"]}),`
`,(0,i.jsx)(e.p,{children:"下一次计划自动备份的日期和时间。"}),`
`,(0,i.jsxs)(e.h3,{id:"上次尝试的自动备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#上次尝试的自动备份",children:"#"}),"上次尝试的自动备份"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 上次尝试创建的自动备份的日期和时间，即使它失败了。"}),`
`,(0,i.jsxs)(e.h3,{id:"上次成功的自动备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#上次成功的自动备份",children:"#"}),"上次成功的自动备份"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 上次成功创建的自动备份的日期和时间。"}),`
`,(0,i.jsxs)(e.h3,{id:"上次成功的自动备份大小",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#上次成功的自动备份大小",children:"#"}),"上次成功的自动备份大小"]}),`
`,(0,i.jsx)(e.p,{children:"上次成功的自动备份在创建时的大小。您可以用它来跟踪备份大小随时间的变化，例如在更改备份包含的内容之后。"}),`
`,(0,i.jsxs)(e.h2,{id:"备份自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份自动化示例",children:"#"}),"备份自动化示例"]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化备份失败时收到通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化备份失败时收到通知",children:"#"}),"自动化：备份失败时收到通知"]}),`
`,(0,i.jsx)(e.p,{children:"当备份失败时，向您的手机发送包含原因的通知。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：事件已接收
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：自动备份（",(0,i.jsx)(e.code,{children:"event.backup_automatic_backup"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"事件类型"}),"：失败"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"消息"}),"：",(0,i.jsx)(e.code,{children:"The last backup failed: {{ state_attr('event.backup_automatic_backup', 'failed_reason') }}"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"备份失败时收到通知的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when a backup fails"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event.received"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.backup_automatic_backup"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        event_type:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - failed"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Backup failed"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >-"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          The last backup failed:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ state_attr('event.backup_automatic_backup', 'failed_reason') }}"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化备份后关闭-nas",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化备份后关闭-nas",children:"#"}),"自动化：备份后关闭 NAS"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您的备份存储在仅为备份而开启的 NAS 上，请在备份完成后将其关闭。此示例使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/synology_dsm/index.html",children:"Synology DSM"})," 集成提供的",(0,i.jsx)(e.strong,{children:"关闭"}),"按钮。其他 NAS 集成也可以提供类似的按钮。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：事件已接收
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：自动备份（",(0,i.jsx)(e.code,{children:"event.backup_automatic_backup"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"事件类型"}),"：成功完成"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：按下按钮
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：NAS 关闭（",(0,i.jsx)(e.code,{children:"button.nas_shut_down"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"备份后关闭 NAS 的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Shut down the NAS after a backup"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event.received"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.backup_automatic_backup"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        event_type:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          - completed"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: button.press"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: button.nas_shut_down"})})]})})}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbackup.md"]={toc:[{id:"动作列表",text:"动作列表",depth:2},{id:"恢复备份",text:"恢复备份",depth:2},{id:"事件实体",text:"事件实体",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"backup-manager-状态",text:"Backup Manager 状态",depth:3},{id:"下一次计划自动备份",text:"下一次计划自动备份",depth:3},{id:"上次尝试的自动备份",text:"上次尝试的自动备份",depth:3},{id:"上次成功的自动备份",text:"上次成功的自动备份",depth:3},{id:"上次成功的自动备份大小",text:"上次成功的自动备份大小",depth:3},{id:"备份自动化示例",text:"备份自动化示例",depth:2},{id:"自动化备份失败时收到通知",text:"自动化：备份失败时收到通知",depth:3},{id:"自动化备份后关闭-nas",text:"自动化：备份后关闭 NAS",depth:3}],title:"Backup",headingTitle:"Backup",frontmatter:{title:"Backup",ha_release:2022.4,ha_domain:"backup",related:[{docs:"/common-tasks/general/backups/"},{title:"备份"},{docs:"/common-tasks/general/backups/#defining-backup-locations"},{title:"备份位置"},{docs:"/getting-started/onboarding/"},{title:"引导过程中从备份恢复"},{docs:"/more-info/backup-emergency-kit/"},{title:"备份应急工具包"}],ha_integration_type:"service",ha_category:["Computers & network"],ha_iot_class:"calculated",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],ha_platforms:["diagnostics","event","sensor"],description:"创建和恢复 Home Assistant 安装的备份。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"创建和恢复 Home Assistant 安装的备份。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);