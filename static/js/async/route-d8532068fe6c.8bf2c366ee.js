"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["6st"],{vs(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"camera",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#camera",children:"#"}),"Camera"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"摄像头（Camera）"}),"集成允许您在 Home Assistant 中使用 IP 摄像头。"]}),`
`,(0,i.jsxs)(t.P,{type:"note",title:"Note",children:[(0,i.jsxs)(s.p,{children:[`
`,(0,i.jsx)(s.strong,{children:"构建块集成"})]}),(0,i.jsx)(s.p,{children:"此 camera 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,i.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 camera 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,i.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 camera 构建块所提供的功能。"})]}),`
`,(0,i.jsxs)(s.h2,{id:"视频流",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频流",children:"#"}),"视频流"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的摄像头支持，并且已设置",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/stream.html",children:(0,i.jsx)(s.code,{children:"stream"})}),"集成，您将能够在前端以及受支持的媒体播放器上播放摄像头的视频流。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Preload stream"})," 选项会在 Home Assistant 启动时开启摄像头画面，并持续保持视频流活跃。这可以降低在前端打开视频流时的延迟，以及使用 ",(0,i.jsx)(s.code,{children:"play_stream"})," 动作或 Google Home 集成时的延迟。不过，它会占用您机器上更多的资源，因此如果您计划使用此功能，建议检查 CPU 使用率。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/camera/preload-stream.png",alt:"Screenshot showing Preload Stream option in Home Assistant front end."}),`
  示例显示摄像头对话框中的 Preload Stream 选项。
`]}),`
`,(0,i.jsxs)(s.h3,{id:"观看实时视频流",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#观看实时视频流",children:"#"}),"观看实时视频流"]}),`
`,(0,i.jsx)(s.p,{children:"要观看摄像头的实时视频流，请选择该摄像头，例如在您的仪表盘上。摄像头对话框会打开并播放视频流。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在较大的屏幕上，对话框的宽度会根据图片在您屏幕上的显示效果而定。"}),`
`,(0,i.jsx)(s.li,{children:"在小屏幕（如手机）上，对话框从底部打开并使用屏幕的整个高度。图片位于中间，周围有黑边，您可以放大整个区域。"}),`
`,(0,i.jsx)(s.li,{children:"对话框打开时，您设备的屏幕会保持常亮。某些浏览器不允许这样做，例如在您未使用 HTTPS 或省电模式开启时。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"使用播放器控件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用播放器控件",children:"#"}),"使用播放器控件"]}),`
`,(0,i.jsx)(s.p,{children:"当您将鼠标移到图片上或点击图片时，控件会显示出来，并在 3 秒后再次隐藏。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["状态：在图片顶部，状态显示为",(0,i.jsx)(s.strong,{children:"正在连接"}),"、",(0,i.jsx)(s.strong,{children:"实时"}),"、",(0,i.jsx)(s.strong,{children:"不可用"}),"或",(0,i.jsx)(s.strong,{children:"已断开连接"}),"。如果视频流不是实时的，状态会保持可见。要查看视频流的连接方式，请选择该状态。详情请参阅",(0,i.jsx)(s.a,{href:"#checking-the-stream-connection",children:"检查视频流连接"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"静音"}),"[mdi:volume-high]或",(0,i.jsx)(s.strong,{children:"取消静音"}),"[mdi:volume-off]：关闭或打开摄像头的声音。仅当视频流有声音时才会显示此按钮。声音关闭时，该按钮会保持可见。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"画中画"}),"[mdi:picture-in-picture-bottom-right]：在一个小窗口中显示视频流，该窗口会保持在其他窗口之上。这也适用于只显示静态图片的摄像头。仅当您的浏览器支持画中画时才会显示此按钮。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"全屏"}),"[mdi:fullscreen]：在全屏显示视频流。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"播放"}),"[mdi:play]：如果视频流已暂停（例如因为您的浏览器没有自动启动它），请选择",(0,i.jsx)(s.strong,{children:"播放"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"在 Android 上的 Home Assistant 应用中，应用可以在其自带的播放器中播放 HLS 视频流。此时此处描述的控件和缩放功能不可用。"}),`
`,(0,i.jsxs)(s.h4,{id:"放大图片",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#放大图片",children:"#"}),"放大图片"]}),`
`,(0,i.jsx)(s.p,{children:"要更详细地查看图片的某一部分，请放大："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在触摸屏上，用两根手指捏合。"}),`
`,(0,i.jsxs)(s.li,{children:["使用鼠标或触控板时，按住 ",(0,i.jsx)(s.kbd,{children:"Ctrl"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"）并滚动。在触控板上，您也可以捏合。不按 ",(0,i.jsx)(s.kbd,{children:"Ctrl"})," 或 ",(0,i.jsx)(s.kbd,{children:"Cmd"})," 滚动会滚动页面，播放器会显示提示。"]}),`
`,(0,i.jsx)(s.li,{children:"双击图片中的某一点即可放大该处。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["放大后，拖动图片即可移动。一个小地图会显示您正在查看图片的哪一部分。要缩小，请选择",(0,i.jsx)(s.strong,{children:"重置缩放"}),"[mdi:magnify-minus-outline]，或再次双击图片。"]}),`
`,(0,i.jsxs)(s.h4,{id:"检查视频流连接",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查视频流连接",children:"#"}),"检查视频流连接"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 可以通过不同方式播放摄像头视频流。它会从最可靠的连接开始，一旦更快的连接就绪就切换过去。要查看当前使用的连接，请选择图片顶部的状态。",(0,i.jsx)(s.strong,{children:"视频流连接"}),"对话框会打开。"]}),`
`,(0,i.jsxs)(s.p,{children:["对话框列出了摄像头支持的连接。正在使用的连接显示",(0,i.jsx)(s.strong,{children:"使用中"}),"。Home Assistant 正在切换到的连接显示",(0,i.jsx)(s.strong,{children:"正在连接"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"WebRTC"}),"：延迟最低的实时视频，通常低于一秒。视频从摄像头到您的设备采用最直接的路径，当您不在家时可能需要额外的网络设置。要通过摄像头",(0,i.jsx)(s.a,{href:"#talking-through-a-camera",children:"通话"}),`需要 WebRTC。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果您使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"}),"，它可以在您不在家时帮助 WebRTC 建立连接。此时 WebRTC 会显示",(0,i.jsx)(s.strong,{children:"由 Home Assistant Link 增强"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"HLS"}),"：视频以短片段的形式通过 Home Assistant 发送。它几乎适用于所有网络和设备，但会延迟几秒。在 WebRTC 连接期间或 WebRTC 不可用时使用 HLS。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"MJPEG"}),"：一系列静态图片，没有声音。当摄像头没有视频流或其他连接失败时使用 MJPEG。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["摄像头不支持的连接会列在",(0,i.jsx)(s.strong,{children:"此摄像头不支持"}),"之下。"]}),`
`,(0,i.jsx)(s.p,{children:"如果视频流无法播放，对话框还会显示原因。例如，摄像头不可用、与 Home Assistant 的连接丢失，或视频流无法启动，因此改为显示静态图片。"}),`
`,(0,i.jsxs)(s.h2,{id:"双向音频",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#双向音频",children:"#"}),"双向音频"]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Labs 预览",children:(0,i.jsxs)(s.p,{children:[`
需要`,(0,i.jsx)(s.strong,{children:"双向音频"})," Labs 预览功能。请在",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open Settings > System > Labs in your Home Assistant instance."})}),"中启用它。"]})}),`
`,(0,i.jsxs)(s.p,{children:["通过双向音频，您可以在观看摄像头的实时视频流时与摄像头或门铃附近的人通话。例如，您可以通过手机应答前门的访客。Home Assistant 会将您麦克风的声音发送到摄像头的扬声器。只有在您选择",(0,i.jsx)(s.strong,{children:"开始通话"}),"后才会使用您的麦克风，默认情况下绝不会使用。"]}),`
`,(0,i.jsxs)(s.h3,{id:"通过摄像头通话",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过摄像头通话",children:"#"}),"通过摄像头通话"]}),`
`,(0,i.jsx)(s.p,{children:"前提条件："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"摄像头或门铃支持双向音频。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["摄像头的集成支持双向音频，例如 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/matter/index.html",children:"Matter"}),"、",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/reolink/index.html",children:"Reolink"})," 或 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/ring/index.html",children:"Ring"}),"。某些集成有额外要求，请查看您的摄像头集成的文档。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"Home Assistant 能够使用 WebRTC 播放摄像头视频流。"}),`
`,(0,i.jsxs)(s.p,{children:["如果摄像头的集成支持 WebRTC（例如 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/matter/index.html",children:"Matter"})," 或 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/ring/index.html",children:"Ring"}),"），或者已设置",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/go2rtc/index.html",children:(0,i.jsx)(s.code,{children:"go2rtc"})}),"集成，则属于这种情况。在 Home Assistant Operating System 和 Home Assistant Container 上，如果您的配置包含",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,i.jsx)(s.code,{children:"default_config"})}),"，则默认会设置 ",(0,i.jsx)(s.code,{children:"go2rtc"}),"。如果您看到",(0,i.jsx)(s.strong,{children:"开始通话"}),"按钮，则说明已满足此要求。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"您通过以下方式之一打开 Home Assistant："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在浏览器或 Home Assistant 应用中，使用 HTTPS 地址。浏览器只允许通过安全连接访问麦克风。"}),`
`,(0,i.jsx)(s.li,{children:"在 iPhone 或 iPad 上的 Home Assistant 应用中，版本为 2026.10.3 或更高。该应用也支持通过 HTTP 进行双向音频。"}),`
`,(0,i.jsx)(s.li,{children:"在 Android 上的 Home Assistant 应用中，版本为 2026.12.1 或更高。该应用也支持通过 HTTP 进行双向音频。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"要通过摄像头通话："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"打开摄像头的更多信息对话框。例如，在仪表盘上选择该摄像头。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在实时视频流下方，选择",(0,i.jsx)(s.strong,{children:"开始通话"}),"。第一次执行此操作时，您的浏览器或应用会请求使用麦克风的权限。请允许访问。"]}),`
`,(0,i.jsxs)(s.p,{children:["按钮会变为",(0,i.jsx)(s.strong,{children:"停止通话"}),"。摄像头附近的人现在可以听到您的声音。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["完成后，选择",(0,i.jsx)(s.strong,{children:"停止通话"}),"。关闭实时视频流时，麦克风也会关闭。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"摄像头状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头状态",children:"#"}),"摄像头状态"]}),`
`,(0,i.jsx)(s.p,{children:"摄像头可以具有以下状态。并非所有摄像头集成都支持所有状态。每一项都显示您在 Home Assistant 界面中看到的标签，以及 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"录制中"}),"（",(0,i.jsx)(s.code,{children:"recording"}),"）：摄像头报告它正在录制视频。此状态优先于视频流。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"视频流中"}),"（",(0,i.jsx)(s.code,{children:"streaming"}),"）：摄像头报告它正在播放实时视频，但未在录制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空闲"}),"（",(0,i.jsx)(s.code,{children:"idle"}),"）：摄像头报告它既未录制也未播放视频流。不报告这两种情况的摄像头始终显示此状态，即使您正在观看其实时画面。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"不可用"}),"（",(0,i.jsx)(s.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"测试是否正常工作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试是否正常工作",children:"#"}),"测试是否正常工作"]}),`
`,(0,i.jsxs)(s.p,{children:["测试您是否正确设置了 ",(0,i.jsx)(s.code,{children:"camera"})," 平台的一种方法是使用",(0,i.jsx)(s.strong,{children:"工具"}),"中的",(0,i.jsx)(s.strong,{children:"动作"}),"。从",(0,i.jsx)(s.strong,{children:"动作"}),"下拉菜单中选择您的动作，在",(0,i.jsx)(s.strong,{children:"数据"}),"字段中输入类似下方示例的内容，然后选择",(0,i.jsx)(s.strong,{children:"执行动作"}),"。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" camera.living_room_camera"})]})})})}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"不显示 Start talking 按钮"}),`
`,(0,i.jsxs)(s.h3,{id:"症状实时视频流下方没有开始通话按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状实时视频流下方没有开始通话按钮",children:"#"}),"症状：实时视频流下方没有“开始通话”按钮"]}),`
`,(0,i.jsxs)(s.p,{children:["当您打开摄像头的实时视频流时，没有",(0,i.jsx)(s.strong,{children:"开始通话"}),"按钮。"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"只有当以下所有条件都满足时，该按钮才会出现："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["已启用",(0,i.jsx)(s.strong,{children:"双向音频"})," Labs 功能。"]}),`
`,(0,i.jsx)(s.li,{children:"摄像头及其集成支持双向音频。"}),`
`,(0,i.jsx)(s.li,{children:"Home Assistant 能够使用 WebRTC 播放摄像头视频流。"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要让按钮出现："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["确保在",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open Settings > System > Labs in your Home Assistant instance."})}),"中已启用",(0,i.jsx)(s.strong,{children:"双向音频"}),"预览功能。"]}),`
`,(0,i.jsx)(s.li,{children:"查看您的摄像头集成的文档，确认它是否支持双向音频。"}),`
`,(0,i.jsxs)(s.li,{children:["确保 Home Assistant 能够使用 WebRTC 播放摄像头视频流。在 Home Assistant Operating System 和 Home Assistant Container 上，",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/go2rtc/index.html",children:"go2rtc"}),"集成为您的摄像头提供 WebRTC。如果您的配置包含",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,i.jsx)(s.code,{children:"default_config"})}),"，它会自动设置。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当所有这些条件都满足时，下次打开摄像头的更多信息对话框时，",(0,i.jsx)(s.strong,{children:"开始通话"}),"按钮就会出现。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"连接不安全，无法选择 Start talking"}),`
`,(0,i.jsxs)(s.h3,{id:"症状您的浏览器阻止了麦克风因为您与-home-assistant-的连接未使用-https-进行安全保护",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状您的浏览器阻止了麦克风因为您与-home-assistant-的连接未使用-https-进行安全保护",children:"#"}),"症状：“您的浏览器阻止了麦克风，因为您与 Home Assistant 的连接未使用 HTTPS 进行安全保护。”"]}),`
`,(0,i.jsxs)(s.p,{children:["无法选择",(0,i.jsx)(s.strong,{children:"开始通话"}),"按钮。当您悬停或点击该按钮时，它会显示消息“您的浏览器阻止了麦克风，因为您与 Home Assistant 的连接未使用 HTTPS 进行安全保护。”"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"浏览器只允许通过安全连接访问麦克风。您使用 HTTP 地址打开了 Home Assistant。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["使用 HTTPS 地址打开 Home Assistant，例如通过 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"如果您使用 iPhone 或 iPad，请将 Home Assistant 应用更新到 2026.10.3 或更高版本。此版本支持通过 HTTP 进行双向音频。"}),`
`,(0,i.jsx)(s.li,{children:"如果您使用 Android 设备，请将 Home Assistant 应用更新到 2026.12.1 或更高版本。此版本支持通过 HTTP 进行双向音频。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["问题解决后，您就可以选择",(0,i.jsx)(s.strong,{children:"开始通话"}),"了。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"流未使用 WebRTC，无法选择 Start talking"}),`
`,(0,i.jsxs)(s.h3,{id:"症状只有当视频流使用-webrtc-时才能与此摄像头通话",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状只有当视频流使用-webrtc-时才能与此摄像头通话",children:"#"}),"症状：“只有当视频流使用 WebRTC 时，才能与此摄像头通话。”"]}),`
`,(0,i.jsxs)(s.p,{children:["无法选择",(0,i.jsx)(s.strong,{children:"开始通话"}),"按钮。当您悬停或点击该按钮时，它会显示消息“只有当视频流使用 WebRTC 时，才能与此摄像头通话。”"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"双向音频需要 WebRTC 视频流。Home Assistant 使用其他流媒体方式显示实时视频流，例如因为 WebRTC 视频流未能加载。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要获得 WebRTC 视频流："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"关闭实时视频流并重新打开。"}),`
`,(0,i.jsxs)(s.li,{children:["如果消息仍然存在，请前往",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"，查找来自您的摄像头集成或 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/go2rtc/index.html",children:"go2rtc"}),"集成的错误。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"麦克风访问被拒绝，无法选择 Start talking"}),`
`,(0,i.jsxs)(s.h3,{id:"症状麦克风访问被拒绝请在浏览器设置中允许访问以便与此摄像头通话",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状麦克风访问被拒绝请在浏览器设置中允许访问以便与此摄像头通话",children:"#"}),"症状：“麦克风访问被拒绝。请在浏览器设置中允许访问，以便与此摄像头通话。”"]}),`
`,(0,i.jsxs)(s.p,{children:["无法选择",(0,i.jsx)(s.strong,{children:"开始通话"}),"按钮。当您悬停或点击该按钮时，它会显示消息“麦克风访问被拒绝。请在浏览器设置中允许访问，以便与此摄像头通话。”"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"您或您的设备阻止了 Home Assistant 使用麦克风。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要允许访问麦克风："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"在您的浏览器或设备的设置中，允许 Home Assistant 使用麦克风。"}),`
`,(0,i.jsx)(s.li,{children:"关闭实时视频流并重新打开。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["问题解决后，您就可以选择",(0,i.jsx)(s.strong,{children:"开始通话"}),"了。"]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcamera.md"]={toc:[{id:"视频流",text:"视频流",depth:2},{id:"观看实时视频流",text:"观看实时视频流",depth:3},{id:"使用播放器控件",text:"使用播放器控件",depth:4},{id:"放大图片",text:"放大图片",depth:4},{id:"检查视频流连接",text:"检查视频流连接",depth:4},{id:"双向音频",text:"双向音频",depth:2},{id:"通过摄像头通话",text:"通过摄像头通话",depth:3},{id:"摄像头状态",text:"摄像头状态",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"测试是否正常工作",text:"测试是否正常工作",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状实时视频流下方没有开始通话按钮",text:"症状：实时视频流下方没有“开始通话”按钮",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状您的浏览器阻止了麦克风因为您与-home-assistant-的连接未使用-https-进行安全保护",text:"症状：“您的浏览器阻止了麦克风，因为您与 Home Assistant 的连接未使用 HTTPS 进行安全保护。”",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状只有当视频流使用-webrtc-时才能与此摄像头通话",text:"症状：“只有当视频流使用 WebRTC 时，才能与此摄像头通话。”",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状麦克风访问被拒绝请在浏览器设置中允许访问以便与此摄像头通话",text:"症状：“麦克风访问被拒绝。请在浏览器设置中允许访问，以便与此摄像头通话。”",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4}],title:"Camera",headingTitle:"Camera",frontmatter:{title:"Camera",ha_release:.7,ha_domain:"camera",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],ha_platforms:["diagnostics"],description:"有关如何在 Home Assistant 中集成摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);