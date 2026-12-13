---
title: Remote
ha_release: 0.34
ha_domain: remote
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中设置遥控器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Remote

**Remote**（遥控器）集成 管理遥控器实体（entity），并允许您通过它们控制设备。

- 为您的每个遥控器维护一个状态（state）。
- 提供打开或关闭遥控器、切换它们、发送命令、学习命令以及删除命令的动作（action）。

:::note
**构建块集成**

此 remote 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 remote 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 remote 构建块所提供的功能。
:::

## 遥控器状态

遥控器实体可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储该状态时的形式。如果您编写模板或在 YAML 中编辑自动化（automation），请使用存储的状态。

- **开启**（`on`）：遥控器已打开。
- **关闭**（`off`）：遥控器已关闭。

此外，该实体还可以具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 遥控器自动化示例

这些示例展示了在自动化中使用遥控器动作的常见方式。具体的命令名称和设备取决于您的遥控器集成。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：电视打开后发送播放命令

当客厅遥控器打开时，稍等片刻，然后向电视发送播放命令。

- **触发器**：遥控器已打开
  - **目标**：客厅遥控器
- **动作**：发送遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：play

<details>
<summary>发送播放命令的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send play when the TV remote turns on"
  triggers:
    - trigger: remote.turned_on
      target:
        entity_id: remote.living_room
  actions:
    - delay: "00:00:05"
    - action: remote.send_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: play
```

</details>

</details>

### 自动化：日落时启动已保存的活动

在日落时，在支持活动的遥控器上启动已保存的晚间活动。

- **触发器**：日落
- **动作**：通过遥控器打开
  - **目标**：客厅遥控器
  - **活动**：Evening TV

<details>
<summary>启动晚间活动的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start evening TV activity at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: remote.turn_on
      target:
        entity_id: remote.living_room
      data:
        activity: "Evening TV"
```

</details>

</details>
