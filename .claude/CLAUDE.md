# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 絶対に守ってほしいこと
- 絶対に日本語でやり取りすること。
- オープンなリポジトリなので機密情報は含まないようにすること。

## コマンド

```bash
npm run docs:dev      # 開発サーバー起動 (http://localhost:5173)
npm run docs:build    # 本番ビルド (出力先: docs/.vitepress/dist/)
npm run docs:preview  # ビルド済み成果物のプレビュー
```

## アーキテクチャ

VitePressによる静的サイトジェネレーター構成。コンテンツはMarkdown、設定はTypeScript。

- **エントリポイント**: `docs/index.md` — ホームページ（VitePress の `layout: home` を使用）
- **サイト設定**: `docs/.vitepress/config.ts` — ナビ・サイドバー・検索など全体設定を一元管理
- **コンテンツ**: `docs/spec/` 以下にすべての仕様ドキュメントを配置

### ドキュメント構成の原則

`docs/spec/` 内のディレクトリ構造がそのままサイドバーのグループ構成と対応している。ただし自動生成ではなく、`config.ts` の `sidebar` に**手動で**エントリを追加する必要がある。

新しいページを追加するときは必ず `config.ts` の `sidebar` にも追記すること。

### ドキュメントの分類

| パス | 内容 |
|-----|------|
| `docs/spec/prd/` | PRD（プロダクト要求仕様） |
| `docs/spec/screens/` | 画面仕様（UIレイアウト・動作） |
| `docs/spec/features/{カテゴリ}/` | 機能仕様（認証 / コマース / 法的 / 通知） |

### ページ間リンク

ドキュメント内のリンクは VitePress のルート相対パス（`/spec/features/...`）ではなく、**ファイル相対パス**（`../features/...`）で記述している。
