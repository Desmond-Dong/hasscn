"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["opz"],{bn(s,i,e){e.N(i),e.d(i,{default:()=>g});var r=e.r("X1"),l=e.r("l"),n=e.p+"static/image/01.d0b84c2500.png",c=e.p+"static/image/02.b9c4d4d1ae.png",t=e.p+"static/image/03.0cda997f53.png",d=e.p+"static/image/04.1d56c0f09b.png",a=e.p+"static/image/05.7dd386a59d.png",h=e.p+"static/image/06.b5890ad326.png",x=e.p+"static/image/07.0fead34e61.png",j=e.p+"static/image/08.610f78a13f.png",o=e.p+"static/image/09.870261b2a4.png",p=e.p+"static/image/10.9e46790064.png";function m(s){let i={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...l.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"esxi-安装",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#esxi-安装",children:"#"}),"ESXi 安装"]}),`
`,(0,r.jsxs)(i.p,{children:["ESXi 使用的固件为 ",(0,r.jsx)(i.code,{children:"vmdk"})," 版本，在",(0,r.jsx)(i.a,{href:"/download.html",children:"下载页"}),"下载对应的 ",(0,r.jsx)(i.code,{children:"vmdk"})," 固件即可。"]}),`
`,(0,r.jsxs)(i.h2,{id:"操作步骤",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作步骤",children:"#"}),"操作步骤"]}),`
`,(0,r.jsxs)(i.blockquote,{children:[`
`,(0,r.jsxs)(i.p,{children:["图片来源：",(0,r.jsx)(i.a,{href:"https://sspai.com/post/72983",rel:"noopener noreferrer",target:"_blank",children:"通过 ESXi 安装 Home Assistant OS，必装插件推荐"}),"（少数派）"]}),`
`]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["在",(0,r.jsx)(i.a,{href:"/download.html",children:"下载页"}),"下载对应的 ",(0,r.jsx)(i.code,{children:"vmdk"})," 固件"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"登录 ESXi，新建虚拟机"}),`
`]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"新建虚拟机",src:n})}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["操作系统选择 ",(0,r.jsx)(i.code,{children:"Linux"})," → ",(0,r.jsx)(i.code,{children:"Debian 64 位"})]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"选择存储位置",src:c})}),`
`,(0,r.jsxs)(i.ol,{start:"3",children:[`
`,(0,r.jsx)(i.li,{children:"配置虚拟硬件"}),`
`]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"CPU 设置为 2 核、内存设置为 4 GB，删除默认硬盘"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"配置硬件",src:t})}),`
`,(0,r.jsxs)(i.ol,{start:"4",children:[`
`,(0,r.jsx)(i.li,{children:"添加硬盘 → 现有硬盘"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"添加现有硬盘",src:d})}),`
`,(0,r.jsxs)(i.ol,{start:"5",children:[`
`,(0,r.jsx)(i.li,{children:"创建目录并上传固件"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"上传 vmdk",src:a})}),`
`,(0,r.jsxs)(i.ol,{start:"6",children:[`
`,(0,r.jsx)(i.li,{children:"硬盘控制器改为 IDE 控制器 0"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"IDE 控制器",src:h})}),`
`,(0,r.jsxs)(i.ol,{start:"7",children:[`
`,(0,r.jsxs)(i.li,{children:["启动选项改为 ",(0,r.jsx)(i.strong,{children:"EFI"}),"（关键步骤，否则系统无法启动）"]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"引导改为 EFI",src:x})}),`
`,(0,r.jsxs)(i.ol,{start:"8",children:[`
`,(0,r.jsx)(i.li,{children:"保存配置并开机，看到 Home Assistant 字样与 IP 即安装成功"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"引导完成",src:j})}),`
`,(0,r.jsxs)(i.ol,{start:"9",children:[`
`,(0,r.jsxs)(i.li,{children:["浏览器访问 ",(0,r.jsx)(i.code,{children:"http://<IP>:8123"}),"，创建账户完成初始化"]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"初始化 1",src:o})}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{alt:"初始化 2",src:p})})]})}function g(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...l.R(),...s.components};return i?(0,r.jsx)(i,{...s,children:(0,r.jsx)(m,{...s})}):m(s)}g.__RSPRESS_PAGE_META={},g.__RSPRESS_PAGE_META["installations%2Fesxi.md"]={toc:[{id:"操作步骤",text:"操作步骤",depth:2}],title:"ESXi 安装",headingTitle:"ESXi 安装",frontmatter:{description:"在 VMware ESXi 虚拟机中安装 Home Assistant OS 极速版。 本页属于 Home Assistant 中文网文档内容，适合继续浏览相关安装、使用与进阶说明。"},description:"在 VMware ESXi 虚拟机中安装 Home Assistant OS 极速版。 本页属于 Home Assistant 中文网文档内容，适合继续浏览相关安装、使用与进阶说明。"}}}]);