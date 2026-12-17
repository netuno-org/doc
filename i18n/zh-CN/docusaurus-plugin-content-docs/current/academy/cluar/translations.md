---
sidebar_position: 10
id: translations
title: 翻译
sidebar_label: 翻译
---

如何翻译网站界面的固定文本。

## 简介

**字典** 是网站界面固定文本的翻译系统——标签、消息、按钮文本——这些不是页面内容，而是"嵌入"在代码中的文本，但仍然需要存在于每种语言中。

它涉及后台中的两个表单：

- **条目** (`translation_entry`)
- **字典** (`translation`)

## 条目

定义一个翻译"键"——**代码** (`code`，在代码中用于获取值) 和 **描述**。例如：一个条目 `联系表单-成功`，用于联系表单的成功消息（正是这个条目出现在功能的 [`联系表单`](/docs/academy/cluar/components/functionality) 中）。

## 字典

它是某个**语言** (`language_id`) 下条目的**翻译值**——字段 **值** (`value`，接受 HTML)。

:::info 无通用值/无语言
与[设置](/docs/academy/cluar/settings)不同，字典**没有**无语言的回退机制——每个条目都需要为其使用的每种语言显式定义值。如果某种语言缺少翻译，显示的文本就是条目代码本身（例如：`联系表单-成功`），而不是通用值。
:::

## 以编程方式

`website/src/common/Cluar.js` 类提供了读取字典条目的函数，如果没有翻译，它们都返回条目代码作为结果（有助于发现缺失的翻译）：

- `Cluar.translation(条目)` — 获取当前语言中的翻译值，保持保存时的原样（可能包含 HTML）。
- `Cluar.plainTranslation(条目)` — 相同，但移除 `<p>` 和 `<br>` 标签。它在界面标签中最常用（按钮、表单字段、通知）。
- `Cluar.plainTitle(条目)` — 相同，但只移除 `<p>` 标签。
- `Cluar.plainHTML(条目)` — 移除所有 HTML 标签。
- `Cluar.translationNoParagraph(条目)` — 只移除 `<p>` 标签（等同于 `plainTitle`）。

## 下一步

探索[模板](/docs/academy/cluar/templates)。