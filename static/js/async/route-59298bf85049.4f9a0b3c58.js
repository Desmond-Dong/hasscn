"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["l6l"],{Af(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function o(s){let e={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",h3:"h3",host:"host","iconify-icon":"iconify-icon",img:"img",li:"li",ol:"ol",p:"p",path:"path",pre:"pre",span:"span",strong:"strong",svg:"svg",ul:"ul",...i.R(),...s.components},n=e["iconify-icon"];return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"其他系统",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他系统",children:"#"}),"其他系统"]}),`
`,(0,r.jsx)(e.p,{children:"本页介绍运行 Home Assistant 的其他方式："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"#install-home-assistant-operating-system",children:"在虚拟机中运行 Home Assistant Operating System"}),"：在你已使用的虚拟机管理程序（hypervisor）上的虚拟机中运行 Home Assistant Operating System。例如 Proxmox 或 VMware ESXi。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"#install-home-assistant-container",children:"在 NAS 上运行 Home Assistant Container"}),"：使用 Home Assistant Container，Home Assistant 在你的 Synology 或 QNAP NAS 上的容器中运行。Container 安装类型不支持 应用。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果你不熟悉虚拟机，请改用 ",(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/green/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Green"}),`。它已预装 Home Assistant。
你也可以将 Home Assistant Operating System 直接安装到 `,(0,r.jsx)(e.a,{href:"/home-assistant/installation/raspberrypi.html",children:"Raspberry Pi"})," 或 ",(0,r.jsx)(e.a,{href:"/home-assistant/installation/odroid.html",children:"ODROID"})," 上。"]}),`
`,(0,r.jsxs)(e.h2,{id:"安装-home-assistant-operating-system",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-operating-system",children:"#"}),"安装 Home Assistant Operating System"]}),`
`,(0,r.jsx)(e.p,{children:"前提条件："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`一个虚拟机管理程序。例如 Proxmox 或 VMware ESXi。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果你在自己的电脑上使用 VirtualBox 或 KVM，请按照 ",(0,r.jsx)(e.a,{href:"/home-assistant/installation/windows/index.html",children:"Windows"}),"、",(0,r.jsx)(e.a,{href:"/home-assistant/installation/macos/index.html",children:"macOS"})," 或 ",(0,r.jsx)(e.a,{href:"/home-assistant/installation/linux/index.html",children:"Linux"})," 的步骤操作。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"下载合适的镜像",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载合适的镜像",children:"#"}),"下载合适的镜像"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_ova-.qcow2.xz",rel:"noopener noreferrer",target:"_blank",children:"Proxmox 及其他基于 KVM 的虚拟机管理程序"})," (.qcow2)"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_ova-.ova",rel:"noopener noreferrer",target:"_blank",children:"VMware ESXi/vSphere"})," (.ova)"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"下载镜像后，如有必要请先解压。例如，如果它是 ZIP 文件，请先解压。"}),`
`,(0,r.jsxs)(e.h3,{id:"创建并配置虚拟机",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建并配置虚拟机",children:"#"}),"创建并配置虚拟机"]}),`
`,(0,r.jsx)(e.p,{children:"创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，你可以稍后再提高这些资源。"}),`
`,(0,r.jsx)(e.p,{children:"虚拟机至少需要以下资源："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"内存：2 GB RAM"}),`
`,(0,r.jsx)(e.li,{children:"处理器：2 个 vCPU"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"要创建虚拟机，请按照你所使用的虚拟机管理程序的说明操作："}),`
`,(0,r.jsxs)(e.h3,{id:"启动你的虚拟机",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动你的虚拟机",children:"#"}),"启动你的虚拟机"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`启动虚拟机。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：Home Assistant Operating System 启动。这可能需要几分钟。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在你电脑的浏览器中，访问 ",(0,r.jsx)(e.a,{href:"http://homeassistant.local",target:"_blank",rel:"noopener noreferrer",children:"homeassistant.local"}),"。"]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
如果你的网络配置较为严格，你可能需要通过 `,(0,r.jsx)(e.a,{href:"http://homeassistant",target:"_blank",rel:"noopener noreferrer",children:"homeassistant"})," 或 ",(0,r.jsx)(e.code,{children:"http://X.X.X.X"}),"（将 X.X.X.X 替换为你虚拟机的 IP 地址）来访问 Home Assistant。"]})}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant Operating System 已安装并可访问后，你可以继续进行入门引导（onboarding）。"}),`
`,(0,r.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:`
    `}),(0,r.jsxs)(e.div,{className:"material-card text",children:[(0,r.jsxs)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:[`
        `,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(n,{inline:"",icon:""}),"  Onboarding"]}),`
        `,(0,r.jsx)(e.svg,{viewBox:"0 0 24 24",children:(0,r.jsx)(e.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"</div>"})})})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"安装-home-assistant-container",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-container",children:"#"}),"安装 Home Assistant Container"]}),`
`,(0,r.jsxs)(e.h3,{id:"synology-nas",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#synology-nas",children:"#"}),"Synology NAS"]}),`
`,(0,r.jsxs)(e.p,{children:["搭载 DSM 的 Synology 现在通过 Container Manager 套件支持容器管理，让您无需命令行即可安装 Home Assistant。有关该套件的详细信息（包括兼容性信息，即您的 NAS 是否受支持），请参见 ",(0,r.jsx)(e.a,{href:"https://www.synology.com/en-us/dsm/packages/ContainerManager",rel:"noopener noreferrer",target:"_blank",children:"https://www.synology.com/en-us/dsm/packages/ContainerManager"}),`。
步骤如下：`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["使用 Synology 的套件中心安装 ",(0,r.jsx)(e.strong,{children:"Container Manager"})," 套件。"]}),`
`,(0,r.jsxs)(e.li,{children:["启动 Container Manager 应用并前往",(0,r.jsx)(e.strong,{children:"注册表"}),"部分。"]}),`
`,(0,r.jsxs)(e.li,{children:["在注册表页面中，搜索 ",(0,r.jsx)(e.code,{children:"homeassistant/home-assistant"})," 并选择",(0,r.jsx)(e.strong,{children:"下载"}),"。选择 ",(0,r.jsx)(e.strong,{children:"stable"})," 标签。"]}),`
`,(0,r.jsx)(e.li,{children:"等待映像拉取完成。"}),`
`,(0,r.jsxs)(e.li,{children:["前往 Container Manager 应用的",(0,r.jsx)(e.strong,{children:"映像"}),"部分。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.code,{children:"homeassistant/home-assistant"})," 映像并选择",(0,r.jsx)(e.strong,{children:"运行"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"常规设置"}),`页面上：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["选择您想要的容器名称（例如 ",(0,r.jsx)(e.code,{children:"homeassistant"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果愿意，可设置",(0,r.jsx)(e.strong,{children:"启用自动重新启动"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"高级设置"}),`页面上：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"卷设置"}),"部分，选择",(0,r.jsx)(e.strong,{children:"添加文件夹"}),"，然后选择现有文件夹或添加新文件夹（例如，在 ",(0,r.jsx)(e.code,{children:"docker"})," 共享文件夹中，添加一个名为 ",(0,r.jsx)(e.code,{children:"homeassistant"})," 的新文件夹，然后在该新文件夹中再添加另一个新文件夹 ",(0,r.jsx)(e.code,{children:"config"}),"），接着选择",(0,r.jsx)(e.strong,{children:"选择"}),"。然后将",(0,r.jsx)(e.strong,{children:"装载路径"}),"编辑为 ",(0,r.jsx)(e.code,{children:"/config"}),"，并将权限设置为",(0,r.jsx)(e.strong,{children:"读/写"}),"。这将配置 Home Assistant 存储配置和日志的位置。"]}),`
`,(0,r.jsxs)(e.li,{children:["为确保 Home Assistant 显示正确的时区，请在",(0,r.jsx)(e.strong,{children:"环境"}),"部分选择",(0,r.jsx)(e.strong,{children:"添加"}),"按钮，在",(0,r.jsx)(e.strong,{children:"变量"}),"字段中添加 ",(0,r.jsx)(e.code,{children:"TZ"}),"，并在值中添加您的时区（例如 ",(0,r.jsx)(e.code,{children:"Europe/London"}),"）。时区可在",(0,r.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"找到。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"网络"}),"部分，将网络下拉菜单设置为 ",(0,r.jsx)(e.code,{children:"host"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["确保已勾选",(0,r.jsx)(e.strong,{children:"向导完成后运行此容器"}),"，然后选择",(0,r.jsx)(e.strong,{children:"完成"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["您在 Docker 中的 Home Assistant 现在应该已经运行，并将通过 Docker 主机上的 8123 端口提供 Web 界面（这将是您的 Synology NAS 的 IP 地址 - 例如 ",(0,r.jsx)(e.code,{children:"http://192.168.1.10:8123"}),"）。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果您使用的是内置防火墙，还必须将 8123 端口添加到允许列表中。您可以在",(0,r.jsx)(e.strong,{children:"控制面板"})," > ",(0,r.jsx)(e.strong,{children:"安全性"}),"中找到该设置，然后进入",(0,r.jsx)(e.strong,{children:"防火墙"}),"标签页。在",(0,r.jsx)(e.strong,{children:"防火墙配置文件"}),"下拉框旁选择",(0,r.jsx)(e.strong,{children:"编辑规则"}),"。创建一条新规则，在端口处选择",(0,r.jsx)(e.strong,{children:"自定义"}),"并添加 8123。您可以根据需要编辑来源 IP，或将其保留为默认的",(0,r.jsx)(e.strong,{children:"所有"}),"。操作应保持为",(0,r.jsx)(e.strong,{children:"允许"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"要使用 Z-Wave USB 棒进行 Z-Wave 控制，Home Assistant Docker 容器需要额外的配置才能访问该 USB 棒。虽然有多种方法可以实现这一点，但截至撰写本文时，授予访问权限的最小权限方式只能通过终端执行。请参阅此页面了解如何配置 Synology NAS 的终端访问："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://www.synology.com/en-global/knowledgebase/DSM/help/DSM/AdminCenter/system_terminal",rel:"noopener noreferrer",target:"_blank",children:"https://www.synology.com/en-global/knowledgebase/DSM/help/DSM/AdminCenter/system_terminal"})}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
`,(0,r.jsx)(e.a,{href:"https://www.synology.com/en-global/knowledgebase/DSM/tutorial/General_Setup/How_to_login_to_DSM_with_root_permission_via_SSH_Telnet",rel:"noopener noreferrer",target:"_blank",children:"请参阅此页面了解如何通过 SSH 访问终端"})]})}),`
`,(0,r.jsx)(e.p,{children:"请按以下方式调整以下终端命令："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["将 ",(0,r.jsx)(e.code,{children:"/PATH_TO_YOUR_CONFIG"})," 替换为指向您要存储配置的文件夹 - 请确保保留 ",(0,r.jsx)(e.code,{children:":/config"})," 部分"]}),`
`,(0,r.jsxs)(e.li,{children:["将 ",(0,r.jsx)(e.code,{children:"/PATH_TO_YOUR_USB_STICK"})," 替换为与您的 USB 棒路径相匹配的路径（对于大多数 Synology 用户，例如 ",(0,r.jsx)(e.code,{children:"/dev/ttyACM0"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:["将 ",(0,r.jsx)(e.code,{children:"Australia/Melbourne"})," 替换为",(0,r.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",rel:"noopener noreferrer",target:"_blank",children:"您的时区"})]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"在终端中运行它。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" docker"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --restart"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" always"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -v"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /PATH_TO_YOUR_CONFIG:/config"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --device=/PATH_TO_YOUR_USB_STICK"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -e"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" TZ=Australia/Melbourne"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --net=host"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" {{"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" site.installation.container"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" }}:stable"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["通过",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/zwave_js.html",children:"按照此处的说明操作。"}),"完成 Z-Wave 配置的其余部分。"]}),`
`,(0,r.jsx)(e.p,{children:"注意：要在 Synology NAS 上的 Docker 中更新您的 Home Assistant，您只需执行以下操作："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.strong,{children:"Container Manager"})," 应用并转到",(0,r.jsx)(e.strong,{children:"映像"}),"部分。"]}),`
`,(0,r.jsxs)(e.li,{children:["在映像中找到 ",(0,r.jsx)(e.code,{children:"homeassistant/home-assistant"})," 并选择",(0,r.jsx)(e.strong,{children:"更新"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"等待系统消息/通知出现，提示下载已完成（没有进度条）。"}),`
`,(0,r.jsxs)(e.li,{children:["转到",(0,r.jsx)(e.strong,{children:"容器"}),"部分。"]}),`
`,(0,r.jsx)(e.li,{children:"如果您的容器正在运行，请将其停止。"}),`
`,(0,r.jsxs)(e.li,{children:["右键单击它并选择",(0,r.jsx)(e.strong,{children:"操作"})," > ",(0,r.jsx)(e.strong,{children:"重置"}),"。您不会丢失任何数据，因为所有文件都存储在您的配置目录中。"]}),`
`,(0,r.jsx)(e.li,{children:"再次启动容器 - 它随后将使用新的 Home Assistant 映像启动。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"注意：要在 Synology NAS 中重启您的 Home Assistant，您只需执行以下操作："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.strong,{children:"Container Manager"})," 应用并转到",(0,r.jsx)(e.strong,{children:"容器"}),"部分。"]}),`
`,(0,r.jsxs)(e.li,{children:["右键单击它并选择",(0,r.jsx)(e.strong,{children:"操作"})," > ",(0,r.jsx)(e.strong,{children:"重新启动"}),"。"]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
如果您想在 Synology Docker 上的 Home Assistant 中使用 USB 蓝牙适配器或 Z-Wave USB 棒，这些说明并不能正确配置容器以访问 USB 设备。要在您的 Synology Docker Home Assistant 上配置这些设备，您可以按照 Phil Hawthorne 在`,(0,r.jsx)(e.a,{href:"https://philhawthorne.com/installing-home-assistant-io-on-a-synology-diskstation-nas/",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"提供的说明操作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"qnap-nas",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#qnap-nas",children:"#"}),"QNAP NAS"]}),`
`,(0,r.jsxs)(e.p,{children:["搭载 QTS 的 QNAP 支持 Docker，让您无需命令行即可使用 Docker 安装 Home Assistant。有关该套件的详细信息（包括兼容性信息，即您的 NAS 是否受支持），请参见 ",(0,r.jsx)(e.a,{href:"https://www.qnap.com/solution/container_station/en/index.php",rel:"noopener noreferrer",target:"_blank",children:"https://www.qnap.com/solution/container_station/en/index.php"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"步骤如下："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在您的 Qnap NAS 上安装 ",(0,r.jsx)(e.strong,{children:"Container Station"})," 套件。"]}),`
`,(0,r.jsxs)(e.li,{children:["启动 Container Station 并转到",(0,r.jsx)(e.strong,{children:"创建容器"}),"部分。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 Docker Hub 中搜索映像 ",(0,r.jsx)(e.code,{children:"homeassistant/home-assistant"})," 并选择",(0,r.jsx)(e.strong,{children:"安装"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"stable"})," 版本并选择",(0,r.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择您想要的容器名称（例如 ",(0,r.jsx)(e.code,{children:"homeassistant"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"高级设置"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"共享文件夹"}),"中选择",(0,r.jsx)(e.strong,{children:"来自主机的卷"})," > ",(0,r.jsx)(e.strong,{children:"添加"}),"，然后选择现有文件夹或添加新文件夹。装载点必须为 ",(0,r.jsx)(e.code,{children:"/config"}),"，以便 Home Assistant 将其用于配置和日志。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"网络"}),"中，将网络模式选择为",(0,r.jsx)(e.strong,{children:"主机"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["为确保 Home Assistant 显示正确的时区，请转到",(0,r.jsx)(e.strong,{children:"环境"}),"标签页并选择加号，然后添加 ",(0,r.jsx)(e.code,{children:"variable"})," = ",(0,r.jsx)(e.code,{children:"TZ"})," & ",(0,r.jsx)(e.code,{children:"value"})," = ",(0,r.jsx)(e.code,{children:"Europe/London"}),"，并选择",(0,r.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",rel:"noopener noreferrer",target:"_blank",children:"您所在的正确时区"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"创建"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"稍等片刻，直到您的 NAS 创建完该容器。"}),`
`,(0,r.jsxs)(e.li,{children:["您在 Docker 中的 Home Assistant 现在应该已经运行，并将通过 Docker 主机上的 8123 端口提供 Web 界面（这将是您的 Qnap NAS 的 IP 地址 - 例如 ",(0,r.jsx)(e.code,{children:"http://192.xxx.xxx.xxx:8123"}),"）。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["注意：要在 Qnap NAS 上的 Docker 中更新您的 Home Assistant，您只需删除容器和映像，然后重新执行上述步骤（不要删除 ",(0,r.jsx)(e.code,{children:"config"})," 文件夹）。"]}),`
`,(0,r.jsxs)(e.h3,{id:"社区说明",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#社区说明",children:"#"}),"社区说明"]}),`
`,(0,r.jsxs)(e.p,{children:["请注意，一些用户报告在搭载 Container Station 3 的 ARM 架构 QNAP 系统（例如 TS-233）上创建 Home Assistant 容器时遇到问题。一种可能的解决方法是基于 YAML 文件的 ",(0,r.jsx)(e.strong,{children:"Docker compose"})," 方法（参见 ",(0,r.jsx)(e.strong,{children:"Docker compose"})," 部分）。在 QNAP Container Station 3 的用户界面中，可以通过前往",(0,r.jsx)(e.strong,{children:"应用程序"}),"部分并选择",(0,r.jsx)(e.strong,{children:"创建"}),"来使用该方法。随后系统会提示您输入 YAML 代码，您可以复制 ",(0,r.jsx)(e.strong,{children:"Docker compose"})," 部分所示的代码。请注意，需要以两种方式修改此代码：首先，添加第一行，内容为 ",(0,r.jsx)(e.code,{children:"version: '3'"}),"；其次，将文本 ",(0,r.jsx)(e.code,{children:"/PATH_TO_YOUR_CONFIG"})," 替换为您的 NAS 系统上的有效路径，例如 ",(0,r.jsx)(e.code,{children:"/share/Container/HomeAssistant/config"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant Container 运行后，应可通过 ",(0,r.jsx)(e.code,{children:"http://<host>:8123"})," 访问 Home Assistant（将 ",(0,r.jsx)(e.host,{children:" 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。"})]}),`
`,(0,r.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:`
    `}),(0,r.jsxs)(e.div,{className:"material-card text",children:[(0,r.jsxs)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:[`
        `,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(n,{inline:"",icon:""}),"  Onboarding"]}),`
        `,(0,r.jsx)(e.svg,{viewBox:"0 0 24 24",children:(0,r.jsx)(e.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"</div>"})})})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"重启-home-assistant",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启-home-assistant",children:"#"}),"重启 Home Assistant"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更改了配置，则必须重启服务器。为此您有 3 种选择。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open Settings > System in your Home Assistant instance."})}),"。在右上角，选择电源 [mdi:power] 图标，选择",(0,r.jsx)(e.strong,{children:"重启 Home Assistant"}),"，然后选择",(0,r.jsx)(e.strong,{children:"重启"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，选择",(0,r.jsx)(e.strong,{children:"重启 Home Assistant"})," 动作(",(0,r.jsx)(e.code,{children:"homeassistant.restart"}),")，然后选择",(0,r.jsx)(e.strong,{children:"执行动作"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"从终端重启。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["有关应用更改的其他方式（例如无需重启的快速重载），请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#which-option-to-use",children:"重载、重启、重新启动和关闭"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"留出时间进行正常关闭",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#留出时间进行正常关闭",children:"#"}),"留出时间进行正常关闭"]}),`
`,(0,r.jsxs)(e.p,{children:["当容器停止或重启时，Docker 会发送 ",(0,r.jsx)(e.code,{children:"SIGTERM"}),"，然后在超时后强制停止容器，默认超时为 10 秒。Home Assistant 可能需要更长时间来关闭其数据库。如果它在完成之前被停止，下次启动时会记录如下警告："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Ended unfinished session"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"The system could not validate that the sqlite3 database at //config/home-assistant_v2.db was shutdown cleanly"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"要给关闭过程更多时间，请增加超时时间："}),`
`,(0,r.jsx)(e.p,{children:"超时是一个上限，而不是延迟：一旦 Home Assistant 退出，Docker 就会继续执行。"}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
此设置在容器创建时生效，因此重启现有容器会保留其创建时的超时设置。在 `,(0,r.jsx)(e.code,{children:"compose.yaml"})," 中更改该值后，",(0,r.jsx)(e.code,{children:"docker compose up -d"})," 会重新创建容器，因为其配置已发生更改。如果容器未被重新创建，请使用 ",(0,r.jsx)(e.code,{children:"docker compose up -d --force-recreate"}),"。使用 Docker CLI 时，请移除容器并使用新选项重新运行。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"docker-compose",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker-compose",children:"#"}),"Docker compose"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
`,(0,r.jsx)(e.code,{children:"docker compose"})," 应该",(0,r.jsx)(e.a,{href:"https://www.docker.com/blog/announcing-compose-v2-general-availability/",rel:"noopener noreferrer",target:"_blank",children:"已经安装"}),"在您的系统上。如果没有，您可以",(0,r.jsx)(e.a,{href:"https://docs.docker.com/compose/install/linux/",rel:"noopener noreferrer",target:"_blank",children:"手动"}),"安装。"]})}),`
`,(0,r.jsxs)(e.p,{children:["随着 Docker 命令变得越来越复杂，切换到 ",(0,r.jsx)(e.code,{children:"docker compose"})," 可能更为合适，并且支持在故障或系统重启时自动重启。创建一个 ",(0,r.jsx)(e.code,{children:"compose.yaml"})," 文件："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  services"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      container_name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      image"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ include.image | default: site.installation.container }}:{{ include.tag | default: 'stable' }}\""})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      volumes"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/PATH_TO_YOUR_CONFIG:/config"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/etc/localtime:/etc/localtime:ro"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/run/dbus:/run/dbus:ro"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      restart"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" unless-stopped"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      stop_grace_period"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 60s"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      privileged"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      network_mode"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" host"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      environment"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        TZ"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Europe/Amsterdam"})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"通过运行以下命令启动："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" compose"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" up"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant Container 运行后，应可通过 ",(0,r.jsx)(e.code,{children:"http://<host>:8123"})," 访问 Home Assistant（将 ",(0,r.jsx)(e.host,{children:" 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。"})]}),`
`,(0,r.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:`
    `}),(0,r.jsxs)(e.div,{className:"material-card text",children:[(0,r.jsxs)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:[`
        `,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(n,{inline:"",icon:""}),"  Onboarding"]}),`
        `,(0,r.jsx)(e.svg,{viewBox:"0 0 24 24",children:(0,r.jsx)(e.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"</div>"})})})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"暴露设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#暴露设备",children:"#"}),"暴露设备"]}),`
`,(0,r.jsxs)(e.p,{children:["要使用 Zigbee 或其他需要访问设备的集成，您需要将相应的设备映射到容器中。确保运行容器的用户具有访问 ",(0,r.jsx)(e.code,{children:"/dev/tty*"})," 文件的正确权限，然后将设备映射添加到您的容器指令中："]}),`
`,(0,r.jsxs)(e.h3,{id:"优化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#优化",children:"#"}),"优化"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant Container 使用替代的内存分配库 ",(0,r.jsx)(e.a,{href:"http://jemalloc.net/",rel:"noopener noreferrer",target:"_blank",children:"jemalloc"}),"，以实现更好的内存管理和 Python 运行时加速。"]}),`
`,(0,r.jsxs)(e.p,{children:["由于所使用的 jemalloc 配置可能会在页大小大于 4K 的某些硬件（如某些特定的基于 ARM64 的 SoC）上引发问题，因此可以通过传入环境变量 ",(0,r.jsx)(e.code,{children:"DISABLE_JEMALLOC"}),"（任意值）来禁用它，例如："]}),`
`,(0,r.jsxs)(e.p,{children:["错误消息 ",(0,r.jsx)(e.code,{children:"<jemalloc>: Unsupported system page size"})," 是一个已知的迹象。"]}),`
`,(0,r.jsxs)(e.h2,{id:"社区提供的指南",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#社区提供的指南",children:"#"}),"社区提供的指南"]}),`
`,(0,r.jsxs)(e.p,{children:["你可以在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io/tags/c/51/installation",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上找到更多安装指南。"]}),`
`,(0,r.jsx)(e.p,{children:"社区按原样提供这些指南。其中一些安装方法比本页介绍的方法功能更受限。由于平台限制，某些集成（integration）可能无法工作。"})]})]})]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Finstallation%2Falternative.md"]={toc:[{id:"安装-home-assistant-operating-system",text:"安装 Home Assistant Operating System",depth:2},{id:"下载合适的镜像",text:"下载合适的镜像",depth:3},{id:"创建并配置虚拟机",text:"创建并配置虚拟机",depth:3},{id:"启动你的虚拟机",text:"启动你的虚拟机",depth:3},{id:"安装-home-assistant-container",text:"安装 Home Assistant Container",depth:2},{id:"synology-nas",text:"Synology NAS",depth:3},{id:"qnap-nas",text:"QNAP NAS",depth:3},{id:"社区说明",text:"社区说明",depth:3},{id:"重启-home-assistant",text:"重启 Home Assistant",depth:3},{id:"留出时间进行正常关闭",text:"留出时间进行正常关闭",depth:3},{id:"docker-compose",text:"Docker compose",depth:3},{id:"暴露设备",text:"暴露设备",depth:3},{id:"优化",text:"优化",depth:3},{id:"社区提供的指南",text:"社区提供的指南",depth:2}],title:"其他系统",headingTitle:"其他系统",frontmatter:{title:"其他系统",description:"在 Proxmox 或 VMware ESXi 等虚拟机管理程序上运行 Home Assistant，或在 Synology 或 QNAP NAS 的容器中运行。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",installation_type:"alternative",search:!1},description:"在 Proxmox 或 VMware ESXi 等虚拟机管理程序上运行 Home Assistant，或在 Synology 或 QNAP NAS 的容器中运行。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);