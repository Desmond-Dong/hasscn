---
title: Home Assistant 迁移至 YAML
description: 配置将变得更加灵活 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。
search: false
---

# Home Assistant 迁移至 YAML

Home Assistant 现在使用 [YAML](http://yaml.org/) 作为其配置文件格式。YAML 允许使用列表，这应该会使配置文件更加灵活和实用。新的配置文件格式向后兼容现有的组件。因此，组件开发者无需更新他们的组件。

新文件名为 configuration.yaml，如果在你的配置目录中找不到它，Home Assistant 将改为尝试查找旧的配置文件 home-assistant.conf。

home-assistant.conf.example 已被更新后的 configuration.yaml.example 取代。

由于旧的配置格式已被弃用，Home Assistant 用户应当进行迁移。
