"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lx"],{VKe(e,s,n){n.N(s);var a=n.r("X1"),i=n.r("l");function l(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",ul:"ul",...i.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(s.h1,{id:"hass-cli-05区域设备注册表和事件-cli",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hass-cli-05区域设备注册表和事件-cli",children:"#"}),"hass-cli 0.5：区域、设备注册表和事件 CLI"]}),`
`,(0,a.jsxs)(s.p,{children:["随着 ",(0,a.jsx)(s.a,{href:"/blog/2019/02/06/release-87/",children:"Home Assistant 0.87"}),` 的发布，我们迎来了区域和设备注册表 UI，因此
是时候发布 `,(0,a.jsx)(s.code,{children:"hass-cli"})," 了，它让你可以在终端中对这些进行操作。"]}),`
`,(0,a.jsx)(s.p,{children:"本次发布新增了以下功能："}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:["区域 ",(0,a.jsx)(s.code,{children:"list"}),"、",(0,a.jsx)(s.code,{children:"create"}),"、",(0,a.jsx)(s.code,{children:"delete"})," 和 ",(0,a.jsx)(s.code,{children:"rename"})]}),`
`,(0,a.jsxs)(s.li,{children:["设备 ",(0,a.jsx)(s.code,{children:"list"})," 和 ",(0,a.jsx)(s.code,{children:"assign"})]}),`
`,(0,a.jsxs)(s.li,{children:["事件 ",(0,a.jsx)(s.code,{children:"watch"})]}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"要获取它，请运行："}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsx)(s.code,{children:(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"$ pip3 install homeassistant-cli"})})})})}),`
`,(0,a.jsx)(s.p,{children:"在你配置好一些新东西之后，就可以像这样："}),`
`,(0,a.jsx)(s.p,{children:"创建一个区域："}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsxs)(s.code,{children:[(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"$ hass-cli area create Attic"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"-  id: 1"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"   type: result"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"   success: true"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"   result:"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"      area_id: 83977bdb16524579a856560925a791a7"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"      name: Attic"})})]})})}),`
`,(0,a.jsx)(s.p,{children:"列出你的所有区域："}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsxs)(s.code,{children:[(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"$ hass-cli area list"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"ID                                NAME"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"295afc88012341ecb897cd12d3fbc6b4  Bathroom"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"9e08d89203804d5db995c3d0d5dbd91b  Winter Garden"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"8816ee92b7b84f54bbb30a68b877e739  Office"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"e6ebd3e6f6e04b63a0e4a109b4748584  Kitchen"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"f7f5412a9f47436da669a537e0c0c10f  Livingroom"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"bc98c209249f452f8d074e8384780e15  Hallway"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"83977bdb16524579a856560925a791a7  Attic"})})]})})}),`
`,(0,a.jsx)(s.p,{children:"列出匹配模式的设备："}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsxs)(s.code,{children:[(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:'$ hass-cli device list "Kitchen.*Light*"'})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"ID                                NAME                      MODEL                    MANUFACTURER    AREA"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"f9cad07069c74d519fbe84811c91f1fb  Kitchen Light 2           LCT003                   Philips         e6ebd3e6f6e04b63a0e4a109b4748584"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"d02ec64623ae4407a80b903cbc061511  Kitchen Light 3           LCT003                   Philips         e6ebd3e6f6e04b63a0e4a109b4748584"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"820c9e511fce42ea92b228c18710aa56  Kitchen Light 1           LCT003                   Philips         e6ebd3e6f6e04b63a0e4a109b4748584"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"417dd42c0c764765aa29580d77b8b7ad  Kitchen Light 5           LCT003                   Philips         e6ebd3e6f6e04b63a0e4a109b4748584"})})]})})}),`
`,(0,a.jsxs)(s.p,{children:["与 ",(0,a.jsx)(s.code,{children:"entity list"})," 一样，你可以对结果进行过滤和管道处理，以获得有趣的信息。"]}),`
`,(0,a.jsx)(s.p,{children:"来做个清单统计怎么样？"}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsxs)(s.code,{children:[(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"$ hass-cli --no-headers --columns manufacturer,model device list | sort | uniq -c | sort -nr"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"10 IKEA of Sweden      TRADFRI bulb GU10 WS 400lm"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 8 Philips             SML001"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 7 LUMI                lumi.sensor_magnet.aq2"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 6 Sonos               Play:1"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 6 Philips             LTW012"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 6 Philips             LCT003"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 6 Philips             Hue color spot"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 6 Philips             Hue ambiance candle"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 5 Philips             LWG001"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 5 Philips             LCT012"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 5 Philips             Hue color candle"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 5 IKEA of Sweden      TRADFRI bulb E14 W op/ch 400lm"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 4 Sonos               One"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 4 Philips             RWL021"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 4 Philips             Hue color lamp"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 4 IKEA of Sweden      TRADFRI remote control"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 3 Philips             Hue lightstrip plus"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 3 OSRAM               Color temperature light"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 3 LUMI                lumi.vibration.aq1"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" 3 IKEA of Sweden      TRADFRI transformer 30W"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:" ...."})})]})})}),`
`,(0,a.jsx)(s.p,{children:"然后是我最喜欢的功能，将区域分配给设备："}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsx)(s.code,{children:(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:'$ hass-cli device assign Kitchen "Kitchen Light 2"'})})})})}),`
`,(0,a.jsx)(s.p,{children:"或者更强大的是，批量分配给匹配特定模式的任何实体："}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsxs)(s.code,{children:[(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:'$ hass-cli device assign --match "Kitchen" Kitchen'})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen table left'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen table right'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen left middle at window'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen front right at fridge'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen left back at hub'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen left back at bar'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen right back at sink'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen right middle at oven'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen Light 2'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  Successfully assigned 'Kitchen' to 'Kitchen Light 3'"})}),`
`,(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"  ...."})})]})})}),`
`,(0,a.jsx)(s.p,{children:"最后，作为一个小小的附加功能，你现在可以从 CLI 监听事件总线了："}),`
`,(0,a.jsx)(s.p,{children:"所有事件："}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsx)(s.code,{children:(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"$ hass-cli event watch"})})})})}),`
`,(0,a.jsx)(s.p,{children:"或特定事件："}),`
`,(0,a.jsx)(a.Fragment,{children:(0,a.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,a.jsx)(s.code,{children:(0,a.jsx)(s.span,{className:"line",children:(0,a.jsx)(s.span,{children:"$ hass-cli event watch call_service"})})})})}),`
`,(0,a.jsx)(s.p,{children:"目前输出的是原始 JSON，这一点将在未来的版本中改进。"}),`
`,(0,a.jsx)(s.p,{children:"包含社区错误修复在内的完整变更列表如下："}),`
`,(0,a.jsxs)(s.h2,{id:"变更内容",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#变更内容",children:"#"}),"变更内容"]}),`
`,(0,a.jsx)(s.p,{children:"新功能："}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:["设备、区域和事件支持 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/237ade81372d25bfb3655c6a9f10d4aa697cad2e",rel:"noopener noreferrer",target:"_blank",children:"237ade8"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["添加最小化的 dockerfile ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/2b00bd7e5b865775e7787c9cedf8d9c17d5f68cb",rel:"noopener noreferrer",target:"_blank",children:"2b00bd7"})," Ben Lebherz"]}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"错误修复："}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:["fix(entity): 在 entity get 中遵循 --columns ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/67397a102295381d5d9101a51764643a3668e1e6",rel:"noopener noreferrer",target:"_blank",children:"67397a1"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["修复服务调用的结果报告 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/14fc9527ec0861a7dd26e185f4937bf9aace7f07",rel:"noopener noreferrer",target:"_blank",children:"14fc952"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["移除 pyaml，yaml 改为仅使用 ruamel ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/df9f8c23fa9993f16c735159634f29d2a50e1a43",rel:"noopener noreferrer",target:"_blank",children:"df9f8c2"})," @maxandersen"]}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"次要修复："}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:["fix: 发布 0.5.0 版本 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/200a099d066f2f5b34cce986e29952f4b6bb6594",rel:"noopener noreferrer",target:"_blank",children:"200a099"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["fix: 符合 pep440 规范 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/98320f888b75c8a091c5d19b154cac5b2946ac7b",rel:"noopener noreferrer",target:"_blank",children:"98320f8"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["fix: 修复 lint 错误 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/eca26fa4c2ebd0637a75a221dc17af60210bd0b3",rel:"noopener noreferrer",target:"_blank",children:"eca26fa"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["fix: 修复 lint 错误 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/ffd23695cace01e872590fba06dedab63a56693f",rel:"noopener noreferrer",target:"_blank",children:"ffd2369"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["启用部署带 git 时间戳的构建 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/4b27a65a2ddab302d97253b677df55739696c6d7",rel:"noopener noreferrer",target:"_blank",children:"4b27a65"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["将 'master' 分支合并到 dev ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/caaf7b160f1bc7f7854d82ecdb35d0954c5e7ea8",rel:"noopener noreferrer",target:"_blank",children:"caaf7b1"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["添加 docker 参考 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/d3b64e886f2a3380e0c4dceb0ea5a5c7d8e7eedc",rel:"noopener noreferrer",target:"_blank",children:"d3b64e8"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["docs: 为区域、设备和事件监听添加文档 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/ee4f74af87ec810a135c66d0d193a14242213328",rel:"noopener noreferrer",target:"_blank",children:"ee4f74a"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["使 dockerfile 从源码构建 + entrypoint ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/b7f876420df65b07a6b2a99c0e7dc7635711c1cd",rel:"noopener noreferrer",target:"_blank",children:"b7f8764"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["修复 lint 问题 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/8bb0c9e4d62ff364f54e1561573e37c7517a46c9",rel:"noopener noreferrer",target:"_blank",children:"8bb0c9e"})," @fabaff"]}),`
`,(0,a.jsxs)(s.li,{children:["修复 lint 问题 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/58fdc835978f0448d43e43595379c32c161f3af3",rel:"noopener noreferrer",target:"_blank",children:"58fdc83"})," @fabaff"]}),`
`,(0,a.jsxs)(s.li,{children:["修复错误的类型注解 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/499b5449b0441b546ea48aff212754433457dbd5",rel:"noopener noreferrer",target:"_blank",children:"499b544"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["修复编辑器格式化 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/86d9bf8bf6bfb5bec1a9f28177c105f84912a91b",rel:"noopener noreferrer",target:"_blank",children:"86d9bf8"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["修复版本 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/3765a03ccf11f0865baa7e70937279bcaa245352",rel:"noopener noreferrer",target:"_blank",children:"3765a03"})," @maxandersen"]}),`
`,(0,a.jsxs)(s.li,{children:["修复版本标记 ",(0,a.jsx)(s.a,{href:"http://github.com/home-assistant/home-assistant-cli/commit/edbe4bf42e7d0993d68a367ca04ad80217aac395",rel:"noopener noreferrer",target:"_blank",children:"edbe4bf"})," @maxandersen"]}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"玩得开心！"}),`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.a,{href:"https://xam.dk/about",rel:"noopener noreferrer",target:"_blank",children:"Max Rydahl Andersen"})})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,a.jsx)(s,{...e,children:(0,a.jsx)(l,{...e})}):l(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-02-11-hass-cli-0-dot-5-area-entity-registry-and-event-cli.md"]={toc:[{id:"变更内容",text:"变更内容",depth:2}],title:"hass-cli 0.5：区域、设备注册表和事件 CLI",headingTitle:"hass-cli 0.5：区域、设备注册表和事件 CLI",frontmatter:{title:"hass-cli 0.5：区域、设备注册表和事件 CLI",description:"区域批量编辑！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"区域批量编辑！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(s,{},{default:c})}}]);