"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["w9"],{azZ(e,s,i){i.N(s);var n=i.r("X1"),t=i.r("l"),a=i.r("A");function r(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"configurationyaml-文件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#configurationyaml-文件",children:"#"}),"configuration.yaml 文件"]}),`
`,(0,n.jsxs)(s.p,{children:["虽然您可以在用户界面中配置 Home Assistant 的大部分内容，但仍有少数集成和高级用户功能需要在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中添加几行内容。本页面将解释该文件的工作方式，以便您在需要时使用它。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/docs/configuration/config-yaml_via-file-editor.png",alt:"Screenshot of an example of a configuration.yaml file, accessed using the File editor app on a Home Assistant Operating System installation."}),`
在 Home Assistant Operating System 安装上使用 File editor 应用访问 configuration.yaml 文件的示例。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"编辑-configurationyaml",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#编辑-configurationyaml",children:"#"}),"编辑 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})]}),`
`,(0,n.jsxs)(s.p,{children:["如何编辑 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件取决于您的编辑器偏好以及安装 Home Assistant 时使用的",(0,n.jsx)(s.a,{href:"/home-assistant/installation/index.html#about-installation-types",children:"安装类型"}),"。请按照以下步骤操作："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"#set-up-file-access-and-prepare-an-editor",children:"设置文件访问权限并准备编辑器"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"#find-the-configuration-directory",children:"找到配置目录"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.a,{href:"#edit-the-configuration-file",children:["编辑 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件"]}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["保存更改并",(0,n.jsx)(s.a,{href:"#reloading-the-configuration-to-apply-changes",children:"重新加载配置"}),"以应用更改。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"设置文件访问权限并准备编辑器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置文件访问权限并准备编辑器",children:"#"}),"设置文件访问权限并准备编辑器"]}),`
`,(0,n.jsxs)(s.p,{children:[`在编辑文件之前，您需要了解如何访问 Home Assistant 中的文件并设置编辑器。
文件访问取决于您的`,(0,n.jsx)(s.a,{href:"/home-assistant/installation/index.html#about-installation-types",children:"安装类型"}),"。例如，如果您使用 Home Assistant Operating System，可以使用编辑器应用。如果您使用 Home Assistant Container，则无法使用应用。"]}),`
`,(0,n.jsx)(s.p,{children:"要在 Home Assistant Operating System 上设置文件访问权限，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果您不确定选择哪个选项，请安装 ",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-file-editor-app",children:"file editor 应用"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["或者，使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-studio-code-server-app",children:"Studio Code Server 应用"}),"。该编辑器提供实时语法检查和多种 Home Assistant 实体（entity）的自动填充功能，但看起来比 file editor 更复杂。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您更倾向于使用计算机上的文件编辑器，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-samba-share-app",children:"Samba 应用"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"查找配置目录",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查找配置目录",children:"#"}),"查找配置目录"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要查找配置目录的路径，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/system_health/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/system_health.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["选择三点菜单，然后选择 ",(0,n.jsx)(s.strong,{children:"System information"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/System_information_menu.png",alt:"Show system information option"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["找到 ",(0,n.jsx)(s.strong,{children:"Configuration directory"})," 的位置。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/system_information.png",alt:"Screenshot showing the top of the system information panel"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`除非您更改了文件结构，否则默认位置如下：     -
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Home Assistant Operating System：",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 位于安装的 ",(0,n.jsx)(s.code,{children:"/config"})," 文件夹中。"]}),`
`,(0,n.jsxs)(s.li,{children:["Home Assistant Container：",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 位于您挂载到容器中的 config 文件夹中。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"编辑配置文件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#编辑配置文件",children:"#"}),"编辑配置文件"]}),`
`,(0,n.jsxs)(s.p,{children:["找到 config 文件夹后，您就可以编辑 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件了。如何编辑该文件取决于您在步骤 1 中设置的编辑器："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"如果您使用的是 File editor 应用"}),"：打开该应用，在左侧的文件浏览器中导航到 ",(0,n.jsx)(s.code,{children:"/config"})," 文件夹，然后选择 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件以在编辑器中打开它。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"如果您使用的是 Studio Code Server 应用"}),"：打开该应用，使用左侧的文件资源管理器导航到 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件，然后选择它以在编辑器中打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"如果您使用 Samba 访问文件"}),"：导航到计算机上的共享文件夹，找到 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件，并使用您喜欢的文本编辑器（如 ",(0,n.jsx)(s.a,{href:"https://notepad-plus-plus.org/",rel:"noopener noreferrer",target:"_blank",children:"Notepad++"})," 或 ",(0,n.jsx)(s.a,{href:"https://code.visualstudio.com/",rel:"noopener noreferrer",target:"_blank",children:"Visual Studio Code"}),"）打开它。"]}),`
`]}),`
`,(0,n.jsx)(a.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
如果您看过任何关于使用 `,(0,n.jsx)(s.code,{children:"configuration.yaml"})," 设置 Home Assistant 的视频（尤其是较旧的视频），您可能会注意到您的默认配置文件比视频中显示的要小得多。不必担心，您没有做错任何事。那些旧视频中显示的默认配置文件中的许多项目，现在已包含在您配置文件中看到的 ",(0,n.jsx)(s.code,{children:"default_config:"})," 行中。有关该行中包含内容的更多信息，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/default_config/index.html",children:"default config 集成"}),"。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"验证配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#验证配置",children:"#"}),"验证配置"]}),`
`,(0,n.jsx)(s.p,{children:"更改配置或自动化（automation）文件后，您可以检查配置是否有效。当您重新加载配置或重启 Home Assistant 时，也会自动进行配置检查。"}),`
`,(0,n.jsxs)(s.p,{children:["运行配置检查的方法取决于您的",(0,n.jsx)(s.a,{href:"/home-assistant/installation/index.html#about-installation-types",children:"安装类型"}),"。请查看适用于您安装类型的常见任务："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/os/index.html#configuration-check",children:"Operating System 上的配置检查"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/container/index.html#configuration-check",children:"Container 上的配置检查"})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"重新加载配置以应用更改",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载配置以应用更改",children:"#"}),"重新加载配置以应用更改"]}),`
`,(0,n.jsxs)(s.p,{children:["更改 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 或其他 YAML 文件后，需要应用这些更改。大多数更改只需快速重新加载即可生效，无需重启。有些更改则需要重启，例如，首次在 YAML 中添加集成（integration）时。"]}),`
`,(0,n.jsxs)(s.p,{children:["有关具体步骤，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#reloading-the-yaml-configuration",children:"重新加载 YAML 配置"}),"和",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置故障排除",children:"#"}),"配置故障排除"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您在配置 Home Assistant 时遇到问题，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html",children:"配置故障排除页面"}),"。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration.md"]={toc:[{id:"编辑-configurationyaml",text:"编辑 `configuration.yaml`",depth:2},{id:"设置文件访问权限并准备编辑器",text:"设置文件访问权限并准备编辑器",depth:3},{id:"查找配置目录",text:"查找配置目录",depth:3},{id:"编辑配置文件",text:"编辑配置文件",depth:3},{id:"验证配置",text:"验证配置",depth:2},{id:"重新加载配置以应用更改",text:"重新加载配置以应用更改",depth:2},{id:"配置故障排除",text:"配置故障排除",depth:2}],title:"configuration.yaml 文件",headingTitle:"configuration.yaml 文件",frontmatter:{title:"configuration.yaml 文件",description:"Home Assistant 中 configuration.yaml 文件的工作方式：何时需要它、在哪里找到它，以及如何安全地编辑它。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/configuration/yaml/"},{title:"YAML 语法"},{docs:"/docs/configuration/secrets"},{title:"在 `secrets.yaml` 文件中存储凭据"},{docs:"/common-tasks/general/backups/"},{title:"创建和恢复备份"},{docs:"/docs/tools/dev-tools/#reloading-the-yaml-configuration"},{title:"从工具重新加载 YAML 配置"},{docs:"/common-tasks/os/#configuring-access-to-files"},{title:"在操作系统上配置文件访问"},{docs:"/docs/configuration/troubleshooting/"},{title:"配置故障排除"}],search:!1},description:"Home Assistant 中 configuration.yaml 文件的工作方式：何时需要它、在哪里找到它，以及如何安全地编辑它。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:o})}}]);