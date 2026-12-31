"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["58k"],{U9(e,r,s){s.N(r);var i=s.r("X1"),o=s.r("l"),n=s.r("A");function c(e){let r={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",...o.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"docker-hub-速率限制",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker-hub-速率限制",children:"#"}),"Docker Hub 速率限制"]}),`
`,(0,i.jsxs)(r.h2,{id:"问题所在",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#问题所在",children:"#"}),"问题所在"]}),`
`,(0,i.jsxs)(r.p,{children:["Docker Hub 对从其容器仓库获取容器信息的频率施加了限制。更多详情，请参阅 ",(0,i.jsx)(r.a,{href:"https://docs.docker.com/docker-hub/download-rate-limit/",rel:"noopener noreferrer",target:"_blank",children:"Docker Hub 速率限制文档"}),"。"]}),`
`,(0,i.jsx)(r.p,{children:"Home Assistant 使用 Docker Hub 作为容器仓库。当您的 IP 地址被速率限制时，更新 Home Assistant 容器将会失败。"}),`
`,(0,i.jsxs)(r.h2,{id:"解决方法",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(r.p,{children:["如果您正在运行 watchtower 或类似的解决方案来保持容器为最新版本，请重新配置它们以降低检查频率。如果您运行的是 Supervised 安装方式，还应考虑将其完全移除，因为在 Supervisor 旁边运行其他软件是",(0,i.jsx)(r.a,{href:"/more-info/unsupported/software/",children:"不受支持的"}),"。"]}),`
`,(0,i.jsx)(r.p,{children:"完成上述操作后，您需要等待限制解除。这可能需要长达 6 小时的时间。"}),`
`,(0,i.jsx)(r.p,{children:"如果您与其他方共享 IP 地址，他们的使用情况也会影响到您。Supervisor 支持使用账户登录 Docker Hub。使用账户后，Supervisor 与 Docker Hub 之间的所有获取操作都会经过身份验证，因此不受匿名速率限制的约束。经过身份验证的用户同样会受到速率限制，但那是与您的账户绑定的专属限额。"}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsxs)(r.em,{children:["如果您没有 Docker Hub 账户，",(0,i.jsx)(r.a,{href:"https://hub.docker.com/signup",rel:"noopener noreferrer",target:"_blank",children:"可以在此处创建一个"}),"。"]})}),`
`,(0,i.jsx)(r.p,{children:"要在 Supervisor 中使用您的 Docker Hub 凭据："}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/supervisor_store/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/supervisor_store.svg",alt:"Open Settings > Apps > Install app in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["在屏幕右上角，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(r.strong,{children:"Registries"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["在打开的对话框中，选择 ",(0,i.jsx)(r.strong,{children:"Add new registry"}),"，输入 ",(0,i.jsx)(r.code,{children:"docker.io"})," 作为仓库地址，然后输入您的凭据："]}),`
 `,(0,i.jsxs)(r.p,{className:"img",children:[`
 `,(0,i.jsx)(r.img,{src:"/home-assistant/images/screenshots/supervisor_registry_dockerhub.png",alt:"在 Supervisor 面板中添加 Docker Hub 的身份验证。"}),`
 在 Supervisor 面板中添加 Docker Hub 的身份验证。
 `]}),`
`,(0,i.jsx)(n.P,{type:"note",title:"Note",children:(0,i.jsxs)(r.p,{children:[`
上面的截图可能显示 `,(0,i.jsx)(r.code,{children:"hub.docker.com"})," 作为仓库值，但正确的值是 ",(0,i.jsx)(r.code,{children:"docker.io"}),"。",(0,i.jsx)(r.code,{children:"hub.docker.com"})," 是用于浏览 Docker Hub 的网站，而 ",(0,i.jsx)(r.code,{children:"docker.io"})," 是 Supervisor 用于进行身份验证的仓库主机名。"]})}),`
`]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsxs)(r.em,{children:["如果您不想使用 UI，也可以通过 ",(0,i.jsx)(r.a,{href:"https://github.com/home-assistant/cli",rel:"noopener noreferrer",target:"_blank",children:"CLI"})," 来完成此操作"]})})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...o.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(c,{...e})}):c(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fmore-info%2Fdockerhub-rate-limit.md"]={toc:[{id:"问题所在",text:"问题所在",depth:2},{id:"解决方法",text:"解决方法",depth:2}],title:"Docker Hub 速率限制",headingTitle:"Docker Hub 速率限制",frontmatter:{title:"Docker Hub 速率限制",description:"Docker Hub 对拉取次数进行了速率限制。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Docker Hub 对拉取次数进行了速率限制。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:t})}}]);