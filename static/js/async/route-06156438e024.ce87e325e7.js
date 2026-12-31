"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["knp"],{ut(e,s,d){d.N(s);var h=d.r("X1"),i=d.r("l");function r(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(s.h1,{id:"jewish-calendar",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#jewish-calendar",children:"#"}),"Jewish Calendar"]}),`
`,(0,h.jsxs)(s.p,{children:[(0,h.jsx)(s.strong,{children:"犹太历（Jewish Calendar）"}),"集成通过多个传感器提供犹太历信息。"]}),`
`,(0,h.jsxs)(s.h2,{id:"配置",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,h.jsx)(s.p,{children:"要将 Jewish Calendar integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,h.jsx)(s.p,{children:(0,h.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=jewish_calendar",rel:"noopener noreferrer",target:"_blank",children:(0,h.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,h.jsxs)(s.details,{children:[`
`,(0,h.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,h.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[`
`,(0,h.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,h.jsxs)(s.li,{children:[`
`,(0,h.jsxs)(s.p,{children:["转到 ",(0,h.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,h.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,h.jsxs)(s.li,{children:[`
`,(0,h.jsxs)(s.p,{children:[`在右下角，选择
`,(0,h.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=jewish_calendar",rel:"noopener noreferrer",target:"_blank",children:(0,h.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,h.jsxs)(s.li,{children:[`
`,(0,h.jsxs)(s.p,{children:["搜索 ",(0,h.jsx)(s.strong,{children:"Jewish Calendar"})," 并选择它。"]}),`
`]}),`
`,(0,h.jsxs)(s.li,{children:[`
`,(0,h.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:(0,h.jsx)(s.code,{children:"Language"})}),"：用于希伯来字符（א' תשרי תשע\"ט）或英文字符（1 Tishrei 5779）的文本传感器所使用的语言。有效选项为 ",(0,h.jsx)(s.code,{children:"english"})," 和 ",(0,h.jsx)(s.code,{children:"hebrew"}),"。默认值为 ",(0,h.jsx)(s.code,{children:"english"}),"。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:(0,h.jsx)(s.code,{children:"Diaspora"})}),"：在计算每周读经篇目和节日时，将所在位置视为流散地（חוץ לארץ）。默认情况下会将位置视为以色列（一天 Yom Tov），设置为 true 则会显示第二天的 Yom Tov。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:(0,h.jsx)(s.code,{children:"Latitude, Longitude, Time Zone and Elevation"})}),"：允许您覆盖 Home Assistant 提供的默认位置信息以用于计算。"]}),`
`]}),`
`,(0,h.jsxs)(s.h2,{id:"配置选项",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,h.jsx)(s.p,{children:"该集成提供以下配置选项："}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:(0,h.jsx)(s.code,{children:"Minutes before sunset for candle lighting"})}),"：日落前多少分钟被视为点烛时间。在以色列，通常为 20、30 或 40 分钟，具体取决于您所在的位置。在以色列以外，习惯上使用 18 或 24。",(0,h.jsx)(s.em,{children:"默认设置为 18 分钟。"})]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:(0,h.jsx)(s.code,{children:"Minutes after sunset for Havdalah"})}),"：默认情况下，Havdalah 时间被视为太阳位于地平线以下 8.5 度的时刻。通过指定此偏移量，Havdalah 时间将计算为相对于日落的固定时间偏移。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:(0,h.jsx)(s.code,{children:"Daily events to display"})}),"：选择应在每日事件日历中显示的每日事件。默认显示希伯来历日期、日出、日落和天黑。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:(0,h.jsx)(s.code,{children:"Learning schedule to display"})}),"：选择应在学习日程日历中显示的学习日程。目前，Daf Yomi 是唯一可用的选项。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:(0,h.jsx)(s.code,{children:"Yearly events to display"})}),"：选择应在年度事件日历中显示的年度事件。默认显示节日、每周读经篇目、点烛和 Havdalah。您还可以添加数算俄梅珥（Omer count）。"]}),`
`]}),`
`,(0,h.jsxs)(s.h2,{id:"日历",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,h.jsxs)(s.p,{children:[(0,h.jsx)(s.strong,{children:"犹太历（Jewish Calendar）"}),"集成提供三个日历实体（entity），每个日历侧重于不同类型的犹太历事件。您可以通过集成的配置选项自定义每个日历中显示的事件类型。"]}),`
`,(0,h.jsxs)(s.h3,{id:"每日事件",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每日事件",children:"#"}),"每日事件"]}),`
`,(0,h.jsx)(s.p,{children:"每日事件日历显示每天发生的基于时间的事件，例如希伯来历日期和哈拉卡（halachic）祈祷时间。可以配置以下事件类型："}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Hebrew date"}),"：每天的希伯来历日期（例如，“1 Tishrei 5779”）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Alot Hashachar"}),"：哈拉卡黎明"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Netz Hachama"}),"：哈拉卡日出"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:'Sof Zman Shema (Gr"A)'}),'：根据 Gr"a 计算的诵读 Shema 的最晚时间']}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:'Sof Zman Shema (Mg"A)'}),'：根据 Mg"A 计算的诵读 Shema 的最晚时间']}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:'Sof Zman Tefilla (Gr"A)'}),'：根据 Gr"a 计算的 Tefilla 的最晚时间']}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:'Sof Zman Tefilla (Mg"A)'}),'：根据 Mg"A 计算的 Tefilla 的最晚时间']}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Chatzot Hayom"}),"：哈拉卡正午"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Mincha Gedola"}),"：Mincha 的最早时间"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Mincha Ketana"}),"：Mincha 的较佳时间"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Plag Hamincha"}),"：Plag Hamincha"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Shkia"}),"：日落"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"T'set Hakochavim"}),"：天黑（夜幕降临）"]}),`
`]}),`
`,(0,h.jsx)(s.p,{children:"默认显示希伯来历日期、日出（Netz Hachama）、日落（Shkia）和天黑（T'set Hakochavim）。"}),`
`,(0,h.jsxs)(s.h3,{id:"学习日程",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#学习日程",children:"#"}),"学习日程"]}),`
`,(0,h.jsxs)(s.p,{children:["学习日程日历显示每日学习日程。此日历",(0,h.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"，可以通过实体设置启用。可以配置以下事件类型："]}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Daf Yomi"}),"：根据 Daf Yomi 周期进行的每日塔木德学习页面"]}),`
`]}),`
`,(0,h.jsxs)(s.h3,{id:"年度事件",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#年度事件",children:"#"}),"年度事件"]}),`
`,(0,h.jsx)(s.p,{children:"年度事件日历显示与犹太历年相关的事件，例如节日和每周读经篇目。可以配置以下事件类型："}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Jewish holidays"}),"：犹太节日，包括 Rosh Hashana、Yom Kippur、Sukkot、Chanukah、Purim、Pesach、Shavuot 等"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Torah portion"}),"：每周读经篇目（Parshat Hashavua）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Omer count"}),"：在 Pesach 和 Shavuot 之间的 49 天内每日数算俄梅珥"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Candle lighting"}),"：根据您的位置和配置的偏移量计算的安息日和节日点烛时间事件"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.strong,{children:"Havdalah"}),"：根据您的位置和配置的偏移量计算的安息日和节日 Havdalah 时间事件"]}),`
`]}),`
`,(0,h.jsx)(s.p,{children:"默认显示节日、每周读经篇目、点烛和 Havdalah。数算俄梅珥可以通过配置选项添加。"}),`
`,(0,h.jsxs)(s.h2,{id:"传感器列表",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器列表",children:"#"}),"传感器列表"]}),`
`,(0,h.jsxs)(s.h3,{id:"数据传感器",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据传感器",children:"#"}),"数据传感器"]}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"date"}),"：显示今天的希伯来历日期。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"parshat_hashavua"}),"：显示每周读经篇目（parshat hashavu'a - פרשת השבוע）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"holiday"}),"：如果是节日，则显示节日名称 ",(0,h.jsx)(s.em,{children:"（更多信息见下文）"}),"。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"day_of_the_omer"}),"：一个整数传感器，指示俄梅珥数算的第几天（1-49），如果当前不是数算俄梅珥期间则为 0。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"daf_yomi"}),"：显示当天的 daf yomi 页面。"]}),`
`]}),`
`,(0,h.jsxs)(s.h3,{id:"时间传感器",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间传感器",children:"#"}),"时间传感器"]}),`
`,(0,h.jsx)(s.p,{children:(0,h.jsx)(s.em,{children:"注意：由于拉比们对计算不同时间的观点各异，我们对您在宗教事务上依赖这些计算不承担任何责任。"})}),`
`,(0,h.jsxs)(s.p,{children:["时间传感器的状态以 ISO8601 格式的 ",(0,h.jsx)(s.em,{children:"UTC 时间"})," 表示。"]}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"alot_hashachar"}),"：黎明的第一缕光（Alot Hashachar - עלות השחר）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"talit_and_tefillin"}),"：佩戴 tallit 和 tefillin 的最早时间（Misheyakir - משיכיר）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"hanetz_hachama"}),"：Shacharit 的最早时间（Hanetz Hachama - הנץ החמה）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"latest_time_for_shma_gr_a"}),'：根据 Gr"a 计算的诵读 Shma 的最晚时间。']}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"latest_time_for_shma_mg_a"}),'：根据 MG"A 计算的诵读 Shma 的最晚时间。']}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"latest_time_for_tefilla_gr_a"}),'：根据 Gr"a 计算的完整 shacharit 的最晚时间。']}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"latest_time_for_tefilla_mg_a"}),'：根据 MG"A 计算的完整 shacharit 的最晚时间。']}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"chatzot_hayom"}),"：一天的中点（Chatzot Hayom - חצות היום）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"mincha_gedola"}),"：Mincha 的最早时间（Mincha Gedola - מנחה גדולה）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"mincha_ketana"}),"：Mincha 的较佳最早时间（Mincha Ketana - מנחה קטנה）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"plag_hamincha"}),"：Plag Hamincha 的时间（פלג המנחה）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"shkia"}),"：日落（Shkiya - שקיעה）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"t_set_hakochavim"}),"：第一颗星星可见的时间（Tseit Hakochavim - צאת הכוכבים）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"t_set_hakochavim_3_stars"}),"：三颗星星可见的时间，主要用于 Havdalah"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"upcoming_shabbat_candle_lighting"}),"：当前安息日（如果当前是安息日）或即将到来的安息日的点烛时间。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"upcoming_shabbat_havdalah"}),"：当前安息日（如果当前是安息日）或即将到来的安息日的 Havdalah 时间。如果当前是三天的节日，此值",(0,h.jsx)(s.em,{children:"可能"}),"为 None（即，如果节日是周六/周日/周一，而今天是周六，则将没有 ",(0,h.jsx)(s.code,{children:"shabbat_havdalah"})," 值。详情请参阅 hdate 库中的注释。）"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"upcoming_candle_lighting"}),"：当前安息日或 Yom Tov，或即将到来的安息日或 Yom Tov 的点烛时间。例如，如果今天是周日，而 Rosh Hashana 是周一晚上至周三晚上，则此传感器报告的是周一晚上 Rosh Hashana 的点烛时间。这避免了在当前是 Yom Tov 期间触发点烛前自动化（automation）的情况。要始终获取安息日时间，请使用 ",(0,h.jsx)(s.code,{children:"upcoming_shabbat_candle_lighting"})," 传感器。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"upcoming_havdalah"}),"：当前安息日或 Yom Tov，或即将到来的安息日或 Yom Tov 的 Havdalah 时间。例如，如果今天是周日，而 Rosh Hashana 是周一晚上至周三晚上，则此传感器报告的是周三晚上 Rosh Hashana 的 Havdalah 时间。要始终获取安息日时间，请使用 ",(0,h.jsx)(s.code,{children:"upcoming_shabbat_havdalah"})," 传感器。"]}),`
`]}),`
`,(0,h.jsxs)(s.h3,{id:"二进制传感器",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,h.jsxs)(s.ul,{children:[`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"issur_melacha_in_effect"}),"：一个布尔传感器，指示当前是否禁止 melacha。当前是安息日或 Yom Tov 时值为 ",(0,h.jsx)(s.em,{children:"on"}),"，否则为 ",(0,h.jsx)(s.em,{children:"off"}),"。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"erev_shabbat_hag"}),"：一个布尔传感器，指示即将到来的是安息日或节日（Hag）。"]}),`
`,(0,h.jsxs)(s.li,{children:[(0,h.jsx)(s.code,{children:"motzei_shabbat_hag"}),"：一个布尔传感器，指示安息日或节日（Hag）已经结束。"]}),`
`]}),`
`,(0,h.jsxs)(s.h3,{id:"节日传感器",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#节日传感器",children:"#"}),"节日传感器"]}),`
`,(0,h.jsxs)(s.p,{children:["节日传感器包含 2 个属性：",(0,h.jsx)(s.em,{children:"type"})," 和 ",(0,h.jsx)(s.em,{children:"id"}),"。"]}),`
`,(0,h.jsxs)(s.p,{children:[(0,h.jsx)(s.em,{children:"id"})," 对于自动化非常有用，因为它不依赖于语言。"]}),`
`,(0,h.jsx)(s.p,{children:'在 Rosh Chodesh Tevet（它总是落在 Chanukah 期间），传感器将报告两个值："Rosh Chodesh, Chanukah"。'}),`
`,(0,h.jsx)(s.p,{children:'在以色列，在 Shvat 月 30 日，传感器将报告："Rosh Chodesh, Family day"。在 Tishrei 月 22 日，它将报告："Shmini Atzeret, Simchat Torah"。'}),`
`,(0,h.jsx)(s.p,{children:"以下是传感器已知的节日列表及其选定的类型："}),`

































































































































































































































































`,(0,h.jsxs)(s.table,{children:[(0,h.jsx)(s.thead,{children:(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.th,{children:"ID"}),(0,h.jsx)(s.th,{children:"English"}),(0,h.jsx)(s.th,{children:"Hebrew"}),(0,h.jsx)(s.th,{children:"Type"})]})}),(0,h.jsxs)(s.tbody,{children:[(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"erev_rosh_hashana"}),(0,h.jsx)(s.td,{children:"Erev Rosh Hashana"}),(0,h.jsx)(s.td,{children:"ערב ראש השנה"}),(0,h.jsx)(s.td,{children:"EREV_YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"rosh_hashana_i"}),(0,h.jsx)(s.td,{children:"Rosh Hashana I"}),(0,h.jsx)(s.td,{children:"א' ראש השנה"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"rosh_hashana_ii"}),(0,h.jsx)(s.td,{children:"Rosh Hashana II"}),(0,h.jsx)(s.td,{children:"ב' ראש השנה"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"tzom_gedaliah"}),(0,h.jsx)(s.td,{children:"Tzom Gedaliah"}),(0,h.jsx)(s.td,{children:"צום גדליה"}),(0,h.jsx)(s.td,{children:"FAST_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"erev_yom_kippur"}),(0,h.jsx)(s.td,{children:"Erev Yom Kippur"}),(0,h.jsx)(s.td,{children:'עיוה"כ'}),(0,h.jsx)(s.td,{children:"EREV_YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"yom_kippur"}),(0,h.jsx)(s.td,{children:"Yom Kippur"}),(0,h.jsx)(s.td,{children:"יום הכפורים"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"erev_sukkot"}),(0,h.jsx)(s.td,{children:"Erev Sukkot"}),(0,h.jsx)(s.td,{children:"ערב סוכות"}),(0,h.jsx)(s.td,{children:"EREV_YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"sukkot"}),(0,h.jsx)(s.td,{children:"Sukkot"}),(0,h.jsx)(s.td,{children:"סוכות"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"sukkot_ii"}),(0,h.jsx)(s.td,{children:"Sukkot II"}),(0,h.jsx)(s.td,{children:"שני של סוכות"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"hol_hamoed_sukkot"}),(0,h.jsx)(s.td,{children:"Hol hamoed Sukkot"}),(0,h.jsx)(s.td,{children:"חול המועד סוכות"}),(0,h.jsx)(s.td,{children:"HOL_HAMOED"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"hoshana_raba"}),(0,h.jsx)(s.td,{children:"Hoshana Raba"}),(0,h.jsx)(s.td,{children:"הושענא רבה"}),(0,h.jsx)(s.td,{children:"EREV_YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"shmini_atzeret"}),(0,h.jsx)(s.td,{children:"Shmini Atzeret"}),(0,h.jsx)(s.td,{children:"שמיני עצרת"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"simchat_torah"}),(0,h.jsx)(s.td,{children:"Simchat Torah"}),(0,h.jsx)(s.td,{children:"שמחת תורה"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"chanukah"}),(0,h.jsx)(s.td,{children:"Chanukah"}),(0,h.jsx)(s.td,{children:"חנוכה"}),(0,h.jsx)(s.td,{children:"MELACHA_PERMITTED_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"rabin_memorial_day"}),(0,h.jsx)(s.td,{children:"Yitzhak Rabin memorial day"}),(0,h.jsx)(s.td,{children:"יום הזכרון ליצחק רבין"}),(0,h.jsx)(s.td,{children:"MEMORIAL_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"asara_btevet"}),(0,h.jsx)(s.td,{children:"Asara B'Tevet"}),(0,h.jsx)(s.td,{children:"צום עשרה בטבת"}),(0,h.jsx)(s.td,{children:"FAST_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"tu_bshvat"}),(0,h.jsx)(s.td,{children:"Tu B'Shvat"}),(0,h.jsx)(s.td,{children:'ט"ו בשבט'}),(0,h.jsx)(s.td,{children:"MINOR_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"family_day"}),(0,h.jsx)(s.td,{children:"Family Day"}),(0,h.jsx)(s.td,{children:"יום המשפחה"}),(0,h.jsx)(s.td,{children:"ISRAEL_NATIONAL_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"memorial_day_unknown"}),(0,h.jsx)(s.td,{children:"Memorial day for fallen whose place of burial is unknown"}),(0,h.jsx)(s.td,{children:"יום הזיכרון לחללי מערכות ישראל שמקום קבורתם לא נודע"}),(0,h.jsx)(s.td,{children:"MEMORIAL_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"taanit_esther"}),(0,h.jsx)(s.td,{children:"Ta'anit Esther"}),(0,h.jsx)(s.td,{children:"תענית אסתר"}),(0,h.jsx)(s.td,{children:"FAST_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"purim"}),(0,h.jsx)(s.td,{children:"Purim"}),(0,h.jsx)(s.td,{children:"פורים"}),(0,h.jsx)(s.td,{children:"MELACHA_PERMITTED_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"shushan_purim"}),(0,h.jsx)(s.td,{children:"Shushan Purim"}),(0,h.jsx)(s.td,{children:"שושן פורים"}),(0,h.jsx)(s.td,{children:"MELACHA_PERMITTED_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"erev_pesach"}),(0,h.jsx)(s.td,{children:"Erev Pesach"}),(0,h.jsx)(s.td,{children:"ערב פסח"}),(0,h.jsx)(s.td,{children:"EREV_YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"pesach"}),(0,h.jsx)(s.td,{children:"Pesach"}),(0,h.jsx)(s.td,{children:"פסח"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"pesach_ii"}),(0,h.jsx)(s.td,{children:"Pesach II"}),(0,h.jsx)(s.td,{children:"שני של פסח"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"hol_hamoed_pesach"}),(0,h.jsx)(s.td,{children:"Hol hamoed Pesach"}),(0,h.jsx)(s.td,{children:"חול המועד פסח"}),(0,h.jsx)(s.td,{children:"HOL_HAMOED"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"pesach_vii"}),(0,h.jsx)(s.td,{children:"Pesach VII"}),(0,h.jsx)(s.td,{children:"שביעי פסח"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"pesach_viii"}),(0,h.jsx)(s.td,{children:"Pesach VIII"}),(0,h.jsx)(s.td,{children:"אחרון של פסח"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"yom_hashoah"}),(0,h.jsx)(s.td,{children:"Yom HaShoah"}),(0,h.jsx)(s.td,{children:"יום השואה"}),(0,h.jsx)(s.td,{children:"MEMORIAL_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"yom_hazikaron"}),(0,h.jsx)(s.td,{children:"Yom HaZikaron"}),(0,h.jsx)(s.td,{children:"יום הזכרון"}),(0,h.jsx)(s.td,{children:"MEMORIAL_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"yom_haatzmaut"}),(0,h.jsx)(s.td,{children:"Yom HaAtzma'ut"}),(0,h.jsx)(s.td,{children:"יום העצמאות"}),(0,h.jsx)(s.td,{children:"MODERN_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"lag_bomer"}),(0,h.jsx)(s.td,{children:"Lag B'Omer"}),(0,h.jsx)(s.td,{children:'ל"ג בעומר'}),(0,h.jsx)(s.td,{children:"MINOR_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"yom_yerushalayim"}),(0,h.jsx)(s.td,{children:"Yom Yerushalayim"}),(0,h.jsx)(s.td,{children:"יום ירושלים"}),(0,h.jsx)(s.td,{children:"MODERN_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"erev_shavuot"}),(0,h.jsx)(s.td,{children:"Erev Shavuot"}),(0,h.jsx)(s.td,{children:"ערב שבועות"}),(0,h.jsx)(s.td,{children:"EREV_YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"shavuot"}),(0,h.jsx)(s.td,{children:"Shavuot"}),(0,h.jsx)(s.td,{children:"שבועות"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"shavuot_ii"}),(0,h.jsx)(s.td,{children:"Shavuot II"}),(0,h.jsx)(s.td,{children:"שני של שבועות"}),(0,h.jsx)(s.td,{children:"YOM_TOV"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"tzom_tammuz"}),(0,h.jsx)(s.td,{children:"Tzom Tammuz"}),(0,h.jsx)(s.td,{children:"צום שבעה עשר בתמוז"}),(0,h.jsx)(s.td,{children:"FAST_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"zeev_zhabotinsky_day"}),(0,h.jsx)(s.td,{children:"Zeev Zhabotinsky day"}),(0,h.jsx)(s.td,{children:"יום זאב ז'בוטינסקי"}),(0,h.jsx)(s.td,{children:"MEMORIAL_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"tisha_bav"}),(0,h.jsx)(s.td,{children:"Tish'a B'Av"}),(0,h.jsx)(s.td,{children:"תשעה באב"}),(0,h.jsx)(s.td,{children:"FAST_DAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"tu_bav"}),(0,h.jsx)(s.td,{children:"Tu B'Av"}),(0,h.jsx)(s.td,{children:'ט"ו באב'}),(0,h.jsx)(s.td,{children:"MINOR_HOLIDAY"})]}),(0,h.jsxs)(s.tr,{children:[(0,h.jsx)(s.td,{children:"rosh_chodesh"}),(0,h.jsx)(s.td,{children:"Rosh Chodesh"}),(0,h.jsx)(s.td,{children:"ראש חודש"}),(0,h.jsx)(s.td,{children:"ROSH_CHODESH"})]})]})]}),`
`,(0,h.jsxs)(s.h2,{id:"动作列表",children:[(0,h.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,h.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,h.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,h.jsx)(s,{...e,children:(0,h.jsx)(r,{...e})}):r(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fjewish_calendar.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"日历",text:"日历",depth:2},{id:"每日事件",text:"每日事件",depth:3},{id:"学习日程",text:"学习日程",depth:3},{id:"年度事件",text:"年度事件",depth:3},{id:"传感器列表",text:"传感器列表",depth:2},{id:"数据传感器",text:"数据传感器",depth:3},{id:"时间传感器",text:"时间传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"节日传感器",text:"节日传感器",depth:3},{id:"动作列表",text:"动作列表",depth:2}],title:"Jewish Calendar",headingTitle:"Jewish Calendar",frontmatter:{title:"Jewish Calendar",ha_release:.79,ha_domain:"jewish_calendar",ha_category:["Calendars & to-dos"],ha_iot_class:"calculated",ha_config_flow:!0,ha_codeowners:["@tsvi"],ha_platforms:["binary_sensor","calendar","diagnostics","sensor"],description:"在 Home Assistant 中集成犹太历（Jewish Calendar）集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成犹太历（Jewish Calendar）集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},d.d(s,{},{default:n})}}]);