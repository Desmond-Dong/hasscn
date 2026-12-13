---
title: 重复多次
building_block: repeat_count
category: repeating
description: 按设定的次数运行一组动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_building_blocks:
  - repeat_for_each
  - repeat_while
  - repeat_until
search: false
---

# 重复多次

**重复多次**构建模块按设定的次数运行一组动作。当您事先知道动作应该运行多少次时可以使用它，例如，让灯光闪烁 3 次。

## 在用户界面中使用此构建模块

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/) 并选择一个自动化。要编辑脚本，请前往 **Scripts** 标签页并选择该脚本。
2. 在自动化的 **Then do** 部分，或脚本的 **Sequence** 部分，选择 **Add action**。
3. 选择 **Blocks**，然后选择 **Repeat multiple times**。
4. 在 **Count** 中，输入运行动作的次数。
5. 在 **Actions** 下，选择 **Add action**，并添加要重复的动作。
6. 选择 **Save**。

### 用户界面中的选项

- **`Count`**（必需）：运行动作的次数。
- **`Actions`**（必需）：要重复的动作。

## 在 YAML 中使用此构建模块

在 YAML 中，将 `repeat` 与 `count` 和 `sequence` 一起使用。次数可以是一个模板。模板在重复开始时渲染。此示例包含两个脚本。第二个脚本调用第一个脚本，让走廊的灯光闪烁 3 次：

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  flash_light:
    mode: restart
    sequence:
      - action: light.turn_on
        target:
          entity_id: "light.{{ light }}"
      - alias: "Cycle light 'count' times"
        repeat:
          count: "{{ count | int * 2 - 1 }}"
          sequence:
            - delay: 2
            - action: light.toggle
              target:
                entity_id: "light.{{ light }}"
  flash_hallway_light:
    sequence:
      - alias: "Flash hallway light 3 times"
        action: script.flash_light
        data:
          light: hallway
          count: 3
```

</details>

### YAML 中的选项

- **`repeat`**（`list`，必需）：要重复的动作。

### 重复变量

在动作重复期间，`repeat` 变量会显示当前正在运行的是第几轮：

- `repeat.index`: 轮次的编号：`1`、`2`、`3` 等等。
- `repeat.first`: 在第一轮期间为 `true`。
- `repeat.last`: 在最后一轮期间为 `true`。

## 小贴士

- 您可以在重复中使用任何构建模块，包括另一个重复。
