---
title: 清理未使用的镜像
action: portainer.prune_images
domain: portainer
description: 从 Portainer 端点中移除未使用的镜像。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - portainer.prune_build_cache
  - portainer.recreate_container
search: false
---

# 清理未使用的镜像

**Portainer: 清理未使用的镜像**动作会从 Portainer 端点中移除未使用的镜像，以释放磁盘空间。您可以将清理范围限制为至少在一段时间内未使用的镜像，或仅清理悬空（dangling）镜像。

只有管理员才能运行此动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中清理镜像：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当（When）**部分添加触发器。脚本不需要触发器。
4. 在**然后执行（Then do）**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Portainer: 清理未使用的镜像**。
6. 选择要清理镜像的**端点（Endpoint）**。
7. 可选：设置保留多久之前的镜像，以及是否仅清理悬空镜像。
8. 选择**保存**。

此动作不支持目标。在 UI 中，您通过**端点（Endpoint）**字段选择端点，而不是选择区域、设备、实体或标签。

### UI 中的选项

- **`Endpoint`**（必需）：要清理镜像的端点。
- **`Until`**（可选）：仅清理至少在此时间长度内未使用的镜像。如果未提供，则清理所有未使用的镜像。
- **`Dangling`**（可选）：仅清理悬空镜像。未设置时，将清理所有未使用的镜像。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `portainer.prune_images`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: portainer.prune_images
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    until:
      hours: 24
    dangling: true
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要清理镜像的端点设备的 ID。
- **`until`**（`map`，可选）：仅清理至少在此时间长度内未使用的镜像，例如 `hours: 24`。如果未提供，则清理所有未使用的镜像。
- **`dangling`**（`boolean`，可选，默认 `false`）：如果为 true，则仅清理悬空镜像。未设置时，将清理所有未使用的镜像。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每周清理镜像

此自动化会清理超过一周未使用的镜像，保持 Docker 主机整洁，同时不会删除您仍在使用的镜像。

- **触发器**：时间
  - **时间**：`03:00`
- **条件**：时间
  - **星期几**：星期日
- **动作**：Portainer: 清理未使用的镜像

<details>
<summary>每周镜像清理的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Weekly Portainer image cleanup"
  triggers:
    - trigger: time
      at: "03:00:00"
  conditions:
    - condition: time
      weekday:
        - sun
  actions:
    - action: portainer.prune_images
      data:
        device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        until:
          hours: 168
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [清理构建缓存](/home-assistant/actions/portainer.prune_build_cache/)：从 Portainer 端点中移除 Docker 构建缓存。




- [重新创建容器](/home-assistant/actions/portainer.recreate_container/)：在 Portainer 端点上重新创建一个容器。
