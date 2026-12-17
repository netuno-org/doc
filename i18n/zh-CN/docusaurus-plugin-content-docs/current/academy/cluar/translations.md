---
sidebar_position: 10
id: translations
title: 翻译
sidebar_label: 翻译
---

如何翻译网站界面中的固定文本。

## 简介

**字典** 是网站界面固定文本的翻译系统——标签、消息、按钮文本——这些不是页面内容，而是代码中"内嵌"的文本，但仍然需要在每种语言中存在。

在后台管理系统中涉及两个表单：

- **条目**（`translation_entry`）
- **字典**（`translation`）

## 条目

定义一个翻译"键"——**代码**（`code`，在代码中用于获取值）和**描述**。例如：条目 `contact-form-success`，用于联系表单的成功消息（这正是[`ContactForm`](/docs/academy/cluar/components/functionality) 中出现的那个，属于功能模块）。

## 字典

是某个**条目**在特定**语言**（`language_id`）下的**翻译值**——**值**字段（`value`，接受 HTML）。

:::info 没有通用值/没有语言
与[配置](/docs/academy/cluar/settings)不同，字典**没有**无语言的回退机制——每个条目都需要为使用它的每种语言显式定义一个值。如果某种语言缺少翻译，显示的文本就是条目本身的代码（例如 `contact-form-success`），而不是通用值。
:::

## 通过编程方式

`website/src/common/Cluar.js` 类提供了读取字典条目的函数，如果不存在翻译，都会返回条目代码作为结果（便于发现缺失的翻译）：

- `Cluar.translation(entrada)` — 获取当前语言下的翻译值，与保存时一致（可能包含 HTML）。
- `Cluar.plainTranslation(entrada)` — 相同，但移除 `<p>` 和 `<br>` 标签。在界面标签（按钮、表单字段、通知）中最常用。
- `Cluar.plainTitle(entrada)` — 相同，但只移除 `<p>` 标签。
- `Cluar.plainHTML(entrada)` — 移除所有 HTML 标签。
- `Cluar.translationNoParagraph(entrada)` — 只移除 `<p>` 标签（等同于 `plainTitle`）。

## 下一步

探索[模板](/docs/academy/cluar/templates)。