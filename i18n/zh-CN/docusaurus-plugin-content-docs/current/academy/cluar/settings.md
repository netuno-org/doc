---
sidebar_position: 9
id: settings
title: 配置
sidebar_label: 配置
---

由内容编辑器管理、无需代码的键/值参数系统。

## 介绍

**配置**是一个键/值参数系统，由后台的内容编辑器管理——专为网站上经常变化或随语言而变化的值（例如：电话号码、地址、社交媒体链接、徽标图像）而设计，无需改动代码。

它涉及后台中的三个表单：

- **类型**（`configuration_parameter_type`）
- **参数**（`configuration_parameter`）
- **配置**（`configuration`）

## 类型

定义参数接受何种类型的值。它只有**代码**（`code`）和**名称**（`name`）。以下内容默认已预先创建：

| 代码 | 名称 |
|---|---|
| `boolean` | 布尔值 |
| `number` | 数字 |
| `image` | 图像 |
| `color` | 颜色 |
| `text` | 文本 |
| `html` | HTML |

## 参数

定义配置“键”——**代码**（`code`，用于在代码中获取值）、**描述**以及**类型**（上述类型之一）。例如：一个 `dianhua-haoma` 参数，类型为文本。

## 配置

它是某个参数针对特定**语言**的**值**——**值**（`value`，文本）或**图像**（`value_img`），取决于参数类型。

### 无语言值（通用回退）

如果配置的**语言**字段留空，该值将成为所有未针对该参数定义自身值的语言的**回退值**。这样可以避免在每种语言中分别重复相同的值（例如：所有语言中相同的电话号码）——只需定义一次，不关联语言；仅在实际不同之处按语言定义特定值。

## 编程方式

`website/src/common/Cluar.js` 类提供读取配置的函数：

- `Cluar.configuration(canshu)`——获取当前语言中某个参数的值；如果该语言没有值，则使用无语言的值（回退）；如果两者都不存在，则返回参数名称本身（有助于快速发现缺失的配置）。
- `Cluar.configurationNumber(canshu)`——相同，但将值转换为数字（如果不是数字则为 0）。
- `Cluar.configurationMultilines(canshu)`——相同，但将换行符转换为 `<br>`。

## 下一步

探索[翻译](/docs/academy/cluar/translations)。