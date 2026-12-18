"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4kd"],{D26(e,t,s){s.N(t);var r=s.r("X1"),a=s.r("l");function n(e){let t={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...a.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(t.h1,{id:"082tensorflowlovelace-ui-编辑z-wave-barrier-class",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#082tensorflowlovelace-ui-编辑z-wave-barrier-class",children:"#"}),"0.82：TensorFlow、Lovelace UI 编辑、Z-Wave Barrier Class"]}),`
`,(0,r.jsx)(t.p,{children:"又到了发布新版本的时候。由于本次发布包含了 HacktoberFest 的尾声，所以又塞满了各种内容。希望你喜欢这些内容。"}),`
`,(0,r.jsxs)(t.p,{children:["我要向所有帮助编写文档的人致意。自 HacktoberFest 开始以来，我们已经合并了 ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant.io/pulls?utf8=%E2%9C%93&q=is%3Apr+is%3Aopen+closed%3A%3E2018-10-01",rel:"noopener noreferrer",target:"_blank",children:"953 个 PR"}),"，953 个！特别感谢 [@klaasnicolaas]，他将 240 个页面转换成了新的配置格式。太厉害了。"]}),`
`,(0,r.jsxs)(t.p,{children:["我们还带来了一些很酷的新功能。第一个是，得益于 ",(0,r.jsx)(t.a,{href:"https://github.com/hunterjm",rel:"noopener noreferrer",target:"_blank",children:"@hunterjm"})," 的辛勤工作，你现在可以使用 TensorFlow（一个机器学习框架）来检测摄像头画面中的物体。更多信息请查看",(0,r.jsx)(t.a,{href:"/integrations/tensorflow",children:"文档"}),"。"]}),`
`,(0,r.jsx)(t.p,{children:"接下来，[@rohankapoorcom] 一直在努力将更多集成转换为 Webhook 格式。这样可以方便地通过 UI 进行设置，并生成难以猜测的 URL。本次发布包括 Mailgun、Twilio 和 DialogFlow。"}),`
`,(0,r.jsxs)(t.p,{children:["前端团队一直很",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant-polymer/pull/1974",rel:"noopener noreferrer",target:"_blank",children:"BUSY"}),"。我们正在为 Lovelace 的正式发布做准备，各个部分正逐渐整合到位。本次发布引入了一个实验性的、alpha 阶段的、极其原始的（警告已经够多了吧？）Lovelace 卡片 UI 编辑器。它要求你的卡片有一个 ID，但只要满足这一点，它就能正常工作，还包括你所编辑配置的实时预览。"]}),`
`,(0,r.jsxs)(t.p,{className:"img",children:[`
  `,(0,r.jsx)(t.img,{src:"/home-assistant/images/blog/2018-11-release-82/lovelace-edit.png",alt:"Screenshot of editing a Lovelace card"}),`
  编辑 Lovelace 卡片的截图。
`]}),`
`,(0,r.jsxs)(t.p,{children:["另外，与前端相关的是，在 0.81 版本中我们移除了 ui-lovelace.yaml 的所有配置拆分功能，我们很高兴地宣布，我们已成功恢复了对 ",(0,r.jsx)(t.code,{children:"!secret"})," 和 ",(0,r.jsx)(t.code,{children:"!include"})," 的支持。你在 ",(0,r.jsx)(t.code,{children:"configuration.yaml"})," 中习惯使用的其余配置拆分命令将不适用于 Lovelace。请注意，你无法从 UI 编辑 ",(0,r.jsx)(t.code,{children:"!include"})," 中的内容，而且 ",(0,r.jsx)(t.code,{children:"!secret"})," 目前无法在 UI 或预览中使用。"]}),`
`,(0,r.jsx)(t.p,{children:"我们还有一件事……我们软分叉（soft-fork）了 Open Z-Wave，并添加了对 barrier 命令类的支持！这意味着你现在无需自行编译 Open Z-Wave，就可以通过 Z-Wave 控制你的车库门。我们会在保持与 OZW 项目紧密同步的同时，继续关注还能为我们的分叉添加哪些其他功能。"}),`
`,(0,r.jsxs)(t.h2,{id:"新平台",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新平台",children:"#"}),"新平台"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"为 BT Smart Hub 路由器添加设备追踪（[@jxwolstenholme] - [#17158]）（[device_tracker docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"Météo-france 传感器：当前天气和 1 小时降雨预报（[@victorcerutti] - [#17773]）（[sensor.meteo_france docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"支持 WeMo 加湿器（[@sqldiablo] - [#17996]）（[wemo docs]）（[fan.wemo docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"为 GreenEye Monitor 添加组件（[@jkeljo] - [#16378]）（[greeneye_monitor docs]）（new-platform）"}),`
`,(0,r.jsxs)(t.li,{children:["TensorFlow image_processing 组件（",(0,r.jsx)(t.a,{href:"https://github.com/hunterjm",rel:"noopener noreferrer",target:"_blank",children:"@hunterjm"})," - [#17795]）（",(0,r.jsx)(t.a,{href:"/integrations/tensorflow",children:"image_processing.tensorflow docs"}),"）（new-platform）"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"release-0821---11-月-15-日",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#release-0821---11-月-15-日",children:"#"}),"Release 0.82.1 - 11 月 15 日"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["保存图像时捕获键错误（",(0,r.jsx)(t.a,{href:"https://github.com/hunterjm",rel:"noopener noreferrer",target:"_blank",children:"@hunterjm"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18365",rel:"noopener noreferrer",target:"_blank",children:"#18365"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/tensorflow",children:"image_processing.tensorflow docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 hangouts 通知（",(0,r.jsx)(t.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18372",rel:"noopener noreferrer",target:"_blank",children:"#18372"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/notify/",children:"notify docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复从子目录包含的问题（",(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18378",rel:"noopener noreferrer",target:"_blank",children:"#18378"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 Sense 可选配置参数的默认值（",(0,r.jsx)(t.a,{href:"https://github.com/claytonjn",rel:"noopener noreferrer",target:"_blank",children:"@claytonjn"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18379",rel:"noopener noreferrer",target:"_blank",children:"#18379"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/sense/",children:"sense docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["取消 off_delay 动作（",(0,r.jsx)(t.a,{href:"https://github.com/dgomes",rel:"noopener noreferrer",target:"_blank",children:"@dgomes"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18389",rel:"noopener noreferrer",target:"_blank",children:"#18389"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/binary_sensor.mqtt/",children:"binary_sensor.mqtt docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["将 cover 关闭状态的检查从 0 改为 closed_position 变量。（",(0,r.jsx)(t.a,{href:"https://github.com/pszafer",rel:"noopener noreferrer",target:"_blank",children:"@pszafer"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18407",rel:"noopener noreferrer",target:"_blank",children:"#18407"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/cover.mqtt/",children:"cover.mqtt docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["更新 pydaikin 版本（",(0,r.jsx)(t.a,{href:"https://github.com/fredrike",rel:"noopener noreferrer",target:"_blank",children:"@fredrike"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18413",rel:"noopener noreferrer",target:"_blank",children:"#18413"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/daikin/",children:"daikin docs"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/daikin#climate",children:"climate.daikin docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["edp_redy：增大 UPDATE_INTERVAL（",(0,r.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18429",rel:"noopener noreferrer",target:"_blank",children:"#18429"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["将 pyozw 更新到 0.1.1（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18436",rel:"noopener noreferrer",target:"_blank",children:"#18436"}),"）（",(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["修复 AsusWRT（[@kennedyshead] - ",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18400",rel:"noopener noreferrer",target:"_blank",children:"#18400"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"如果你需要帮助",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果你需要帮助",children:"#"}),"如果你需要帮助……"]}),`
`,(0,r.jsxs)(t.p,{children:["……请随时使用我们非常活跃的",(0,r.jsx)(t.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"，或加入我们的",(0,r.jsx)(t.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"聊天"}),"。发布说明已启用评论功能，但更建议你使用前述沟通渠道。谢谢。"]}),`
`,(0,r.jsxs)(t.h2,{id:"报告问题",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,r.jsxs)(t.p,{children:["遇到了本次发布引入的问题？请在我们的",(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/issues",rel:"noopener noreferrer",target:"_blank",children:"问题追踪器"}),"中报告。请确保填写问题模板中的所有字段。"]}),`
`,`
`,(0,r.jsxs)(t.h2,{id:"不向后兼容的变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不向后兼容的变更",children:"#"}),"不向后兼容的变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsxs)(t.li,{children:["将 Mailgun 迁移为使用 webhook 组件（[@rohankapoorcom] - [#17464]）（[ifttt docs]）（[mailgun docs]）（",(0,r.jsx)(t.a,{href:"/integrations/notify/",children:"notify docs"}),"）（[automation.webhook docs]）（breaking change）"]}),`
`,(0,r.jsx)(t.li,{children:"将 twilio webhooks 迁移到 webhook 组件（[@rohankapoorcom] - [#17715]）（[twilio docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Vera 温控组件以使用正确的状态（[@sqldiablo] - [#17892]）（[climate.vera docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"将 dialogflow 迁移到新的 webhook 组件（[@rohankapoorcom] - [#17804]）（[dialogflow docs]）（[http docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"更新到 DoorBirdPy v2（再次）（[@Klikini] - [#14933]）（[doorbird docs]）（[switch.doorbird docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"为 sense 能源监视器添加二进制传感器（[@kbickar] - [#17645]）（[sensor.sense docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"更新 Pollen.com 以使用 numpy 进行趋势分析（[@bachya] - [#18107]）（[sensor.pollen docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"移除配置（breaking change）（[@jjlawren] - [#18153]）（[ffmpeg docs]）（breaking change）（beta fix）"}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"beta-修复",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#beta-修复",children:"#"}),"Beta 修复"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"SMA：schema 中的可选导入及退避修复（[@kellerza] - [#18099]）（beta fix）"}),`
`,(0,r.jsx)(t.li,{children:"移除配置（breaking change）（[@jjlawren] - [#18153]）（[ffmpeg docs]）（breaking change）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["像 OpenCV 一样处理 TensorFlow（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - [#18185]）（",(0,r.jsx)(t.a,{href:"/integrations/tensorflow",children:"image_processing.tensorflow docs"}),"）（beta fix）"]}),`
`,(0,r.jsxs)(t.li,{children:["在官方 docker 中添加对 TensorFlow 的支持（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - [#18191]）（beta fix）"]}),`
`,(0,r.jsx)(t.li,{children:"Cloud conf（[@balloob] - [#18216]）（[cloud docs]）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["检查 os 是否具有 chown（",(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - [#18229]）（beta fix）"]}),`
`,(0,r.jsx)(t.li,{children:"将 pynetgear 更新到 0.5.1（[@Arkkimaagi] - [#18238]）（[device_tracker docs]）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["将 python-openzwave 迁移到 homeassistant-pyozw（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - [#18268]）（beta fix）"]}),`
`,(0,r.jsx)(t.li,{children:"SMA 防御较旧版本的 pysma（[@kellerza] - [#18278]）（[sensor.sma docs]）（beta fix）"}),`
`,(0,r.jsx)(t.li,{children:"将 pyotgw 升级到 0.3b1（[@mvn23] - [#18286]）（[opentherm_gw docs]）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["修复日志错误消息（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - [#18305]）（[hassio docs]）（beta fix）"]}),`
`,(0,r.jsx)(t.li,{children:"将 pyhaversion 升级到 2.0.2（[@ludeeus] - [#18318]）（[sensor.version docs]）（beta fix）"}),`
`,(0,r.jsx)(t.li,{children:"修复小米 binary_sensor 警告（[@Danielhiversen] - [#18280]）（[binary_sensor.xiaomi_aqara docs]）（beta fix）"}),`
`,(0,r.jsx)(t.li,{children:"移除 Velbus 温控平台（[@balloob] - [#18319]）（[velbus docs]）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["修复最后一个设备被忽略的问题（",(0,r.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})," - [#18329]）（[device_tracker docs]）（beta fix）"]}),`
`]}),`
`,(0,r.jsxs)(t.h2,{id:"全部变更",children:[(0,r.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全部变更",children:"#"}),"全部变更"]}),`
`,(0,r.jsxs)(t.ul,{children:[`
`,(0,r.jsx)(t.li,{children:"Mill，支持更多加热器类型（[@Danielhiversen] - [#17676]）（[climate.mill docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["为 notify 服务添加缺失的 hangouts 数据/图像（[@quazzie] - [#17576]）（",(0,r.jsx)(t.a,{href:"/integrations/notify/",children:"notify docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"修复墨西哥西班牙语标识符（[@manuel-jrs] - [#17674]）（[tts docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 readthedoc.yml 文件以指定文档构建期间运行的 Python 版本。（[@tmonck] - [#17642]）"}),`
`,(0,r.jsx)(t.li,{children:"所有支持的域都应默认暴露（[@doudz] - [#17579]）（[google_assistant docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 simplisafe-python 更新到 3.1.13（[@bachya] - [#17696]）（[simplisafe docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 Sphinx 升级到 1.8.1（[@fabaff] - [#17701]）"}),`
`,(0,r.jsx)(t.li,{children:"修复通用温控器的离家模式温度（[@estevez-dev] - [#17641]）（[climate.generic_thermostat docs]）"}),`
`,(0,r.jsx)(t.li,{children:"asuswrt 的异步版本（[@kennedyshead] - [#17692]）（[device_tracker docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["将 Mailgun 迁移为使用 webhook 组件（[@rohankapoorcom] - [#17464]）（[ifttt docs]）（[mailgun docs]）（",(0,r.jsx)(t.a,{href:"/integrations/notify/",children:"notify docs"}),"）（[automation.webhook docs]）（breaking change）"]}),`
`,(0,r.jsx)(t.li,{children:"仅在蓝牙名称不为 None 时才对其进行去除处理（[@d0ugal] - [#17719]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"如果 binary_sensor 未获取到数据，则使用 debug 而非 error（[@kennedyshead] - [#17720]）（[openuv docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["清理 clicksend（[@Danielhiversen] - [#17723]）（",(0,r.jsx)(t.a,{href:"/integrations/notify/",children:"notify docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"设置 available 属性（[@ehendrix23] - [#17706]）（[august docs]）（[binary_sensor.august docs]）（[lock.august docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移除重新初始化（[@kennedyshead] - [#17724]）（[device_tracker docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["不在不需要时调用 off_delay_listener（[@foxel] - [#17712]）（",(0,r.jsx)(t.a,{href:"/integrations/binary_sensor.mqtt/",children:"binary_sensor.mqtt docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"重命名 readthedocs 文件（[@fabaff] - [#17718]）"}),`
`,(0,r.jsx)(t.li,{children:"为 BT Smart Hub 路由器添加设备追踪（[@jxwolstenholme] - [#17158]）（[device_tracker docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"将 pytest 升级到 3.9.2（[@scop] - [#17736]）"}),`
`,(0,r.jsx)(t.li,{children:"将 mypy 升级到 0.641（[@scop] - [#17734]）"}),`
`,(0,r.jsx)(t.li,{children:"IGD 审查修复（[@StevenLooman] - [#17400]）（[upnp docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Pytest 测试（[@balloob] - [#17750]）"}),`
`,(0,r.jsx)(t.li,{children:"从 mailgun 的 yaml 配置中移除 webhook_id（[@rohankapoorcom] - [#17732]）（[mailgun docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["更新 zha ",(0,r.jsx)(t.strong,{children:"init"}),".py 以反映 Zigbee 联盟新的 Zigbee 命名风格（[@Hedda] - [#17751]）（[zha docs]）"]}),`
`,(0,r.jsxs)(t.li,{children:["清理 clicksend_tts（[@Danielhiversen] - [#17749]）（",(0,r.jsx)(t.a,{href:"/integrations/notify/",children:"notify docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"将 auth websocket 命令转换为使用 async_response 装饰器（[@balloob] - [#17755]）（[auth docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新名称（修复 #17752）（[@fabaff] - [#17756]）（[zigbee docs]）（[binary_sensor.zha docs]）（[binary_sensor.zigbee docs]）（[switch.xiaomi_aqara docs]）（[switch.zigbee docs]）"}),`
`,(0,r.jsx)(t.li,{children:"MQTT 锁的异步测试（[@kennedyshead] - [#17763]）"}),`
`,(0,r.jsx)(t.li,{children:"异步 MQTT 传感器 room（[@kennedyshead] - [#17765]）"}),`
`,(0,r.jsx)(t.li,{children:"添加墨西哥西班牙语（[@manuel-jrs] - [#17735]）（[tts docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加阵风（修复 #17766）（[@fabaff] - [#17774]）（[sensor.darksky docs]）"}),`
`,(0,r.jsx)(t.li,{children:"从日志条目中移除用户名（[@fabaff] - [#17777]）（[vacuum.roomba docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 twilio webhooks 迁移到 webhook 组件（[@rohankapoorcom] - [#17715]）（[twilio docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"在 MQTT_json 灯中进行异步测试（[@kennedyshead] - [#17768]）"}),`
`,(0,r.jsx)(t.li,{children:"这使 mqtt_template 测试变为异步（[@kennedyshead] - [#17784]）"}),`
`,(0,r.jsx)(t.li,{children:"使用 async_get_last_state 恢复手动 alarm-control-panel 状态（[@liaanvdm] - [#17521]）（[alarm_control_panel.manual docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["修复拼写错误（[@janvanhelvoort] - [#17787]）（",(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"修复设备注册表被误认为已更改的问题（[@balloob] - [#17764]）"}),`
`,(0,r.jsx)(t.li,{children:"允许创建签名 URL（[@balloob] - [#17759]）（[auth docs]）（[http docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["向 alexa 智能家居添加接触传感器（",(0,r.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})," - [#17704]）（[alexa docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"将 flake8 升级到 3.6.0（[@scop] - [#17770]）"}),`
`,(0,r.jsx)(t.li,{children:"在 Docker 构建中安装 face_recognition（[@lights0123] - [#17502]）"}),`
`,(0,r.jsx)(t.li,{children:"删除 sensor.yahoo_finance（[@rohankapoorcom] - [#17805]）"}),`
`,(0,r.jsx)(t.li,{children:"deCONZ：configure 服务现在可以将 'field' 与 'entity' 一起用作子路径（[@lbschenkel] - [#17722]）（[deconz docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 NDMS2 客户端升级到 0.0.5 以修复 unicode 字符支持（[@foxel] - [#17803]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 numpy 升级到 1.15.3（[@fabaff] - [#17796]）（[binary_sensor.trend docs]）（[image_processing.opencv docs]）"}),`
`,(0,r.jsx)(t.li,{children:"MQTT 吸尘器现在会传递错误消息。（[@jeroenterheerdt] - [#17685]）（[vacuum.mqtt docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将自动化测试转换为异步（[@balloob] - [#17794]）"}),`
`,(0,r.jsxs)(t.li,{children:["Lovelace ws：添加 move 命令（",(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - [#17806]）（[lovelace docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"将 MQTT 灯测试转换为异步（[@balloob] - [#17754]）"}),`
`,(0,r.jsx)(t.li,{children:"升级 aioasuswrt 版本（[@kennedyshead] - [#17814]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"微小更改（[@fabaff] - [#17812]）（[switch.dlink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 Openweathermap 降水预报添加雪（[@sgttrs] - [#17551]）（[weather.openweathermap docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["添加 delete 命令（",(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - [#17816]）（[lovelace docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"当 API 不可用时，RMVtransport 抛出 PlatformNotReady（[@cgtobi] - [#17635]）（[sensor.rmvtransport docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加吸尘器 dock 和暂停/取消暂停 trait（[@mariuszluciow] - [#17657]）（[google_assistant docs]）"}),`
`,(0,r.jsx)(t.li,{children:"对配置验证的微小更改（[@fabaff] - [#17808]）（[sensor.sma docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["Alexa 运动传感器（",(0,r.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"})," - [#17798]）（[alexa docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"Mill 设备状态属性（[@Danielhiversen] - [#17834]）（[climate.mill docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Alexa 不支持的 operation_mode off（[@rwagoner] - [#17844]）（[alexa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将我自己添加为 yessssms 的代码所有者（[@flowolf] - [#17862]）"}),`
`,(0,r.jsx)(t.li,{children:"切换为使用 twilio.rest 中的 Client，而不是已删除的 TwilioRestClient（[@rohankapoorcom] - [#17883]）（[twilio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Vera 温控组件以使用正确的状态（[@sqldiablo] - [#17892]）（[climate.vera docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"将我自己添加到 Yeelight Sunflower 灯平台的 CODEOWNERS 中（[@lindsaymarkward] - [#17896]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 logi_circle 传感器更新方法的命名（[@evanjd] - [#17909]）（[sensor.logi_circle docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 RFLink 问题 #17875（[@emontnemery] - [#17889]）（[rflink docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 google assistant 中的风扇设备类型更正为 fan（[@mariuszluciow] - [#17792]）（[google_assistant docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 dialogflow 迁移到新的 webhook 组件（[@rohankapoorcom] - [#17804]）（[dialogflow docs]）（[http docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Telegram webhooks（[@luca-angemi] - [#17554]）（[telegram_bot docs]）"}),`
`,(0,r.jsx)(t.li,{children:"开始为辅助元素添加类型注解/测试（[@scop] - [#17858]）"}),`
`,(0,r.jsx)(t.li,{children:"更新 xknx 版本（[@Julius2342] - [#17912]）（[knx docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新 Brunt 代码所有者（[@eavanvalkenburg] - [#17854]）"}),`
`,(0,r.jsx)(t.li,{children:"rtorrent 默认监视所有传感器类型（[@terorie] - [#17894]）（[sensor.rtorrent docs]）"}),`
`,(0,r.jsx)(t.li,{children:"合并冲突的更改（[@kennedyshead] - [#17761]）"}),`
`,(0,r.jsx)(t.li,{children:"Axis - 为配置条目做准备（[@Kane610] - [#17566]）（[axis docs]）（[binary_sensor.axis docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 pytest 升级到 3.9.3（[@scop] - [#17921]）"}),`
`,(0,r.jsx)(t.li,{children:"从所有模板中提取实体 ID（[@amelchio] - [#17902]）（[binary_sensor.template docs]）"}),`
`,(0,r.jsx)(t.li,{children:"让 light.yeelight 在访问属性时不再执行 IO（[@rohankapoorcom] - [#17917]）（[light.yeelight docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 upnp-component/#17753 以及仅从配置条目设置时缺失 hass-data 的问题（[@StevenLooman] - [#17868]）（[upnp docs]）（[media_player.dlna_dmr docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 pi_hole 传感器中的 verify_ssl。（[@ludeeus] - [#17910]）（[sensor.pi_hole docs]）"}),`
`,(0,r.jsx)(t.li,{children:"权限改进（[@balloob] - [#17811]）"}),`
`,(0,r.jsx)(t.li,{children:"修复错误的 chevy 发现（[@balloob] - [#17942]）（[mychevy docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 venv 检查（[@balloob] - [#17939]）（[updater docs]）"}),`
`,(0,r.jsx)(t.li,{children:"禁止发现 upnp（[@balloob] - [#17937]）"}),`
`,(0,r.jsx)(t.li,{children:"为 bt_smarthub 添加代码所有者（[@jxwolstenholme] - [#17947]）"}),`
`,(0,r.jsx)(t.li,{children:"修复复制粘贴错误（[@mariuszluciow] - [#17948]）"}),`
`,(0,r.jsx)(t.li,{children:"修复日志输出中的拼写错误（[@bitglue] - [#17963]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Alexa 温控器的运行模式（[@balloob] - [#17972]）（[alexa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更改来源、添加属性并改进 DirecTV 的状态（[@ehendrix23] - [#17536]）（[media_player.directv docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 Alexa 测试更新为异步语法（[@bitglue] - [#17965]）"}),`
`,(0,r.jsx)(t.li,{children:"Météo-france 传感器：当前天气和 1 小时降雨预报（[@victorcerutti] - [#17773]）（[sensor.meteo_france docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"将 ring_doorbell 依赖更新到 0.2.2（[@evanjd] - [#17945]）（[ring docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新 Avi-On 以兼容最新 API（[@antsar] - [#17780]）（[light.avion docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Mill 服务（[@Danielhiversen] - [#17971]）（[climate.mill docs]）"}),`
`,(0,r.jsx)(t.li,{children:"重构 Alexa API，修复温控器（[@bitglue] - [#17969]）（[alexa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"升级 aiofreepybox（[@stilllman] - [#17989]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"回退 #14234 BOM 天气节流修复（[@nickw444] - [#17468]）"}),`
`,(0,r.jsx)(t.li,{children:"RFC：静态模板不匹配任何实体，而不是匹配所有实体（[@amelchio] - [#17991]）"}),`
`,(0,r.jsx)(t.li,{children:"将 mailgun webhooks 切换到新的 Mailgun webhook API（[@rohankapoorcom] - [#17919]）（[mailgun docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在日落时更改希伯来历日期（[@tsvi] - [#17449]）（[sensor.jewish_calendar docs]）"}),`
`,(0,r.jsx)(t.li,{children:"导入 homeassistant 域而不是硬编码它（[@scop] - [#17985]）（[websocket_api docs]）"}),`
`,(0,r.jsx)(t.li,{children:"允许 jinja namespace 命令正常工作。（[@NeilCrosby] - [#18011]）"}),`
`,(0,r.jsx)(t.li,{children:"支持 WeMo 加湿器（[@sqldiablo] - [#17996]）（[wemo docs]）（[fan.wemo docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"修复 Bloomsky API 调用（[@dshokouhi] - [#18016]）（[bloomsky docs]）"}),`
`,(0,r.jsx)(t.li,{children:"melissa 的异步版本（[@kennedyshead] - [#17721]）"}),`
`,(0,r.jsx)(t.li,{children:"升级到 asuswrt 1.1.1，以更好地处理含有字母的 MAC 地址（[@halkeye] - [#18030]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 SMA 传感器添加 SSL 验证选项（[@PhilRW] - [#18033]）（[sensor.sma docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更多地使用 const.SUN_EVENT_*（[@scop] - [#18039]）（[device_sun_light_trigger docs]）（[sun docs]）（[sensor.jewish_calendar docs]）（[switch.flux docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 aioasuswrt 升级到 1.1.2（[@kennedyshead] - [#18042]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为新的 WeMo 加湿器平台服务添加 services.yaml 条目（[@sqldiablo] - [#18032]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 opentherm_gw 服务（[@mvn23] - [#17762]）（[opentherm_gw docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["将 ruamel.yaml 提取到带有 secrets 的 util 中，以及 lovelace ws 装饰器（",(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - [#17958]）（[lovelace docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"向 Alexa 报告正确的温控器模式（[@bitglue] - [#18053]）（[alexa docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 SMA 传感器更新到 pysma 0.2.2（[@kellerza] - [#17988]）（[sensor.sma docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Mill，支持运行模式（[@Danielhiversen] - [#18059]）（[climate.mill docs]）"}),`
`,(0,r.jsx)(t.li,{children:"deCONZ - 设置失败时重试（[@Kane610] - [#17772]）（[deconz docs]）（[binary_sensor.deconz docs]）（[cover.deconz docs]）（[light.deconz docs]）（[scene.deconz docs]）（[sensor.deconz docs]）（[switch.deconz docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 version 传感器添加功能（[@ludeeus] - [#18067]）（[sensor.version docs]）"}),`
`,(0,r.jsx)(t.li,{children:"从 mill 中移除 schedule_update_ha_state（[@Danielhiversen] - [#18080]）（[climate.mill docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复摄像头 mjpeg 流处理（[@awarecan] - [#18076]）（[camera docs]）（[camera.amcrest docs]）（[camera.arlo docs]）（[camera.canary docs]）（[camera.mjpeg docs]）（[camera.onvif docs]）（[camera.ring docs]）（[camera.synology docs]）（[camera.xiaomi docs]）（[camera.yi docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将测试改为使用 pytest 的参数化测试（[@tsvi] - [#18047]）"}),`
`,(0,r.jsxs)(t.li,{children:["为 Lovelace 添加视图命令（",(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - [#18063]）（[lovelace docs]）"]}),`
`,(0,r.jsx)(t.li,{children:"为 alert 组件添加消息模板支持（[@thoscut] - [#17516]）（[alert docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在连接/断开事件中添加标识符和名称（[@jaredquinn] - [#18078]）（[keyboard_remote docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["修复 Daikin.py 中设置 swing_mode 和速度的问题（[@MatteGary] - [#18013]）（",(0,r.jsx)(t.a,{href:"/integrations/daikin#climate",children:"climate.daikin docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"允许在 pilight 中匹配不同类型（[@akloeckner] - [#17922]）（[binary_sensor.pilight docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 GreenEye Monitor 添加组件（[@jkeljo] - [#16378]）（[greeneye_monitor docs]）（new-platform）"}),`
`,(0,r.jsx)(t.li,{children:"HomematicIP_Cloud 修复测试（[@mxworm] - [#17376]）（[homematicip_cloud docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 locationsharinglib 升级到 3.0.7（[@fabaff] - [#18083]）（[device_tracker docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 sqlalchemy 升级到 1.2.13（[@fabaff] - [#18084]）（[sensor.sql docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 youtube_dl 升级到 2018.10.29（[@fabaff] - [#18085]）（[media_extractor docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["从扩展数据属性中传递 file_url（[@cmsimike] - [#17801]）（",(0,r.jsx)(t.a,{href:"/integrations/notify/",children:"notify docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"将 psutil 升级到 5.4.8（[@fabaff] - [#18086]）（[sensor.systemmonitor docs]）"}),`
`,(0,r.jsx)(t.li,{children:"sensor/wunderground 添加 device_class（[@simonvanderveldt] - [#18072]）（[sensor.wunderground docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 restrictedpython 升级到 4.0b6（[@fabaff] - [#18087]）（[python_script docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 georss_client 升级到 0.4（[@exxamalte] - [#18088]）（[geo_location docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在数据不可用时捕获 KeyError（修复 #18082）（[@fabaff] - [#18089]）（[sensor.openweathermap docs]）"}),`
`,(0,r.jsx)(t.li,{children:"升级 python-miio 版本（[@syssi] - [#18095]）（[device_tracker docs]）（[fan.xiaomi_miio docs]）（[light.xiaomi_miio docs]）（[remote.xiaomi_miio docs]）（[sensor.xiaomi_miio docs]）（[switch.xiaomi_miio docs]）（[vacuum.xiaomi_miio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新 Pollen.com 传感器平台以包含哮喘信息（[@bachya] - [#18024]）（[sensor.pollen docs]）"}),`
`,(0,r.jsx)(t.li,{children:"在单元测试中使用 fixture 进行 dialogflow 调用（[@rohankapoorcom] - [#17999]）"}),`
`,(0,r.jsxs)(t.li,{children:["不要尝试重新添加已存在的 Z-Wave 实体（[@cgarwood] - [#17995]）（",(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),"）"]}),`
`,(0,r.jsxs)(t.li,{children:["当负载为数值时始终保存当前位置（",(0,r.jsx)(t.a,{href:"https://github.com/pszafer",rel:"noopener noreferrer",target:"_blank",children:"@pszafer"})," - [#16148]）（",(0,r.jsx)(t.a,{href:"/integrations/cover.mqtt/",children:"cover.mqtt docs"}),"）"]}),`
`,(0,r.jsx)(t.li,{children:"Darksky：获取每日预报的摘要（[@leppa] - [#18031]）（[sensor.darksky docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新到 DoorBirdPy v2（再次）（[@Klikini] - [#14933]）（[doorbird docs]）（[switch.doorbird docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"手动控制温控器时忽略 min_cycle_duration。（[@aronsky] - [#16128]）（[climate.generic_thermostat docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为区域 2+ 添加环绕声程序（[@Petro31] - [#17445]）（[media_player.yamaha docs]）"}),`
`,(0,r.jsx)(t.li,{children:"移除对所提供 upnp 数据的假设（[@WoLpH] - [#17604]）（[upnp docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 sense 能源监视器添加二进制传感器（[@kbickar] - [#17645]）（[sensor.sense docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"使用 ssdp udn uuid 作为 Samsung TV 的唯一 ID（[@scop] - [#18022]）（[media_player.samsungtv docs]）"}),`
`,(0,r.jsx)(t.li,{children:"允许 MS 人脸检测在未检测到人脸时处理实体更新（[@NeilCrosby] - [#17593]）（[image_processing.microsoft_face_detect docs]）（[image_processing.microsoft_face_identify docs]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 select_video_output 服务和 video_out 属性（[@leothlon] - [#18081]）（[media_player.onkyo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"Darksky：将所有温度四舍五入到 1 位小数（[@leppa] - [#18119]）（[sensor.darksky docs]）"}),`
`,(0,r.jsx)(t.li,{children:"将 nsw rural fire 测试转换为异步（[@armills] - [#18112]）"}),`
`,(0,r.jsx)(t.li,{children:"添加 climate.velbus 支持（[@Cereal2nd] - [#18100]）（[velbus docs]）"}),`
`,(0,r.jsx)(t.li,{children:"从 pifacecommon 4.1.2 更改为 4.2.2，使 piface 数字 i/o 板能在 rpi 3 等设备上工作（[@vacumet] - [#18101]）（[rpi_pfio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"更新 Pollen.com 以使用 numpy 进行趋势分析（[@bachya] - [#18107]）（[sensor.pollen docs]）（breaking change）"}),`
`,(0,r.jsx)(t.li,{children:"在实体上暴露 initial 属性。（[@ludeeus] - [#18123]）（[input_number docs]）"}),`
`,(0,r.jsx)(t.li,{children:"异步通用温控器测试（[@armills] - [#18111]）"}),`
`,(0,r.jsx)(t.li,{children:"将 fan/demo 测试更新为异步（[@armills] - [#18109]）"}),`
`,(0,r.jsx)(t.li,{children:"如果 POE 设备是 Cloud key，则不为其创建开关（[@Kane610] - [#18117]）（[switch.unifi docs]）"}),`
`,(0,r.jsxs)(t.li,{children:["TensorFlow image_processing 组件（",(0,r.jsx)(t.a,{href:"https://github.com/hunterjm",rel:"noopener noreferrer",target:"_blank",children:"@hunterjm"})," - [#17795]）（",(0,r.jsx)(t.a,{href:"/integrations/tensorflow",children:"image_processing.tensorflow docs"}),"）（new-platform）"]}),`
`,(0,r.jsx)(t.li,{children:"修复 DTE Energy Bridge V2 的缩放问题。（#18124）（[@mtl010957] - [#18129]）（[sensor.dte_energy_bridge docs]）"}),`
`,(0,r.jsx)(t.li,{children:"为 route53 组件添加可选的 ttl 配置（[@pascal-de-ladurantaye] - [#18135]）（[route53 docs]）"}),`
`,(0,r.jsx)(t.li,{children:"允许禁用 WeMo 发现（[@sqldiablo] - [#18079]）（[wemo docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复拼写错误并更新文档字符串（[@fabaff] - [#18137]）（[lovelace docs]）"}),`
`,(0,r.jsx)(t.li,{children:"修复 hassio 命令超时（[@alex9446] - [#17567]）（[hassio docs]）"}),`
`,(0,r.jsx)(t.li,{children:"SMA：schema 中的可选导入及退避修复（[@kellerza] - [#18099]）（beta fix）"}),`
`,(0,r.jsx)(t.li,{children:"移除配置（breaking change）（[@jjlawren] - [#18153]）（[ffmpeg docs]）（breaking change）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["像 OpenCV 一样处理 TensorFlow（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - [#18185]）（",(0,r.jsx)(t.a,{href:"/integrations/tensorflow",children:"image_processing.tensorflow docs"}),"）（beta fix）"]}),`
`,(0,r.jsxs)(t.li,{children:["在官方 docker 中添加对 TensorFlow 的支持（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - [#18191]）（beta fix）"]}),`
`,(0,r.jsx)(t.li,{children:"Cloud conf（[@balloob] - [#18216]）（[cloud docs]）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["检查 os 是否具有 chown（",(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"})," - [#18229]）（beta fix）"]}),`
`,(0,r.jsx)(t.li,{children:"将 pynetgear 更新到 0.5.1（[@Arkkimaagi] - [#18238]）（[device_tracker docs]）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["将 python-openzwave 迁移到 homeassistant-pyozw（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - [#18268]）（beta fix）"]}),`
`,(0,r.jsx)(t.li,{children:"SMA 防御较旧版本的 pysma（[@kellerza] - [#18278]）（[sensor.sma docs]）（beta fix）"}),`
`,(0,r.jsx)(t.li,{children:"将 pyotgw 升级到 0.3b1（[@mvn23] - [#18286]）（[opentherm_gw docs]）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["修复日志错误消息（",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," - [#18305]）（[hassio docs]）（beta fix）"]}),`
`,(0,r.jsx)(t.li,{children:"将 pyhaversion 升级到 2.0.2（[@ludeeus] - [#18318]）（[sensor.version docs]）（beta fix）"}),`
`,(0,r.jsx)(t.li,{children:"修复小米 binary_sensor 警告（[@Danielhiversen] - [#18280]）（[binary_sensor.xiaomi_aqara docs]）（beta fix）"}),`
`,(0,r.jsx)(t.li,{children:"移除 Velbus 温控平台（[@balloob] - [#18319]）（[velbus docs]）（beta fix）"}),`
`,(0,r.jsxs)(t.li,{children:["修复最后一个设备被忽略的问题（",(0,r.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"}),` - [#18329]）（[device_tracker docs]）（beta fix）
[#14933]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/14933",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/14933"}),`
[#16128]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/16128",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/16128"}),`
[#16148]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/16148",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/16148"}),`
[#16378]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/16378",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/16378"}),`
[#17158]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17158",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17158"}),`
[#17376]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17376",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17376"}),`
[#17400]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17400",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17400"}),`
[#17445]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17445",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17445"}),`
[#17449]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17449",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17449"}),`
[#17464]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17464",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17464"}),`
[#17468]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17468",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17468"}),`
[#17502]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17502",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17502"}),`
[#17516]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17516",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17516"}),`
[#17521]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17521",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17521"}),`
[#17536]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17536",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17536"}),`
[#17551]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17551",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17551"}),`
[#17554]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17554",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17554"}),`
[#17566]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17566",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17566"}),`
[#17567]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17567",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17567"}),`
[#17576]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17576",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17576"}),`
[#17579]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17579",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17579"}),`
[#17593]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17593",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17593"}),`
[#17604]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17604",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17604"}),`
[#17635]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17635",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17635"}),`
[#17641]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17641",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17641"}),`
[#17642]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17642",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17642"}),`
[#17645]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17645",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17645"}),`
[#17657]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17657",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17657"}),`
[#17674]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17674",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17674"}),`
[#17676]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17676",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17676"}),`
[#17685]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17685",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17685"}),`
[#17692]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17692",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17692"}),`
[#17696]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17696",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17696"}),`
[#17701]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17701",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17701"}),`
[#17704]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17704",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17704"}),`
[#17706]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17706",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17706"}),`
[#17712]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17712",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17712"}),`
[#17715]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17715",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17715"}),`
[#17718]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17718",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17718"}),`
[#17719]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17719",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17719"}),`
[#17720]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17720",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17720"}),`
[#17721]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17721",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17721"}),`
[#17722]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17722",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17722"}),`
[#17723]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17723",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17723"}),`
[#17724]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17724",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17724"}),`
[#17732]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17732",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17732"}),`
[#17734]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17734",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17734"}),`
[#17735]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17735",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17735"}),`
[#17736]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17736",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17736"}),`
[#17749]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17749",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17749"}),`
[#17750]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17750",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17750"}),`
[#17751]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17751",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17751"}),`
[#17754]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17754",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17754"}),`
[#17755]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17755",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17755"}),`
[#17756]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17756",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17756"}),`
[#17759]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17759",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17759"}),`
[#17761]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17761",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17761"}),`
[#17762]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17762",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17762"}),`
[#17763]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17763",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17763"}),`
[#17764]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17764",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17764"}),`
[#17765]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17765",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17765"}),`
[#17768]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17768",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17768"}),`
[#17770]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17770",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17770"}),`
[#17772]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17772",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17772"}),`
[#17773]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17773",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17773"}),`
[#17774]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17774",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17774"}),`
[#17777]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17777",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17777"}),`
[#17780]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17780",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17780"}),`
[#17784]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17784",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17784"}),`
[#17787]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17787",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17787"}),`
[#17792]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17792",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17792"}),`
[#17794]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17794",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17794"}),`
[#17795]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17795",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17795"}),`
[#17796]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17796",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17796"}),`
[#17798]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17798",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17798"}),`
[#17801]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17801",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17801"}),`
[#17803]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17803",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17803"}),`
[#17804]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17804",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17804"}),`
[#17805]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17805",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17805"}),`
[#17806]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17806",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17806"}),`
[#17808]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17808",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17808"}),`
[#17811]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17811",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17811"}),`
[#17812]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17812",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17812"}),`
[#17814]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17814",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17814"}),`
[#17816]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17816",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17816"}),`
[#17834]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17834",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17834"}),`
[#17844]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17844",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17844"}),`
[#17854]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17854",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17854"}),`
[#17858]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17858",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17858"}),`
[#17862]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17862",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17862"}),`
[#17868]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17868",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17868"}),`
[#17883]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17883",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17883"}),`
[#17889]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17889",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17889"}),`
[#17892]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17892",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17892"}),`
[#17894]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17894",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17894"}),`
[#17896]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17896",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17896"}),`
[#17902]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17902",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17902"}),`
[#17909]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17909",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17909"}),`
[#17910]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17910",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17910"}),`
[#17912]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17912",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17912"}),`
[#17917]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17917",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17917"}),`
[#17919]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17919",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17919"}),`
[#17921]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17921",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17921"}),`
[#17922]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17922",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17922"}),`
[#17937]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17937",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17937"}),`
[#17939]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17939",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17939"}),`
[#17942]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17942",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17942"}),`
[#17945]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17945",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17945"}),`
[#17947]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17947",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17947"}),`
[#17948]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17948",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17948"}),`
[#17958]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17958",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17958"}),`
[#17963]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17963",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17963"}),`
[#17965]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17965",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17965"}),`
[#17969]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17969",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17969"}),`
[#17971]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17971",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17971"}),`
[#17972]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17972",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17972"}),`
[#17985]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17985",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17985"}),`
[#17988]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17988",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17988"}),`
[#17989]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17989",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17989"}),`
[#17991]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17991",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17991"}),`
[#17995]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17995",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17995"}),`
[#17996]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17996",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17996"}),`
[#17999]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/17999",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/17999"}),`
[#18011]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18011",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18011"}),`
[#18013]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18013",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18013"}),`
[#18016]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18016",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18016"}),`
[#18022]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18022",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18022"}),`
[#18024]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18024",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18024"}),`
[#18030]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18030",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18030"}),`
[#18031]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18031",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18031"}),`
[#18032]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18032",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18032"}),`
[#18033]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18033",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18033"}),`
[#18039]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18039",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18039"}),`
[#18042]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18042",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18042"}),`
[#18047]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18047",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18047"}),`
[#18053]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18053",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18053"}),`
[#18059]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18059",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18059"}),`
[#18063]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18063",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18063"}),`
[#18067]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18067",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18067"}),`
[#18072]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18072",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18072"}),`
[#18076]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18076",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18076"}),`
[#18078]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18078",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18078"}),`
[#18079]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18079",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18079"}),`
[#18080]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18080",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18080"}),`
[#18081]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18081",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18081"}),`
[#18083]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18083",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18083"}),`
[#18084]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18084",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18084"}),`
[#18085]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18085",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18085"}),`
[#18086]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18086",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18086"}),`
[#18087]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18087",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18087"}),`
[#18088]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18088",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18088"}),`
[#18089]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18089",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18089"}),`
[#18095]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18095",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18095"}),`
[#18099]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18099",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18099"}),`
[#18100]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18100",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18100"}),`
[#18101]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18101",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18101"}),`
[#18107]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18107",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18107"}),`
[#18109]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18109",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18109"}),`
[#18111]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18111",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18111"}),`
[#18112]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18112",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18112"}),`
[#18117]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18117",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18117"}),`
[#18119]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18119",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18119"}),`
[#18123]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18123"}),`
[#18129]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18129",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18129"}),`
[#18135]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18135",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18135"}),`
[#18137]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18137",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18137"}),`
[#18153]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18153",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18153"}),`
[#18185]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18185",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18185"}),`
[#18191]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18191",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18191"}),`
[#18216]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18216",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18216"}),`
[#18229]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18229",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18229"}),`
[#18238]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18238",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18238"}),`
[#18268]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18268",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18268"}),`
[#18278]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18278",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18278"}),`
[#18280]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18280",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18280"}),`
[#18286]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18286",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18286"}),`
[#18305]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18305",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18305"}),`
[#18318]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18318",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18318"}),`
[#18319]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18319",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18319"}),`
[#18329]: `,(0,r.jsx)(t.a,{href:"https://github.com/home-assistant/home-assistant/pull/18329",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/home-assistant/pull/18329"}),`
[@klaasnicolaas]: `,(0,r.jsx)(t.a,{href:"https://github.com/klaasnicolaas",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/klaasnicolaas"}),`
[@Arkkimaagi]: `,(0,r.jsx)(t.a,{href:"https://github.com/Arkkimaagi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Arkkimaagi"}),`
[@Cereal2nd]: `,(0,r.jsx)(t.a,{href:"https://github.com/Cereal2nd",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Cereal2nd"}),`
[@Danielhiversen]: `,(0,r.jsx)(t.a,{href:"https://github.com/Danielhiversen",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Danielhiversen"}),`
[@Hedda]: `,(0,r.jsx)(t.a,{href:"https://github.com/Hedda",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Hedda"}),`
[@Julius2342]: `,(0,r.jsx)(t.a,{href:"https://github.com/Julius2342",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Julius2342"}),`
[@Kane610]: `,(0,r.jsx)(t.a,{href:"https://github.com/Kane610",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Kane610"}),`
[@Klikini]: `,(0,r.jsx)(t.a,{href:"https://github.com/Klikini",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Klikini"}),`
[@MatteGary]: `,(0,r.jsx)(t.a,{href:"https://github.com/MatteGary",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/MatteGary"}),`
[@NeilCrosby]: `,(0,r.jsx)(t.a,{href:"https://github.com/NeilCrosby",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/NeilCrosby"}),`
[@Petro31]: `,(0,r.jsx)(t.a,{href:"https://github.com/Petro31",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/Petro31"}),`
[@PhilRW]: `,(0,r.jsx)(t.a,{href:"https://github.com/PhilRW",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/PhilRW"}),`
[@StevenLooman]: `,(0,r.jsx)(t.a,{href:"https://github.com/StevenLooman",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/StevenLooman"}),`
[@WoLpH]: `,(0,r.jsx)(t.a,{href:"https://github.com/WoLpH",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/WoLpH"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"@abmantis"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/abmantis",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/abmantis"}),`
[@akloeckner]: `,(0,r.jsx)(t.a,{href:"https://github.com/akloeckner",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/akloeckner"}),`
[@alex9446]: `,(0,r.jsx)(t.a,{href:"https://github.com/alex9446",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/alex9446"}),`
[@amelchio]: `,(0,r.jsx)(t.a,{href:"https://github.com/amelchio",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/amelchio"}),`
[@antsar]: `,(0,r.jsx)(t.a,{href:"https://github.com/antsar",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/antsar"}),`
[@armills]: `,(0,r.jsx)(t.a,{href:"https://github.com/armills",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/armills"}),`
[@aronsky]: `,(0,r.jsx)(t.a,{href:"https://github.com/aronsky",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/aronsky"}),`
[@awarecan]: `,(0,r.jsx)(t.a,{href:"https://github.com/awarecan",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/awarecan"}),`
[@bachya]: `,(0,r.jsx)(t.a,{href:"https://github.com/bachya",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bachya"}),`
[@balloob]: `,(0,r.jsx)(t.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/balloob"}),`
[@bitglue]: `,(0,r.jsx)(t.a,{href:"https://github.com/bitglue",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bitglue"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"@bramkragten"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/bramkragten",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/bramkragten"}),`
[@cgarwood]: `,(0,r.jsx)(t.a,{href:"https://github.com/cgarwood",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cgarwood"}),`
[@cgtobi]: `,(0,r.jsx)(t.a,{href:"https://github.com/cgtobi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cgtobi"}),`
[@cmsimike]: `,(0,r.jsx)(t.a,{href:"https://github.com/cmsimike",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/cmsimike"}),`
[@d0ugal]: `,(0,r.jsx)(t.a,{href:"https://github.com/d0ugal",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/d0ugal"}),`
[@doudz]: `,(0,r.jsx)(t.a,{href:"https://github.com/doudz",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/doudz"}),`
[@dshokouhi]: `,(0,r.jsx)(t.a,{href:"https://github.com/dshokouhi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/dshokouhi"}),`
[@eavanvalkenburg]: `,(0,r.jsx)(t.a,{href:"https://github.com/eavanvalkenburg",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/eavanvalkenburg"}),`
[@ehendrix23]: `,(0,r.jsx)(t.a,{href:"https://github.com/ehendrix23",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ehendrix23"}),`
[@emontnemery]: `,(0,r.jsx)(t.a,{href:"https://github.com/emontnemery",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/emontnemery"}),`
[@estevez-dev]: `,(0,r.jsx)(t.a,{href:"https://github.com/estevez-dev",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/estevez-dev"}),`
[@evanjd]: `,(0,r.jsx)(t.a,{href:"https://github.com/evanjd",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/evanjd"}),`
[@exxamalte]: `,(0,r.jsx)(t.a,{href:"https://github.com/exxamalte",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/exxamalte"}),`
[@fabaff]: `,(0,r.jsx)(t.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/fabaff"}),`
[@flowolf]: `,(0,r.jsx)(t.a,{href:"https://github.com/flowolf",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/flowolf"}),`
[@foxel]: `,(0,r.jsx)(t.a,{href:"https://github.com/foxel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/foxel"}),`
[@halkeye]: `,(0,r.jsx)(t.a,{href:"https://github.com/halkeye",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/halkeye"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/hunterjm",rel:"noopener noreferrer",target:"_blank",children:"@hunterjm"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/hunterjm",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/hunterjm"}),`
[@janvanhelvoort]: `,(0,r.jsx)(t.a,{href:"https://github.com/janvanhelvoort",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/janvanhelvoort"}),`
[@jaredquinn]: `,(0,r.jsx)(t.a,{href:"https://github.com/jaredquinn",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jaredquinn"}),`
[@jeroenterheerdt]: `,(0,r.jsx)(t.a,{href:"https://github.com/jeroenterheerdt",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jeroenterheerdt"}),`
[@jjlawren]: `,(0,r.jsx)(t.a,{href:"https://github.com/jjlawren",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jjlawren"}),`
[@jkeljo]: `,(0,r.jsx)(t.a,{href:"https://github.com/jkeljo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jkeljo"}),`
[@jxwolstenholme]: `,(0,r.jsx)(t.a,{href:"https://github.com/jxwolstenholme",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/jxwolstenholme"}),`
[@kbickar]: `,(0,r.jsx)(t.a,{href:"https://github.com/kbickar",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kbickar"}),`
[@kellerza]: `,(0,r.jsx)(t.a,{href:"https://github.com/kellerza",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kellerza"}),`
[@kennedyshead]: `,(0,r.jsx)(t.a,{href:"https://github.com/kennedyshead",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/kennedyshead"}),`
[@lbschenkel]: `,(0,r.jsx)(t.a,{href:"https://github.com/lbschenkel",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lbschenkel"}),`
[@leothlon]: `,(0,r.jsx)(t.a,{href:"https://github.com/leothlon",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/leothlon"}),`
[@leppa]: `,(0,r.jsx)(t.a,{href:"https://github.com/leppa",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/leppa"}),`
[@liaanvdm]: `,(0,r.jsx)(t.a,{href:"https://github.com/liaanvdm",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/liaanvdm"}),`
[@lights0123]: `,(0,r.jsx)(t.a,{href:"https://github.com/lights0123",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lights0123"}),`
[@lindsaymarkward]: `,(0,r.jsx)(t.a,{href:"https://github.com/lindsaymarkward",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/lindsaymarkward"}),`
[@luca-angemi]: `,(0,r.jsx)(t.a,{href:"https://github.com/luca-angemi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/luca-angemi"}),`
[@ludeeus]: `,(0,r.jsx)(t.a,{href:"https://github.com/ludeeus",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/ludeeus"}),`
[@manuel-jrs]: `,(0,r.jsx)(t.a,{href:"https://github.com/manuel-jrs",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/manuel-jrs"}),`
[@mariuszluciow]: `,(0,r.jsx)(t.a,{href:"https://github.com/mariuszluciow",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mariuszluciow"}),`
[@mtl010957]: `,(0,r.jsx)(t.a,{href:"https://github.com/mtl010957",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mtl010957"}),`
[@mvn23]: `,(0,r.jsx)(t.a,{href:"https://github.com/mvn23",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mvn23"}),`
[@mxworm]: `,(0,r.jsx)(t.a,{href:"https://github.com/mxworm",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/mxworm"}),`
[@nickw444]: `,(0,r.jsx)(t.a,{href:"https://github.com/nickw444",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/nickw444"}),`
[@pascal-de-ladurantaye]: `,(0,r.jsx)(t.a,{href:"https://github.com/pascal-de-ladurantaye",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pascal-de-ladurantaye"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/pszafer",rel:"noopener noreferrer",target:"_blank",children:"@pszafer"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/pszafer",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pszafer"}),`
`,(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),": ",(0,r.jsx)(t.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/pvizeli"}),`
[@quazzie]: `,(0,r.jsx)(t.a,{href:"https://github.com/quazzie",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/quazzie"}),`
[@rohankapoorcom]: `,(0,r.jsx)(t.a,{href:"https://github.com/rohankapoorcom",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rohankapoorcom"}),`
[@rwagoner]: `,(0,r.jsx)(t.a,{href:"https://github.com/rwagoner",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/rwagoner"}),`
[@scop]: `,(0,r.jsx)(t.a,{href:"https://github.com/scop",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/scop"}),`
[@sgttrs]: `,(0,r.jsx)(t.a,{href:"https://github.com/sgttrs",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/sgttrs"}),`
[@simonvanderveldt]: `,(0,r.jsx)(t.a,{href:"https://github.com/simonvanderveldt",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/simonvanderveldt"}),`
[@sqldiablo]: `,(0,r.jsx)(t.a,{href:"https://github.com/sqldiablo",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/sqldiablo"}),`
[@stilllman]: `,(0,r.jsx)(t.a,{href:"https://github.com/stilllman",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/stilllman"}),`
[@syssi]: `,(0,r.jsx)(t.a,{href:"https://github.com/syssi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/syssi"}),`
[@terorie]: `,(0,r.jsx)(t.a,{href:"https://github.com/terorie",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/terorie"}),`
[@thoscut]: `,(0,r.jsx)(t.a,{href:"https://github.com/thoscut",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/thoscut"}),`
[@tmonck]: `,(0,r.jsx)(t.a,{href:"https://github.com/tmonck",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tmonck"}),`
[@tsvi]: `,(0,r.jsx)(t.a,{href:"https://github.com/tsvi",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/tsvi"}),`
[@vacumet]: `,(0,r.jsx)(t.a,{href:"https://github.com/vacumet",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/vacumet"}),`
[@victorcerutti]: `,(0,r.jsx)(t.a,{href:"https://github.com/victorcerutti",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/victorcerutti"}),`
[alarm_control_panel.manual docs]: /integrations/manual
[alert docs]: /integrations/alert/
[alexa docs]: /integrations/alexa/
[august docs]: /integrations/august/
[auth docs]: /integrations/auth/
[automation.webhook docs]: /docs/automation/trigger/#webhook-trigger
[axis docs]: /integrations/axis/
[binary_sensor.august docs]: /integrations/august#binary-sensor
[binary_sensor.axis docs]: /integrations/axis#binary-sensor
[binary_sensor.deconz docs]: /integrations/deconz#binary-sensor
`,(0,r.jsx)(t.a,{href:"/integrations/binary_sensor.mqtt/",children:"binary_sensor.mqtt docs"}),`: /integrations/binary_sensor.mqtt/
[binary_sensor.pilight docs]: /integrations/pilight#binary-sensor
[binary_sensor.template docs]: /integrations/binary_sensor.template/
[binary_sensor.trend docs]: /integrations/trend
[binary_sensor.xiaomi_aqara docs]: /integrations/binary_sensor.xiaomi_aqara/
[binary_sensor.zha docs]: /integrations/zha
[binary_sensor.zigbee docs]: /integrations/zigbee#binary-sensor
[bloomsky docs]: /integrations/bloomsky/
[camera docs]: /integrations/camera/
[camera.amcrest docs]: /integrations/amcrest
[camera.arlo docs]: /integrations/arlo#camera
[camera.canary docs]: /integrations/canary#camera
[camera.mjpeg docs]: /integrations/mjpeg
[camera.onvif docs]: /integrations/onvif
[camera.ring docs]: /integrations/ring#camera
[camera.synology docs]: /integrations/synology
[camera.xiaomi docs]: /integrations/xiaomi_aqara
[camera.yi docs]: /integrations/yi
`,(0,r.jsx)(t.a,{href:"/integrations/daikin#climate",children:"climate.daikin docs"}),`: /integrations/daikin#climate
[climate.generic_thermostat docs]: /integrations/generic_thermostat
[climate.mill docs]: /integrations/mill
[climate.velbus docs]: /integrations/velbus
[climate.vera docs]: /integrations/vera
[cloud docs]: /integrations/cloud/
[cover.deconz docs]: /integrations/deconz#cover
`,(0,r.jsx)(t.a,{href:"/integrations/cover.mqtt/",children:"cover.mqtt docs"}),`: /integrations/cover.mqtt/
[deconz docs]: /integrations/deconz/
[device_sun_light_trigger docs]: /integrations/device_sun_light_trigger/
[device_tracker docs]: /integrations/device_tracker/
[dialogflow docs]: /integrations/dialogflow/
[doorbird docs]: /integrations/doorbird/
[fan.wemo docs]: /integrations/wemo#fan
[fan.xiaomi_miio docs]: /integrations/fan.xiaomi_miio/
[ffmpeg docs]: /integrations/ffmpeg/
[geo_location docs]: /integrations/geo_location/
[google_assistant docs]: /integrations/google_assistant/
[greeneye_monitor docs]: /integrations/greeneye_monitor/
[hassio docs]: /integrations/hassio/
[homematicip_cloud docs]: /integrations/homematicip_cloud/
[http docs]: /integrations/http/
[ifttt docs]: /integrations/ifttt/
[image_processing.microsoft_face_detect docs]: /integrations/microsoft_face_detect
[image_processing.microsoft_face_identify docs]: /integrations/microsoft_face_identify
[image_processing.opencv docs]: /integrations/opencv
`,(0,r.jsx)(t.a,{href:"/integrations/tensorflow",children:"image_processing.tensorflow docs"}),`: /integrations/tensorflow
[input_number docs]: /integrations/input_number/
[keyboard_remote docs]: /integrations/keyboard_remote/
[knx docs]: /integrations/knx/
[light.avion docs]: /integrations/avion
[light.deconz docs]: /integrations/deconz#light
[light.xiaomi_miio docs]: /integrations/light.xiaomi_miio/
[light.yeelight docs]: /integrations/yeelight
[lock.august docs]: /integrations/august
[lovelace docs]: /integrations/lovelace/
[mailgun docs]: /integrations/mailgun/
[media_extractor docs]: /integrations/media_extractor/
[media_player.directv docs]: /integrations/directv
[media_player.dlna_dmr docs]: /integrations/dlna_dmr
[media_player.onkyo docs]: /integrations/onkyo
[media_player.samsungtv docs]: /integrations/samsungtv
[media_player.yamaha docs]: /integrations/yamaha
[mychevy docs]: /integrations/mychevy/
`,(0,r.jsx)(t.a,{href:"/integrations/notify/",children:"notify docs"}),`: /integrations/notify/
[opentherm_gw docs]: /integrations/opentherm_gw/
[openuv docs]: /integrations/openuv/
[python_script docs]: /integrations/python_script/
[remote.xiaomi_miio docs]: /integrations/remote.xiaomi_miio/
[rflink docs]: /integrations/rflink/
[ring docs]: /integrations/ring/
[route53 docs]: /integrations/route53/
[rpi_pfio docs]: /integrations/rpi_pfio/
[scene.deconz docs]: /integrations/deconz#scene
[sensor.darksky docs]: /integrations/darksky
[sensor.deconz docs]: /integrations/deconz#sensor
[sensor.dte_energy_bridge docs]: /integrations/dte_energy_bridge
[sensor.greeneye_monitor_current docs]: /integrations/greeneye_monitor_current/
[sensor.greeneye_monitor_pulse docs]: /integrations/greeneye_monitor_pulse/
[sensor.greeneye_monitor_temperature docs]: /integrations/greeneye_monitor_temperature/
[sensor.igd docs]: /integrations/sensor.igd/
[sensor.jewish_calendar docs]: /integrations/jewish_calendar
[sensor.logi_circle docs]: /integrations/logi_circle#sensor
[sensor.meteo_france docs]: /integrations/meteo_france
[sensor.openweathermap docs]: /integrations/openweathermap#sensor
[sensor.pi_hole docs]: /integrations/pi_hole
[sensor.pollen docs]: /integrations/iqvia
[sensor.rmvtransport docs]: /integrations/rmvtransport
[sensor.rtorrent docs]: /integrations/rtorrent
[sensor.sense docs]: /integrations/sense
[sensor.sma docs]: /integrations/sma#sensors
[sensor.sql docs]: /integrations/sql
[sensor.systemmonitor docs]: /integrations/systemmonitor
[sensor.version docs]: /integrations/version
[sensor.wunderground docs]: /integrations/wunderground
[sensor.xiaomi_miio docs]: /integrations/sensor.xiaomi_miio/
[simplisafe docs]: /integrations/simplisafe/
[sun docs]: /integrations/sun/
[switch.deconz docs]: /integrations/deconz#switch
[switch.dlink docs]: /integrations/dlink
[switch.doorbird docs]: /integrations/doorbird#switch
[switch.flux docs]: /integrations/flux
[switch.unifi docs]: /integrations/unifi#switch
[switch.xiaomi_aqara docs]: /integrations/switch.xiaomi_aqara/
[switch.xiaomi_miio docs]: /integrations/switch.xiaomi_miio/
[switch.zigbee docs]: /integrations/zigbee#switch
[telegram_bot docs]: /integrations/telegram_bot/
[tts docs]: /integrations/tts/
[twilio docs]: /integrations/twilio/
[updater docs]: /integrations/updater/
[upnp docs]: /integrations/upnp/
[vacuum.mqtt docs]: /integrations/vacuum.mqtt/
[vacuum.roomba docs]: /integrations/roomba
[vacuum.xiaomi_miio docs]: /integrations/vacuum.xiaomi_miio/
[velbus docs]: /integrations/velbus/
[weather.openweathermap docs]: /integrations/openweathermap#weather
[websocket_api docs]: /integrations/websocket_api/
[wemo docs]: /integrations/wemo/
[zha docs]: /integrations/zha/
[zigbee docs]: /integrations/zigbee/
`,(0,r.jsx)(t.a,{href:"/integrations/zwave/",children:"zwave docs"}),": /integrations/zwave/"]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...a.R(),...e.components};return t?(0,r.jsx)(t,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2018-11-08-release-82.md"]={toc:[{id:"新平台",text:"新平台",depth:2},{id:"release-0821---11-月-15-日",text:"Release 0.82.1 - 11 月 15 日",depth:2},{id:"如果你需要帮助",text:"如果你需要帮助……",depth:2},{id:"报告问题",text:"报告问题",depth:2},{id:"不向后兼容的变更",text:"不向后兼容的变更",depth:2},{id:"beta-修复",text:"Beta 修复",depth:2},{id:"全部变更",text:"全部变更",depth:2}],title:"0.82：TensorFlow、Lovelace UI 编辑、Z-Wave Barrier Class",headingTitle:"0.82：TensorFlow、Lovelace UI 编辑、Z-Wave Barrier Class",frontmatter:{title:"0.82：TensorFlow、Lovelace UI 编辑、Z-Wave Barrier Class",description:"我们很高兴地告诉大家，又一个史诗级版本已经发布。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"我们很高兴地告诉大家，又一个史诗级版本已经发布。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(t,{},{default:o})}}]);