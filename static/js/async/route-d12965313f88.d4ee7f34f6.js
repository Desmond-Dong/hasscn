"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kp"],{RS(e,s,d){d.N(s);var r=d.r("X1"),i=d.r("l"),n=d.r("A");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"onvif",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#onvif",children:"#"}),"ONVIF"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"ONVIF"})," 集成 允许您在 Home Assistant 中使用符合 ",(0,r.jsx)(s.a,{href:"https://www.onvif.org/",rel:"noopener noreferrer",target:"_blank",children:"ONVIF"})," Profile S 标准的设备。这需要已配置 ",(0,r.jsxs)(s.a,{href:"/home-assistant/integrations/ffmpeg/index.html",children:[(0,r.jsx)(s.code,{children:"ffmpeg"})," 集成"]}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 ONVIF device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=onvif",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=onvif",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"ONVIF"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(n.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
建议您在设备上专门为 Home Assistant 创建一个用户。对于当前的所有功能，创建一个标准用户即可。`})}),`
`,(0,r.jsxs)(s.h3,{id:"配置说明",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置说明",children:"#"}),"配置说明"]}),`
`,(0,r.jsx)(s.p,{children:"大多数 ONVIF 设备支持多个音频/视频配置文件（profile）。每个配置文件提供不同的图像质量，或者在 NVR 的情况下，对应单独连接的摄像头。此集成会为所有视频编码设置为 H.264 的兼容配置文件添加实体。通常，第一个配置文件具有最高质量，并且是默认使用的配置文件。不过，您可能希望使用较低质量的图像。您可以通过 Home Assistant 用户界面禁用不需要的实体。"}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(s.p,{children:"要为 ONVIF 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"如果配置了多个 ONVIF 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,r.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"选项"}),(0,r.jsx)(s.th,{children:"描述"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"RTSP 传输机制"}),(0,r.jsxs)(s.td,{children:["RTSP 传输协议。可选选项有：",(0,r.jsx)(s.code,{children:"tcp"}),"、",(0,r.jsx)(s.code,{children:"udp"}),"、",(0,r.jsx)(s.code,{children:"udp_multicast"}),"、",(0,r.jsx)(s.code,{children:"http"}),"。"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"额外 FFmpeg 参数"}),(0,r.jsxs)(s.td,{children:["传递给 ",(0,r.jsx)(s.code,{children:"ffmpeg"})," 的额外选项，例如图像质量或视频滤镜选项。更多详情请参阅 ",(0,r.jsxs)(s.a,{href:"/home-assistant/integrations/ffmpeg.html",children:[(0,r.jsx)(s.code,{children:"ffmpeg"})," 集成"]}),"。"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"使用挂钟时间作为时间戳"}),(0,r.jsx)(s.td,{children:"重写摄像头的时间戳。这可能有助于解决 Wi-Fi 摄像头或某些品牌摄像头（例如 EZVIZ）的播放或崩溃问题。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"启用 Webhooks"}),(0,r.jsx)(s.td,{children:"如果设备支持通过 Webhook 进行通知，集成将尝试设置 Webhook。禁用此选项可强制回退到尝试 PullPoint（如果设备支持）。"})]})]})]}),`
`,(0,r.jsxs)(s.h4,{id:"快照",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快照",children:"#"}),"快照"]}),`
`,(0,r.jsx)(s.p,{children:"某些摄像头在较大的流尺寸下无法生成可用的快照。"}),`
`,(0,r.jsx)(s.p,{children:"默认情况下，集成只会为第一个 H264 配置文件启用摄像头实体。如果您无法获得可用的快照："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果其他配置文件还有可用的摄像头实体，请尝试启用这些实体。"}),`
`,(0,r.jsxs)(s.li,{children:["将 ",(0,r.jsx)(s.code,{children:"额外 FFmpeg 参数"})," 设置为 ",(0,r.jsx)(s.code,{children:"-pred 1 -ss 00:00:05 -frames:v 1"}),"，使快照在流开始 5 秒后拍摄。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"支持的事件和传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的事件和传感器",children:"#"}),"支持的事件和传感器"]}),`
`,(0,r.jsx)(s.p,{children:"此集成使用 ONVIF pullpoint 订阅 API 将事件处理为实体，并自动添加到 Home Assistant。下面列出了当前支持的事件主题及其创建的实体。"}),`
`,(0,r.jsxs)(s.p,{children:["为帮助开发此集成，请为 ",(0,r.jsx)(s.code,{children:"homeassistant.components.onvif"})," 启用 ",(0,r.jsx)(s.code,{children:"info"})," 级别日志记录，并在 GitHub 上为任何显示 ",(0,r.jsx)(s.em,{children:'"No registered handler for event"'})," 的消息创建 issue。"]}),`









































































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"主题"}),(0,r.jsx)(s.th,{children:"实体类型"}),(0,r.jsx)(s.th,{children:"设备类别"}),(0,r.jsx)(s.th,{children:"描述"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"移动报警"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"移动"}),(0,r.jsx)(s.td,{children:"通用移动报警。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"区域检测"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"移动"}),(0,r.jsx)(s.td,{children:"多边形区域检测，判断场景中的每个对象是在多边形内部还是外部。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"单元移动检测"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"移动"}),(0,r.jsx)(s.td,{children:"基于单元的移动检测，通过在视频源上放置网格并检测变化来确定。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"人形检测"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"移动"}),(0,r.jsx)(s.td,{children:"通过摄像头端识别算法检测人形。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"移动区域检测器"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"移动"}),(0,r.jsx)(s.td,{children:"检测指定移动区域内的任何移动。该规则针对由多边形定义的区域进行配置。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"检测到声音"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"声音"}),(0,r.jsx)(s.td,{children:"设备检测到声音。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"数字输入"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"无"}),(0,r.jsx)(s.td,{children:"设备上的数字输入被触发。已知 Amcrest 在 AD410 上将其用作门铃按钮。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"继电器触发"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"无"}),(0,r.jsx)(s.td,{children:"设备继电器输出被触发。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"图像过于模糊"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"故障"}),(0,r.jsx)(s.td,{children:"设备报告图像模糊。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"图像过暗"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"故障"}),(0,r.jsx)(s.td,{children:"设备报告图像过暗。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"图像过亮"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"故障"}),(0,r.jsx)(s.td,{children:"设备报告图像过亮。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"全局场景变化"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"故障"}),(0,r.jsx)(s.td,{children:"设备报告大部分视频内容发生变化。原因可能是摄像头移动或遮挡等破坏行为。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"破坏检测器"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"故障"}),(0,r.jsx)(s.td,{children:"检测对图像传感器的任何破坏行为。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"存储故障"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"故障"}),(0,r.jsx)(s.td,{children:"设备存储故障。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"录制任务状态"}),(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{children:"无"}),(0,r.jsx)(s.td,{children:"设备是否正在主动录制。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"越线检测"}),(0,r.jsx)(s.td,{children:"事件"}),(0,r.jsx)(s.td,{children:"移动"}),(0,r.jsx)(s.td,{children:"有对象越过了已配置的线。目前支持 Ajax 摄像头。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"处理器使用率"}),(0,r.jsx)(s.td,{children:"传感器"}),(0,r.jsx)(s.td,{children:"百分比"}),(0,r.jsx)(s.td,{children:"设备处理器使用率。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"上次重启"}),(0,r.jsx)(s.td,{children:"传感器"}),(0,r.jsx)(s.td,{children:"时间戳"}),(0,r.jsx)(s.td,{children:"设备上次重启的时间。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"上次重置"}),(0,r.jsx)(s.td,{children:"传感器"}),(0,r.jsx)(s.td,{children:"时间戳"}),(0,r.jsx)(s.td,{children:"设备上次重置的时间。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"上次时钟同步"}),(0,r.jsx)(s.td,{children:"传感器"}),(0,r.jsx)(s.td,{children:"时间戳"}),(0,r.jsx)(s.td,{children:"设备时钟上次同步的时间。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"上次备份"}),(0,r.jsx)(s.td,{children:"传感器"}),(0,r.jsx)(s.td,{children:"时间戳"}),(0,r.jsx)(s.td,{children:"上次获取设备配置备份的时间。"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["事件实体没有开或关状态。每当设备报告该事件时，实体会将其状态更新为上次触发的时间，并将其 ",(0,r.jsx)(s.code,{children:"event_type"})," 属性设置为 ",(0,r.jsx)(s.code,{children:"triggered"}),"。要在自动化中使用事件实体，请将其选为目标，选择",(0,r.jsxs)(s.a,{href:"/home-assistant/triggers/event.received/index.html",children:[(0,r.jsx)(s.strong,{children:"收到事件"}),"触发器"]}),"，并选择 ",(0,r.jsx)(s.code,{children:"triggered"})," 事件类型。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您在使用此传感器时遇到问题，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/ffmpeg/index.html#troubleshooting",children:"故障排除部分"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"支持的开关",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的开关",children:"#"}),"支持的开关"]}),`
`,(0,r.jsx)(s.p,{children:"此集成使用 ONVIF 辅助命令和成像服务，通过开关实体向摄像头发送某些设置和信息。下面列出了当前支持的开关。"}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"名称"}),(0,r.jsx)(s.th,{children:"实体名称"}),(0,r.jsx)(s.th,{children:"描述"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"红外灯"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ir_lamp"})}),(0,r.jsxs)(s.td,{children:["通过 ",(0,r.jsx)(s.code,{children:"IrCutFilter"})," ONVIF 成像设置打开和关闭红外灯。"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"自动对焦"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"autofocus"})}),(0,r.jsxs)(s.td,{children:["通过 ",(0,r.jsx)(s.code,{children:"AutoFocusMode"})," ONVIF 成像设置打开和关闭自动对焦。"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"雨刷"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"wiper"})}),(0,r.jsxs)(s.td,{children:["通过 ",(0,r.jsx)(s.code,{children:"Wiper"})," ONVIF 辅助命令打开和关闭镜头雨刷。"]})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"症状错误消息no-usable-cameras-were-found未找到可用的摄像头",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状错误消息no-usable-cameras-were-found未找到可用的摄像头",children:"#"}),'症状：错误消息："No usable cameras were found"（未找到可用的摄像头）']}),`
`,(0,r.jsx)(s.p,{children:'ONVIF 集成显示错误消息 "No usable cameras were found"。'}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"更新摄像头配置，使其至少输出一个 H.264 格式（而非 H.265）的视频流。一种做法是将辅助流设置为 H.264，同时将主流保留为默认的 H.265。"}),`
`,(0,r.jsxs)(s.h4,{id:"原因",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#原因",children:"#"}),"原因"]}),`
`,(0,r.jsx)(s.p,{children:"许多较新的摄像头，尤其是那些分辨率较高、能从 H.265 改进的视频编码中受益的摄像头，默认支持 H.265 (HEVC)，而 ONVIF 集成在查找摄像头时寻找的是 H.264 (AVC) 视频流。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fonvif.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置说明",text:"配置说明",depth:3},{id:"选项",text:"选项",depth:2},{id:"快照",text:"快照",depth:4},{id:"支持的事件和传感器",text:"支持的事件和传感器",depth:3},{id:"支持的开关",text:"支持的开关",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状错误消息no-usable-cameras-were-found未找到可用的摄像头",text:'症状：错误消息："No usable cameras were found"（未找到可用的摄像头）',depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"原因",text:"原因",depth:4}],title:"ONVIF",headingTitle:"ONVIF",frontmatter:{title:"ONVIF",ha_release:.47,ha_domain:"onvif",ha_integration_type:"device",ha_category:["Cameras"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@jterrace"],ha_platforms:["binary_sensor","button","camera","diagnostics","event","sensor","switch"],description:"关于如何在 Home Assistant 中集成 ONVIF 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 ONVIF 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},d.d(s,{},{default:h})}}]);