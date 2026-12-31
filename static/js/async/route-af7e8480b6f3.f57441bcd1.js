"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["pno"],{Dto(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),a=i.r("A");function l(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"habitica",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#habitica",children:"#"}),"Habitica"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Habitica"})," 集成让您可以在 Home Assistant 中监控来自 ",(0,r.jsx)(e.a,{href:"https://habitica.com/",rel:"noopener noreferrer",target:"_blank",children:"Habitica"})," 的冒险者进度和属性，并无缝集成您的待办事项、每日任务以及更多内容。"]}),`
`,(0,r.jsxs)(e.h2,{id:"关于-habitica",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-habitica",children:"#"}),"关于 Habitica"]}),`
`,(0,r.jsx)(e.p,{children:"Habitica 是一款游戏化任务管理器和习惯追踪器，它将您的日常目标和待办事项变成角色扮演游戏，帮助您在赚取奖励和提升角色等级的同时保持积极和高效。"}),`
`,(0,r.jsxs)(e.h2,{id:"如何使用此集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何使用此集成",children:"#"}),"如何使用此集成"]}),`
`,(0,r.jsx)(e.p,{children:"Habitica 集成让您可以自动化任务管理，例如在电器完成工作时创建待办事项，或使用智能传感器将每日任务标记为完成。您可以在 Home Assistant 仪表盘中可视化任务和属性，或为到期任务创建通知，让您保持条理并紧跟目标。"}),`
`,(0,r.jsxs)(e.h2,{id:"habitica-集成的前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#habitica-集成的前提条件",children:"#"}),"Habitica 集成的前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要设置 Habitica 集成，您必须首先拥有一个有效的 Habitica 账户。您可以在 ",(0,r.jsx)(e.a,{href:"https://habitica.com/",rel:"noopener noreferrer",target:"_blank",children:"Habitica.com"})," 注册账户。"]}),`
`,(0,r.jsxs)(e.li,{children:[`在 Home Assistant 的设置过程中，您可以在两种登录选项之间进行选择：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["“Login to Habitica”，允许您使用",(0,r.jsx)(e.em,{children:"用户名"}),"或",(0,r.jsx)(e.em,{children:"电子邮箱"}),"和",(0,r.jsx)(e.em,{children:"密码"}),"登录。"]}),`
`,(0,r.jsxs)(e.li,{children:["“Login to other instances”，需要您的 ",(0,r.jsx)(e.code,{children:"User ID"})," 和 ",(0,r.jsx)(e.code,{children:"API Token"}),"。",(0,r.jsx)(e.code,{children:"User ID"})," 和 ",(0,r.jsx)(e.code,{children:"API Token"})," 可以通过登录您的 Habitica 账户，进入 ",(0,r.jsx)(e.strong,{children:"Settings"})," 菜单并选择 ",(0,r.jsx)(e.strong,{children:"Site Data"})," 来获取。"]}),`
`,(0,r.jsxs)(e.li,{children:["此外，您还需要提供您想要连接的 Habitica 实例的 URL；默认 URL 为 ",(0,r.jsx)(e.code,{children:"https://habitica.com"}),"，但如果您使用的是其他 Habitica 实例或自托管实例，则可以指定不同的 URL。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Habitica service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=habitica",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=habitica",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Habitica"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"登录-habitica",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#登录-habitica",children:"#"}),"登录 Habitica"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:'"Email or username"'})}),"：用于将 Home Assistant 连接到您的 Habitica 账户的电子邮箱或用户名（区分大小写）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：用于将 Home Assistant 连接到 Habitica 的账户密码"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"高级配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高级配置",children:"#"}),"高级配置"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您选择“",(0,r.jsx)(e.strong,{children:"Login to other instances"}),"”，将会看到以下配置选项："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:'"User ID"'})}),"：您的 Habitica 账户的 User ID（",(0,r.jsxs)(e.em,{children:["参见",(0,r.jsx)(e.a,{href:"#prerequisites-for-habitica-integration",children:"前提条件"})]}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"API Token"})}),"：Habitica 账户的 API Token（",(0,r.jsxs)(e.em,{children:["参见",(0,r.jsx)(e.a,{href:"#prerequisites-for-habitica-integration",children:"前提条件"})]}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"URL"})}),"：要连接的 Habitica 安装的 URL。默认为 ",(0,r.jsx)(e.code,{children:"https://habitica.com"}),"（",(0,r.jsxs)(e.em,{children:["参见",(0,r.jsx)(e.a,{href:"#prerequisites-for-habitica-integration",children:"前提条件"})]}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Verify SSL certificate"})}),"：启用 SSL 证书验证以确保安全连接。仅在连接到使用自签名证书的 Habitica 实例时才禁用"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Class"}),"：显示您角色的职业（战士、盗贼、治疗师或法师）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Display name"}),"：显示角色的显示名称。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Experience"}),"：显示角色当前的经验值（例如，“144 XP”）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Gold"}),"：显示您的角色拥有的金币数量（例如，“22.29 GP”）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Health"}),"：显示角色当前的生命值（例如，“42 HP”）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Level"}),"：显示角色当前的等级。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Mana"}),"：显示您的角色当前的法力值（例如，“61 MP”）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Max. mana"}),"：显示您的角色在当前等级可以拥有的最大法力值（例如，“70 MP”）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Next level"}),"：显示达到下一级所需的经验值（例如，“440 XP”）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Gems"}),"：显示您的 Habitica 角色当前拥有的宝石总数，用于购买物品和自定义。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Mystic hourglasses"}),"：显示作为订阅者获得的神秘沙漏数量，可用于兑换过去活动的专属物品。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Strength, intelligence, constitution, perception"}),"：显示您角色的属性点（stats）。传感器的属性提供了来自等级、战斗装备、职业装备加成、分配和增益的贡献明细。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Eggs"}),"：显示您库存中的蛋的总数。传感器的属性提供了每种蛋的类型和数量的详细列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Pet food"}),"：显示可用食物的总量。传感器的属性列出了每种食物类型及其数量。喂给您的宠物，它们可能会成长为健壮的坐骑。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Saddles"}),"：显示拥有的鞍具数量，用于立即将宠物提升为坐骑。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Hatching potions"}),"：显示可用的孵化药水的总数。传感器的属性详细列出了每种药水的类型和数量。将它们倒在蛋上即可孵化宠物。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Quest scrolls"}),"：显示您库存中的任务卷轴总数。传感器的属性中提供了每种任务卷轴及其数量的列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Pending damage"}),"：当天通过完成任务累积的总伤害。任务首领将在当天结束时受到此数量的攻击。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Pending quest items"}),"：当天完成任务时找到的任务物品。总数将在当天结束时计入任务目标。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Last check-in"}),"：用户上次签到的时间。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Pending quest invitation"}),"：表示您是否有等待回复的任务邀请。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"图像",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像",children:"#"}),"图像"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Avatar"}),"：显示您角色的当前头像（注意：目前不支持动态头像，将显示为静态图像）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"待办事项列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#待办事项列表",children:"#"}),"待办事项列表"]}),`
`,(0,r.jsx)(e.p,{children:"以下 Habitica 任务可作为 Home Assistant 中的待办事项列表使用。您可以添加、删除、编辑和勾选已完成的任务"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"To-Do's"}),"：显示活动和已完成的待办事项的综合列表。每个待办事项都包含其到期日期（如适用），让您可以无缝地勾选、编辑、删除它们并创建新的待办事项。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Dailies"}),"：显示今天或未来需要完成的每日任务。昨天完成的任务在新的一天开始之前仍可以被标记为“yesterdailies”。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"日历",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历",children:"#"}),"日历"]}),`
`,(0,r.jsx)(e.p,{children:"将创建以下 日历："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"To-Do calendar"}),"：列出所有活动待办任务的到期日期。此日历上的每个事件代表一个设置了到期日期的待办事项，便于跟踪即将到来的截止日期并做出相应计划。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Dailies calendar"}),"：显示今天已安排且仍然活动的所有每日任务。它还显示为未来日期安排的所有任务，帮助您保持条理并跟踪即将到来的日常事务。如果今天有未完成的任务，日历传感器将处于活动状态，并显示下一个到期的每日任务（如果当天有多个任务到期，则根据排序顺序）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"To-Do reminders calendar"}),"：列出与您在 Habitica 中的待办事项相关联的提醒事件，帮助您跟踪特定待办事项的通知预计何时出现。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Dailies reminders calendar"}),"：显示与您的 Habitica 每日任务相关联的提醒事件，确保您知道每日任务的通知何时会出现。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"按钮控件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮控件",children:"#"}),"按钮控件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Start my day"}),"：启动 Habitica 中的每日例行操作，包括重置您的每日任务、结算未完成每日任务和任务首领造成的伤害、习惯调整、增益过期，以及根据已完成的每日任务恢复法力。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Revive from death"}),"：允许您的角色在 Habitica 中从死亡中复活。复活后，HP 将完全恢复，但您的角色将失去所有金币、1 个等级、所有经验值、1 个属性点和 1 件装备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Buy a health potion"}),"：允许您的角色在 Habitica 中购买生命药水。购买后立即使用，花费 25 GP 恢复 15 HP。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Allocate all stat points"}),"：根据之前设置的自动分配方法分配所有未分配的属性点。如果未设置方法，则所有点数将分配给力量（STR）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"职业技能按钮控件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#职业技能按钮控件",children:"#"}),"职业技能按钮控件"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您已解锁职业系统，则根据您选择的职业，将可以使用施放玩家和队伍技能的按钮控件。有关任务技能，请参见",(0,r.jsxs)(e.a,{href:"#action-cast-skill",children:["动作 ",(0,r.jsx)(e.code,{children:"habitica.cast_skill"})]})]}),`
`,(0,r.jsxs)(e.h3,{id:"法师",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#法师",children:"#"}),"法师"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Ethereal surge"}),"：您牺牲法力，使队伍中除其他法师外的其他成员获得 MP。（基于：INT）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Earthquake"}),"：您的精神力量震撼大地，并为您的队伍增加智力增益。（基于：未增益的 INT）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Chilling frost"}),"：施放一次，冰冻您所有的连续记录，使它们明天不会重置为零。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"战士",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#战士",children:"#"}),"战士"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Defensive stance"}),"：您低身蹲伏，获得体质增益。（基于：未增益的 CON）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Valorous presence"}),"：您的英勇为整个队伍增加力量增益。（基于：未增益的 STR）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Intimidating gaze"}),"：您凶狠的凝视为整个队伍增加体质增益。（基于：未增益的 CON）"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"盗贼",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#盗贼",children:"#"}),"盗贼"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Tools of the trade"}),"：您的狡猾天赋为整个队伍增加感知增益。（基于：未增益的 PER）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Stealth"}),"：每施放一次，您的一些未完成的每日任务今晚将不会造成伤害。它们的连续记录和颜色不会改变。（基于：PER）"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"治疗师",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#治疗师",children:"#"}),"治疗师"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Healing light"}),"：闪耀的光芒恢复您的生命值。（基于：CON 和 INT）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Searing brightness"}),"：一阵光芒使您的任务变得更蓝/更不红。（基于：INT）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Protective aura"}),"：您通过为队伍增加体质增益来保护他们。（基于：未增益的 CON）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Blessing"}),"：您的安抚法术恢复整个队伍的生命值。（基于：CON 和 INT）"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"开关控件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关控件",children:"#"}),"开关控件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Rest in the Inn"}),"：启用后，允许您的角色在 Habitica 的旅店休息，暂停每日任务和任务首领造成的伤害。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"通知器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知器",children:"#"}),"通知器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Party chat"}),"：向您的队伍群聊发送消息。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Private message"}),"：向单个队伍成员发送私信。会为您的队伍的每个成员创建一个单独的 notify 实体。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"队伍",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#队伍",children:"#"}),"队伍"]}),`
`,(0,r.jsx)(e.p,{children:"如果您是某个队伍的成员，该集成会创建一个包含这些实体的设备。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Boss health"}),"：任务首领的总生命值。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Boss health remaining"}),"：任务首领的剩余生命值。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Collected quest items"}),"：显示收集的物品总数。属性包括每种所需物品类型的明细，同时显示已收集和所需的数量。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Group leader"}),"：您队伍队长的用户名。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Member count"}),"：您队伍当前的成员数量。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Quest"}),"：显示您的队伍当前正在进行的任务名称。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Quest boss"}),"：您的队伍当前正在对抗的敌人的名称和图像。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Boss rage"}),"：当任务参与者未完成每日任务时累积的怒气。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Boss rage limit break"}),"：任务首领可以拥有的最大怒气。一旦达到此上限，首领将释放其怒气技能。"]}),`
`]}),`
`,(0,r.jsx)(a.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
某些实体仅在您处于首领任务或收集任务时才可用。`})}),`
`,(0,r.jsxs)(e.h3,{id:"关注您的队友",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关注您的队友",children:"#"}),"关注您的队友"]}),`
`,(0,r.jsxs)(e.p,{children:["您可以将队伍成员添加到 Home Assistant，以便关注队友的生命值和其他关键属性。要添加队伍成员，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=habitica",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integration.svg",alt:"Open Settings > Devices & services > Habitica in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"[mdi:plus] Add party member"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"当您添加某人时，Home Assistant 会创建一个包含以下实体的新条目："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Sensors"}),"：职业、显示名称、生命值、法力值、最大法力值、经验值、下一级、力量、智力、体质和感知。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Image"}),"：头像"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["有关这些实体的详细信息，请参见上文 ",(0,r.jsx)(e.a,{href:"#sensors",children:(0,r.jsx)(e.strong,{children:"Sensors"})})," 和 ",(0,r.jsx)(e.a,{href:"#image",children:(0,r.jsx)(e.strong,{children:"Image"})})," 下的描述。"]}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"自动化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,r.jsx)(e.p,{children:"通过这些 Habitica 自动化示例开始使用，每个示例都配有即用型蓝图！"}),`
`,(0,r.jsxs)(e.h3,{id:"自动接受任务邀请",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动接受任务邀请",children:"#"}),"自动接受任务邀请"]}),`
`,(0,r.jsx)(e.p,{children:"自动接受来自您的 Habitica 队伍的任务邀请，并创建持久通知，在任务成功接受时通知您。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.habitica_pending_quest_invitation"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" habitica.accept_quest"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      config_entry"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" config_entry_id"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    response_variable"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" action_response"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.persistent_notification"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" You have been invited to a quest!"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        ![{{action_response["key"]}}](https://habitica-assets.s3.amazonaws.com/mobileApp/images/inventory_quest_scroll_{{action_response["key"]}}.png)'})}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        The invitation has been accepted, and the quest {% if"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        action_response["active"] %}has already started{% else %}is waiting'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        for other party members to join{% endif %}."})})]})})}),`
`]}),`
`,(0,r.jsx)(a.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
创建自动化时，请注意`,(0,r.jsx)(e.a,{href:"#known-limitations",children:"速率限制"}),"。频繁的触发器或多个并发自动化可能会很快超过允许的请求数量。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"创建empty-the-dishwasher待办事项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建empty-the-dishwasher待办事项",children:"#"}),"创建“Empty the dishwasher”待办事项"]}),`
`,(0,r.jsx)(e.p,{children:"当洗碗机完成其工作周期时，自动创建一个 Habitica 待办事项。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.dishwasher"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" todo.add_item"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      item"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Empty the dishwasher 🥣🍽️"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      due_date"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{now().date()}}"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Empty the clean dishes from the dishwasher and load any dirty dishes that are waiting."'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" todo.habitica_to_dos"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"完成-habitica-每日任务列表中的刷牙任务",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完成-habitica-每日任务列表中的刷牙任务",children:"#"}),"完成 Habitica 每日任务列表中的刷牙任务"]}),`
`,(0,r.jsx)(e.p,{children:"当检测到您使用牙刷时，自动将您早晨和晚上的刷牙每日任务标记为完成。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.oralb_toothbrush_state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "running"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      hours"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      seconds"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" # Time delay for debouncing to avoid false triggers"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"choose"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            after"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "05:00:00"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            before"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "12:00:00"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        sequence"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" todo.update_item"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              item"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Brush your teeth in the morning 🪥"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              status"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" completed"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" todo.habitica_dailies"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            after"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "18:00:00"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            before"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "23:59:00"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        sequence"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" todo.update_item"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              item"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Brush your teeth before bed 🪥"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              status"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" completed"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" todo.habitica_dailies"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:`此集成每 60 秒与 Habitica 同步一次，以保持您自己的数据为最新。
队伍数据（包括您添加为子条目的任何队伍成员）每 15 分钟刷新一次。`}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(e.p,{children:"Habitica 对第三方应用程序实施每分钟 30 个请求的速率限制，该限制共同适用于您使用的所有工具和集成。"}),`
`,(0,r.jsx)(e.p,{children:"此集成执行以下请求："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"每次数据更新 3 个请求（每 60 秒）。"}),`
`,(0,r.jsx)(e.li,{children:"每个动作 1 个请求，例如执行技能或与待办事项和每日任务交互。"}),`
`,(0,r.jsx)(e.li,{children:"动作后 5 秒额外 1 个请求，以将数据与 Habitica 同步。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"请牢记这些限制，以避免超出 Habitica 的请求配额。我们正在努力优化集成并减少其发出的请求数量。"}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.p,{children:["Habitica 集成依赖有效的互联网连接来与 ",(0,r.jsx)(e.strong,{children:"Habitica"})," 通信。如果遇到问题，请验证您的网络连接是否稳定。此外，Habitica 服务本身可能会出现停机，无论是意外的还是由于计划内的维护。在这充满不确定性和挑战的艰难时刻，当命运考验您的决心时，请从社区维护的 Habitica wiki 上的 ",(0,r.jsx)(e.a,{href:"https://habitica.fandom.com/wiki/Outage_Instructions",rel:"noopener noreferrer",target:"_blank",children:"Habitica Outage Instructions"})," 寻求指引——这是曾经历过此类考验的冒险者们分享的智慧。"]}),`
`,(0,r.jsxs)(e.p,{children:["无论如何，在报告问题时，请启用",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志记录"}),"，重启集成，并在问题再次出现时立即停止调试日志记录（",(0,r.jsx)(e.em,{children:"调试日志文件将自动开始下载"}),"）。此外，如果仍然可行，请同时下载",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断"}),"数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"可以按照以下步骤移除此集成："}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhabitica.md"]={toc:[{id:"关于-habitica",text:"关于 Habitica",depth:2},{id:"如何使用此集成",text:"如何使用此集成",depth:2},{id:"habitica-集成的前提条件",text:"Habitica 集成的前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"登录-habitica",text:"登录 Habitica",depth:3},{id:"高级配置",text:"高级配置",depth:3},{id:"传感器",text:"传感器",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"图像",text:"图像",depth:2},{id:"待办事项列表",text:"待办事项列表",depth:2},{id:"日历",text:"日历",depth:2},{id:"按钮控件",text:"按钮控件",depth:2},{id:"职业技能按钮控件",text:"职业技能按钮控件",depth:2},{id:"法师",text:"法师",depth:3},{id:"战士",text:"战士",depth:3},{id:"盗贼",text:"盗贼",depth:3},{id:"治疗师",text:"治疗师",depth:3},{id:"开关控件",text:"开关控件",depth:2},{id:"通知器",text:"通知器",depth:2},{id:"队伍",text:"队伍",depth:2},{id:"关注您的队友",text:"关注您的队友",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"自动化",text:"自动化",depth:2},{id:"自动接受任务邀请",text:"自动接受任务邀请",depth:3},{id:"创建empty-the-dishwasher待办事项",text:"创建“Empty the dishwasher”待办事项",depth:3},{id:"完成-habitica-每日任务列表中的刷牙任务",text:"完成 Habitica 每日任务列表中的刷牙任务",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Habitica",headingTitle:"Habitica",frontmatter:{title:"Habitica",ha_release:.78,ha_domain:"habitica",related:[{docs:"/integrations/todo"},{title:"待办事项列表集成文档"},{docs:"/integrations/#to-do-list"},{title:"待办事项列表集成列表"},{docs:"/dashboards/todo-list/"},{title:"待办事项列表卡片"},{url:"https://habitica.com/"},{title:"Habitica"}],ha_integration_type:"service",ha_category:["Calendars & to-dos"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@tr4nt0r"],ha_platforms:["binary_sensor","button","calendar","diagnostics","image","notify","sensor","switch","todo"],description:"在 Home Assistant 中启用 Habitica 支持的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中启用 Habitica 支持的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);