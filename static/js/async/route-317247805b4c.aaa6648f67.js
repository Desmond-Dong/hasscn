"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["k0m"],{DY9(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",blockquote:"blockquote",br:"br",code:"code",details:"details",div:"div",em:"em",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(e.p,{children:"MQTT（即 MQ Telemetry Transport）是一种基于 TCP/IP 的机器对机器或“物联网”连接协议。它允许极其轻量级的发布/订阅消息传输。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 MQTT service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mqtt",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mqtt",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"MQTT"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["MQTT 设备和实体可以通过 ",(0,i.jsx)(e.a,{href:"#mqtt-discovery",children:"MQTT 发现"})," 设置，或通过 YAML ",(0,i.jsx)(e.a,{href:"#manual-configured-mqtt-items",children:"手动添加"}),"，也可以通过",(0,i.jsx)(e.a,{href:"#adding-an-mqtt-device-via-a-subentry",children:"子条目"}),"添加。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{name:"configuration-via-mqtt-discovery"}),(0,i.jsx)(e.a,{name:"configuration-via-yaml"}),(0,i.jsx)(e.a,{name:"configuration-via-subentries"}),"下表显示了每个 MQTT 平台支持的配置方式。选择一个平台可查看其配置选项。"]}),`











































































































































































































`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{style:{textAlign:"left"},children:"平台"}),(0,i.jsx)(e.th,{style:{textAlign:"center"},children:(0,i.jsx)(e.a,{href:"#manual-configured-mqtt-items",children:"YAML"})}),(0,i.jsx)(e.th,{style:{textAlign:"center"},children:(0,i.jsx)(e.a,{href:"#mqtt-discovery",children:"发现"})}),(0,i.jsx)(e.th,{style:{textAlign:"center"},children:(0,i.jsx)(e.a,{href:"#adding-an-mqtt-device-via-a-subentry",children:"子条目"})})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/alarm_control_panel.mqtt/index.html",children:"警报控制面板"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/binary_sensor.mqtt/index.html",children:"二进制传感器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/button.mqtt/index.html",children:"按钮"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/camera.mqtt/index.html",children:"摄像头"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/climate.mqtt/index.html",children:"温控（HVAC）"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/cover.mqtt/index.html",children:"卷帘"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/date.mqtt/index.html",children:"日期"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/datetime.mqtt/index.html",children:"日期/时间"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/device_tracker.mqtt/index.html",children:"设备追踪器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/device_trigger.mqtt/index.html",children:"设备触发器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/event.mqtt/index.html",children:"事件"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/fan.mqtt/index.html",children:"风扇"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/humidifier.mqtt/index.html",children:"加湿器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/image.mqtt/index.html",children:"图像"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/infrared.mqtt/index.html",children:"红外"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/lawn_mower.mqtt/index.html",children:"割草机"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/light.mqtt/index.html",children:"灯"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/lock.mqtt/index.html",children:"锁"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/notify.mqtt/index.html",children:"通知"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/number.mqtt/index.html",children:"数字"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/scene.mqtt/index.html",children:"场景"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/select.mqtt/index.html",children:"选择"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/sensor.mqtt/index.html",children:"传感器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/siren.mqtt/index.html",children:"警报器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/switch.mqtt/index.html",children:"开关"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/tag.mqtt/index.html",children:"标签扫描器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/text.mqtt/index.html",children:"文本"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/time.mqtt/index.html",children:"时间"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/update.mqtt/index.html",children:"更新"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/vacuum.mqtt/index.html",children:"吸尘器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/valve.mqtt/index.html",children:"阀门"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{style:{textAlign:"left"},children:(0,i.jsx)(e.a,{href:"/home-assistant/integrations/water_heater.mqtt/index.html",children:"热水器"})}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,i.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]})]})]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{name:"adding-an-mqtt-device-via-a-subentry"}),"要通过子条目添加 MQTT 设备，请按照以下步骤操作："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"选择 MQTT 集成。"}),`
`,(0,i.jsxs)(e.li,{children:["通过 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 添加子条目，选择 [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(e.strong,{children:"添加 MQTT 设备"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"可以为该子条目添加一个设备上下文和一个或多个实体。"}),`
`,(0,i.jsx)(e.p,{children:"要让 MQTT 和 Home Assistant 正常工作，第一步是选择一个代理（broker）。"}),`
`,(0,i.jsxs)(e.p,{children:[`最简单的方法是安装适用于 Home Assistant 的官方 Mosquitto Broker 应用（以前称为 Mosquitto Broker 附加组件）。你可以在设置 MQTT 集成时选择自动设置和配置此应用。Home Assistant 会自动生成并分配一个安全的用户名和密码，无需进一步操作。如果你已经提前自行设置了这个应用，这也同样有效。
你可以使用 `,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_mosquitto",rel:"noopener noreferrer",target:"_blank",children:"Mosquitto 应用配置"})," 为你的 MQTT 设备和服务设置额外的登录凭据。"]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(e.p,{children:`
当 MQTT 使用官方 Mosquitto MQTT 代理应用设置时，代理的凭据会自动生成并保密。如果需要重新安装官方 Mosquitto MQTT 代理，请确保保存一份应用用户选项的副本，例如额外的登录凭据。重新安装应用后，MQTT 集成会自动更新重新安装的代理的新密码，然后自动重新连接。`})}),`
`,(0,i.jsx)(e.p,{children:"或者，你也可以使用自己配置的其他 MQTT 代理，并确保它与 Home Assistant 兼容。"}),`
`,(0,i.jsxs)(e.h2,{id:"设置代理",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置代理",children:"#"}),"设置代理"]}),`
`,(0,i.jsx)(e.p,{children:"虽然可以使用公共 MQTT 代理，但最简单且最私密的方式是运行自己的代理。"}),`
`,(0,i.jsxs)(e.p,{children:["推荐的设置方法是使用 ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/hassio-addons/blob/master/mosquitto/DOCS.md",rel:"noopener noreferrer",target:"_blank",children:"Mosquitto MQTT 代理应用"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"warning",title:"Warning",children:(0,i.jsxs)(e.p,{children:[`
不支持 ActiveMQ MQTT 代理和 RabbitMQ MQTT 插件，请改用像 Mosquitto 这样已知可正常工作的代理。
ActiveMQ MQTT 代理存在`,(0,i.jsx)(e.a,{href:"https://issues.apache.org/jira/browse/AMQ-6360",rel:"noopener noreferrer",target:"_blank",children:"至少两个"}),(0,i.jsx)(e.a,{href:"https://issues.apache.org/jira/browse/AMQ-6575",rel:"noopener noreferrer",target:"_blank",children:"问题"}),"，会破坏 MQTT 消息保留功能。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"代理配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#代理配置",children:"#"}),"代理配置"]}),`
`,(0,i.jsx)(e.p,{children:"MQTT 代理设置在首次设置 MQTT 集成时进行配置，之后如有需要可以更改。"}),`
`,(0,i.jsx)(e.p,{children:"添加 MQTT 集成，然后提供代理的主机名（或 IP 地址）和端口，以及（如果需要）Home Assistant 应使用的用户名和密码。要稍后更改设置，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"选择 MQTT 集成。"}),`
`,(0,i.jsxs)(e.li,{children:["通过 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 重新配置 MQTT 代理设置，选择 [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"MQTT 子条目也可以重新配置。可以添加更多实体，或从子条目中移除实体。每个 MQTT 子条目包含一个 MQTT 设备。MQTT 设备必须至少有一个实体。"}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
如果你遇到类似 `,(0,i.jsx)(e.code,{children:"Failed to connect due to exception: [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed"})," 的错误消息，请检查折叠部分 ",(0,i.jsx)(e.code,{children:"Other settings"}),"，并将 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#broker-certificate-validation",children:"代理证书验证"})," 设置为 ",(0,i.jsx)(e.code,{children:"Auto"}),"。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"其他代理配置设置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他代理配置设置",children:"#"}),"其他代理配置设置"]}),`
`,(0,i.jsxs)(e.p,{children:["其他代理配置选项包括设置自定义客户端 ID、配置用于身份验证的客户端证书和密钥，以及启用对代理证书的 TLS 验证以确保连接安全。要访问这些设置，请打开 MQTT 代理设置，并展开 ",(0,i.jsx)(e.strong,{children:"Other settings"}),"。"]}),`
`,(0,i.jsxs)(e.h4,{id:"替代客户端-id",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#替代客户端-id",children:"#"}),"替代客户端 ID"]}),`
`,(0,i.jsx)(e.p,{children:"你可以设置自定义的 MQTT 客户端 ID，这有助于调试。请注意，客户端 ID 必须是唯一的。如果希望 Home Assistant 生成唯一 ID，请保持此设置的默认值。"}),`
`,(0,i.jsxs)(e.h4,{id:"保活keep-alive",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保活keep-alive",children:"#"}),"保活（Keep alive）"]}),`
`,(0,i.jsx)(e.p,{children:"此客户端发送保活消息之间的时间间隔（以秒为单位）。默认为 60 秒。保活设置应至少为 15 秒。"}),`
`,(0,i.jsxs)(e.h4,{id:"代理证书验证",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#代理证书验证",children:"#"}),"代理证书验证"]}),`
`,(0,i.jsxs)(e.p,{children:["要启用与代理的安全连接，应验证代理证书。如果你的代理使用受信任的证书，请选择 ",(0,i.jsx)(e.strong,{children:"Auto"}),"。这会根据内置的证书颁发机构（CA）证书来验证代理证书。如果使用自签名证书，请选择 ",(0,i.jsx)(e.strong,{children:"Custom"}),"。可以上传自定义的 PEM 或 DER 编码的 CA 证书。选择 ",(0,i.jsx)(e.strong,{children:"Next"}),` 以显示上传 CA 证书的控件。
你也可以不上传 CA 证书，而是在 `,(0,i.jsx)(e.strong,{children:"Custom CA certificate file path"})," 中输入 PEM 编码的 CA 证书文件的路径，例如 ",(0,i.jsx)(e.code,{children:"/ssl/mqtt_ca.crt"}),`。你不能同时上传 CA 证书和输入文件路径。
如果服务器证书与主机名不匹配，验证将失败。要允许在不验证主机名的情况下建立连接，请打开 `,(0,i.jsx)(e.strong,{children:"Ignore broker certificate validation"})," 开关。"]}),`
`,(0,i.jsxs)(e.h4,{id:"mqtt-协议",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-协议",children:"#"}),"MQTT 协议"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 要求你的代理支持 MQTT 协议版本 ",(0,i.jsx)(e.code,{children:"5"}),"。大多数 MQTT 代理（如官方的“Mosquitto broker”应用）都支持 MQTT 协议版本 ",(0,i.jsx)(e.code,{children:"5"}),"。"]}),`
`,(0,i.jsxs)(e.h4,{id:"保护连接",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保护连接",children:"#"}),"保护连接"]}),`
`,(0,i.jsxs)(e.p,{children:["使用安全的代理连接时，可以使用客户端证书进行身份验证。要设置客户端证书和私钥，请打开 ",(0,i.jsx)(e.strong,{children:"Use a client certificate"})," 选项，然后选择 ",(0,i.jsx)(e.strong,{children:"Next"})," 以显示文件上传控件。客户端证书和对应的私钥必须一起上传。客户端证书和私钥都必须是 PEM 或 DER 编码的。如果私钥使用密码加密，请确保在上传客户端证书和密钥文件时提供正确的密码。"]}),`
`,(0,i.jsxs)(e.p,{children:["你也可以不上传客户端证书和私钥，而是从文件中加载它们。在 ",(0,i.jsx)(e.strong,{children:"Client certificate file path"})," 和 ",(0,i.jsx)(e.strong,{children:"Private key file path"})," 中输入路径，例如 ",(0,i.jsx)(e.code,{children:"/ssl/mqtt_client.crt"})," 和 ",(0,i.jsx)(e.code,{children:"/ssl/mqtt_client.key"}),"。从文件中加载证书可以更方便地续期，因为你只需要替换文件。请注意以下几点："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"文件必须是 PEM 编码的，并且私钥文件不得使用密码加密。"}),`
`,(0,i.jsxs)(e.li,{children:["文件路径必须是绝对路径，例如 ",(0,i.jsx)(e.code,{children:"/ssl/mqtt_client.crt"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"对于每个证书或密钥，要么上传文件，要么输入文件路径，不能两者都用。"}),`
`,(0,i.jsx)(e.li,{children:"客户端证书和私钥必须一起上传，或者一起从文件中加载。"}),`
`,(0,i.jsxs)(e.li,{children:["客户端证书和私钥文件仅在 ",(0,i.jsx)(e.strong,{children:"Use a client certificate"})," 打开时使用。CA 证书文件仅在 ",(0,i.jsx)(e.strong,{children:"Broker certificate validation"})," 设置为 ",(0,i.jsx)(e.strong,{children:"Custom"})," 时使用。"]}),`
`,(0,i.jsx)(e.li,{children:"文件在设置 MQTT 时加载。续期后的证书会在 MQTT 重新加载或 Home Assistant 重启后使用。如果在设置 MQTT 时无法加载文件（例如文件正在续期中），Home Assistant 会重试设置 MQTT。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要了解如何创建客户端证书并设置 Mosquitto 代理以要求使用客户端证书，请参阅",(0,i.jsx)(e.a,{href:"#setting-up-client-certificate-authentication",children:"设置客户端证书身份验证"}),"。"]}),`
`,(0,i.jsxs)(e.h4,{id:"客户端证书过期",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#客户端证书过期",children:"#"}),"客户端证书过期"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 会在设置 MQTT 时以及之后每天检查已加载的客户端证书的过期时间。如果客户端证书将在 30 天内过期，或者对于有效期较短的证书，在其有效期的最后三分之一内过期，则会创建一个",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/repairs/index.html",children:"修复问题"}),"："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果客户端证书是上传的，请通过重新配置 MQTT 代理设置来上传续期后的客户端证书和私钥。"}),`
`,(0,i.jsx)(e.li,{children:"如果客户端证书是从文件加载的，并且续期后的证书已安装在该文件中，修复方案会提供重新加载 MQTT 的选项，以便使用续期后的证书。"}),`
`,(0,i.jsx)(e.li,{children:"如果客户端证书是从文件加载的，但尚未安装续期后的证书，请用续期后的文件替换客户端证书和私钥文件。"}),`
`,(0,i.jsx)(e.li,{children:"如果已安装的客户端证书、私钥或 CA 证书文件无法加载，或者客户端证书和私钥不匹配，修复方案会告诉你哪个文件有问题。MQTT 会继续使用已加载的证书，但在文件修复之前，重启后可能无法正常启动。这些文件每天检查一次。要在修复后立即检查，请重新加载 MQTT 集成。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"由于检查每天运行一次，有效期少于 3 天的证书可能会在创建修复问题之前过期。如果你使用这种短有效期的证书，请在每次续期后重新加载 MQTT 集成，例如通过自动化来实现。"}),`
`,(0,i.jsxs)(e.h4,{id:"使用-websockets-作为传输方式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-websockets-作为传输方式",children:"#"}),"使用 WebSockets 作为传输方式"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你的 MQTT 代理支持，你可以选择 ",(0,i.jsx)(e.code,{children:"websockets"})," 作为传输方式。当你选择 ",(0,i.jsx)(e.code,{children:"websockets"})," 并选择 ",(0,i.jsx)(e.strong,{children:"Next"})," 后，你将能够添加 WebSockets 路径（默认为 ",(0,i.jsx)(e.code,{children:"/"}),"）和 WebSockets 标头（可选）。目标 WebSockets URI ",(0,i.jsx)(e.code,{children:"ws://{broker}:{port}{ws_path}"})," 由 ",(0,i.jsx)(e.code,{children:"broker"}),"、",(0,i.jsx)(e.code,{children:"port"})," 和 ",(0,i.jsx)(e.code,{children:"ws_path"}),`（WebSocket 路径）设置构建。
要配置 WebSocket 的标头，请提供一个有效的 JSON 字典字符串。例如，`,(0,i.jsx)(e.code,{children:'{ "Authorization": "token" , "x-header": "some header"}'}),"。默认传输方式为 ",(0,i.jsx)(e.code,{children:"tcp"}),"。WebSockets 传输可以使用 TLS 保护，并可选择使用用户凭据或客户端证书。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
已配置的客户端证书只有在启用了代理证书验证时才会生效。`})}),`
`,(0,i.jsxs)(e.h3,{id:"设置客户端证书身份验证",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置客户端证书身份验证",children:"#"}),"设置客户端证书身份验证"]}),`
`,(0,i.jsx)(e.p,{children:"使用客户端证书身份验证时，MQTT 代理只接受出示由代理信任的证书颁发机构（CA）签名的证书的客户端。公共证书颁发机构（如 Let's Encrypt）不颁发客户端证书。你需要创建自己的 CA，并用它为代理签名一个证书，为 Home Assistant 签名一个证书。"}),`
`,(0,i.jsxs)(e.p,{children:["以下步骤使用 ",(0,i.jsx)(e.a,{href:"https://www.openssl.org/",rel:"noopener noreferrer",target:"_blank",children:"OpenSSL"}),"。你可以在自己的电脑上运行这些命令，也可以使用",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_ssh",rel:"noopener noreferrer",target:"_blank",children:"Terminal & SSH 应用"}),"在 Home Assistant 系统上运行。"]}),`
`,(0,i.jsxs)(e.h4,{id:"创建证书",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建证书",children:"#"}),"创建证书"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"创建 CA 证书及其私钥。CA 证书有效期为 10 年。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" req"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -x509"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -newkey"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rsa:4096"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -sha256"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -days"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3650"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -nodes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -keyout"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_ca.key"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -out"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_ca.crt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -subj"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/CN=MQTT CA"'})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["请将 ",(0,i.jsx)(e.code,{children:"mqtt_ca.key"})," 保存在安全的地方，不要将其复制到你的 MQTT 代理或 Home Assistant。你需要用它来为续期的证书签名。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["创建 MQTT 代理的证书。该证书必须包含 Home Assistant 用于连接代理的主机名。当你使用 Mosquitto 代理应用时，Home Assistant 会连接到 ",(0,i.jsx)(e.code,{children:"core-mosquitto"}),"。如果其他客户端使用 TLS 连接到代理，请将代理的其他主机名或 IP 地址添加到 ",(0,i.jsx)(e.code,{children:"subjectAltName"})," 中，例如 ",(0,i.jsx)(e.code,{children:"DNS:homeassistant.local,IP:192.168.1.10"}),"。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" req"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -newkey"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rsa:2048"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -nodes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -keyout"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_server.key"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -out"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_server.csr"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -subj"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/CN=core-mosquitto"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"printf"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "subjectAltName=DNS:core-mosquitto\\nextendedKeyUsage=serverAuth\\n"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_server.ext"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" x509"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -req"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -in"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_server.csr"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -CA"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_ca.crt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -CAkey"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_ca.key"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -CAcreateserial"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -sha256"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -days"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 365"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -extfile"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_server.ext"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -out"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_server.crt"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"为 Home Assistant 创建客户端证书。私钥未加密，因此 Home Assistant 可以从文件中加载它。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" req"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -newkey"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rsa:2048"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -nodes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -keyout"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_client.key"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -out"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_client.csr"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -subj"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/CN=homeassistant"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"printf"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "extendedKeyUsage=clientAuth\\n"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_client.ext"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"openssl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" x509"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -req"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -in"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_client.csr"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -CA"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_ca.crt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -CAkey"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_ca.key"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -CAcreateserial"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -sha256"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -days"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 365"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -extfile"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_client.ext"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -out"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" mqtt_client.crt"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["将 ",(0,i.jsx)(e.code,{children:"mqtt_ca.crt"}),"、",(0,i.jsx)(e.code,{children:"mqtt_server.crt"}),"、",(0,i.jsx)(e.code,{children:"mqtt_server.key"}),"、",(0,i.jsx)(e.code,{children:"mqtt_client.crt"})," 和 ",(0,i.jsx)(e.code,{children:"mqtt_client.key"})," 复制到 Home Assistant 系统的 ",(0,i.jsx)(e.code,{children:"ssl"})," 文件夹中，例如使用 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_samba",rel:"noopener noreferrer",target:"_blank",children:"Samba share 应用"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"设置-mosquitto-代理应用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-mosquitto-代理应用",children:"#"}),"设置 Mosquitto 代理应用"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["打开 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=core_mosquitto",rel:"noopener noreferrer",target:"_blank",children:"Mosquitto 代理应用配置"}),"，并前往 ",(0,i.jsx)(e.strong,{children:"Configuration"})," 选项卡。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"设置以下选项："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"certfile"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mqtt_server.crt"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"keyfile"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mqtt_server.key"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"cafile"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mqtt_ca.crt"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"require_certificate"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"保存配置并重启应用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["启用 ",(0,i.jsx)(e.code,{children:"require_certificate"})," 后，在加密端口（默认为 ",(0,i.jsx)(e.code,{children:"8883"}),"，WebSockets 为 ",(0,i.jsx)(e.code,{children:"8884"}),"）上连接的客户端必须出示由你的 CA 签名的客户端证书，并且还必须使用用户名和密码登录。端口 ",(0,i.jsx)(e.code,{children:"1883"})," 和 ",(0,i.jsx)(e.code,{children:"1884"})," 上的未加密连接不受影响。要停止在网络上暴露这些未加密端口，请在应用配置的 ",(0,i.jsx)(e.strong,{children:"Network"})," 部分中移除这些端口。Home Assistant 和其他应用仍然可以在内部连接到未加密端口。"]}),`
`,(0,i.jsxs)(e.h4,{id:"设置独立的-mosquitto-代理",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置独立的-mosquitto-代理",children:"#"}),"设置独立的 Mosquitto 代理"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你自己运行 Mosquitto，请将 ",(0,i.jsx)(e.code,{children:"mqtt_ca.crt"}),"、",(0,i.jsx)(e.code,{children:"mqtt_server.crt"})," 和 ",(0,i.jsx)(e.code,{children:"mqtt_server.key"})," 复制到你的代理，例如复制到 ",(0,i.jsx)(e.code,{children:"/etc/mosquitto/certs/"}),"，并在你的 Mosquitto 配置中添加一个 TLS 监听器："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"listener 8883"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"cafile /etc/mosquitto/certs/mqtt_ca.crt"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"certfile /etc/mosquitto/certs/mqtt_server.crt"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"keyfile /etc/mosquitto/certs/mqtt_server.key"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"require_certificate true"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"use_identity_as_username true"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["使用 ",(0,i.jsx)(e.code,{children:"use_identity_as_username"})," 时，Mosquitto 会使用客户端证书的通用名称（CN）（在本例中为 ",(0,i.jsx)(e.code,{children:"homeassistant"}),"）作为用户名，无需密码。请确保代理的证书包含 Home Assistant 用于连接代理的主机名。重启 Mosquitto 以应用更改。"]}),`
`,(0,i.jsxs)(e.h4,{id:"设置-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-home-assistant",children:"#"}),"设置 Home Assistant"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"选择 MQTT 集成。"}),`
`,(0,i.jsxs)(e.li,{children:["选择 [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["将 ",(0,i.jsx)(e.strong,{children:"Port"})," 设置为 ",(0,i.jsx)(e.code,{children:"8883"}),"。当你使用 Mosquitto 代理应用时，保持 ",(0,i.jsx)(e.strong,{children:"Broker"})," 为 ",(0,i.jsx)(e.code,{children:"core-mosquitto"}),"，并保留用户名和密码。"]}),`
`,(0,i.jsxs)(e.li,{children:["展开 ",(0,i.jsx)(e.strong,{children:"Other settings"}),`，并设置以下内容：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Broker certificate validation"}),"：",(0,i.jsx)(e.strong,{children:"Custom"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Custom CA certificate file path"}),"：",(0,i.jsx)(e.code,{children:"/ssl/mqtt_ca.crt"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Use a client certificate"}),"：开启"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Client certificate file path"}),"：",(0,i.jsx)(e.code,{children:"/ssl/mqtt_client.crt"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Private key file path"}),"：",(0,i.jsx)(e.code,{children:"/ssl/mqtt_client.key"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"续期客户端证书",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#续期客户端证书",children:"#"}),"续期客户端证书"]}),`
`,(0,i.jsxs)(e.p,{children:["本例中的客户端证书有效期为一年。在它过期之前，通过重复",(0,i.jsx)(e.a,{href:"#creating-the-certificates",children:"创建证书"}),"的步骤 3，使用相同的 CA 创建续期后的客户端证书。然后替换 ",(0,i.jsx)(e.code,{children:"ssl"})," 文件夹中的 ",(0,i.jsx)(e.code,{children:"mqtt_client.crt"})," 和 ",(0,i.jsx)(e.code,{children:"mqtt_client.key"}),"。当已加载的证书在 30 天内过期时，Home Assistant 会检测到续期后的证书，并且",(0,i.jsx)(e.a,{href:"#client-certificate-expiry",children:"修复问题"}),"会提供重新加载 MQTT 的选项。你也可以自己重新加载 MQTT 集成，以便立即使用续期后的证书。代理的证书也必须以相同的方式续期：重复步骤 2，替换代理上的 ",(0,i.jsx)(e.code,{children:"mqtt_server.crt"})," 和 ",(0,i.jsx)(e.code,{children:"mqtt_server.key"}),"，然后重启代理。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置-mqtt-选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-mqtt-选项",children:"#"}),"配置 MQTT 选项"]}),`
`,(0,i.jsx)(e.p,{children:"要更改选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"选择 MQTT 集成。"}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"配置"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"重新配置 MQTT"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要打开 MQTT 选项页面，请选择 ",(0,i.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"更改-mqtt-发现选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改-mqtt-发现选项",children:"#"}),"更改 MQTT 发现选项"]}),`
`,(0,i.jsx)(e.p,{children:"可以通过以下步骤更改 MQTT 发现选项："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"找到 MQTT 集成并选择它。"}),`
`,(0,i.jsxs)(e.li,{children:["要打开 MQTT 发现选项页面，请选择 ",(0,i.jsx)(e.strong,{children:"Configure MQTT Options"})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"发现选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发现选项",children:"#"}),"发现选项"]}),`
`,(0,i.jsxs)(e.p,{children:["MQTT 发现默认处于启用状态。发现功能可以关闭。发现主题的前缀（默认为 ",(0,i.jsx)(e.code,{children:"homeassistant"}),`）也可以在此处更改。
另请参阅 `,(0,i.jsx)(e.a,{href:"#mqtt-discovery",children:"MQTT 发现部分"})]}),`
`,(0,i.jsxs)(e.h3,{id:"上线和遗嘱消息",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#上线和遗嘱消息",children:"#"}),"上线和遗嘱消息"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 的 MQTT 集成支持所谓的上线（Birth）和遗嘱（Last Will and Testament，LWT）消息。前者用于在服务启动后发送一条消息，后者用于向其他客户端通知某个客户端已断开连接。请注意，无论是在正常断开连接（例如 Home Assistant 关闭）还是在异常断开连接（例如 Home Assistant 崩溃或失去网络连接）的情况下，都会发送 LWT 消息。"}),`
`,(0,i.jsxs)(e.p,{children:[`如果一个已禁用的实体在 30 秒后被启用并添加，MQTT 集成将会重新加载，并导致所有已发现的 MQTT 实体被卸载。
当 MQTT 启动时，所有现有的 MQTT 设备、实体、标签和设备触发器都将不可用，直到发现消息被接收并处理。暴露 MQTT 发现的设备或服务应订阅上线消息，并将其作为发送`,(0,i.jsx)(e.a,{href:"#discovery-payload",children:"发现载荷"}),"的触发器。为避免 MQTT 代理上的高 IO 负载，建议在发送发现载荷时添加一些随机延迟。"]}),`
`,(0,i.jsx)(e.p,{children:"替代方法："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["保留（Retain）",(0,i.jsx)(e.a,{href:"#discovery-payload",children:"发现载荷"}),"：这会将发现载荷存储在 MQTT 代理上，并在 MQTT 集成订阅 MQTT 发现时立即提供给它。当实体数量很多时，这可能会导致高 IO 负载。"]}),`
`,(0,i.jsx)(e.li,{children:"定期重新发送发现载荷：这可能会导致一些延迟，或者在 MQTT 发现消息很多时产生大量 IO。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["默认情况下，Home Assistant 会向 ",(0,i.jsx)(e.code,{children:"homeassistant/status"})," 发送 ",(0,i.jsx)(e.code,{children:"online"})," 和 ",(0,i.jsx)(e.code,{children:"offline"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["MQTT 上线和遗嘱消息可以在 UI 中自定义或禁用。为此，请在 UI 中的集成页面上选择 ",(0,i.jsx)(e.strong,{children:"配置"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"重新配置 MQTT"}),"，再选择 ",(0,i.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"测试你的配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试你的配置",children:"#"}),"测试你的配置"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"mosquitto"})," 代理软件包附带命令行工具（通常作为 ",(0,i.jsx)(e.code,{children:"*-clients"})," 软件包），用于发送和接收 MQTT 消息。要向运行在 ",(0,i.jsx)(e.code,{children:"localhost"})," 上的代理发送测试消息，可以使用 ",(0,i.jsx)(e.a,{href:"https://mosquitto.org/man/mosquitto_pub-1.html",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.code,{children:"mosquitto_pub"})}),"，请查看以下示例："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_pub"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -h"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 127.0.0.1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant/switch/1/on"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -m"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Switch is ON"'})]})})})}),`
`,(0,i.jsxs)(e.p,{children:["另一种手动发送 MQTT 消息的方法是使用前端中的 ",(0,i.jsx)(e.strong,{children:"MQTT"})," 集成。选择左侧菜单中的 ",(0,i.jsx)(e.strong,{children:"设置"}),"，选择 ",(0,i.jsx)(e.strong,{children:"设备与服务"}),"，然后在 ",(0,i.jsx)(e.strong,{children:"Mosquitto broker"})," 卡片上选择 ",(0,i.jsx)(e.strong,{children:"配置"}),"。在 ",(0,i.jsx)(e.strong,{children:"发布数据包"})," 下方的 ",(0,i.jsx)(e.strong,{children:"主题"})," 字段中输入类似以下示例的内容，然后选择 ",(0,i.jsx)(e.strong,{children:"发布"}),"。"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 Mosquitto broker 集成，然后选择 ",(0,i.jsx)(e.strong,{children:"配置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"发布数据包"})," 下方的 ",(0,i.jsx)(e.strong,{children:"主题"})," 字段中输入类似以下示例的内容。选择 ",(0,i.jsx)(e.strong,{children:"发布"}),"。"]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"   homeassistant/switch/1/power"})})})})}),`
`,(0,i.jsx)(e.p,{children:"并在载荷（Payload）字段中输入"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"   ON"})})})})}),`
`,(0,i.jsxs)(e.p,{children:["在 ",(0,i.jsx)(e.strong,{children:"监听主题"})," 字段中，输入 ",(0,i.jsx)(e.code,{children:"#"})," 可以查看所有内容，或输入 ",(0,i.jsx)(e.code,{children:"homeassistant/switch/#"})," 以仅跟踪已发布的主题，然后选择 ",(0,i.jsx)(e.strong,{children:"开始监听"}),"。消息应显示为类似下面的文本："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 23"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" received"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" on"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant/switch/1/power/stat/POWER"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" at"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 12:16"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" PM:"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ON"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"QoS:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Retain:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 22"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" received"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" on"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant/switch/1/power/stat/RESULT"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" at"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 12:16"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" PM:"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "POWER"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ON"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"QoS:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Retain:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["要读取发送到运行在 localhost 上的代理的主题 ",(0,i.jsx)(e.code,{children:"homeassistant"})," 上的所有消息："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_sub"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -h"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 127.0.0.1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -v"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "homeassistant/#"'})]})})})}),`
`,(0,i.jsxs)(e.h2,{id:"mqtt-实体的命名",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-实体的命名",children:"#"}),"MQTT 实体的命名"]}),`
`,(0,i.jsxs)(e.p,{children:["对于每个已配置的 MQTT 实体，Home Assistant 会自动分配一个唯一的 ",(0,i.jsx)(e.code,{children:"entity_id"}),"。如果配置了 ",(0,i.jsx)(e.code,{children:"unique_id"})," 选项，则可以在创建后更改 ",(0,i.jsx)(e.code,{children:"entity_id"}),"，并且更改会存储在实体注册表中。",(0,i.jsx)(e.code,{children:"entity_id"})," 是在条目首次加载时生成的。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果设置了 ",(0,i.jsx)(e.code,{children:"default_entity_id"})," 选项，则将使用它来生成 ",(0,i.jsx)(e.code,{children:"entity_id"}),`。
例如，如果我们配置了一个 `,(0,i.jsx)(e.code,{children:"sensor"}),"，并将 ",(0,i.jsx)(e.code,{children:"default_entity_id"})," 设置为 ",(0,i.jsx)(e.code,{children:"sensor.test"}),"，那么 Home Assistant 将尝试将 ",(0,i.jsx)(e.code,{children:"sensor.test"})," 分配为 ",(0,i.jsx)(e.code,{children:"entity_id"}),"。如果 ",(0,i.jsx)(e.code,{children:"sensor.test"})," 已经存在，Home Assistant 将附加一个后缀以使其唯一，例如 ",(0,i.jsx)(e.code,{children:"sensor.test_2"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["这意味着属于某个设备的任何 MQTT 实体",(0,i.jsxs)(e.a,{href:"https://contributors.home-assistant.io/core/entities/naming/#use-has_entity_name",rel:"noopener noreferrer",target:"_blank",children:["其 ",(0,i.jsx)(e.code,{children:"friendly_name"})," 属性会自动加上设备名称作为前缀"]})]}),`
`,(0,i.jsxs)(e.p,{children:["未命名的 ",(0,i.jsx)(e.code,{children:"binary_sensor"}),"、",(0,i.jsx)(e.code,{children:"button"}),"、",(0,i.jsx)(e.code,{children:"number"})," 和 ",(0,i.jsx)(e.code,{children:"sensor"}),` 实体现在将根据其设备类型命名，而不是被命名为“MQTT binary sensor”等类似名称。
允许将 MQTT 实体的名称设置为 `,(0,i.jsx)(e.code,{children:"None"}),"（在 YAML 中使用 ",(0,i.jsx)(e.code,{children:"null"}),"），以将其标记为设备的主要功能。"]}),`
`,(0,i.jsxs)(e.p,{children:["请注意，每个 MQTT 实体上的 ",(0,i.jsx)(e.code,{children:"has_entity_name"})," 属性都将设置为 ",(0,i.jsx)(e.code,{children:"True"}),"。更多详情",(0,i.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/entities/naming/#use-has_entity_name",rel:"noopener noreferrer",target:"_blank",children:"可在此处找到"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"mqtt-设备配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-设备配置",children:"#"}),"MQTT 设备配置"]}),`
`,(0,i.jsxs)(e.p,{children:["MQTT 实体、设备触发器和标签可以链接到",(0,i.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/integrations/device-registry/",rel:"noopener noreferrer",target:"_blank",children:"设备注册表"}),"中的设备。使用 YAML 和 MQTT 发现时，设备信息通过 ",(0,i.jsx)(e.code,{children:"device"})," 映射设置，在发现消息中可以缩写为 ",(0,i.jsx)(e.code,{children:"dev"}),"。使用子条目时，设备信息在 UI 中设置。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["必须设置 ",(0,i.jsx)(e.code,{children:"identifiers"})," 或 ",(0,i.jsx)(e.code,{children:"connections"})," 中的至少一个来标识设备。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于实体，只有当实体具有 ",(0,i.jsx)(e.code,{children:"unique_id"})," 时才会使用设备信息。"]}),`
`,(0,i.jsxs)(e.li,{children:["使用相同 ",(0,i.jsx)(e.code,{children:"identifiers"})," 或 ",(0,i.jsx)(e.code,{children:"connections"})," 的实体、设备触发器和标签会链接到同一设备。当设备被共享时，只需为其他条目设置共享的 ",(0,i.jsx)(e.code,{children:"identifiers"})," 或 ",(0,i.jsx)(e.code,{children:"connections"})," 即可。建议始终包含设备 ",(0,i.jsx)(e.code,{children:"name"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["当实体的设备信息更改为另一个设备时，例如通过发现更新或更改的 YAML 配置，该实体会被移动到新设备。当没有其他实体、设备触发器或标签使用先前的设备时，该设备会被移除。子设备无法移动到另一个父设备，请参阅",(0,i.jsx)(e.a,{href:"#child-devices",children:"子设备"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"设备信息的设置方式取决于配置方法。"}),`
`,(0,i.jsxs)(e.h3,{id:"子设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#子设备",children:"#"}),"子设备"]}),`
`,(0,i.jsx)(e.p,{children:"一个物理设备可以拆分为多个子设备，例如插线板的各个插座，或多通道开关的各个通道。子设备是其父设备的一部分，并拥有自己的名称和实体。子设备使用其父设备的区域，除非为其分配了其他区域，并且会与其父设备一起被移除。"}),`
`,(0,i.jsxs)(e.p,{children:["使用 YAML 和单组件发现时，子设备通过 ",(0,i.jsx)(e.code,{children:"child_device"})," 映射设置，在发现消息中可以缩写为 ",(0,i.jsx)(e.code,{children:"cdev"}),"。此时 ",(0,i.jsx)(e.code,{children:"device"})," 映射描述的是父设备。使用设备发现时，子设备及其组件列在 ",(0,i.jsx)(e.code,{children:"child_devices"}),"（",(0,i.jsx)(e.code,{children:"cdevs"}),"）中，请参阅",(0,i.jsx)(e.a,{href:"#device-configuration-with-device-discovery",children:"使用设备发现的设备配置"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["子设备只能设置 ",(0,i.jsx)(e.code,{children:"identifiers"})," 和 ",(0,i.jsx)(e.code,{children:"name"}),"。",(0,i.jsx)(e.code,{children:"identifiers"})," 是必需的。其他设备信息（如 ",(0,i.jsx)(e.code,{children:"manufacturer"}),"）属于父设备。"]}),`
`,(0,i.jsxs)(e.li,{children:["子设备要求实体具有 ",(0,i.jsx)(e.code,{children:"unique_id"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"设备触发器、标签和子条目不支持子设备。"}),`
`,(0,i.jsxs)(e.li,{children:["子设备不能用作另一个设备的 ",(0,i.jsx)(e.code,{children:"via_device"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["当实体的 ",(0,i.jsx)(e.code,{children:"child_device"})," 被添加、更改或移除时，实体会以相同的方式移动到新设备，并且不再使用的子设备会被移除。当已发现的条目被移除时，只要父设备还有子设备，它就会被保留，并在其最后一个子设备之后（当没有其他条目使用它时）被移除。"]}),`
`,(0,i.jsxs)(e.p,{children:["当现有 MQTT 设备的 ",(0,i.jsx)(e.code,{children:"identifiers"})," 被用于子设备时，现有设备会被转换为子设备。它会保留其设备 ID，因此使用该设备的自动化仍能正常工作。如果现有设备仍作为常规设备使用，则转换会失败。此时具有该子设备的实体不会被添加，并会记录一条错误。在发现更新的情况下，更新会被取消，实体保留其当前配置和设备，并记录一条警告。在这种情况下，请更新使用该设备的所有条目的配置，并重新加载 MQTT 集成。"]}),`
`,(0,i.jsx)(e.p,{children:"子设备无法移动到另一个父设备。当子设备的父设备发生更改时，会发生与转换失败时相同的情况。要将子设备移动到另一个父设备，请在 Home Assistant 中移除该子设备，并重新加载 MQTT 集成。然后子设备会与其新的父设备一起再次添加，并保留其设备 ID。使用单组件发现时，移除子设备还可能清除其实体的发现载荷。发布者随后必须重新发送它们。"}),`
`,(0,i.jsxs)(e.h3,{id:"在-yaml-中配置设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中配置设备",children:"#"}),"在 YAML 中配置设备"]}),`
`,(0,i.jsxs)(e.p,{children:["在属于该设备的每个实体的配置中添加一个 ",(0,i.jsx)(e.code,{children:"device"})," 映射。在下面的示例中，两个传感器都链接到同一设备："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mqtt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Temperature"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unique_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bedroom_temperature"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state_topic"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "home/bedroom/temperature"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        identifiers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bedroom01"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bedroom"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        manufacturer"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        model"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xya"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Humidity"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unique_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bedroom_humidity"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state_topic"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "home/bedroom/humidity"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        identifiers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bedroom01"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bedroom"'})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["要将实体链接到",(0,i.jsx)(e.a,{href:"#child-devices",children:"子设备"}),"，请在 ",(0,i.jsx)(e.code,{children:"device"})," 映射中添加一个 ",(0,i.jsx)(e.code,{children:"child_device"})," 映射。在下面的示例中，开关链接到子设备 ",(0,i.jsx)(e.code,{children:"Outlet 1"}),"，它是插线板的一部分。功率传感器则链接到插线板本身："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mqtt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"switch"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Switch"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unique_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_outlet_1_switch"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      command_topic"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip/outlet_1/set"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        identifiers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Power strip"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        manufacturer"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        child_device"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          identifiers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_outlet_1"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Outlet 1"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Power"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unique_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_power"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state_topic"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip/power"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device_class"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" power"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unit_of_measurement"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "W"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        identifiers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Power strip"'})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"使用设备发现的设备配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用设备发现的设备配置",children:"#"}),"使用设备发现的设备配置"]}),`
`,(0,i.jsxs)(e.p,{children:["使用",(0,i.jsx)(e.a,{href:"#device-discovery-payload",children:"设备发现"}),"时，",(0,i.jsx)(e.code,{children:"device"}),"（",(0,i.jsx)(e.code,{children:"dev"}),"）映射是必需的，并且在发现载荷的根级别设置一次。它适用于载荷中的所有组件，并且不能按组件覆盖。实体组件必须具有 ",(0,i.jsx)(e.code,{children:"unique_id"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"#child-devices",children:"子设备"}),"列在 ",(0,i.jsx)(e.code,{children:"child_devices"})," 中，可以缩写为 ",(0,i.jsx)(e.code,{children:"cdevs"}),"。每个子设备都有 ",(0,i.jsx)(e.code,{children:"identifiers"}),"、一个可选的 ",(0,i.jsx)(e.code,{children:"name"}),"，以及其自己的 ",(0,i.jsx)(e.code,{children:"components"}),"（",(0,i.jsx)(e.code,{children:"cmps"}),"），这些组件链接到该子设备。设备的组件列在发现载荷根级别的 ",(0,i.jsx)(e.code,{children:"components"})," 中，当列出了子设备时，该字段是可选的。在发现载荷根级别的 ",(0,i.jsx)(e.code,{children:"device"})," 映射中不允许使用 ",(0,i.jsx)(e.code,{children:"child_device"})," 映射。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"只有实体组件可以属于子设备，设备触发器和标签不可以。"}),`
`,(0,i.jsx)(e.li,{children:"组件 ID 在设备及其子设备之间必须唯一，因为它们标识每个组件。"}),`
`,(0,i.jsxs)(e.li,{children:["子设备的 ",(0,i.jsx)(e.code,{children:"identifiers"})," 必须唯一，并且必须与设备的 ",(0,i.jsx)(e.code,{children:"identifiers"})," 不同。"]}),`
`,(0,i.jsxs)(e.li,{children:["发现载荷根级别的共享选项（如 ",(0,i.jsx)(e.code,{children:"origin"})," 和 ",(0,i.jsx)(e.code,{children:"availability"})," 选项）也适用于子设备的组件。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"在下面的示例中，每个开关都链接到插线板的一个子设备，而功率传感器则链接到插线板本身："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Power strip"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mf"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bla2mqtt"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cdevs"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_outlet_1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Outlet 1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "cmps"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "outlet_1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "switch"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Switch"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "uniq_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_outlet_1_switch"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "cmd_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip/outlet_1/set"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_outlet_2"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Outlet 2"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "cmps"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "outlet_2"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "switch"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Switch"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "uniq_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_outlet_2_switch"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "cmd_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip/outlet_2/set"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cmps"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sensor"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "uniq_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "stat_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip/power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "dev_cla"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unit_of_meas"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "W"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["通过将组件移动到具有相同组件 ID 的另一个 ",(0,i.jsx)(e.code,{children:"components"})," 映射，可以在设备与其子设备之间或在子设备之间移动组件。要移除子设备的组件，请仅发送带有其 ",(0,i.jsx)(e.code,{children:"platform"})," 选项的组件，与其他组件的处理方式相同。"]}),`
`,(0,i.jsxs)(e.h3,{id:"使用单组件发现的设备配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用单组件发现的设备配置",children:"#"}),"使用单组件发现的设备配置"]}),`
`,(0,i.jsxs)(e.p,{children:["使用",(0,i.jsx)(e.a,{href:"#single-component-discovery-payload",children:"单组件发现"}),"时，",(0,i.jsx)(e.code,{children:"device"}),"（",(0,i.jsx)(e.code,{children:"dev"}),"）映射会添加到属于该设备的每个组件的发现载荷中。对于设备触发器，",(0,i.jsx)(e.code,{children:"device"})," 映射是必需的。设备触发器和标签不需要 ",(0,i.jsx)(e.code,{children:"unique_id"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["要将实体链接到",(0,i.jsx)(e.a,{href:"#child-devices",children:"子设备"}),"，请在 ",(0,i.jsx)(e.code,{children:"device"})," 映射中添加一个 ",(0,i.jsx)(e.code,{children:"child_device"}),"（",(0,i.jsx)(e.code,{children:"cdev"}),"）映射，方式与在 YAML 中相同。在下面的示例中，开关链接到子设备 ",(0,i.jsx)(e.code,{children:"Outlet 1"}),"，它是插线板的一部分。"]}),`
`,(0,i.jsxs)(e.p,{children:["发现主题：",(0,i.jsx)(e.code,{children:"homeassistant/switch/power_strip_outlet_1/config"})]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Switch"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "uniq_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_outlet_1_switch"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cmd_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip/outlet_1/set"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Power strip"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mf"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cdev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_outlet_1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Outlet 1"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bla2mqtt"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["功率传感器链接到插线板本身，因为其 ",(0,i.jsx)(e.code,{children:"device"})," 映射没有 ",(0,i.jsx)(e.code,{children:"child_device"})," 映射。"]}),`
`,(0,i.jsxs)(e.p,{children:["发现主题：",(0,i.jsx)(e.code,{children:"homeassistant/sensor/power_strip_power/config"})]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "uniq_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip_power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "stat_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip/power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev_cla"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "unit_of_meas"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "W"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "power_strip"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Power strip"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bla2mqtt"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"device"})," 映射中的选项可以缩写，请参阅",(0,i.jsx)(e.a,{href:"#supported-abbreviations-in-mqtt-discovery-messages",children:"设备注册表配置支持的缩写"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"使用子条目的设备配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用子条目的设备配置",children:"#"}),"使用子条目的设备配置"]}),`
`,(0,i.jsxs)(e.p,{children:["每个",(0,i.jsx)(e.a,{href:"#configuration-via-subentries",children:"子条目"}),"包含一个 MQTT 设备。设备详细信息在添加或重新配置子条目时在 UI 中设置。子条目不支持子设备。"]}),`
`,(0,i.jsxs)(e.h3,{id:"设备配置选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备配置选项",children:"#"}),"设备配置选项"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"device"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 关于设备的信息，用于将 MQTT 实体、设备触发器或标签关联到[设备注册表](https://contributors.home-assistant.io/core/integrations/device-registry/)。必须设置 `identifiers` 或 `connections` 中的至少一个来标识设备。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    configuration_url"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于管理此设备配置的网页链接。可以是 `http://`、`https://` 或内部 `homeassistant://` URL。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    connections"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'设备与外部世界的连接列表，以元组列表 `[connection_type, connection_identifier]` 的形式表示。例如，网络接口的 MAC 地址：`"connections": [["mac", "02:5b:26:a8:dc:12"]]`。\''})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    hw_version"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 设备的硬件版本。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    identifiers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 唯一标识设备的 ID 列表。例如，序列号。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"string"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    manufacturer"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 设备的制造商。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    model"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 设备的型号。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    model_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 设备的型号标识符。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 设备的名称。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    serial_number"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 设备的序列号。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    child_device"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 实体所链接设备的[子设备](#child-devices)。需要 `unique_id`。设备触发器和标签不支持。使用设备发现时，子设备改为列在 `child_devices` 中，请参阅[使用设备发现的设备配置](#device-configuration-with-device-discovery)。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      keys"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        identifiers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 唯一标识子设备的 ID 列表。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"string"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 子设备的名称。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    suggested_area"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 如果设备尚未属于某个区域，则建议一个区域。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sw_version"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 设备的固件版本。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    via_device"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在此设备与 Home Assistant 之间路由消息的设备的标识符，例如集线器或网桥。这用于在 Home Assistant 中显示设备拓扑。对于物理设备的一部分，请改用[子设备](#child-devices)。子设备不能用作 `via_device`。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"实体分组",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体分组",children:"#"}),"实体分组"]}),`
`,(0,i.jsxs)(e.p,{children:["如果 MQTT 实体代表一组其他实体，可以通过在实体组的 ",(0,i.jsx)(e.code,{children:"group"})," 配置选项中设置成员实体的唯一 ID 列表，使成员实体在 UI 中可见："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"group"})}),"：成员实体的唯一 ID 列表。如果该实体代表一个组实体，请设置此项。请注意，成员实体必须已经配置好，在组实体加载时它们才会在 UI 中可见。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"mqtt-发现",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-发现",children:"#"}),"MQTT 发现"]}),`
`,(0,i.jsxs)(e.p,{children:["MQTT 设备的发现功能使您只需在 Home Assistant 端进行最少的配置即可使用 MQTT 设备。配置在设备本身以及设备使用的主题上完成。类似于 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/http/index.html#binary-sensor",children:"HTTP 二进制传感器"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/http/index.html#sensor",children:"HTTP 传感器"}),"。为防止设备重新连接时出现多个相同的条目，需要一个唯一标识符。设备端需要两个部分：配置主题和设备配置（作为有效载荷）。"]}),`
`,(0,i.jsxs)(e.p,{children:["MQTT 发现默认启用，执行发现的订阅默认在服务质量（QoS）级别 0 上进行。发现主题的默认前缀为 ",(0,i.jsx)(e.code,{children:"homeassistant"}),`。
要禁用发现，或更改发现的 QoS 或前缀，请参阅 `,(0,i.jsx)(e.a,{href:"#configure-mqtt-options",children:"MQTT 选项部分"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
支持 MQTT 发现的 MQTT 组件的文档`,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#configuration-via-mqtt-discovery",children:"可在此处找到"}),"。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"发现消息",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发现消息",children:"#"}),"发现消息"]}),`
`,(0,i.jsx)(e.p,{children:"MQTT 发现支持两种类型的发现消息："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#device-discovery-payload",children:"设备发现"}),"，允许您在单条发现消息中包含多个组件"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#single-component-discovery-payload",children:"单组件发现"}),"，即为每个组件发布单独的发现消息"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果您使用的设备包含多个组件，建议使用 MQTT 设备发现。它可以减少发送的消息数量，并且只需发送一次设备信息。"}),`
`,(0,i.jsxs)(e.h4,{id:"发现主题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发现主题",children:"#"}),"发现主题"]}),`
`,(0,i.jsx)(e.p,{children:"发现主题需要遵循特定的格式："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"<discovery_prefix>/<component>/[<node_id>/]<object_id>/config"})})})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"<discovery_prefix>"}),"：发现前缀默认为 ",(0,i.jsx)(e.code,{children:"homeassistant"}),"，该前缀可以",(0,i.jsx)(e.a,{href:"#discovery-options",children:"更改"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"<component>"}),"：受支持的 MQTT 集成之一，例如 ",(0,i.jsx)(e.code,{children:"binary_sensor"}),"，在设备发现的情况下则为 ",(0,i.jsx)(e.code,{children:"device"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"<node_id>"}),"：（",(0,i.jsx)(e.em,{children:"可选"}),"）：提供该主题的节点的 ID，Home Assistant 不使用它，但可用于组织 MQTT 主题结构。节点的 ID 只能由字符类 ",(0,i.jsx)(e.code,{children:"[a-zA-Z0-9_-]"}),"（字母数字、下划线和连字符）中的字符组成。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"<object_id>"}),"：设备的 ID。这允许为每个设备使用单独的主题。设备的 ID 只能由字符类 ",(0,i.jsx)(e.code,{children:"[a-zA-Z0-9_-]"}),"（字母数字、下划线和连字符）中的字符组成。"]}),`
`]}),`
`,(0,i.jsxs)(e.blockquote,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"注意："})," 主题中的 ",(0,i.jsx)(e.code,{children:"<object_id>"})," 不会影响生成的 ",(0,i.jsx)(e.code,{children:"entity_id"}),"；如果您需要控制 ",(0,i.jsx)(e.code,{children:"entity_id"}),"，请使用 ",(0,i.jsx)(e.code,{children:"default_entity_id"}),`。
`,(0,i.jsx)(e.code,{children:"<node_id>"})," 是可选的，客户端可以使用一个通配符主题（如 ",(0,i.jsx)(e.code,{children:"<discovery_prefix>/+/<node_id>/+/set"}),"）来订阅自己的（命令）主题。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["对于具有 ",(0,i.jsx)(e.code,{children:"unique_id"})," 的实体，最佳实践是将 ",(0,i.jsx)(e.code,{children:"<object_id>"})," 设置为 ",(0,i.jsx)(e.code,{children:"unique_id"})," 并省略 ",(0,i.jsx)(e.code,{children:"<node_id>"}),"。"]}),`
`,(0,i.jsxs)(e.h4,{id:"设备发现有效载荷",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备发现有效载荷",children:"#"}),"设备发现有效载荷"]}),`
`,(0,i.jsxs)(e.p,{children:[`设备可以发送一个发现有效载荷来公开设备的所有组件。
发现主题中的 `,(0,i.jsx)(e.code,{children:"<component>"})," 部分必须设置为 ",(0,i.jsx)(e.code,{children:"device"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["作为替代方案，设备也可以",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#single-component-discovery-payload",children:"为每个要设置的组件发送单独的发现有效载荷"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"JSON 消息根级别的共享选项必须包括："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"device"})," 映射（缩写为 ",(0,i.jsx)(e.code,{children:"dev"}),"），请参阅 ",(0,i.jsx)(e.a,{href:"#device-configuration-with-device-discovery",children:"MQTT 设备配置"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"origin"})," 映射（缩写为 ",(0,i.jsx)(e.code,{children:"o"}),"）"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"这些映射是必需的，不能在实体/组件级别被覆盖。"}),`
`,(0,i.jsxs)(e.p,{children:["组件列在 ",(0,i.jsx)(e.code,{children:"components"})," 映射中（缩写为 ",(0,i.jsx)(e.code,{children:"cmps"}),"）。",(0,i.jsx)(e.a,{href:"#child-devices",children:"子设备"}),"的组件列在 ",(0,i.jsx)(e.code,{children:"child_devices"})," 列表中（缩写为 ",(0,i.jsx)(e.code,{children:"cdevs"}),"），请参阅",(0,i.jsx)(e.a,{href:"#device-configuration-with-device-discovery",children:"使用设备发现的设备配置"}),"。两者中至少必须设置一个。"]}),`
`,(0,i.jsx)(e.p,{children:"支持的共享选项包括："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"availability"})," ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#using-availability-topics",children:"选项"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"origin"}),"（必需）",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#adding-information-about-the-origin-of-a-discovery-message",children:"选项"})]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"command_topic"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"state_topic"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"qos"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"encoding"})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["组件特定的选项作为映射放置在 ",(0,i.jsx)(e.code,{children:"components"})," 键（缩写为 ",(0,i.jsx)(e.code,{children:"cmps"}),"）下，例如："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mf"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mdl"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xya"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sn"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "hw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0rev2"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bla2mqtt"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2.1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://bla2mqtt.example.com/support"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cmps"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "some_unique_component_id1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sensor"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unit_of_measurement"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"°C"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "value_template"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"{% raw %}{{ value_json.temperature}}{% endraw %}"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temp01ae_t"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "some_unique_id2"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sensor"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"humidity"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unit_of_measurement"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"%"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "value_template"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"{% raw %}{{ value_json.humidity}}{% endraw %}"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temp01ae_h"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensorBedroom/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "qos"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
要了解每个缩写的含义，请参阅 `,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#supported-abbreviations-in-mqtt-discovery-messages",children:"MQTT 发现消息中支持的缩写列表"}),"。"]})}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"components"}),"（",(0,i.jsx)(e.code,{children:"cmps"}),"）键下的组件 ID（包括子设备的组件 ID）用作发现标识的一部分，并且在有效载荷内必须唯一。每个添加的组件配置都需要一个 ",(0,i.jsx)(e.code,{children:"platform"}),"（",(0,i.jsx)(e.code,{children:"p"}),"）配置选项来标识组件平台。基于实体的组件还需要一个 ",(0,i.jsx)(e.code,{children:"unique_id"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"要移除组件，请向发现主题发布一个空的（保留的）字符串有效载荷。这将移除设备的所有组件（包括已禁用的实体），并清除已发布的发现有效载荷。如果没有其他引用，它还将移除设备条目。在 Home Assistant 中移除设备也会清除已发布的设备发现有效载荷。"}),`
`,(0,i.jsx)(e.p,{children:"在 Home Assistant 中移除子设备时，只会移除该子设备及其实体，如果父设备没有其他组件或子设备，则父设备也会被移除。已发布的设备发现有效载荷不会被清除，因此当收到新的设备发现有效载荷时，子设备及其组件会被再次添加。为防止这种情况，请从设备发现有效载荷中移除该子设备。"}),`
`,(0,i.jsxs)(e.p,{children:["可以发布一个空配置作为更新，以从设备发现中移除单个组件。请注意，仍然需要添加 ",(0,i.jsx)(e.code,{children:"platform"}),"（",(0,i.jsx)(e.code,{children:"p"}),"）选项。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mf"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mdl"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xya"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sn"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "hw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0rev2"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bla2mqtt"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2.1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://bla2mqtt.example.com/support"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cmps"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "some_unique_component_id1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sensor"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unit_of_measurement"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"°C"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "value_template"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"{% raw %}{{ value_json.temperature}}{% endraw %}"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temp01ae_t"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "some_unique_id2"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sensor"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensorBedroom/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "qos"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(e.p,{children:"这将显式移除湿度传感器及其条目。"}),`
`,(0,i.jsx)(e.p,{children:"移除组件后，您应该发送另一个更新，在配置中省略已移除的组件。这确保 Home Assistant 拥有最新的设备配置。例如："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mf"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mdl"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xya"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sn"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "hw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0rev2"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bla2mqtt"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2.1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://bla2mqtt.example.com/support"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cmps"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "some_unique_component_id1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sensor"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unit_of_measurement"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"°C"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "value_template"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"{% raw %}{{ value_json.temperature}}{% endraw %}"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temp01ae_t"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensorBedroom/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "qos"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["要移除通过设备发现发现的单个组件，请使用其设备发现主题。向其旧的单组件发现主题发布空有效载荷（例如在",(0,i.jsx)(e.a,{href:"#migration-from-single-component-to-device-discovery",children:"迁移到设备发现"}),"之后）不会将其移除。"]}),`
`,(0,i.jsx)(e.p,{children:"当通过设备发现发现的实体从 Home Assistant 中移除时，设备发现有效载荷不会被清除，因为那会移除设备的所有组件。当收到仍包含该组件的设备发现有效载荷时，该实体会被再次添加。为防止这种情况，请改为禁用该实体，或如上所述从设备发现有效载荷中移除该组件。"}),`
`,(0,i.jsxs)(e.div,{className:"note warning",children:[`
`,(0,i.jsxs)(e.p,{children:["设备发现有效载荷中的组件配置部分必须设置 ",(0,i.jsx)(e.code,{children:"platform"}),"（",(0,i.jsx)(e.code,{children:"p"}),"）选项为 ",(0,i.jsx)(e.code,{children:"component"})," 的名称，并且必须至少有一个组件特定的配置选项。实体组件必须设置 ",(0,i.jsx)(e.code,{children:"unique_id"})," 选项并具有 ",(0,i.jsx)(e.code,{children:"device"})," 上下文。组件 ID 在设备及其子设备之间必须唯一。"]}),`
`]}),`
`,(0,i.jsxs)(e.h5,{id:"从单组件发现迁移到设备发现",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从单组件发现迁移到设备发现",children:"#"}),"从单组件发现迁移到设备发现"]}),`
`,(0,i.jsx)(e.p,{children:"为了实现从单组件发现到设备发现的平滑迁移："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["确保所有实体都有 ",(0,i.jsx)(e.code,{children:"unique_id"})," 和 ",(0,i.jsx)(e.code,{children:"device"})," 上下文。"]}),`
`,(0,i.jsxs)(e.li,{children:["将 ",(0,i.jsx)(e.code,{children:"object_id"})," 移入发现有效载荷中（如果可用），或使用唯一 ID 或组件。"]}),`
`,(0,i.jsxs)(e.li,{children:["考虑将之前的 ",(0,i.jsx)(e.code,{children:"node_id"})," 用作设备发现主题的新 ",(0,i.jsx)(e.code,{children:"object_id"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["确保 ",(0,i.jsx)(e.code,{children:"unique_id"})," 匹配，并且 ",(0,i.jsx)(e.code,{children:"device"})," 上下文具有正确的标识符。"]}),`
`,(0,i.jsxs)(e.li,{children:["向所有现有的单组件发现主题发送以下有效载荷：",(0,i.jsx)(e.code,{children:'{"migrate_discovery": true }'}),"。这将卸载已发现的项目，但其设置将被保留。"]}),`
`,(0,i.jsx)(e.li,{children:"将发现主题切换为设备发现主题，并包含所有组件配置。"}),`
`,(0,i.jsx)(e.li,{children:"使用空有效载荷清理单组件发现消息。这会清除代理处的保留消息，但不会移除已迁移的组件。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"在迁移步骤期间，将记录 INFO 消息以告知您迁移的进度。"}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(e.p,{children:`
在应用到生产系统之前，请考虑在非生产环境中测试迁移过程。`})}),`
`,(0,i.jsxs)(e.h4,{id:"使用设备自动化和传感器的发现迁移示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用设备自动化和传感器的发现迁移示例",children:"#"}),"使用设备自动化和传感器的发现迁移示例"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"步骤 1：原始的单组件发现配置："})}),`
`,(0,i.jsxs)(e.p,{children:["单组件发现主题：",(0,i.jsx)(e.code,{children:"homeassistant/device_automation/0AFFD2/bla1/config"}),`
发现 ID：`,(0,i.jsx)(e.code,{children:"0AFFD2 bla1"})," ",(0,i.jsxs)(e.em,{children:["（",(0,i.jsx)(e.code,{children:"0AFFD2"})," 和 ",(0,i.jsx)(e.code,{children:"bla1"})," 均来自发现主题）"]}),`
单组件发现有效载荷：`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "device"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "identifiers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"0AFFD2"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Test device"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "foobar"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "automation_type"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trigger"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "payload"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "short_press"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "foobar/triggers/button1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "type"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "button_short_press"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "subtype"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "button_1"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["单组件发现主题：",(0,i.jsx)(e.code,{children:"homeassistant/sensor/0AFFD2/bla2/config"}),`
发现 ID：`,(0,i.jsx)(e.code,{children:"0AFFD2 bla2"})," ",(0,i.jsxs)(e.em,{children:["（",(0,i.jsx)(e.code,{children:"0AFFD2"})," 和 ",(0,i.jsx)(e.code,{children:"bla2"})," 均来自发现主题）"]}),`
单组件发现有效载荷：`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "device"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "identifiers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"0AFFD2"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Test device"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "foobar"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "foobar/sensor/sensor1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bla_sensor001"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"步骤 2：通过向两个发现主题发布消息来启动迁移："})}),`
`,(0,i.jsx)(e.p,{children:"当这些单组件发现有效载荷被处理后，我们想要启动向设备发现的迁移，我们需要发布 ..."}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"migrate_discovery"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,i.jsx)(e.p,{children:"... 到两个发现主题 ..."}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"homeassistant/device_automation/0AFFD2/bla1/config"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"homeassistant/sensor/0AFFD2/bla2/config"})}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(e.p,{children:`
检查日志以确保此步骤正确执行。`})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"步骤 3：发布新的设备发现配置："})}),`
`,(0,i.jsxs)(e.p,{children:["设备发现主题：",(0,i.jsx)(e.code,{children:"homeassistant/device/0AFFD2/config"}),`
发现 ID：`,(0,i.jsx)(e.code,{children:"0AFFD2 bla"})," ",(0,i.jsxs)(e.em,{children:["（",(0,i.jsx)(e.code,{children:"0AFFD2"})," 来自发现主题，",(0,i.jsx)(e.code,{children:"bla"}),"：发现有效载荷中 ",(0,i.jsx)(e.code,{children:"cmps"})," 下的键）"]}),`
设备发现有效载荷：`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "device"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "identifiers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'      "0AFFD2"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    ]"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "foobar"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cmps"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "bla1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "device_automation"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "automation_type"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trigger"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "payload"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "short_press"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "foobar/triggers/button1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "type"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "button_short_press"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "subtype"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "button_1"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "bla2"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "p"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sensor"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "foobar/sensor/sensor1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bla_sensor001"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(e.p,{children:`
检查日志以确保迁移成功。`})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"步骤 4：迁移成功后进行清理："})}),`
`,(0,i.jsx)(e.p,{children:`在日志显示迁移成功后，可以通过向单组件发现主题发布空有效载荷来安全地清理它们。这不会移除已迁移的组件。
日志应指示发现迁移是否成功。`}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"可选：回滚迁移："})}),`
`,(0,i.jsx)(e.p,{children:"要回滚，请发布 ..."}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"migrate_discovery"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,i.jsx)(e.p,{children:`到设备发现主题。
之后，重新发布单组件发现有效载荷。
最后，通过发布空有效载荷清理设备发现有效载荷。`}),`
`,(0,i.jsx)(e.p,{children:"每一步都请检查日志。"}),`
`,(0,i.jsxs)(e.h4,{id:"单组件发现有效载荷",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单组件发现有效载荷",children:"#"}),"单组件发现有效载荷"]}),`
`,(0,i.jsxs)(e.p,{children:["使用单组件发现消息时，发现主题中的 ",(0,i.jsx)(e.code,{children:"<component>"})," 部分必须是受支持的 MQTT 平台之一。"]}),`
`,(0,i.jsxs)(e.p,{children:["有效载荷中的选项仅用于设置一个特定的组件。如果设备包含多个组件，建议改用",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#device-discovery-payload",children:"设备发现"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["MQTT 实体可以共享设备配置，这意味着一个实体可以包含完整的设备配置，而其他实体只需设置共享的 ",(0,i.jsx)(e.code,{children:"identifiers"})," 或 ",(0,i.jsx)(e.code,{children:"connections"})," 即可链接到该设备。建议还包含设备 ",(0,i.jsx)(e.code,{children:"name"}),"。请参阅 ",(0,i.jsx)(e.a,{href:"#device-configuration-with-single-component-discovery",children:"MQTT 设备配置"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"发现有效载荷示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mf"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mdl"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xya"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sn"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "hw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0rev2"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bla2mqtt"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2.1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://bla2mqtt.example.com/support"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "unit_of_measurement"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"°C"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "value_template"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"{% raw %}{{ value_json.temperature}}{% endraw %}"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temp01ae_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensorBedroom/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "qos"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(e.p,{children:"要移除组件，请向发现主题发布一个空字符串。这将移除该组件并清除已发布的发现有效载荷。如果没有其他引用，它还将移除设备条目。"}),`
`,(0,i.jsxs)(e.p,{children:["更多示例请",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#discovery-examples-with-component-discovery",children:"参见"}),"。"]}),`
`,(0,i.jsxs)(e.h4,{id:"发现有效载荷",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发现有效载荷",children:"#"}),"发现有效载荷"]}),`
`,(0,i.jsxs)(e.p,{children:["有效载荷必须是序列化的 JSON 字典，并且在添加新设备时，将像检查 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中的条目一样进行检查，不同之处在于允许存在未知的配置键但会被忽略。这意味着缺失的变量将使用集成的默认值填充。所有",(0,i.jsx)(e.em,{children:"必需"}),"的配置变量都必须存在于有效载荷中。允许未知文档键的原因是为了保持一定的向后兼容性，生成 MQTT 发现消息的软件因此可以与较旧的 Home Assistant 版本一起使用，旧版本只会忽略新功能。"]}),`
`,(0,i.jsxs)(e.p,{children:["发现有效载荷可以设置保留标志发送。在这种情况下，发现消息将存储在 MQTT 代理处，并在 MQTT 集成启动时自动处理。这种方法无需重新发送。不过，更好的方法是让生成 MQTT 发现消息的软件在 MQTT 集成发送",(0,i.jsx)(e.a,{href:"#birth-and-last-will-messages",children:"出生消息"}),"时发送发现有效载荷。"]}),`
`,(0,i.jsx)(e.p,{children:"在已接收到有效有效载荷的主题上的后续消息将被视为配置更新，而带有空有效载荷的配置更新将导致之前发现的设备被删除。"}),`
`,(0,i.jsxs)(e.p,{children:["可以在有效载荷中定义一个基础主题 ",(0,i.jsx)(e.code,{children:"~"}),`，以便在多次使用相同主题基础时节省内存。
在以 `,(0,i.jsx)(e.code,{children:"_topic"})," 结尾的配置变量的值中，如果 ",(0,i.jsx)(e.code,{children:"~"})," 出现在值的开头或结尾，它将被替换为基础主题。"]}),`
`,(0,i.jsx)(e.p,{children:"当从内存受限的设备发送发现消息时，发现有效载荷中的配置变量名称可以缩写以节省内存。"}),`
`,(0,i.jsxs)(e.p,{children:["建议通过在发现有效载荷中包含 ",(0,i.jsx)(e.code,{children:"origin"})," 选项（缩写为 ",(0,i.jsx)(e.code,{children:"o"}),"）来添加有关 MQTT 实体来源的信息。对于设备发现，此信息是必需的。当项目被发现或更新时，来源详细信息将记录在核心事件日志中。添加来源信息有助于故障排除，并提供有关 Home Assistant 设置中 MQTT 消息来源的宝贵上下文。"]}),`
`,(0,i.jsx)(e.p,{children:"注意：这些选项也支持缩写，如下表所示。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"name"})}),"：作为所发现的 MQTT 项目来源的应用程序的名称。（必需）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"sw_version"})}),"：提供所发现的 MQTT 项目的应用程序的软件版本。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"support_url"})}),"：提供所发现的 MQTT 项目的应用程序的支持 URL。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"mqtt-发现消息中支持的缩写",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-发现消息中支持的缩写",children:"#"}),"MQTT 发现消息中支持的缩写"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"Supported abbreviations"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'act_t':               'action_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'act_tpl':             'action_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'atype':               'automation_type',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'aux_cmd_t':           'aux_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'aux_stat_t':          'aux_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'aux_stat_tpl':        'aux_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'av_tones':            'available_tones',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'avty':                'availability',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'avty_mode':           'availability_mode',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'avty_t':              'availability_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'avty_tpl':            'availability_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'away_mode_cmd_t':     'away_mode_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'away_mode_stat_t':    'away_mode_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'away_mode_stat_tpl':  'away_mode_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'b_tpl':               'blue_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'bri_cmd_t':           'brightness_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'bri_cmd_tpl':         'brightness_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'bri_scl':             'brightness_scale',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'bri_stat_t':          'brightness_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'bri_tpl':             'brightness_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'bri_val_tpl':         'brightness_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cdevs':               'child_devices',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clsd_tilt_pos':       'closed_tilt_positions',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clr_temp_cmd_tpl':    'color_temp_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clr_temp_cmd_t':      'color_temp_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clr_temp_k':           'color_temp_kelvin',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clr_temp_stat_t':     'color_temp_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clr_temp_tpl':        'color_temp_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clr_temp_val_tpl':    'color_temp_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clrm_stat_t':         'color_mode_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'clrm_val_tpl':        'color_mode_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cmd_off_tpl':         'command_off_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cmd_on_tpl':          'command_on_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cmd_t':               'command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cmd_tpl':             'command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cmps':                'components',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cod_arm_req':         'code_arm_required',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cod_dis_req':         'code_disarm_required',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cod_trig_req':        'code_trigger_required',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cont_type':           'content_type',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'curr_temp_t':         'current_temperature_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'curr_temp_tpl':       'current_temperature_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'def_ent_id':          'default_entity_id',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'dev':                 'device',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'dev_cla':             'device_class',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'dir_cmd_t':           'direction_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'dir_cmd_tpl':         'direction_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'dir_stat_t':          'direction_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'dir_val_tpl':         'direction_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'dsp_prc':             'display_precision',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'e':                   'encoding',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'en':                  'enabled_by_default',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'ent_cat':             'entity_category',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'ent_pic':             'entity_picture',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'evt_typ':             'event_types',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'exp_aft':             'expire_after',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fanspd_lst':          'fan_speed_list',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'flsh':                'flash',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'flsh_tlng':           'flash_time_long',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'flsh_tsht':           'flash_time_short',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fx_cmd_t':            'effect_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fx_cmd_tpl':          'effect_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fx_list':             'effect_list',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fx_stat_t':           'effect_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fx_tpl':              'effect_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fx_val_tpl':          'effect_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fan_mode_cmd_t':      'fan_mode_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fan_mode_cmd_tpl':    'fan_mode_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fan_mode_stat_t':     'fan_mode_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'fan_mode_stat_tpl':   'fan_mode_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'frc_upd':             'force_update',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'g_tpl':               'green_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'grp':                 'group',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hs_cmd_t':            'hs_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hs_cmd_tpl':          'hs_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hs_stat_t':           'hs_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hs_val_tpl':          'hs_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'ic':                  'icon',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'img_e':               'image_encoding',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'img_t':               'image_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'init':                'initial',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hum_cmd_t':           'target_humidity_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hum_cmd_tpl':         'target_humidity_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hum_stat_t':          'target_humidity_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hum_state_tpl':       'target_humidity_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'json_attr':           'json_attributes',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'json_attr_t':         'json_attributes_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'json_attr_tpl':       'json_attributes_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'l_ver_t':             'latest_version_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'l_ver_tpl':           'latest_version_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'lrst_t':              'last_reset_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'lrst_val_tpl':        'last_reset_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'max':                 'max',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'max_hum':             'max_humidity',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'max_k':               'max_kelvin',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'max_mirs':            'max_mireds',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'max_temp':            'max_temp',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'migr_discvry':        'migrate_discovery',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'min':                 'min',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'min_hum':             'min_humidity',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'min_k':               'min_kelvin',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'min_mirs':            'min_mireds',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'min_temp':            'min_temp',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'mode':                'mode',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'mode_cmd_t':          'mode_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'mode_cmd_tpl':        'mode_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'mode_stat_t':         'mode_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'mode_stat_tpl':       'mode_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'modes':               'modes',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'msg_exp_int':         'message_expiry_interval',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'name':                'name',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'o':                   'origin',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'off_dly':             'off_delay',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'on_cmd_type':         'on_command_type',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'open_tilt_pos':       'open_tilt_position',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'ops':                 'options',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'opt':                 'optimistic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'osc_cmd_t':           'oscillation_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'osc_cmd_tpl':         'oscillation_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'osc_stat_t':          'oscillation_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'osc_val_tpl':         'oscillation_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'p':                   'platform',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pct_cmd_t':           'percentage_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pct_cmd_tpl':         'percentage_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pct_stat_t':          'percentage_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pct_val_tpl':         'percentage_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl':                  'payload',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_arm_away':         'payload_arm_away',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_arm_custom_b':     'payload_arm_custom_bypass',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_arm_home':         'payload_arm_home',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_arm_nite':         'payload_arm_night',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_arm_vacation':     'payload_arm_vacation',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_avail':            'payload_available',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_cln_sp':           'payload_clean_spot',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_cls':              'payload_close',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_dir_fwd':          'payload_direction_forward',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_dir_rev':          'payload_direction_reverse',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_disarm':           'payload_disarm',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_home':             'payload_home',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_inst':             'payload_install',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_loc':              'payload_locate',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_lock':             'payload_lock',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_not_avail':        'payload_not_available',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_not_home':         'payload_not_home',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_off':              'payload_off',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_on':               'payload_on',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_open':             'payload_open',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_osc_off':          'payload_oscillation_off',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_osc_on':           'payload_oscillation_on',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_paus':             'payload_pause',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_prs':              'payload_press',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_ret':              'payload_return_to_base',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_rst':              'payload_reset',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_rst_hum':          'payload_reset_humidity',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_rst_mode':         'payload_reset_mode',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_rst_pct':          'payload_reset_percentage',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_rst_pr_mode':      'payload_reset_preset_mode',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_stop':             'payload_stop',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_stop_tilt':        'payload_stop_tilt',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_stpa':             'payload_start_pause',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_strt':             'payload_start',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_toff':             'payload_turn_off',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_ton':              'payload_turn_on',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_trig':             'payload_trigger',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pl_unlk':             'payload_unlock',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pos':                 'reports_position',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pos_clsd':            'position_closed',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pos_open':            'position_open',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pr_mode_cmd_t':       'preset_mode_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pr_mode_cmd_tpl':     'preset_mode_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pr_mode_stat_t':      'preset_mode_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pr_mode_val_tpl':     'preset_mode_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pr_modes':            'preset_modes',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'ptrn':                'pattern',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'r_tpl':               'red_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rel_s':               'release_summary',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rel_u':               'release_url',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'ret':                 'retain',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgb_cmd_t':           'rgb_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgb_cmd_tpl':         'rgb_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgb_stat_t':          'rgb_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgb_val_tpl':         'rgb_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgbw_cmd_t':          'rgbw_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgbw_cmd_tpl':        'rgbw_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgbw_stat_t':         'rgbw_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgbw_val_tpl':        'rgbw_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgbww_cmd_t':         'rgbww_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgbww_cmd_tpl':       'rgbww_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgbww_stat_t':        'rgbww_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'rgbww_val_tpl':       'rgbww_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'send_cmd_t':          'send_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'send_if_off':         'send_if_off',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'set_fan_spd_t':       'set_fan_speed_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'set_pos_t':           'set_position_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'set_pos_tpl':         'set_position_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pos_t':               'position_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'pos_tpl':             'position_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'spd_rng_min':         'speed_range_min',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'spd_rng_max':         'speed_range_max',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'src_type':            'source_type',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_cla':            'state_class',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_closing':        'state_closing',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_clsd':           'state_closed',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_jam':            'state_jammed',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_locked':         'state_locked',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_locking':        'state_locking',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_off':            'state_off',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_on':             'state_on',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_open':           'state_open',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_opening':        'state_opening',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_stopped':        'state_stopped',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_unlocked':       'state_unlocked',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_unlocking':      'state_unlocking',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_t':              'state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_tpl':            'state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stat_val_tpl':        'state_value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'step':                'step',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stop_cmd_t':          'stop_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stop_cmd_tpl':        'stop_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'stype':               'subtype',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sug_dsp_prc':         'suggested_display_precision',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sup_clrm':            'supported_color_modes',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sup_dur':             'support_duration',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sup_vol':             'support_volume_set',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sup_feat':            'supported_features',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'swing_mode_cmd_t':    'swing_mode_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'swing_mode_cmd_tpl':  'swing_mode_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'swing_mode_stat_t':   'swing_mode_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'swing_mode_stat_tpl': 'swing_mode_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    't':                   'topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_cmd_t':          'temperature_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_cmd_tpl':        'temperature_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_hi_cmd_t':       'temperature_high_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_hi_cmd_tpl':     'temperature_high_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_hi_stat_t':      'temperature_high_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_hi_stat_tpl':    'temperature_high_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_lo_cmd_t':       'temperature_low_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_lo_cmd_tpl':     'temperature_low_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_lo_stat_t':      'temperature_low_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_lo_stat_tpl':    'temperature_low_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_stat_t':         'temperature_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_stat_tpl':       'temperature_state_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'temp_unit':           'temperature_unit',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_cmd_t':          'tilt_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_cmd_tpl':        'tilt_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_end_ang':        'tilt_end_angle',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_max':            'tilt_max',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_min':            'tilt_min',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_opt':            'tilt_optimistic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_status_t':       'tilt_status_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_status_tpl':     'tilt_status_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tilt_strt_ang':       'tilt_start_angle',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tit':                 'title',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'trns':                'transition',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'tz':                  'timezone',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'uniq_id':             'unique_id',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'unit_of_meas':        'unit_of_measurement',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'url_t':               'url_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'url_tpl':             'url_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'val_tpl':             'value_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'vis':                 'visible_by_default',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'whit_cmd_t':          'white_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'whit_scl':            'white_scale',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'xy_cmd_t':            'xy_command_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'xy_cmd_tpl':          'xy_command_template',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'xy_stat_t':           'xy_state_topic',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'xy_val_tpl':          'xy_value_template',"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"设备注册表配置支持的缩写"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cu':                  'configuration_url',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cns':                 'connections',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'ids':                 'identifiers',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'name':                'name',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'mf':                  'manufacturer',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'mdl':                 'model',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'mdl_id':              'model_id',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'hw':                  'hw_version',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sw':                  'sw_version',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sa':                  'suggested_area',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sn':                  'serial_number',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'cdev':                'child_device',"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"来源信息支持的缩写"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'name':                'name',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'sw':                  'sw_version',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"    'url':                 'support_url',"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"发现消息和可用性",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发现消息和可用性",children:"#"}),"发现消息和可用性"]}),`
`,(0,i.jsxs)(e.p,{children:["当设置了 MQTT 发现，并且设备或服务发送了发现消息时，MQTT 实体、标签或设备自动化会在收到消息后立即被设置。当 Home Assistant 正在重启时，具有唯一 ID 的已发现 MQTT 条目在收到新的发现消息之前将不可用。没有唯一 ID 的 MQTT 条目在启动时不会被添加。因此，使用 MQTT 发现的设备或服务必须确保在 ",(0,i.jsx)(e.strong,{children:"MQTT"})," 集成（重新）启动后提供配置消息。有两种常用方法可以确保已发现的条目在启动时被设置："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"使用 Birth 和 Will 消息来触发设置"}),`
`,(0,i.jsx)(e.li,{children:"使用保留消息"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"最后，发布您的设备或服务的可用性状态是一种最佳实践。"}),`
`,(0,i.jsxs)(e.h4,{id:"使用-birth-和-will-消息来触发发现",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-birth-和-will-消息来触发发现",children:"#"}),"使用 Birth 和 Will 消息来触发发现"]}),`
`,(0,i.jsxs)(e.p,{children:["当 ",(0,i.jsx)(e.strong,{children:"MQTT"})," 集成启动时，默认会在 ",(0,i.jsx)(e.code,{children:"homeassistant/status"})," 发布一条 birth 消息。连接到共享 ",(0,i.jsx)(e.code,{children:"mqtt"})," 代理的设备或服务可以订阅此主题，并使用 ",(0,i.jsx)(e.code,{children:"online"})," 消息来触发发现消息。另请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#birth-and-last-will-messages",children:"birth 和 last will 消息"})," 部分。在配置发布之后，状态主题将需要更新，因此需要重新发布。"]}),`
`,(0,i.jsxs)(e.h4,{id:"使用保留的配置消息",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用保留的配置消息",children:"#"}),"使用保留的配置消息"]}),`
`,(0,i.jsxs)(e.p,{children:["对于设备或服务，另一种方法是发布带有 ",(0,i.jsx)(e.code,{children:"retain"})," 标志的发现消息。这将确保当 ",(0,i.jsx)(e.strong,{children:"MQTT"})," 集成连接到代理时，发现消息会被重放。在配置发布之后，状态主题将需要更新。"]}),`
`,(0,i.jsxs)(e.h4,{id:"使用保留的状态消息",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用保留的状态消息",children:"#"}),"使用保留的状态消息"]}),`
`,(0,i.jsx)(e.p,{children:"在配置被处理之后，状态更新也需要重新发布。这也可以通过发布“保留”消息来完成。一旦收到配置（或从保留消息中重放），设置过程将订阅所有状态主题。如果某个状态主题上有保留消息可用，该消息将被重放，以便恢复该主题的状态。"}),`
`,(0,i.jsx)(l.P,{type:"warning",title:"Warning",children:(0,i.jsxs)(e.p,{children:[`
使用保留消息的一个缺点是这些消息会保留在代理上，即使设备或服务停止工作也是如此。即使系统或代理重启之后，它们仍会被保留。保留消息可能会产生不断重新出现的幽灵实体。
`,(0,i.jsx)(e.br,{}),(0,i.jsx)(e.br,{}),`
尤其是当您有很多实体时，（不需要的）发现消息可能会导致过高的系统负载。因此，请谨慎使用发现消息。`]})}),`
`,(0,i.jsxs)(e.h4,{id:"使用消息过期间隔message-expiry-interval选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用消息过期间隔message-expiry-interval选项",children:"#"}),"使用消息过期间隔（Message Expiry Interval）选项"]}),`
`,(0,i.jsxs)(e.p,{children:["为防止“保留”消息被永久保存，发布者可以设置消息过期间隔选项。这将告诉代理在有限的时间内保留消息。Home Assistant 可以通过 ",(0,i.jsx)(e.code,{children:"message_expiry_interval"})," 配置选项为 MQTT 设备设置消息过期间隔。这将为发布用于控制设备的命令负载设置消息过期间隔。"]}),`
`,(0,i.jsxs)(e.h3,{id:"使用可用性主题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用可用性主题",children:"#"}),"使用可用性主题"]}),`
`,(0,i.jsxs)(e.p,{children:["设备或服务可以通过发布 Birth 消息并在代理上设置 Will 消息来宣告其可用性。当设备或服务与代理失去连接时，代理将发布 Will 消息。这使 ",(0,i.jsx)(e.strong,{children:"MQTT"})," 集成能够将实体标记为不可用。"]}),`
`,(0,i.jsxs)(e.p,{children:["平台特定的可用性设置仅适用于 ",(0,i.jsx)(e.code,{children:"mqtt"})," 实体平台。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"平台特定的可用性设置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"availability"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 订阅用于接收可用性（在线/离线）更新的 MQTT 主题列表。不得与 `availability_topic` 一起使用。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    payload_available"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 表示可用状态的负载。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" online"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    payload_not_available"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 表示不可用状态的负载。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" offline"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    topic"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 订阅用于接收可用性（在线/离线）更新的 MQTT 主题。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"availability_topic"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 订阅用于接收可用性（在线/离线）更新的 MQTT 主题。不得与 `availability` 一起使用。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"availability_mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"   description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"   required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"   type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"   default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" latest"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"availability_template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"payload_available"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 表示可用状态的负载。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" online"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"payload_not_available"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 表示不可用状态的负载。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" offline"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"使用组件发现的发现示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用组件发现的发现示例",children:"#"}),"使用组件发现的发现示例"]}),`
`,(0,i.jsxs)(e.h4,{id:"运动检测二进制传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运动检测二进制传感器",children:"#"}),"运动检测（二进制传感器）"]}),`
`,(0,i.jsxs)(e.p,{children:["一个可以用",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/binary_sensor.mqtt/index.html",children:"二进制传感器"}),"表示的花园运动检测设备，会将其配置作为 JSON 负载发送到配置主题。在向 ",(0,i.jsx)(e.code,{children:"config"})," 发送第一条消息之后，发送到状态主题的 MQTT 消息将更新 Home Assistant 中的状态。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["配置主题：",(0,i.jsx)(e.code,{children:"homeassistant/binary_sensor/garden/config"})]}),`
`,(0,i.jsxs)(e.li,{children:["状态主题：",(0,i.jsx)(e.code,{children:"homeassistant/binary_sensor/garden/state"})]}),`
`,(0,i.jsx)(e.li,{children:"带有派生设备名称的配置负载："}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"null"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"motion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"homeassistant/binary_sensor/garden/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"motion01ad"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "identifiers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'         "01ad"'})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Garden"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"   }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Retain：添加了 -r 开关以在代理中保留配置主题。如果没有这个，Home Assistant 重启后传感器将不可用。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["添加一个 ",(0,i.jsx)(e.code,{children:"unique_id"})," 以允许对实体进行更改，以及一个 ",(0,i.jsx)(e.code,{children:"device"}),' 映射以便将设备的所有传感器分组在一起，这也是一个好主意。如果我们想为实体继承设备名称，可以将 "name" 设置为 ',(0,i.jsx)(e.code,{children:"null"}),"。如果我们设置了实体名称，",(0,i.jsx)(e.code,{children:"friendly_name"})," 将是设备名称和实体名称的组合。如果省略 ",(0,i.jsx)(e.code,{children:"name"})," 并且设置了 ",(0,i.jsx)(e.code,{children:"device_class"}),"，则实体名称部分将从 ",(0,i.jsx)(e.code,{children:"device_class"})," 派生。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["未设置名称且使用派生的 ",(0,i.jsx)(e.code,{children:"device_class"})," 名称的配置负载示例："]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"null"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"motion"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"homeassistant/binary_sensor/garden/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"motion01ad"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "identifiers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'         "01ad"'})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Garden"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"   }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["如果未设置名称，MQTT 将设置一个默认名称（",(0,i.jsx)(e.a,{href:"#mqtt-discovery",children:"请参阅 MQTT 平台文档"}),"）。"]}),`
`,(0,i.jsxs)(e.p,{children:["要手动创建一个新传感器并将名称设置为 ",(0,i.jsx)(e.code,{children:"null"}),' 以派生设备名称 "Garden"：']}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_pub"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -h"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 127.0.0.1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1883"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "homeassistant/binary_sensor/garden/config"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -m"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"name": null, "device_class": "motion", "state_topic": "homeassistant/binary_sensor/garden/state", "unique_id": "motion01ad", "device": {"identifiers": ["01ad"], "name": "Garden" }}\''})]})})})}),`
`,(0,i.jsx)(e.p,{children:"更新状态："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_pub"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -h"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 127.0.0.1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1883"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "homeassistant/binary_sensor/garden/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -m"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ON"})]})})})}),`
`,(0,i.jsx)(e.p,{children:"通过发送空消息删除传感器。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_pub"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -h"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 127.0.0.1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1883"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "homeassistant/binary_sensor/garden/config"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -m"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ''"})]})})})}),`
`,(0,i.jsxs)(e.p,{children:["For more details, refer to the ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#testing-your-setup",children:"MQTT testing section"}),"."]}),`
`,(0,i.jsxs)(e.h4,{id:"sensors",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensors",children:"#"}),"Sensors"]}),`
`,(0,i.jsx)(e.p,{children:"Setting up a sensor with multiple measurement values requires multiple consecutive configuration topic submissions."}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["Configuration topic no1: ",(0,i.jsx)(e.code,{children:"homeassistant/sensor/sensorBedroomT/config"})]}),`
`,(0,i.jsx)(e.li,{children:"Configuration payload no1:"}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temperature"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"homeassistant/sensor/sensorBedroom/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "unit_of_measurement"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"°C"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "value_template"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"{% raw %}{{ value_json.temperature}}{% endraw %}"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"temp01ae"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "identifiers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'          "bedroom01ae"'})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Bedroom"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "manufacturer"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Example sensors Ltd."'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "model"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Example Sensor"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "model_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "K9"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "serial_number"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "12AE3010545"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "hw_version"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.01a"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "sw_version"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2024.1.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "configuration_url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://example.com/sensor_portal/config"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"   }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,i.jsx)(e.span,{className:"line"})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["Configuration topic no2: ",(0,i.jsx)(e.code,{children:"homeassistant/sensor/sensorBedroomH/config"})]}),`
`,(0,i.jsx)(e.li,{children:"Configuration payload no2:"}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device_class"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"humidity"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"homeassistant/sensor/sensorBedroom/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "unit_of_measurement"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"%"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "value_template"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"{% raw %}{{ value_json.humidity}}{% endraw %}"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"hum01ae"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "identifiers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'         "bedroom01ae"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"   }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["The ",(0,i.jsxs)(e.a,{href:"#mqtt-device-configuration",children:[(0,i.jsx)(e.code,{children:"identifiers"})," or ",(0,i.jsx)(e.code,{children:"connections"})]})," device option allows you to set up multiple entities that share the same device."]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
If a device configuration is shared, then it is not needed to add all device details to the other entity configs. It is enough to add shared identifiers or connections to the device mapping for the other entity config payloads.`})}),`
`,(0,i.jsxs)(e.p,{children:["A common state payload that can be parsed with the ",(0,i.jsx)(e.code,{children:"value_template"})," in the sensor configs:"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "temperature"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"23.20"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "humidity"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"43.70"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.h4,{id:"entities-with-command-topics",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#entities-with-command-topics",children:"#"}),"Entities with command topics"]}),`
`,(0,i.jsxs)(e.p,{children:["Setting up a light or switch is similar but requires a ",(0,i.jsx)(e.code,{children:"command_topic"})," as mentioned in the ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/switch.mqtt/index.html",children:"MQTT switch documentation"}),"."]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["Configuration topic: ",(0,i.jsx)(e.code,{children:"homeassistant/switch/irrigation/config"})]}),`
`,(0,i.jsxs)(e.li,{children:["State topic: ",(0,i.jsx)(e.code,{children:"homeassistant/switch/irrigation/state"})]}),`
`,(0,i.jsxs)(e.li,{children:["Command topic: ",(0,i.jsx)(e.code,{children:"homeassistant/switch/irrigation/set"})]}),`
`,(0,i.jsx)(e.li,{children:"Payload:"}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Irrigation"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "command_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"homeassistant/switch/irrigation/set"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "state_topic"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"homeassistant/switch/irrigation/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "unique_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"irr01ad"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "device"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "identifiers"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"["})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'         "garden01ad"'})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Garden"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"   }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Retain: The -r switch is added to retain the configuration topic in the broker. Without this, the sensor will not be available after Home Assistant restarts."}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_pub"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -h"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 127.0.0.1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1883"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "homeassistant/switch/irrigation/config"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -m"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"name": "Irrigation", "command_topic": "homeassistant/switch/irrigation/set", "state_topic": "homeassistant/switch/irrigation/state", "unique_id": "irr01ad", "device": {"identifiers": ["garden01ad"], "name": "Garden" }}\''})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"Set the state:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mosquitto_pub"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -h"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 127.0.0.1"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1883"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "homeassistant/switch/irrigation/set"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -m"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ON"})]})})})}),`
`,(0,i.jsxs)(e.h4,{id:"using-abbreviations-and-base-topic",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#using-abbreviations-and-base-topic",children:"#"}),"Using abbreviations and base topic"]}),`
`,(0,i.jsx)(e.p,{children:"Setting up a switch using topic prefix and abbreviated configuration variable names to reduce payload length."}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["Configuration topic: ",(0,i.jsx)(e.code,{children:"homeassistant/switch/irrigation/config"})]}),`
`,(0,i.jsxs)(e.li,{children:["Command topic: ",(0,i.jsx)(e.code,{children:"homeassistant/switch/irrigation/set"})]}),`
`,(0,i.jsxs)(e.li,{children:["State topic: ",(0,i.jsx)(e.code,{children:"homeassistant/switch/irrigation/state"})]}),`
`,(0,i.jsx)(e.li,{children:"Configuration payload:"}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "~"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"homeassistant/switch/irrigation"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"garden"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "cmd_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/set"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'   "stat_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/state"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
To see what each abbreviation stands for, refer to the `,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#supported-abbreviations-in-mqtt-discovery-messages",children:"list of supported abbreviations in MQTT discovery messages"}),"."]})}),`
`,(0,i.jsxs)(e.h4,{id:"another-example-using-abbreviations-topic-name-and-base-topic",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#another-example-using-abbreviations-topic-name-and-base-topic",children:"#"}),"Another example using abbreviations topic name and base topic"]}),`
`,(0,i.jsxs)(e.p,{children:["Setting up a ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/light.mqtt/index.html#json-schema",children:"light that takes JSON payloads"}),", with abbreviated configuration variable names:"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["Configuration topic: ",(0,i.jsx)(e.code,{children:"homeassistant/light/kitchen/config"})]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["Command topic: ",(0,i.jsx)(e.code,{children:"homeassistant/light/kitchen/set"})]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["State topic: ",(0,i.jsx)(e.code,{children:"homeassistant/light/kitchen/state"})]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["Example state payload: ",(0,i.jsx)(e.code,{children:'{"state": "ON", "brightness": 255}'})]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"Configuration payload:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "~"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "homeassistant/light/kitchen"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "uniq_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "kitchen_light"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cmd_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/set"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "stat_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schema"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "json"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "brightness"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"example-with-using-abbreviated-device-and-origin-info-in-discovery-messages",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#example-with-using-abbreviated-device-and-origin-info-in-discovery-messages",children:"#"}),"Example with using abbreviated Device and Origin info in discovery messages"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "~"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "homeassistant/light/kitchen"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" null"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "uniq_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "kitchen_light"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cmd_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/set"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "stat_t"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/state"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schema"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "json"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dev"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ids"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mf"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bla electronics"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mdl"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xya"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mdl_id"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ABC123"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sn"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ea334450945afc"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "hw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0rev2"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "o"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bla2mqtt"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sw"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2.1"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "url"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://bla2mqtt.example.com/support"'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"support-by-third-party-tools",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#support-by-third-party-tools",children:"#"}),"Support by third-party tools"]}),`
`,(0,i.jsx)(e.p,{children:"The following software has built-in support for MQTT discovery:"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://anpr2mqtt.rhizomatics.org.uk",rel:"noopener noreferrer",target:"_blank",children:"anpr2mqtt"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/dawidchyrzynski/arduino-home-assistant",rel:"noopener noreferrer",target:"_blank",children:"ArduinoHA"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/smrtnt/Arilux_AL-LC0X",rel:"noopener noreferrer",target:"_blank",children:"Arilux AL-LC0X LED controllers"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/devbis/ble2mqtt",rel:"noopener noreferrer",target:"_blank",children:"ble2mqtt"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/IgnacioHR/diematic_server",rel:"noopener noreferrer",target:"_blank",children:"diematic_server"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/gaetancollaud/digitalstrom-mqtt",rel:"noopener noreferrer",target:"_blank",children:"digitalstrom-mqtt"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/john30/ebusd",rel:"noopener noreferrer",target:"_blank",children:"ebusd"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/bachya/ecowitt2mqtt",rel:"noopener noreferrer",target:"_blank",children:"ecowitt2mqtt"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/emsesp/EMS-ESP32",rel:"noopener noreferrer",target:"_blank",children:"EMS-ESP32 (and EMS-ESP)"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://esphome.io",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/xoseperez/espurna",rel:"noopener noreferrer",target:"_blank",children:"ESPurna"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/koestler/go-iotdevice",rel:"noopener noreferrer",target:"_blank",children:"go-iotdevice"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/LAB02-Research/HASS.Agent",rel:"noopener noreferrer",target:"_blank",children:"HASS.Agent"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"https://iotlink.gitlab.io",rel:"noopener noreferrer",target:"_blank",children:"IOTLink"})," (starting with 2.0.0)"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/ThomDietrich/miflora-mqtt-daemon",rel:"noopener noreferrer",target:"_blank",children:"MiFlora MQTT Daemon"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/MyElectricalData/myelectricaldata_import#english",rel:"noopener noreferrer",target:"_blank",children:"MyElectricalData"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/MichelFR/MqDockerUp",rel:"noopener noreferrer",target:"_blank",children:"MqDockerUp"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/technyon/nuki_hub",rel:"noopener noreferrer",target:"_blank",children:"Nuki Hub"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"https://support.nuki.io/hc/articles/12947926779409-MQTT-support",rel:"noopener noreferrer",target:"_blank",children:"Nuki Smart Lock 3.0 Pro"}),", ",(0,i.jsx)(e.a,{href:"https://developer.nuki.io/t/mqtt-api-specification-v1-3/17626",rel:"noopener noreferrer",target:"_blank",children:"more info"})]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/1technophile/OpenMQTTGateway",rel:"noopener noreferrer",target:"_blank",children:"OpenMQTTGateway"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/Laxilef/OTGateway",rel:"noopener noreferrer",target:"_blank",children:"OTGateway"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/anszom/rethink",rel:"noopener noreferrer",target:"_blank",children:"rethink"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"https://github.com/mKeRix/room-assistant",rel:"noopener noreferrer",target:"_blank",children:"room-assistant"})," (starting with 1.1.0)"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/roncoa/SmartHome",rel:"noopener noreferrer",target:"_blank",children:"SmartHome"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/adorobis/speedtest-CLI2mqtt",rel:"noopener noreferrer",target:"_blank",children:"SpeedTest-CLI MQTT"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/devWaves/SwitchBot-MQTT-BLE-ESP32",rel:"noopener noreferrer",target:"_blank",children:"SwitchBot-MQTT-BLE-ESP32"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"https://github.com/arendst/Tasmota",rel:"noopener noreferrer",target:"_blank",children:"Tasmota"})," (starting with 5.11.1e, development halted)"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/toniebox-reverse-engineering/teddycloud",rel:"noopener noreferrer",target:"_blank",children:"TeddyCloud"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"https://fmartinou.github.io/teleinfo2mqtt",rel:"noopener noreferrer",target:"_blank",children:"Teleinfo MQTT"})," (starting with 3.0.0)"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://tydom2mqtt.github.io/tydom2mqtt/",rel:"noopener noreferrer",target:"_blank",children:"Tydom2MQTT"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://updates2mqtt.rhizomatics.org.uk",rel:"noopener noreferrer",target:"_blank",children:"Updates2MQTT"})}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"https://getwud.app/",rel:"noopener noreferrer",target:"_blank",children:"What's up Docker?"})," (starting with 3.5.0)"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/raetha/wyzesense2mqtt",rel:"noopener noreferrer",target:"_blank",children:"WyzeSense2MQTT"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/EliasKotlyar/Xiaomi-Dafang-Hacks",rel:"noopener noreferrer",target:"_blank",children:"Xiaomi DaFang Hacks"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/adorobis/hacomfoairmqtt",rel:"noopener noreferrer",target:"_blank",children:"Zehnder Comfoair RS232 MQTT"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://github.com/koenkk/zigbee2mqtt",rel:"noopener noreferrer",target:"_blank",children:"Zigbee2MQTT"})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:`The following software also supports consuming MQTT discovery information that is intended for Home Assistant.
Compatibility and features will vary, and not all devices may work.`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://wiki.domoticz.com/MQTT#Add_hardware_.22MQTT_Auto_Discovery_Client_Gateway.22",rel:"noopener noreferrer",target:"_blank",children:"Domoticz"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"https://www.openhab.org/addons/bindings/mqtt.homeassistant/",rel:"noopener noreferrer",target:"_blank",children:"openHAB"})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"manual-configured-mqtt-items",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#manual-configured-mqtt-items",children:"#"}),"Manual configured MQTT items"]}),`
`,(0,i.jsxs)(e.p,{children:["Support to allow ",(0,i.jsx)(e.a,{href:"#configuration",children:"adding manual items as a subentry via a config flow"}),", is work in progress. Not all entity platforms are supported yet."]}),`
`,(0,i.jsxs)(e.p,{children:["For most integrations, it is also possible to manually set up MQTT items in ",(0,i.jsx)(e.code,{children:"configuration.yaml"}),". Read more ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/yaml.html",children:"about configuration in YAML"}),"."]}),`
`,(0,i.jsxs)(e.p,{children:["MQTT supports two styles for configuring items in YAML. All configuration items are placed directly under the ",(0,i.jsx)(e.code,{children:"mqtt"})," integration key. Note that you cannot mix these styles. Use the ",(0,i.jsx)(e.em,{children:"YAML configuration listed per item"})," style when in doubt."]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-configuration-listed-per-item",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-configuration-listed-per-item",children:"#"}),"YAML configuration listed per item"]}),`
`,(0,i.jsxs)(e.p,{children:["This method expects all items to be in a YAML list. Each item has a ",(0,i.jsx)(e.code,{children:"{domain}"})," key and the item config is placed directly under the domain key. This method is considered as best practice. In all the examples we use this format."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mqtt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - {"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"domain"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ""'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"      ..."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - {"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"domain"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ""'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"      ..."})})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-configuration-keyed-and-bundled-by-domain",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-configuration-keyed-and-bundled-by-domain",children:"#"}),"YAML configuration keyed and bundled by ",(0,i.jsx)(e.code,{children:"{domain}"})]}),`
`,(0,i.jsxs)(e.p,{children:["All items are grouped per ",(0,i.jsx)(e.code,{children:"{domain}"})," and where all configs are listed."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mqtt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"domain"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ""'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"      ..."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ""'})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"      ..."})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["If you have many manually configured items, you might want to consider ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/splitting_configuration/index.html",children:"splitting up the configuration"}),"."]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
Documentation on the MQTT components that support YAML `,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html#configuration-via-yaml",children:"can be found here"}),"."]})}),`
`,(0,i.jsxs)(e.h2,{id:"entity-state-updates",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#entity-state-updates",children:"#"}),"Entity state updates"]}),`
`,(0,i.jsx)(e.p,{children:"Entities receive state updates via MQTT subscriptions. The payloads received on the state topics are processed to determine whether there is a significant change. If a change is detected, the entity will be updated."}),`
`,(0,i.jsx)(e.p,{children:"Note that MQTT device payloads often contain information for updating multiple entities that subscribe to the same topics. For example, a light status update might include information about link quality. This data can update a link quality sensor but is not used to update the light itself. MQTT filters out entity state updates when there are no changes."}),`
`,(0,i.jsxs)(e.h3,{id:"the-last-reported-state-attribute",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-last-reported-state-attribute",children:"#"}),"The last reported state attribute"]}),`
`,(0,i.jsx)(e.p,{children:"Because MQTT state updates are often repeated frequently, even when no actual changes exist, it is up to the MQTT subscriber to determine whether a status update was received. If the latest update is missed, it might take some time before the next one arrives. If a retained payload exists at the broker, that value will be replayed first, but it will be an update of a previous last state."}),`
`,(0,i.jsxs)(e.p,{children:["MQTT devices often continuously generate numerous state updates. MQTT does not update ",(0,i.jsx)(e.code,{children:"last_reported"})," to avoid impacting system stability unless ",(0,i.jsx)(e.code,{children:"force_update"})," is set. Alternatively, an MQTT sensor can be created to measure the last update."]}),`
`,(0,i.jsxs)(e.h2,{id:"触发器列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,i.jsxs)(e.h2,{id:"using-templates",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#using-templates",children:"#"}),"Using Templates"]}),`
`,(0,i.jsxs)(e.p,{children:["The MQTT integration supports templating. Read more ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/where-to-use/index.html#mqtt",children:"about using templates with the MQTT integration"}),"."]}),`
`,(0,i.jsxs)(e.h3,{id:"examples",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#examples",children:"#"}),"Examples"]}),`
`,(0,i.jsxs)(e.h4,{id:"rest-api",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rest-api",children:"#"}),"REST API"]}),`
`,(0,i.jsxs)(e.p,{children:["Using the ",(0,i.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/rest-api/",rel:"noopener noreferrer",target:"_blank",children:"REST API"})," to send a message to a given topic."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" curl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    -H"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authorization: Bearer ABCDEFGH"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    -H"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Content-Type: application/json"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    -d"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"payload": "Test message from HA", "topic": "home/notification"}\''}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    http://IP_ADDRESS:8123/api/services/mqtt/publish"})})]})})}),`
`,(0,i.jsxs)(e.h4,{id:"automations",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#automations",children:"#"}),"Automations"]}),`
`,(0,i.jsxs)(e.p,{children:["Use as ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/script/index.html",children:(0,i.jsx)(e.code,{children:"script"})})," in automations."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Send me a message when I get home"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" device_tracker.me"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "home"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" script.notify_mqtt"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "me"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "I\'m home"'})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  notify_mqtt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sequence"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mqtt.publish"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          payload"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ message }}"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          topic"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "home/{{ target }}"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          retain"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"logging",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#logging",children:"#"}),"Logging"]}),`
`,(0,i.jsxs)(e.p,{children:["The ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/logger/index.html",children:"logger"})," integration allows the logging of received MQTT messages."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" warning"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.mqtt"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"事件-event_mqtt_reloaded",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件-event_mqtt_reloaded",children:"#"}),"事件 ",(0,i.jsx)(e.code,{children:"event_mqtt_reloaded"})]}),`
`,(0,i.jsxs)(e.p,{children:["当手动配置的 MQTT 实体被重新加载、实体因此可能已发生更改时，将触发事件 ",(0,i.jsx)(e.code,{children:"event_mqtt_reloaded"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"此事件没有其他附加数据。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["注意：此操作不会移除 ",(0,i.jsx)(e.a,{href:"#setting-up-a-broker",children:"MQTT 代理"})," 或其数据。如果您想完全移除 MQTT："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["检查您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 和其他 YAML 文件中与 MQTT 相关的配置并将其移除"]}),`
`,(0,i.jsx)(e.li,{children:"检查您的自动化和脚本中是否存在任何 MQTT 依赖项"}),`
`,(0,i.jsx)(e.li,{children:"在进行这些更改之前，请考虑备份您的配置"}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmqtt.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"设置代理",text:"设置代理",depth:2},{id:"代理配置",text:"代理配置",depth:2},{id:"其他代理配置设置",text:"其他代理配置设置",depth:3},{id:"替代客户端-id",text:"替代客户端 ID",depth:4},{id:"保活keep-alive",text:"保活（Keep alive）",depth:4},{id:"代理证书验证",text:"代理证书验证",depth:4},{id:"mqtt-协议",text:"MQTT 协议",depth:4},{id:"保护连接",text:"保护连接",depth:4},{id:"客户端证书过期",text:"客户端证书过期",depth:4},{id:"使用-websockets-作为传输方式",text:"使用 WebSockets 作为传输方式",depth:4},{id:"设置客户端证书身份验证",text:"设置客户端证书身份验证",depth:3},{id:"创建证书",text:"创建证书",depth:4},{id:"设置-mosquitto-代理应用",text:"设置 Mosquitto 代理应用",depth:4},{id:"设置独立的-mosquitto-代理",text:"设置独立的 Mosquitto 代理",depth:4},{id:"设置-home-assistant",text:"设置 Home Assistant",depth:4},{id:"续期客户端证书",text:"续期客户端证书",depth:4},{id:"配置-mqtt-选项",text:"配置 MQTT 选项",depth:2},{id:"更改-mqtt-发现选项",text:"更改 MQTT 发现选项",depth:3},{id:"发现选项",text:"发现选项",depth:3},{id:"上线和遗嘱消息",text:"上线和遗嘱消息",depth:3},{id:"测试你的配置",text:"测试你的配置",depth:2},{id:"mqtt-实体的命名",text:"MQTT 实体的命名",depth:2},{id:"mqtt-设备配置",text:"MQTT 设备配置",depth:2},{id:"子设备",text:"子设备",depth:3},{id:"在-yaml-中配置设备",text:"在 YAML 中配置设备",depth:3},{id:"使用设备发现的设备配置",text:"使用设备发现的设备配置",depth:3},{id:"使用单组件发现的设备配置",text:"使用单组件发现的设备配置",depth:3},{id:"使用子条目的设备配置",text:"使用子条目的设备配置",depth:3},{id:"设备配置选项",text:"设备配置选项",depth:3},{id:"实体分组",text:"实体分组",depth:2},{id:"mqtt-发现",text:"MQTT 发现",depth:2},{id:"发现消息",text:"发现消息",depth:3},{id:"发现主题",text:"发现主题",depth:4},{id:"设备发现有效载荷",text:"设备发现有效载荷",depth:4},{id:"使用设备自动化和传感器的发现迁移示例",text:"使用设备自动化和传感器的发现迁移示例",depth:4},{id:"单组件发现有效载荷",text:"单组件发现有效载荷",depth:4},{id:"发现有效载荷",text:"发现有效载荷",depth:4},{id:"mqtt-发现消息中支持的缩写",text:"MQTT 发现消息中支持的缩写",depth:4},{id:"发现消息和可用性",text:"发现消息和可用性",depth:3},{id:"使用-birth-和-will-消息来触发发现",text:"使用 Birth 和 Will 消息来触发发现",depth:4},{id:"使用保留的配置消息",text:"使用保留的配置消息",depth:4},{id:"使用保留的状态消息",text:"使用保留的状态消息",depth:4},{id:"使用消息过期间隔message-expiry-interval选项",text:"使用消息过期间隔（Message Expiry Interval）选项",depth:4},{id:"使用可用性主题",text:"使用可用性主题",depth:3},{id:"使用组件发现的发现示例",text:"使用组件发现的发现示例",depth:3},{id:"运动检测二进制传感器",text:"运动检测（二进制传感器）",depth:4},{id:"sensors",text:"Sensors",depth:4},{id:"entities-with-command-topics",text:"Entities with command topics",depth:4},{id:"using-abbreviations-and-base-topic",text:"Using abbreviations and base topic",depth:4},{id:"another-example-using-abbreviations-topic-name-and-base-topic",text:"Another example using abbreviations topic name and base topic",depth:4},{id:"example-with-using-abbreviated-device-and-origin-info-in-discovery-messages",text:"Example with using abbreviated Device and Origin info in discovery messages",depth:4},{id:"support-by-third-party-tools",text:"Support by third-party tools",depth:3},{id:"manual-configured-mqtt-items",text:"Manual configured MQTT items",depth:2},{id:"yaml-configuration-listed-per-item",text:"YAML configuration listed per item",depth:3},{id:"yaml-configuration-keyed-and-bundled-by-domain",text:"YAML configuration keyed and bundled by `{domain}`",depth:3},{id:"entity-state-updates",text:"Entity state updates",depth:2},{id:"the-last-reported-state-attribute",text:"The last reported state attribute",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"using-templates",text:"Using Templates",depth:2},{id:"examples",text:"Examples",depth:3},{id:"rest-api",text:"REST API",depth:4},{id:"automations",text:"Automations",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"logging",text:"Logging",depth:2},{id:"事件-event_mqtt_reloaded",text:"事件 `event_mqtt_reloaded`",depth:2},{id:"移除集成",text:"移除集成",depth:2}],title:"MQTT",headingTitle:"",frontmatter:{title:"MQTT",featured:!0,ha_release:"pre 0.7",ha_domain:"mqtt",ha_integration_type:"service",ha_category:["DIY & makers"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@emontnemery","@jbouwh","@bdraco"],ha_platforms:["alarm_control_panel","binary_sensor","button","camera","climate","cover","date","datetime","device_tracker","diagnostics","event","fan","humidifier","image","infrared","lawn_mower","light","lock","notify","number","scene","select","sensor","siren","switch","text","time","update","vacuum","valve","water_heater"],description:"在 Home Assistant 中设置 MQTT 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 MQTT 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);