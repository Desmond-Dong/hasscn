"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5ya"],{xJ1(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l");function t(s){let e={a:"a",abbr:"abbr",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"备份应急工具包",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份应急工具包",children:"#"}),"备份应急工具包"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 默认会对您的",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"备份"}),"进行加密。存储在 Home Assistant Link 上的备份始终是加密的。对于存储在",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#defining-backup-locations",children:"其他备份位置"}),"的备份，您可以选择是否加密。要",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"恢复加密的备份"}),"，您需要其加密密钥。备份应急工具包是一个包含此密钥的文本文件。它还包含您的 Home Assistant 的名称和地址，以及您下载该工具包的日期。"]}),`
`,(0,r.jsxs)(e.h2,{id:"什么是加密为什么备份要加密",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#什么是加密为什么备份要加密",children:"#"}),"什么是加密，为什么备份要加密？"]}),`
`,(0,r.jsx)(e.p,{children:"加密是一种将数据转换为编码格式的方法，这样只有拥有加密密钥的人才能读取它。这确保了您家中数据保持私密。因此，即使其他人拥有您的 Home Assistant 备份的副本，没有加密密钥他们也无法读取。"}),`
`,(0,r.jsxs)(e.h2,{id:"将备份应急工具包存储在安全的地方",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将备份应急工具包存储在安全的地方",children:"#"}),"将备份应急工具包存储在安全的地方"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/backup/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/backup.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`下载应急工具包：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您尚未设置备份，请选择 ",(0,r.jsx)(e.strong,{children:"Set up backups"}),"。设置的第一步是 ",(0,r.jsx)(e.strong,{children:"Encryption key"}),"，您可以在此下载应急工具包。完整步骤请参考",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#setting-up-an-automatic-backup-process",children:"设置自动备份流程"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您已经设置了备份，请在 ",(0,r.jsx)(e.strong,{children:"Encryption key"})," 卡片上，",(0,r.jsx)(e.strong,{children:"Download emergency kit"})," 旁边选择 ",(0,r.jsx)(e.strong,{children:"Download"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果卡片显示的是 ",(0,r.jsx)(e.strong,{children:"Set encryption key"}),"，说明您还没有加密密钥。选择 ",(0,r.jsx)(e.strong,{children:"Set"})," 创建一个。下载应急工具包，然后选择 ",(0,r.jsx)(e.strong,{children:"Set encryption key"})," 保存密钥。"]}),`
`,(0,r.jsxs)(e.li,{children:["要在不下载的情况下查看加密密钥，请在 ",(0,r.jsx)(e.strong,{children:"Show my encryption key"})," 旁边选择 ",(0,r.jsx)(e.strong,{children:"Show"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`将工具包存储在 Home Assistant 之外的安全地方。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["没有加密密钥，就无法",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"恢复加密的备份"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"如果您以后更改了加密密钥，请同时保留旧的工具包。您需要它来恢复更改之前创建的备份。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"更改您的加密密钥",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改您的加密密钥",children:"#"}),"更改您的加密密钥"]}),`
`,(0,r.jsxs)(e.p,{children:["当您设置",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"备份"}),"时，Home Assistant 会自动创建一个加密密钥。它将此密钥用于您的所有备份。您可以将其替换为新密钥，之后 Home Assistant 会将新密钥用于所有未来的备份。要恢复更改之前创建的备份，您仍然需要之前的加密密钥。"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/backup/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/backup.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Encryption key"})," 卡片上，",(0,r.jsx)(e.strong,{children:"Change encryption key"})," 旁边选择 ",(0,r.jsx)(e.strong,{children:"Change"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：将打开 ",(0,r.jsx)(e.strong,{children:"Save current encryption key"})," 步骤。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["保存您当前的加密密钥：在 ",(0,r.jsx)(e.strong,{children:"Download old emergency kit"})," 旁边选择 ",(0,r.jsx)(e.strong,{children:"Download"}),`。您也可以复制该密钥。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"将旧工具包保存在安全的地方，并记下它对应哪些备份。新的加密密钥不适用于您迄今为止创建的备份。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Next"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：",(0,r.jsx)(e.strong,{children:"New encryption key"})," 步骤会显示您的新密钥。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["保存新的加密密钥：在 ",(0,r.jsx)(e.strong,{children:"Download emergency kit"})," 旁边选择 ",(0,r.jsx)(e.strong,{children:"Download"}),"。您也可以复制该密钥。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Change encryption key"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：Home Assistant 会将新密钥用于所有未来的备份，并显示 ",(0,r.jsx)(e.strong,{children:"Encryption key changed"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Done"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"我丢失了备份加密密钥如何找回",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我丢失了备份加密密钥如何找回",children:"#"}),"我丢失了备份加密密钥。如何找回？"]}),`
`,(0,r.jsx)(e.p,{children:"如果您仍然可以访问您的 Home Assistant 实例，也许可以找回密钥。这取决于您在创建备份之后是否更改过加密密钥："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`如果您没有更改过加密密钥，Home Assistant 仍然拥有它。
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/backup/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/backup.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Encryption key"}),` 卡片上，下载您的应急工具包，或者显示密钥并复制它。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果您从 Home Assistant 备份页面下载备份，Home Assistant 会在下载过程中即时解密备份。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果您更改过加密密钥，Home Assistant 就不再拥有旧备份的密钥了。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您需要属于该备份的加密密钥。当您下载或恢复较旧的备份时，Home Assistant 会要求提供该密钥。"}),`
`,(0,r.jsx)(e.li,{children:"如果您丢失了该加密密钥，就无法恢复该备份。"}),`
`,(0,r.jsx)(e.li,{children:"Nabu Casa 不会存储您的加密密钥，如果密钥丢失，也无法提供解密备份的支持。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"home-assistant-如何加密备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-如何加密备份",children:"#"}),"Home Assistant 如何加密备份"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 以 ",(0,r.jsx)(e.a,{href:"https://github.com/home-assistant-libs/securetar",rel:"noopener noreferrer",target:"_blank",children:"SecureTar"})," 格式存储备份，这是一种支持加密的开源归档格式。当前的备份使用该格式的第 3 版。它使用 XChaCha20-Poly1305 加密备份内容，并使用 Argon2id 从您的加密密钥派生密钥。第 3 版还能检测备份文件是否被更改或不完整。使用旧版本 Home Assistant 创建的备份使用 ",(0,r.jsx)(e.abbr,{title:"Advanced Encryption Standard",children:"AES"}),"-128 加密。您仍然可以恢复它们。"]}),`
`,(0,r.jsx)(e.p,{children:"备份的某些信息不会加密，以便 Home Assistant 无需密钥即可显示。这包括备份的名称和日期，以及创建该备份的 Home Assistant 版本。"})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fmore-info%2Fbackup-emergency-kit.md"]={toc:[{id:"什么是加密为什么备份要加密",text:"什么是加密，为什么备份要加密？",depth:2},{id:"将备份应急工具包存储在安全的地方",text:"将备份应急工具包存储在安全的地方",depth:2},{id:"更改您的加密密钥",text:"更改您的加密密钥",depth:2},{id:"我丢失了备份加密密钥如何找回",text:"我丢失了备份加密密钥。如何找回？",depth:2},{id:"home-assistant-如何加密备份",text:"Home Assistant 如何加密备份",depth:2}],title:"备份应急工具包",headingTitle:"备份应急工具包",frontmatter:{title:"备份应急工具包",description:"什么是备份应急工具包、如何下载并安全存储它，以及如何更改备份加密密钥。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/common-tasks/general/backups/"},{title:"备份"},{docs:"/common-tasks/general/backups/#restoring-a-backup"},{title:"恢复备份"}],search:!1},description:"什么是备份应急工具包、如何下载并安全存储它，以及如何更改备份加密密钥。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);