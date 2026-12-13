---
type: card
title: 图片卡片
sidebar_label: 图片
description: 图片卡片允许您设置一张图片，用于导航到界面中的各种路径或执行某个动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /dashboards/actions/
  - title: 卡片动作
  - docs: /integrations/frontend/
  - title: 主题
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
search: false
---

# 图片卡片

图片卡片允许您设置一张图片，用于导航到界面中的各种路径或执行某个动作。

<p class='img'>
<img src='/home-assistant/images/dashboards/picture.png' alt='图片卡片截图'>
图片卡片截图。
</p>

## 将 图片卡片 添加到您的仪表盘

1. 要添加卡片，请按照[从视图添加卡片](/home-assistant/dashboards/cards/#to-add-a-card-from-a-view)中的步骤 1-4 操作。
   - 在步骤 2 中，在**按卡片**选项卡上，选择 图片卡片。

2. 添加图片：

   - **上传图片**允许您从用于显示 Home Assistant UI 的系统中选择图像。
   - **本地路径**允许您选择存储在 Home Assistant 上的图像。例如：`/homeassistant/images/lights_view_background_image.jpg`。
     - 要将图像存储在 Home Assistant 上，您需要[配置对文件的访问权限](/home-assistant/common-tasks/os/#configuring-access-to-files)，例如通过 [Samba](/home-assistant/common-tasks/os/#installing-and-using-the-samba-share-app) 或 [Studio Code Server](/home-assistant/common-tasks/os/#installing-and-using-the-studio-code-server-app) 应用（以前称为附加组件）。
   - **web URL** 允许您使用来自网络的图像。例如 `https://www.home-assistant.io/images/frontpage/assist_wake_word.png`.

3. 定义 图片卡片 特有的参数。
   - 有关具体设置的说明，请参阅 YAML 配置下的描述。
   - 它们同样适用于 UI。
4. 保存您的更改。

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

```yaml
type:
  required: true
  description: "`picture`"
  type: string
image:
  required: true
  description: "图片的 URL。如果您想在 Home Assistant 安装中存储图片，请参阅[文件托管文档](/home-assistant/integrations/http/#hosting-files)。存储文件后，使用 `/local` 路径，例如 `/local/filename.jpg`。要使用现有[媒体](/home-assistant/integrations/media_source/)目录中的图片，请提供完整的媒体源标识符（参见示例）。"
  type: string
image_entity:
  required: false
  description: 要显示的图片或人员实体（entity）。
  type: string
alt_text:
  required: false
  description: 图片的替代文本。这对使用辅助技术的用户是必需的。[W3C 图片教程](https://www.w3.org/WAI/tutorials/images/)提供了编写替代文本的简单指南。
  type: string
theme:
  required: false
  description: 使用任何已加载的主题来覆盖此卡片当前使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
tap_action:
  required: false
  description: 点击卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#tap-action)。
  type: map
hold_action:
  required: false
  description: 点击并按住卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
```

### 示例

跳转到另一个视图：

```yaml
type: picture
image: /local/home.jpg
tap_action:
  action: navigate
  navigation_path: /lovelace/home
```

有关如何设置自定义 ID，请查看[视图](/home-assistant/dashboards/views/)设置。

使用动作切换实体：

```yaml
type: picture
image: /local/light.png
tap_action:
  action: perform-action
  perform_action: light.toggle
  data:
    entity_id: light.ceiling_lights
```

显示[媒体](/home-assistant/integrations/media_source/)目录中的图片：

```yaml
type: picture
image: media-source://media_source/local/test.jpg
```
