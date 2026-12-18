"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5fjp"],{Sg(e,i,c){c.N(i);var s=c.r("X1"),n=c.r("l"),r=c.r("A");function d(e){let i={a:"a",blockquote:"blockquote",code:"code",h1:"h1",hr:"hr",p:"p",...n.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(i.h1,{id:"-changelog",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-changelog",children:"#"}),"✨ Changelog"]}),`
`,(0,s.jsxs)(i.blockquote,{children:[`
`,(0,s.jsx)(i.p,{children:"📝 本页记录 Home Assistant OS 极速版除官方更新外的所有优化与变更。由于系统版本号与官方同步，部分更新将在下一个 OTA 版本（或全新安装时）生效，非实时生效。"}),`
`]}),`
`,(0,s.jsxs)(i.blockquote,{children:[`
`,(0,s.jsx)(i.p,{children:"📝 有些更新并非一开始没有优化到位，是随着官方的升级导致的一些对国内使用有影响的内容需要重新优化"}),`
`]}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2026年10月17日",children:(0,s.jsxs)(i.p,{children:[`
🔄 优化：将`,(0,s.jsx)(i.code,{children:"默认应用源"}),"由 Gitee 更换至 ",(0,s.jsx)(i.code,{children:"GitCode"}),"，因 Gitee 的 ",(0,s.jsx)(i.code,{children:"WAF"})," 会胡乱阻止用户 IP，导致应用商店空白或拉不到内容"]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2026年10月8日",children:(0,s.jsxs)(i.p,{children:[`
❌ 优化：移除 `,(0,s.jsx)(i.code,{children:"HACS 自动安装"}),"，自官方 ",(0,s.jsx)(i.code,{children:"2026年11月"})," 版本起已内置 HACS，无需再自动安装"]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2026年5月16日",children:(0,s.jsx)(i.p,{children:`
📦 优化：增加完整镜像包版本，提升新用户安装与初始化的体验`})}),`
`,(0,s.jsx)(r.P,{type:"info",title:"2026年4月26日",children:(0,s.jsx)(i.p,{children:`
🐳 优化：更新 Docker 镜像，兼容新版 Docker 环境`})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2025年10月7日",children:(0,s.jsxs)(i.p,{children:[`
🛠️🇨🇳 优化：增加`,(0,s.jsx)(i.code,{children:"Beta"}),"通道，方便尝鲜用户可以跟",(0,s.jsx)(i.code,{children:"官方稳定版"}),"同步，默认版本不受影响，还是保留一个月一次的更新频率"]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2025年9月30日",children:(0,s.jsxs)(i.p,{children:[`
🐳🇨🇳 优化：因公共镜像源的限制与不稳定，将主要的系统镜像地址迁移至`,(0,s.jsx)(i.code,{children:"自有服务器"})]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2025年9月19日",children:(0,s.jsxs)(i.p,{children:[`
🔗🇨🇳 优化：因官方代码添加，修正一处`,(0,s.jsx)(i.code,{children:"默认镜像"}),"地址链接"]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2025年9月17日",children:(0,s.jsxs)(i.p,{children:[`
🔄 优化：因原服务器赞助商停机，新服务器赞助更有保障，`,(0,s.jsx)(i.code,{children:"商业使用"}),`将不再受限
🔄 优化：下一个系统版本会将商业限制改成赞助商致谢`]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2025年8月19日",children:(0,s.jsxs)(i.p,{children:[`
🚦🇨🇳 优化：移除一处`,(0,s.jsx)(i.code,{children:"加载项的的定义"}),"，提升启动运行速度"]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2025年8月6日",children:(0,s.jsxs)(i.p,{children:[`
🛠️🇨🇳 优化：将 OS 错误日志上报切换至国内`,(0,s.jsx)(i.code,{children:"自有服务器"})]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2025年7月10日",children:(0,s.jsxs)(i.p,{children:[`
🐳🇨🇳 优化：将加载项构建隔离镜像 `,(0,s.jsx)(i.code,{children:"docker.io/library/docker"})," 迁移至 ",(0,s.jsx)(i.code,{children:"docker.m.daocloud.io/library/docker"}),"，加速构建体验"]})}),`
`,(0,s.jsx)(r.P,{type:"info",title:"2025年6月18日",children:(0,s.jsxs)(i.p,{children:[`
🐳 新增：在系统底层集成 `,(0,s.jsx)(i.a,{href:"https://github.com/dongyubin/DockerHub",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(i.code,{children:"docker hub"})})," 镜像，显著提升国外加载项的安装成功率"]})}),`
`,(0,s.jsx)(r.P,{type:"note",title:"2025年6月8日",children:(0,s.jsxs)(i.p,{children:[`
⏰ 优化：将系统终端默认时区调整为 `,(0,s.jsx)(i.code,{children:"Asia/Shanghai"})]})}),`
`,(0,s.jsx)(r.P,{type:"warning",title:"2025年4月24日",children:(0,s.jsxs)(i.p,{children:[`
⚠️ 新增：系统终端页面增加`,(0,s.jsx)(i.code,{children:"商业使用限制"}),"声明"]})}),`
`,(0,s.jsx)(r.P,{type:"warning",title:"2025年4月12日",children:(0,s.jsx)(i.p,{children:`
⚡ 优化：HACS 极速版下载逻辑，优先检测公网网络，仅在可用时进行下载`})}),`
`,(0,s.jsx)(r.P,{type:"warning",title:"2025年4月8日",children:(0,s.jsxs)(i.p,{children:[`
⏳ 优化：将系统默认时间同步服务器由 `,(0,s.jsx)(i.code,{children:"time.cloudflare.com"})," 迁移至国内 ",(0,s.jsx)(i.code,{children:"cn.ntp.org.cn"})]})}),`
`,(0,s.jsx)(r.P,{type:"info",title:"2025年4月7日",children:(0,s.jsxs)(i.p,{children:[`
🚀 优化：内置 HACS 极速版下载源由 GitHub 切换至`,(0,s.jsx)(i.code,{children:"自有服务器"}),"，下载速度大幅提升"]})}),`
`,(0,s.jsx)(r.P,{type:"tip",title:"2025年4月5日",children:(0,s.jsx)(i.p,{children:`
🔒 修复：解决证书不一致导致无法 OTA 的问题`})}),`
`,(0,s.jsxs)(r.P,{type:"tip",title:"2025年4月1日",children:[(0,s.jsx)(i.p,{children:`
🗜️ 新增：系统底层支持解压 zip 文件（支持预装集成时自动解压）`}),(0,s.jsxs)(i.p,{children:["🛡️ 优化：网络检测服务迁移至",(0,s.jsx)(i.code,{children:"国内"}),"自购服务器（阿里云）"]}),(0,s.jsxs)(i.p,{children:["🏫 优化：镜像拉取服务迁移至",(0,s.jsx)(i.a,{href:"https://mirror.nju.edu.cn/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(i.code,{children:"南京大学"})}),"节点"]}),(0,s.jsxs)(i.p,{children:["🔄 优化：OTA 升级服务全面迁移",(0,s.jsx)(i.code,{children:"至国"}),"内自购服务器（阿里云）"]}),(0,s.jsxs)(i.p,{children:["⚡ 优化：系统下载地址优化至",(0,s.jsx)(i.code,{children:"国内"}),"高速节点"]}),(0,s.jsxs)(i.p,{children:["❌ 优化：移除不稳定的 ",(0,s.jsx)(i.code,{children:"官方加载项源"})]}),(0,s.jsxs)(i.p,{children:["❌ 优化：移除不稳定的 ",(0,s.jsx)(i.code,{children:"官方社区源"})]}),(0,s.jsxs)(i.p,{children:["❌ 优化：移除不稳定的 ",(0,s.jsx)(i.code,{children:"Music Assistant 源"})]}),(0,s.jsxs)(i.p,{children:["❌ 优化：移除不稳定的 ",(0,s.jsx)(i.code,{children:"ESP Home 源"})]}),(0,s.jsxs)(i.p,{children:["✅ 新增：添加经过全面优化与汉化的 ",(0,s.jsx)(i.a,{href:"/addoncn.html",children:(0,s.jsx)(i.code,{children:"默认加载项源"})}),"（上述移除内容均已包含在内）"]})]}),`
`,(0,s.jsx)(i.hr,{}),`
`,(0,s.jsx)(r.P,{type:"note",title:"Note",children:(0,s.jsx)(i.p,{children:`
🚩 感谢每一位支持和参与的朋友，未来我们一起见证更多精彩！`})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...n.R(),...e.components};return i?(0,s.jsx)(i,{...e,children:(0,s.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["Changelog.md"]={toc:[],title:"✨ Changelog",headingTitle:"✨ Changelog",frontmatter:{layout:"doc",description:"Home Assistant OS 极速版的更新日志，记录除官方更新外的所有优化与变更。 本页属于 Home Assistant 中文网文档内容，适合继续浏览相关安装、使用与进阶说明。"},description:"Home Assistant OS 极速版的更新日志，记录除官方更新外的所有优化与变更。 本页属于 Home Assistant 中文网文档内容，适合继续浏览相关安装、使用与进阶说明。"},c.d(i,{},{default:l})}}]);