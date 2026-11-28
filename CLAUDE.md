# CLAUDE.md

このファイルは、このリポジトリで作業する Claude Code へのガイドラインです。

## プロジェクト概要

- プロジェクト名: task-board
- 概要: タスク管理ボードアプリケーション（詳細は実装の進行に合わせて追記する）

## 技術スタック

- React 18（JavaScript / JSX）
- Vite 5（ビルド・開発サーバー）
- パッケージマネージャ: npm

## ディレクトリ構成

- `index.html` — エントリーHTML
- `src/main.jsx` — React のマウント処理
- `src/App.jsx` — タスクボード本体（追加・完了切替・削除）
- `src/App.css` — スタイル

## 開発コマンド

- 依存関係のインストール: `npm install`
- 開発サーバー起動: `npm run dev`
- ビルド: `npm run build`（プッシュ前に通ることを確認する）

## デプロイ（GitHub Pages）

- `main` へのプッシュで `.github/workflows/deploy.yml` が動き、GitHub Pages に自動デプロイされる。
- 公開URL: https://muller-ruby.github.io/task-board2/
- `vite.config.js` の `base` はリポジトリ名（`/task-board2/`）に合わせている。リポジトリ名を変えたらここも変更する。

## Git運用ルール

### 基本方針

- **コードを変更するたびに、コミットして GitHub にプッシュすること。**
  - 1つの変更（機能追加・修正・リファクタリングなど）が完了したら、その都度 `git add` → `git commit` → `git push` を行う。
  - 変更をローカルに溜め込まない。
- プッシュ前に、テストや Lint が用意されている場合は実行し、通ることを確認する。
- 秘密情報（APIキー、パスワード、`.env` ファイルなど）は絶対にコミットしない。必要に応じて `.gitignore` に追加する。

### コミットメッセージ

- 変更内容が分かる簡潔なメッセージを書く。
- 形式の例（Conventional Commits）:
  - `feat: タスクのドラッグ＆ドロップ機能を追加`
  - `fix: タスク削除時にエラーになる問題を修正`
  - `docs: README を更新`
  - `refactor: タスク一覧コンポーネントを分割`
  - `chore: 依存パッケージを更新`

### 手順

```bash
git add <変更したファイル>
git commit -m "<種別>: <変更内容>"
git push
```

- `git push --force` など履歴を書き換える操作は、ユーザーの明示的な指示がない限り行わない。
- プッシュに失敗した場合（リモートが未設定、認証エラー、コンフリクトなど）は、勝手に解決せずユーザーに報告する。

## コーディング規約

<!-- 決定次第追記する（例: インデント、命名規則、フォーマッタ設定） -->
