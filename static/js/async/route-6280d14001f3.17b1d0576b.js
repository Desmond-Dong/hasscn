"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["15s"],{leN(e,s,i){e.exports=i.p+"static/image/etcher-main-cn.26a86e400f.png"},qRX(e,s,i){e.exports=i.p+"static/image/etcher-select-file-cn.9503ab783d.png"},nWI(e,s,i){e.exports=i.p+"static/image/etcher-select-target-cn.3839849a96.png"},kj(e,s,i){e.exports=i.p+"static/image/pi-imager-clear-cn.858bcd368d.png"},ewa(e,s,i){e.exports=i.p+"static/image/pi-imager-confirm-cn.a3204af702.png"},hnJ(e,s,i){e.exports=i.p+"static/image/pi-imager-custom-cn.9607c83d64.png"},bCb(e,s,i){e.exports=i.p+"static/image/pi-imager-device-cn.f09bd26adb.png"},zQZ(e,s,i){e.exports=i.p+"static/image/pi-imager-flashing-cn.6098f525ba.png"},UNl(e,s,i){e.exports=i.p+"static/image/pi-imager-main-cn.24eca7dc07.png"},xad(e,s,i){e.exports=i.p+"static/image/pi-imager-os-cn.5efbedc42a.png"},J5(e,s,i){e.exports=i.p+"static/image/pi-imager-settings-cn.a7da0f7439.png"},pg0(e,s,i){e.exports=i.p+"static/image/pi-imager-storage-cn.3af0da57f5.png"},aP(e,s,i){i.N(s),i.d(s,{default:()=>k});var r=i.r("X1"),a=i.r("l"),t=i.r("leN"),n=i.r("qRX"),l=i.r("nWI"),c=i.r("UNl"),h=i.r("bCb"),d=i.r("xad"),o=i.r("hnJ"),x=i.r("pg0"),p=i.r("J5"),j=i.r("kj"),m=i.r("ewa"),g=i.r("zQZ"),f=i.p+"static/image/boot-blue-light.d7992f4db2.gif",b=i.p+"static/image/boot-failure.dc85ad7597.gif",u=i.p+"static/image/switch-back.fe4d6855df.gif",H=i.p+"static/image/ihost-hardware-control-cn.51ba76511d.png",S=i.p+"static/image/bluetooth-settings-cn.1ff8c99c15.png",A=i.p+"static/image/wifi-settings-cn.fb5ba1a52f.png",w=i.p+"static/image/zigbee-settings-cn.7e515cf9de.png";function C(e){let s={a:"a",blockquote:"blockquote",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",ul:"ul",...a.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"sonoff-ihost-刷机步骤",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sonoff-ihost-刷机步骤",children:"#"}),"Sonoff iHost 刷机步骤"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["本手册引用自Sonoff官方开源",(0,r.jsx)(s.a,{href:"https://github.com/iHost-Open-Source-Project/ha-operating-system/blob/master/README_CN.md",rel:"noopener noreferrer",target:"_blank",children:"仓库"})]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"home-assistant-for-sonoff-ihost",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-for-sonoff-ihost",children:"#"}),"Home Assistant For SONOFF iHost"]}),`
`,(0,r.jsxs)(s.h2,{id:"操作前必读",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作前必读",children:"#"}),"操作前必读"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["一台 iHost 且 iHost 系统版本需至少为 ",(0,r.jsx)(s.code,{children:"V2.5.1"})]}),`
`,(0,r.jsxs)(s.li,{children:["建议使用",(0,r.jsx)(s.a,{href:"https://www.sdcard.org/developers/overview/application/index.html",rel:"noopener noreferrer",target:"_blank",children:"一个 Application Class 2"})," 的 SD Card。检查卡上的标签 A2，A2 类卡的性能更好，尤其是在小型读写操作中，更适合主机应用程序，SD Card 存储空间至少 32 GB"]}),`
`,(0,r.jsx)(s.li,{children:"iHost 处理器为32位"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"sd-card-烧录",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sd-card-烧录",children:"#"}),"SD Card 烧录"]}),`
`,(0,r.jsxs)(s.h3,{id:"所需硬件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所需硬件",children:"#"}),"所需硬件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"iHost  一台"}),`
`,(0,r.jsx)(s.li,{children:"32GB 及以上 A2 SD Card 一张"}),`
`,(0,r.jsx)(s.li,{children:"读卡器一个：大多数笔记本电脑已带有该功能，但如果您没有独立的 USB 适配器，您可以购买独立的 USB 读卡器。品牌无关紧要，只要选最便宜的就好。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"所需软件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所需软件",children:"#"}),"所需软件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["SD Card 烧录工具：",(0,r.jsx)(s.a,{href:"https://etcher.balena.io/",rel:"noopener noreferrer",target:"_blank",children:"Balena Etcher"})," 或 ",(0,r.jsx)(s.a,{href:"https://www.raspberrypi.com/software/",rel:"noopener noreferrer",target:"_blank",children:"Raspberry Pi Imager"})," 等"]}),`
`,(0,r.jsx)(s.li,{children:"可在 iHost 上运行的 Home Assistant"}),`
`,(0,r.jsx)(s.li,{children:"从本站下载最新的镜像文件."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"操作步骤",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作步骤",children:"#"}),"操作步骤"]}),`
`,(0,r.jsxs)(s.p,{children:["推荐使用 ",(0,r.jsx)(s.a,{href:"https://etcher.balena.io/",rel:"noopener noreferrer",target:"_blank",children:"Balena Etcher"})," 或 ",(0,r.jsx)(s.a,{href:"https://www.raspberrypi.com/software/",rel:"noopener noreferrer",target:"_blank",children:"Raspberry Pi Imager"})," 烧录镜像，二者选其一即可"]}),`
`,(0,r.jsxs)(s.h4,{id:"balena-etcher",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#balena-etcher",children:"#"}),"Balena Etcher"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"将 SD Card 接入读卡器中，并插在电脑上(Windows/MacOS/Linux)"}),`
`,(0,r.jsx)(s.li,{children:"运行 Balena Etcher"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"etcher main cn",src:t})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:['"从文件烧录" -> 选择下载到本地的',(0,r.jsx)(s.code,{children:"Home Assistant OS 极速版"}),"镜像文件"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"etcher select file cn",src:n})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'"选择目标磁盘" -> 选择您所插入的 SD Card [!!!请注意不要选错磁盘!!!]'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"etcher select target cn",src:l})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:['点击"现在烧录！"开始将下载的',(0,r.jsx)(s.code,{children:"Home Assistant OS 极速版"}),"镜像文件烧录到 SD Card中，烧录过程中请不要操作 SD Card"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"raspberry-pi-imager",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raspberry-pi-imager",children:"#"}),"Raspberry Pi Imager"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"将 SD Card 接入读卡器中，并插在电脑上(Windows/MacOS/Linux)"}),`
`,(0,r.jsx)(s.li,{children:"运行  Raspberry Pi Imager"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager main cn",src:c})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'"选择设备" -> 选择 No filtering'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager device cn",src:h})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:['"选择操作系统" -> 选择 Use custom> 选择下载到本地的',(0,r.jsx)(s.code,{children:"Home Assistant OS 极速版"}),"镜像文件"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager os cn",src:d})}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager custom cn",src:o})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'"选择SD卡" -> 选择您所插入的 SD Card [!!!请注意不要选错磁盘!!!]'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager storage cn",src:x})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'点击"NEXT"-> 允许清空SD卡的所有数据'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager settings cn",src:p})}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager clear cn",src:j})}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager confirm cn",src:m})}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"pi imager flashing cn",src:g})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["开始将下载的",(0,r.jsx)(s.code,{children:"Home Assistant OS 极速版"}),"镜像文件烧录到 SD Card中，烧录过程中请不要操作 SD Card"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"在-ihost-中启动-home-assistant",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-ihost-中启动-home-assistant",children:"#"}),"在 iHost 中启动 Home Assistant"]}),`
`,(0,r.jsxs)(s.h3,{id:"可选-zigbee-设备迁移",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可选-zigbee-设备迁移",children:"#"}),"(可选) Zigbee 设备迁移"]}),`
`,(0,r.jsxs)(s.p,{children:["iHost 支持下载 Zigbee 设备备份文件到本地，可将已经在 iHost 中添加的Zigbee设备恢复到Home Assistant 的 ZHA 或 Zigbee2MQTT中。该功能仅迁移 Zigbee 网络和设备状态，关于在 iHost 上对 Zigbee 设备设置的定时器、群组、场景、设备名称都无法迁移，可查看 ",(0,r.jsx)(s.a,{href:"https://appcms.coolkit.cn/extra/26967.html",rel:"noopener noreferrer",target:"_blank",children:"操作指引"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"正常启动流程",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#正常启动流程",children:"#"}),"正常启动流程"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"待烧录完成后，取出 SD Card 并插入iHost SD Card 卡槽"}),`
`,(0,r.jsx)(s.li,{children:"给 iHost 连接网线并上电，在通电同时不断按下静音按键 ♪ ，直至 iHost 的灯条出现蓝色呼吸，系统将开始改变为 SD Card 卡上的 Home Assistant；"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"boot blue light",src:f})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在看到蓝色呼吸灯的十分钟内，您将能够访问您的新 Home Assistant，第一次启动需要的时间会长一点"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在桌面系统的浏览器中，输入 ",(0,r.jsx)(s.a,{href:"http://homeassistant.local:8123/",rel:"noopener noreferrer",target:"_blank",children:"homeassistant.local：8123"})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.em,{children:"注意"}),"："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsxs)(s.em,{children:["如果您运行的是较旧的 Windows 版本或具有更严格的网络配置，则可能需要在 ",(0,r.jsx)(s.a,{href:"http://homeassistant:8123/",rel:"noopener noreferrer",target:"_blank",children:"homeassistant：8123"})," 或 ",(0,r.jsx)(s.code,{children:"http://X.X.X.X:8123"})," 访问 Home Assistant（请将 X.X.X.X 替换为您的 iHost 的 IP 地址）"]})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.em,{children:"在启动过程中可使用 http://<HA_IP or HA_DOMAIN>:4357（这是 Supervisor 的诊断接口）， 确认 Supervisor 是否有起来，因为在 Supervisor 启动过程中会去拉取一些镜像，这需要一点时间； 当确认Supervisor启动成功后，HA core 还需要一定时间启动，按照我们实测正常情况大约1分钟左右能进入，这可以作为一个参考值。"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.em,{children:"等待很长时间没有访问成功，你可以通过 ping iHost 的 ip 来检查"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.em,{children:"在整个使用过程中为了避免出现未知问题，导致系统无法正常启动，切勿随意断开电源。 你可以通过长按（按住不放等待10s）iHost 顶部的电源按键来关闭 iHost , 在关机的状态下单击电源按键来开启 iHost"})}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"启动失败",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动失败",children:"#"}),"启动失败"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果 10分钟内没有正常访问，则可能是图像写入不正确，请尝试再次刷写 SD 卡，甚至可能尝试不同的 SD 卡。"}),`
`,(0,r.jsx)(s.li,{children:"若在通电5秒后未看到蓝色呼吸灯即进入失败（指示灯显示红色呼吸），您需要再次断电重启来尝试从SD Card卡启动Home assistant"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"boot failure",src:b})}),`
`,(0,r.jsx)(s.p,{children:"此时您不需要单击静音按键，因为 iHost 会记住您上一次是从TF卡启动 Home assisatnt，在您断电重启后会自动尝试从SD Card卡启动 Home assistant 。"}),`
`,(0,r.jsxs)(s.h3,{id:"切换回-ewelink-cube",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#切换回-ewelink-cube",children:"#"}),"切换回 eWeLink CUBE"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"若需要切换回 eWeLink CUBE，重复此通电及按键操作（在通电后3s内不断按下静音按键）即可，切换 eWeLink-CUBE 系统成功后，灯条灯效从蓝色呼吸改为红色跑马灯"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"switch back",src:u})}),`
`,(0,r.jsx)(s.p,{children:"注:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"若您的局域网中有超过一台运行 HomeAssistant 设备，则无法通过 homeassistant.local 域名进行访问，需通过路由器后台或 mDNS 广播[_home-assistant._tcp.]查找 IP 地址"}),`
`,(0,r.jsx)(s.li,{children:"若您的 iHost 上次启动为 SD Card，当您移除 SD Card 且没有切换为 eWeLink CUBE 系统时，灯条灯效将表现为红色呼吸"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"硬件资源",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#硬件资源",children:"#"}),"硬件资源"]}),`
`,(0,r.jsx)(s.p,{children:"在 iHost 上成功启动 Home Assistant 后，您可以在 Home Assistant 中使用 iHost 提供的硬件资源。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按键及指示灯"}),`
`,(0,r.jsx)(s.p,{children:'可通过在Home Assistant 安装运行 "iHost Hardware Control"add-on 来控制 iHost 机身上的按键和指示灯效果，该 add-on 会将按键和指示灯分别注册为设备和不同的实体，可利用Home Assistant 中的自动化来控制按键和指示灯的不同效果'}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"ihost hardware control cn",src:H})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"蓝牙"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"型号:RTL8723DS"}),`
`,(0,r.jsx)(s.li,{children:"相关信息:设置->设备与服务->已配置->Bluetooth"}),`
`,(0,r.jsx)(s.li,{children:"识别方式:自动"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"bluetooth settings cn",src:S})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"WiFi"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"型号:RTL8723DS"}),`
`,(0,r.jsx)(s.li,{children:"相关信息:设置->系统->网络->配置网络接口->WLAN0"}),`
`,(0,r.jsx)(s.li,{children:"识别方式:自动"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"wifi settings cn",src:A})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"Zigbee 协调器"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"型号: EFR32MG21A020F768IM32-B（RAM 64kB,Flash 768kB）"}),`
`,(0,r.jsx)(s.li,{children:"相关信息:设置->系统->硬件->全部硬件->/dev/ttyS4"}),`
`,(0,r.jsx)(s.li,{children:"识别方式:使用ZHA或者Z2M"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{alt:"zigbee settings cn",src:w})}),`
`]}),`
`]})]})}function k(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...a.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(C,{...e})}):C(e)}k.__RSPRESS_PAGE_META={},k.__RSPRESS_PAGE_META["installations%2Fihost.md"]={toc:[{id:"home-assistant-for-sonoff-ihost",text:"Home Assistant For SONOFF iHost",depth:2},{id:"操作前必读",text:"操作前必读",depth:2},{id:"sd-card-烧录",text:"SD Card 烧录",depth:2},{id:"所需硬件",text:"所需硬件",depth:3},{id:"所需软件",text:"所需软件",depth:3},{id:"操作步骤",text:"操作步骤",depth:3},{id:"balena-etcher",text:"Balena Etcher",depth:4},{id:"raspberry-pi-imager",text:"Raspberry Pi Imager",depth:4},{id:"在-ihost-中启动-home-assistant",text:"在 iHost 中启动 Home Assistant",depth:2},{id:"可选-zigbee-设备迁移",text:"(可选) Zigbee 设备迁移",depth:3},{id:"正常启动流程",text:"正常启动流程",depth:3},{id:"启动失败",text:"启动失败",depth:3},{id:"切换回-ewelink-cube",text:"切换回 eWeLink CUBE",depth:3},{id:"硬件资源",text:"硬件资源",depth:2}],title:"Sonoff iHost 刷机步骤",headingTitle:"Sonoff iHost 刷机步骤",frontmatter:{description:"推荐使用 Balena Etcher(https://etcher.balena.io/) 或 Raspberry Pi Imager(https://www.raspberrypi.com/software/) 烧录镜像，二者选其一即可。 本页属于 Home Assistant 中文网文档内容。"},description:"推荐使用 Balena Etcher(https://etcher.balena.io/) 或 Raspberry Pi Imager(https://www.raspberrypi.com/software/) 烧录镜像，二者选其一即可。 本页属于 Home Assistant 中文网文档内容。"}}}]);