# サンプルドキュメントサイト

「なんかすごいプロダクト」のドキュメントサイトサンプルです。VitePressで構築しています。

## セットアップ

```bash
npm install
npm run docs:dev      # 開発サーバー起動 → http://localhost:5173
npm run docs:build    # 本番ビルド
npm run docs:preview  # ビルド結果のプレビュー
```

## ドキュメントの追加方法

1. `docs/spec/` 以下の適切なディレクトリに `.md` ファイルを作成
2. `docs/.vitepress/config.ts` の `sidebar` にエントリを追加

```
docs/spec/
├── index.md              # 索引ページ
├── prd/                  # PRD（プロダクト要求仕様書）
├── screens/              # 画面仕様
└── features/             # 機能仕様
    ├── auth/
    ├── commerce/
    ├── legal/
    └── notification/
```

---

## VitePressの記法ガイド

### ホームページ（`layout: home`）

`docs/index.md` のようにフロントマターで `layout: home` を指定すると、ランディングページが作れる。

```md
---
layout: home

hero:
  name: "プロダクト名"
  text: "キャッチコピー"
  tagline: サブコピー
  actions:
    - theme: brand
      text: はじめる
      link: /spec/
    - theme: alt
      text: GitHubで見る
      link: https://github.com/...

features:
  - icon: 🚀
    title: 機能A
    details: 機能Aの説明文。
  - icon: 🛡️
    title: 機能B
    details: 機能Bの説明文。
---
```

---

### カスタムコンテナ

目立たせたい情報には以下のコンテナを使う。

```md
::: info
参考情報を書く。
:::

::: tip
ヒントやおすすめを書く。
:::

::: warning
注意点を書く。
:::

::: danger
重大な警告や禁止事項を書く。
:::

::: details クリックで展開
折りたたんでおきたい補足情報。
:::
```

タイトルはカスタム可能。

```md
::: warning v2.0以降での対応
この機能は現在未実装です。
:::
```

---

### コードブロック

#### シンタックスハイライト

言語を指定するだけで自動でハイライトされる。

````md
```typescript
type User = {
  id: string
  email: string
}
```
````

#### ファイル名の表示

````md
```typescript [src/types.ts]
type User = {
  id: string
}
```
````

#### 行のハイライト

````md
```typescript {2,4-6}
const a = 1   // 通常
const b = 2   // ハイライト（2行目）
const c = 3   // 通常
const d = 4   // ハイライト（4〜6行目）
const e = 5   // ハイライト
const f = 6   // ハイライト
```
````

#### 差分表示

````md
```typescript
const name = 'Alice'  // [!code --]
const name = 'Bob'    // [!code ++]
```
````

---

### テーブル

```md
| 列A | 列B | 列C |
|-----|-----|-----|
| 1   | 2   | 3   |
| 4   | 5   | 6   |
```

---

### ページ内リンク・外部リンク

```md
<!-- 同じドキュメント内の見出しへ -->
[セクション名へ](#セクション名)

<!-- 別ページへ（ファイル相対パス） -->
[ログイン仕様](./features/auth/login)

<!-- 外部リンクは自動的に target="_blank" になる -->
[VitePress公式](https://vitepress.dev)
```

---

### フロントマター

各ページの先頭に書くメタ情報。

```md
---
title: ページタイトル（ブラウザタブとサイドバーに表示）
description: このページの説明（OGPに使われる）
---
```

`title` を省略すると、ページ内の最初の `# 見出し` がタイトルとして使われる。

---

### バッジ

見出しの横に状態を示すバッジを付けられる。

```md
## 機能名 <Badge type="info" text="v2.0以降" />
## 機能名 <Badge type="tip" text="推奨" />
## 機能名 <Badge type="warning" text="非推奨" />
## 機能名 <Badge type="danger" text="削除予定" />
```

---

## 注意

このリポジトリは公開リポジトリです。実際の機密情報は含めないでください。
