---
sidebar_position: 10
id: translations
title: 翻訳
sidebar_label: 翻訳
---

ウェブサイトのインターフェースの固定テキストを翻訳する方法。

## はじめに

**辞書**は、ウェブサイトのインターフェースの固定テキスト — ラベル、メッセージ、ボタンのテキスト — の翻訳システムです。ページのコンテンツではなく、コードに「埋め込まれた」テキストでありながら、各言語で存在する必要があるものです。

バックオフィスには2つのフォームがあります:

- **エントリ** (`translation_entry`)
- **辞書** (`translation`)

## エントリ

翻訳の「キー」を定義します — **コード** (`code`、コード内で値を取得するために使用) と **説明**。例: `otoiawase-seikou` というエントリは、お問い合わせフォームの成功メッセージに使用されます (これは機能の [`ContactForm`](/docs/academy/cluar/components/functionality) に表示されるものです)。

## 辞書

特定の **言語** (`language_id`) に対するエントリの **翻訳値** です — **値** (`value`、HTML を受け付けます) フィールド。

:::info 汎用値なし／言語なし
[設定](/docs/academy/cluar/settings) とは異なり、辞書には言語を省略したフォールバックの仕組みが**ありません** — 各エントリは、使用する各言語ごとに値を明示的に定義する必要があります。ある言語の翻訳が欠けている場合、表示されるテキストはエントリのコード自体 (例: `otoiawase-seikou`) であり、汎用値ではありません。
:::

## プログラムから利用する

クラス `website/src/common/Cluar.js` は、辞書のエントリを読み取る関数を提供します。いずれも翻訳がない場合はエントリのコードを結果として返します (不足している翻訳に気付くのに便利です):

- `Cluar.translation(entry)` — 現在の言語で翻訳された値を、保存されたとおりに取得します (HTML を含む場合があります)。
- `Cluar.plainTranslation(entry)` — 同じですが、`<p>` と `<br>` タグを削除します。インターフェースのラベル (ボタン、フォームフィールド、通知) で最もよく使用されます。
- `Cluar.plainTitle(entry)` — 同じですが、`<p>` タグのみを削除します。
- `Cluar.plainHTML(entry)` — すべての HTML タグを削除します。
- `Cluar.translationNoParagraph(entry)` — `<p>` タグのみを削除します (`plainTitle` と同等)。

## 次のステップ

[テンプレート](/docs/academy/cluar/templates) を参照してください。