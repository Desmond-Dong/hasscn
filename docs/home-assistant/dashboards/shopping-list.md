---
title: 购物清单卡片
description: 面板视图在全屏宽度内显示单个卡片。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/todo/
  - title: 待办事项列表集成
  - docs: /integrations/local_todo/
  - title: 本地待办事项集成
search: false
---

# 购物清单卡片

注意：购物清单卡片已不再作为可从用户界面添加的卡片提供。请改用[待办事项列表卡片](/home-assistant/dashboards/todo-list/)。

购物清单卡片允许您添加、编辑、勾选和清除购物清单中的项目。

需要先设置[购物清单集成](/home-assistant/integrations/shopping_list/)。

此卡片的所有选项都可以通过用户界面进行配置。

## 将 购物清单卡片 添加到仪表盘

1. 在屏幕右上角，选择编辑 [mdi:edit] 按钮。
   - 如果这是您第一次编辑仪表盘，将会出现 **编辑仪表盘** 对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它将不再自动更新。
     - 一旦您接管了控制权，就无法让此特定仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 [mdi:dots-vertical] 菜单，然后选择 **接管控制**。
2. 在您的仪表盘中[添加卡片并自定义动作和功能](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

```yaml
type:
  required: true
  description: "`shopping-list`"
  type: string
title:
  required: false
  description: 购物清单的标题。
  type: string
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
```

### 示例

标题示例：

```yaml
type: shopping-list
title: shopping list
```
