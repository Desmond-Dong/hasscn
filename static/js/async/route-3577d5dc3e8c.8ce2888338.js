"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vjz"],{pd(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",kbd:"kbd",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"ffmpeg",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ffmpeg",children:"#"}),"FFmpeg"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"FFmpeg"})," 集成 允许其他 Home Assistant 集成处理视频和音频流。"]}),`
`,(0,i.jsx)(e.p,{children:"此集成支持 3.0.0 及以上所有版本的 FFmpeg。如果您运行 Home Assistant Operating System 或使用 Home Assistant Container，则已为您预装。在其他所有情况下，请确保您的系统上已安装 FFmpeg。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsxs)(e.p,{children:["要进行设置，请将以下信息添加到您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"ffmpeg"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"ffmpeg_bin"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "`ffmpeg` 二进制文件的名称或路径。"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "`ffmpeg`"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.p,{children:["在大多数情况下，",(0,i.jsx)(e.code,{children:"ffmpeg"})," 会自动检测读取视频或音频流或文件所需的所有选项。但在极少数情况下，您可能需要设置一些选项来帮助 ",(0,i.jsx)(e.code,{children:"ffmpeg"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["首先，在 Home Assistant 之外检查您的流是否可以由 ",(0,i.jsx)(e.code,{children:"ffmpeg"})," 播放（使用选项 ",(0,i.jsx)(e.code,{children:"-an"})," 或 ",(0,i.jsx)(e.code,{children:"-vn"})," 来禁用视频或音频流）："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ffmpeg"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -i"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" INPUT"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -an"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" null"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"})]})})})}),`
`,(0,i.jsx)(e.p,{children:"现在您应该能够看到出了什么问题。以下列表包含一些常见问题及解决方案："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"[rtsp @ ...] UDP timeout, retrying with TCP"}),"：您需要在配置中设置 RTSP 传输方式：",(0,i.jsx)(e.code,{children:"input: -rtsp_transport tcp -i INPUT"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"[rtsp @ ...] Could not find codec parameters for stream 0 (Video: ..., none): unspecified size"}),"：FFmpeg 需要更多数据或时间来进行自动检测（默认为 5 秒）。您可以设置 ",(0,i.jsx)(e.code,{children:"analyzeduration"})," 和/或 ",(0,i.jsx)(e.code,{children:"probesize"})," 选项，尝试给 FFmpeg 更多的余地。如果找到了所需的值，可以这样设置：",(0,i.jsx)(e.code,{children:"input: -analyzeduration xy -probesize xy -i INPUT"}),"。更多信息请参见",(0,i.jsx)(e.a,{href:"https://www.ffmpeg.org/ffmpeg-formats.html#Description",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"usb-摄像头",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#usb-摄像头",children:"#"}),"USB 摄像头"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"INPUT"})," 需要一个有效的源。USB 摄像头是测试视频设置的简便方法。例如，要获取连接到系统的所有可用 USB 摄像头，可以在 Linux 机器上使用 v4l2 工具。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" v4l2-ctl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --list-devices"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"UVC"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Camera"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" (046d:0825) ("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"usb-0000:00:14.0-1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"):"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  /dev/video1"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Integrated"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Camera"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" (usb-0000:00:14.0-10):"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  /dev/video0"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["使用您的 USB 设备 ",(0,i.jsx)(e.code,{children:"/dev/video1"})," 录制测试视频："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ffmpeg"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -i"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/video1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -codec:v"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" libx264"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -qp"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" lossless.mp4"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"[...]"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Input"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" #0, video4linux2,v4l2, from '/dev/video1':"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  Duration:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" N/A,"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 43556.376974,"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" bitrate:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 147456"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" kb/s"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    Stream"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" #0:0: Video: rawvideo (YUY2 / 0x32595559), yuyv422, 640x480, 147456 kb/s, 30 fps, 30 tbr, 1000k tbn, 1000k tbc"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"[...]"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" #0, mp4, to 'lossless.mp4':"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  Metadata:"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    encoder"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"         :"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Lavf57.41.100"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    Stream"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" #0:0: Video: h264 (libx264) ([33][0][0][0] / 0x0021), yuv422p, 640x480, q=-1--1, 30 fps, 15360 tbn, 30 tbc"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    Metadata:"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"      encoder"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"         :"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Lavc57.48.101"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" libx264"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    Side"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" data:"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"      cpb:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" bitrate"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" max/min/avg:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 0/0/0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" buffer"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" size:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" vbv_delay:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -1"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Stream"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mapping:"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  Stream"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" #0:0 -> #0:0 (rawvideo (native) -> h264 (libx264))"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Press"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [q] to stop, ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"] "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" help"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"frame"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  223"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" fps="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 40"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" q="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"-1.0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Lsize="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"   16709kB"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" time=00:00:07.40"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" bitrate=18497.5kbits/s"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dup="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"58"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" drop="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" speed=1.32x"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"ffmpeg-自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ffmpeg-自动化示例",children:"#"}),"FFmpeg 自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"通过 FFmpeg 动作，您可以决定 FFmpeg 移动和噪声传感器何时分析其流。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化离开时开始移动分析",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化离开时开始移动分析",children:"#"}),"自动化：离开时开始移动分析"]}),`
`,(0,i.jsx)(e.p,{children:"当您离开家时，您想了解车道摄像头上的移动情况。此自动化会在您离开时启动 FFmpeg 移动传感器。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：离开地理区域（zone）
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：您"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"地理区域"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：FFmpeg: Start
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：车道移动（",(0,i.jsx)(e.code,{children:"binary_sensor.driveway_motion"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"离家时启动移动分析的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Start driveway motion analysis when I leave"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zone.left"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: person.you"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        zone: zone.home"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: ffmpeg.start"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: binary_sensor.driveway_motion"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化到家时停止移动分析",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化到家时停止移动分析",children:"#"}),"自动化：到家时停止移动分析"]}),`
`,(0,i.jsx)(e.p,{children:"当您在家时，不需要来自车道摄像头的移动警报。停止传感器还可以节省 FFmpeg 占用的处理能力。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：进入地理区域（zone）
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：您"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"地理区域"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：FFmpeg: Stop
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：车道移动（",(0,i.jsx)(e.code,{children:"binary_sensor.driveway_motion"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"到家时停止移动分析的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Stop driveway motion analysis when I get home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zone.entered"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: person.you"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        zone: zone.home"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: ffmpeg.stop"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: binary_sensor.driveway_motion"})})]})})}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fffmpeg.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"故障排除",text:"故障排除",depth:3},{id:"usb-摄像头",text:"USB 摄像头",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"ffmpeg-自动化示例",text:"FFmpeg 自动化示例",depth:2},{id:"自动化离开时开始移动分析",text:"自动化：离开时开始移动分析",depth:3},{id:"自动化到家时停止移动分析",text:"自动化：到家时停止移动分析",depth:3}],title:"FFmpeg",headingTitle:"FFmpeg",frontmatter:{title:"FFmpeg",ha_release:.29,ha_domain:"ffmpeg",ha_integration_type:"system",ha_platforms:["camera"],description:"关于如何在 Home Assistant 中集成 FFmpeg 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 FFmpeg 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);