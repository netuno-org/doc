---
sidebar_position: 10
id: translations
title: 翻訳
sidebar_label: 翻訳
---

ウェブサイトのインターフェースの固定テキストを翻訳する方法。

## はじめに

**辞書**は、ウェブサイトのインターフェースの固定テキスト — ラベル、メッセージ、ボタンのテキスト — ページのコンテンツではなく、コードに「埋め込まれた」テキストでありながら、各言語で存在する必要があるもの — を翻訳するためのシステムです。

バックオフィスには2つのフォームがあります：

- **エントリー** (`translation_entry`)
- **辞書** (`translation`)

## エントリー

翻訳の「キー」を定義します — **コード** (`code`、コード内で値を取得するために使用) と **説明**。例：エントリー `contact-form-seikou` は、お問い合わせフォームの成功メッセージに使用されます（これは、機能の [`ContactForm`](/docs/academy/cluar/components/functionality) に表示されるものとまったく同じです）。

## 辞書

これは、特定の **言語** (`language_id`) に対するエントリーの **翻訳された値** です — フィールド **値** (`value`、HTML を受け付けます)。

:::info 汎用値なし／言語なし
[設定](/docs/academy/cluar/settings)とは異なり、辞書には言語なしのフォールバック機構が **ありません** — 各エントリーは、使用される各言語ごとに明示的に定義された値が必要です。ある言語で翻訳が欠けている場合、表示されるテキストは汎用値ではなく、エントリーのコード自体 (例: `contact-form-seikou`) です。
:::

## プログラムから

`website/src/common/Cluar.js` クラスは、辞書エントリーを読み取る関数を提供します。いずれも翻訳がない場合は結果としてエントリーのコードを返します（翻訳漏れに気付くのに便利です）：

- `Cluar.translation(entorii)` — 現在の言語で翻訳された値を保存されたまま取得します（HTML を含む場合があります）。
- `Cluar.plainTranslation(entorii)` — 同じですが、`<p>` タグと `<br>` タグを削除します。インターフェースのラベル（ボタン、フォームフィールド、通知）で最もよく使われます。
- `Cluar.plainTitle(entorii)` — 同じですが、`<p>` タグのみを削除します。
- `Cluar.plainHTML(entorii)` — すべての HTML タグを削除します。
- `Cluar.translationNoParagraph(entorii)` — `<p>` タグのみを削除します（`plainTitle` と同等）。

## 次のステップ

[テンプレート](/docs/academy/cluar/templates) を確認してください。