"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xlu"],{sRa(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"portainer",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#portainer",children:"#"}),"Portainer"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Portainer"})," 集成 用作 ",(0,i.jsx)(s.a,{href:"https://docs.portainer.io/api",rel:"noopener noreferrer",target:"_blank",children:"Portainer API"}),` 的接口。
Portainer 是一个轻量级管理 UI，可让您轻松管理 Docker 容器、镜像、网络和卷。它适用于每个 Docker 主机或 Swarm 集群。`]}),`
`,(0,i.jsx)(s.p,{children:"Portainer API 提供了一种管理 Docker 容器、镜像、网络和卷的方式。它允许您以编程方式与 Docker 主机或 Swarm 集群进行交互。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"在 Home Assistant 中配置 Portainer 之前，您需要准备以下几项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"已安装 Portainer，并拥有一个具有管理员权限的 Portainer 用户。"}),`
`,(0,i.jsx)(s.li,{children:"一个访问令牌（access token）。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"按照以下步骤创建 Portainer 访问令牌："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"登录您的 Portainer 实例。"}),`
`,(0,i.jsxs)(s.li,{children:["按照 ",(0,i.jsx)(s.a,{href:"https://docs.portainer.io/api/access",rel:"noopener noreferrer",target:"_blank",children:"Portainer 文档"}),"中的步骤创建访问令牌。"]}),`
`,(0,i.jsx)(s.li,{children:"复制生成的访问令牌并将其保存在安全的地方，后续步骤中会用到它。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Portainer service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=portainer",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=portainer",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Portainer"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"目前 Home Assistant 中支持以下设备类型："}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"状态"}),"：报告容器是否正在运行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"内存不足"}),"：当容器因内存耗尽而停止时报告问题。容器重新启动时会重置。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重启容器"}),"：重启容器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"暂停容器"}),"：暂停容器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"恢复容器"}),"：恢复容器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重建容器"}),"：通过拉取最新的已标记镜像来重建容器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"拉取镜像"}),"：下载容器配置的镜像，而不重建或重启容器，以便稍后重建时可以使用已下载的镜像。容器会继续运行旧镜像，直到被重建，因此其镜像更新在此之前保持可用。默认禁用。来自私有镜像仓库的镜像无法通过这种方式拉取；请改为重建容器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"清理未使用的镜像"}),"：从端点（endpoint）中移除未使用的 Docker 镜像。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"清理未使用的卷"}),"：从端点中移除未使用的 Docker 卷。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"清理构建缓存"}),"：从端点中移除未使用的 Docker 构建缓存。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"清理未使用的网络"}),"：从端点中移除未被任何容器使用的 Docker 网络。默认的 Docker 网络会被保留。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"更新堆栈（stack）"}),"：拉取最新镜像并重新部署堆栈。从 Git 仓库部署的堆栈会从该仓库重新部署。堆栈会保留其环境变量和设置。不适用于 Kubernetes 堆栈。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Docker 事件"}),"：当 Portainer 报告 Docker 容器生命周期事件（例如 ",(0,i.jsx)(s.code,{children:"start"}),"、",(0,i.jsx)(s.code,{children:"stop"}),"、",(0,i.jsx)(s.code,{children:"restart"}),"、",(0,i.jsx)(s.code,{children:"die"}),"、",(0,i.jsx)(s.code,{children:"pause"}),"、",(0,i.jsx)(s.code,{children:"unpause"}),"、",(0,i.jsx)(s.code,{children:"kill"}),"、",(0,i.jsx)(s.code,{children:"oom"})," 或 ",(0,i.jsx)(s.code,{children:"update"}),"），以及容器的健康检查状态发生变化（",(0,i.jsx)(s.code,{children:"health_status_healthy"}),"、",(0,i.jsx)(s.code,{children:"health_status_unhealthy"})," 或 ",(0,i.jsx)(s.code,{children:"health_status_starting"}),"）时触发。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.h4,{id:"容器传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#容器传感器",children:"#"}),"容器传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"状态"}),"：当前容器状态（例如 ",(0,i.jsx)(s.code,{children:"running"}),"、",(0,i.jsx)(s.code,{children:"exited"}),"、",(0,i.jsx)(s.code,{children:"paused"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"镜像"}),"：容器所基于的 Docker 镜像。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"CPU 使用率总计"}),"：容器消耗的 CPU 总时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"内存使用量"}),"：容器当前的内存使用量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"内存使用百分比"}),"：内存使用量占容器限制的百分比。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"内存限制"}),"：为容器配置的内存限制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"启动时间"}),"：容器上次启动的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重启次数"}),"：Docker 重启容器的次数，例如由于其重启策略。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上次退出代码"}),"：容器上次运行的退出代码，例如被终止时为 ",(0,i.jsx)(s.code,{children:"137"}),"。仅在容器未运行时报告，因为容器启动时 Docker 会将其重置为 ",(0,i.jsx)(s.code,{children:"0"}),"。默认禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"端点传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端点传感器",children:"#"}),"端点传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Docker 版本"}),"：主机上运行的 Docker 引擎版本。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"API 版本"}),"：主机上的 Docker API 版本。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"内核版本"}),"：主机操作系统的内核版本。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"操作系统"}),"：主机上运行的操作系统。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总内存"}),"：主机上可用的总内存。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总 CPU"}),"：主机上可用的 CPU 核心总数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"运行中的容器数"}),"：当前正在运行的容器数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"已停止的容器数"}),"：已停止的容器数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"已暂停的容器数"}),"：已暂停的容器数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容器总数"}),"：端点上的容器总数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"镜像数量"}),"：Docker 镜像总数。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"磁盘空间传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#磁盘空间传感器",children:"#"}),"磁盘空间传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["这些传感器默认禁用，因为在较慢的硬件上计算它们可能需要很长时间（参见",(0,i.jsx)(s.a,{href:"#data-updates",children:"数据更新"}),"）。这也适用于现有安装：升级时，集成会禁用这些传感器。请",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用"}),"您需要的传感器。已启用的磁盘空间传感器每 30 分钟更新一次。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容器磁盘使用总量"}),"：容器使用的磁盘空间总量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容器磁盘可回收空间"}),"：未运行的容器使用的磁盘空间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"镜像磁盘使用总量"}),"：镜像使用的磁盘空间总量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"镜像磁盘可回收空间"}),"：没有任何容器使用的镜像所占用的磁盘空间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"卷磁盘使用总量"}),"：卷使用的磁盘空间总量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"卷大小"}),"：单个卷使用的磁盘空间。对于其驱动程序不报告大小的卷，此值未知。"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"堆栈传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#堆栈传感器",children:"#"}),"堆栈传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"状态"}),"：堆栈是 ",(0,i.jsx)(s.code,{children:"active"})," 还是 ",(0,i.jsx)(s.code,{children:"inactive"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"类型"}),"：堆栈类型：",(0,i.jsx)(s.code,{children:"Compose"}),"、",(0,i.jsx)(s.code,{children:"Swarm"})," 或 ",(0,i.jsx)(s.code,{children:"Kubernetes"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容器数量"}),"：属于该堆栈的容器数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上次部署时间"}),"：堆栈上次部署或更新的时间，包括重新部署和 Git 自动更新。对于从未更新过的堆栈，这是其创建时间。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"容器"}),"：启动或停止单个 Docker 容器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"堆栈"}),"：启动或停止堆栈中的所有容器。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"镜像更新可用"}),"：显示容器是否有更新的镜像可用。安装更新会拉取最新镜像（显示其下载进度），然后用它重建容器。对于来自私有镜像仓库的镜像，Portainer 会自行拉取镜像，且不显示进度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"更新"}),"：显示正在运行的 Portainer 版本和最新版本，并带有指向其发行说明的链接。Portainer 本身无法从 Home Assistant 更新。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(s.p,{children:"以下示例展示了如何在 Home Assistant 自动化中使用 Portainer 集成。这些示例只是一个起点，您可以将其作为灵感来创建自己的自动化。"}),`
`,(0,i.jsxs)(s.h3,{id:"容器宕机时通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#容器宕机时通知",children:"#"}),"容器宕机时通知"]}),`
`,(0,i.jsx)(s.p,{children:"以下示例在容器宕机时向您的移动设备发送通知。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Container went down"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.container_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"exited"})]}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Container alert"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Container went down!"'})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"该集成会为 Portainer 服务器创建一个设备，并为每个 Portainer 端点（Docker 主机）创建一个设备。容器和堆栈作为子设备显示在其端点之下。如果容器属于某个堆栈，则它嵌套在该堆栈之下。"}),`
`,(0,i.jsxs)(s.h3,{id:"portainer-服务器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#portainer-服务器",children:"#"}),"Portainer 服务器"]}),`
`,(0,i.jsxs)(s.p,{children:["Portainer 实例本身是一个设备，为 Portainer 提供",(0,i.jsx)(s.strong,{children:"更新"}),"实体。"]}),`
`,(0,i.jsxs)(s.h3,{id:"端点",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端点",children:"#"}),"端点"]}),`
`,(0,i.jsx)(s.p,{children:"由 Portainer 管理的每个 Docker 主机都表示为一个端点设备，提供主机级信息，例如 Docker 版本、内存、CPU 和容器数量。"}),`
`,(0,i.jsxs)(s.h3,{id:"容器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#容器",children:"#"}),"容器"]}),`
`,(0,i.jsx)(s.p,{children:"每个 Docker 容器都是其端点或堆栈下的子设备。容器设备提供资源使用传感器、状态二进制传感器、重启按钮以及用于启动或停止容器的开关。"}),`
`,(0,i.jsxs)(s.h3,{id:"堆栈",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#堆栈",children:"#"}),"堆栈"]}),`
`,(0,i.jsx)(s.p,{children:"每个 Docker Compose 或 Swarm 堆栈都是其端点下的子设备。堆栈设备提供状态传感器、类型传感器、容器数量传感器、上次部署时间传感器、用于启动或停止整个堆栈的开关，以及用于更新它的按钮。"}),`
`,(0,i.jsxs)(s.p,{children:["Docker API 引擎版本需要等于或高于 1.44。旧版本已被",(0,i.jsx)(s.a,{href:"https://docs.docker.com/reference/api/engine/#deprecated-api-versions",rel:"noopener noreferrer",target:"_blank",children:"弃用"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成通常每 60 秒更新一次。Portainer 版本每 6 小时检查一次，因为 Portainer 每次检查都会在 GitHub 上查询最新版本。有关如何定义自定义轮询间隔的更详细步骤，请按照以下步骤操作。"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"#disk-space-sensors",children:"磁盘空间传感器"}),"每 30 分钟更新一次，且仅针对至少启用了其中一个传感器的端点进行更新。为了计算它们，Docker 会累加每个卷中的每个文件，这在较慢的硬件上可能需要几分钟。"]}),`
`,(0,i.jsxs)(s.h3,{id:"定义自定义轮询间隔",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自定义轮询间隔",children:"#"}),"定义自定义轮询间隔"]}),`
`,(0,i.jsx)(s.p,{children:"如果您想定义设备轮询数据的特定时间间隔，可以禁用默认的轮询间隔，并创建自己的轮询自动化。"}),`
`,(0,i.jsx)(s.p,{children:"要关闭默认轮询并创建自己的轮询自动化，请按照以下步骤操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成。"]}),`
`,(0,i.jsxs)(s.li,{children:["在集成条目上，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(s.strong,{children:"系统选项"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["关闭",(0,i.jsx)(s.strong,{children:"启用变更轮询"}),"，然后选择",(0,i.jsx)(s.strong,{children:"更新"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果 Home Assistant 要求您重启，请重启它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，并选择",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"添加您希望轮询数据时的触发器和条件。"}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"添加动作"}),"，选择",(0,i.jsx)(s.strong,{children:"按类型"}),"，选择",(0,i.jsx)(s.strong,{children:"执行动作"}),"，然后选择",(0,i.jsx)(s.strong,{children:"执行动作"}),"旁边的 ",(0,i.jsx)(s.strong,{children:"+"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"动作"}),"下，搜索并选择",(0,i.jsx)(s.a,{href:"/home-assistant/actions/homeassistant.update_entity/index.html",children:(0,i.jsx)(s.strong,{children:"更新实体"})}),"动作。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"要更新的实体"}),`下，选择您想要轮询的实体。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您只能选择实体。不支持区域、设备和标签。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"许多集成最多每 10 秒更新一次数据。如果您更频繁地轮询，Home Assistant 会等到 10 秒过后才会再次更新数据。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(s.p,{children:"目前，该集成不支持堆栈或边缘计算（Edge computing）。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"传感器不可用或集成超时"}),`
`,(0,i.jsxs)(s.h3,{id:"症状集成更新时超时",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成更新时超时",children:"#"}),"症状：集成更新时超时"]}),`
`,(0,i.jsx)(s.p,{children:"集成更新失败，或者您在日志中看到超时错误，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"Timed out fetching DF data for endpoint"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"Timeout fetching portainer data"})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Docker 通过累加每个卷中的每个文件来计算磁盘空间传感器。在磁盘较慢的低端硬件（例如 Raspberry Pi）上，这可能耗时过长从而导致超时。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"禁用"}),"该端点的",(0,i.jsx)(s.a,{href:"#disk-space-sensors",children:"磁盘空间传感器"}),"。一旦全部禁用，集成将停止为该端点获取磁盘空间数据。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果超时仍然存在，请通过",(0,i.jsx)(s.a,{href:"#defining-a-custom-polling-interval",children:"设置更长的轮询间隔"}),"来减少负载。"]}),`
`]}),`
`]}),`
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
`]}),`
`,(0,i.jsx)(s.p,{children:"移除集成后，请考虑删除 Portainer 访问令牌。"})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fportainer.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"事件",text:"事件",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"容器传感器",text:"容器传感器",depth:4},{id:"端点传感器",text:"端点传感器",depth:4},{id:"磁盘空间传感器",text:"磁盘空间传感器",depth:4},{id:"堆栈传感器",text:"堆栈传感器",depth:4},{id:"开关",text:"开关",depth:3},{id:"更新",text:"更新",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"容器宕机时通知",text:"容器宕机时通知",depth:3},{id:"支持的设备",text:"支持的设备",depth:2},{id:"portainer-服务器",text:"Portainer 服务器",depth:3},{id:"端点",text:"端点",depth:3},{id:"容器",text:"容器",depth:3},{id:"堆栈",text:"堆栈",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"定义自定义轮询间隔",text:"定义自定义轮询间隔",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状集成更新时超时",text:"症状：集成更新时超时",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Portainer",headingTitle:"Portainer",frontmatter:{title:"Portainer",ha_release:2025.1,ha_domain:"portainer",ha_integration_type:"service",ha_category:["NAS & servers"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@erwindouna"],ha_platforms:["binary_sensor","button","diagnostics","event","sensor","switch","update"],description:"有关如何将 Portainer 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Portainer 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);