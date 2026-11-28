# CLAUDE.md

このファイルは、このリポジトリで作業する Claude Code へのガイドラインです。

## プロジェクト概要

- プロジェクト名: task-board
- 概要: タスク管理ボードアプリケーション（詳細は実装の進行に合わせて追記する）

## 技術スタック

| 分類 | 使用技術 |
| --- | --- |
| UIライブラリ | React 18.3（関数コンポーネント + Hooks） |
| 言語 | JavaScript（JSX）。TypeScript は未使用 |
| ビルドツール | Vite 5.4 + `@vitejs/plugin-react` |
| スタイル | 素の CSS（`src/App.css`）。CSS フレームワークは未使用 |
| データ保存 | ブラウザの localStorage（キー: `task-board.tasks`） |
| パッケージマネージャ | npm |
| CI / デプロイ | GitHub Actions → GitHub Pages |

- 外部の状態管理ライブラリやルーターは使っていない。状態は `useState` で管理する。
- 依存パッケージを追加する場合は、必要性をユーザーに確認してから追加する。

## ディレクトリ構成

- `index.html` — エントリーHTML
- `src/main.jsx` — React のマウント処理
- `src/App.jsx` — タスクボード本体（追加・完了切替・削除）
- `src/App.css` — スタイル

## 開発コマンド

- 依存関係のインストール: `npm install`
- 開発サーバー起動: `npm run dev`
- ビルド: `npm run build`（プッシュ前に通ることを確認する）

## デプロイ先

https://muller-ruby.github.io/task-board2/

### デプロイの仕組み

- `main` へのプッシュで `.github/workflows/deploy.yml` が動き、GitHub Pages に自動デプロイされる。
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

### コンポーネントの命名規約

| 対象 | 規約 | 例 |
| --- | --- | --- |
| コンポーネント名 | PascalCase | `App`, `TaskItem`, `AddTaskForm` |
| コンポーネントのファイル | コンポーネント名と同じ PascalCase + `.jsx`（1ファイル1コンポーネント） | `App.jsx`, `TaskItem.jsx` |
| コンポーネント専用の CSS | コンポーネント名と同じ PascalCase + `.css` | `App.css` |
| JSX を含まない JS ファイル | camelCase + `.js` | `storage.js` |
| 関数・変数 | camelCase | `loadTasks`, `remaining` |
| イベント処理関数（コンポーネント内） | 動詞 + 対象 | `addTask`, `toggleTask`, `deleteTask` |
| props で渡すイベント処理関数 | `on` + 動詞 / 名詞 | `onToggle`, `onDelete` |
| state | 名詞と、その `set` + 名詞 | `tasks` / `setTasks` |
| 真偽値 | 状態を表す形容詞・過去分詞、または `is` / `has` + 名詞 | `done`, `isEditing` |
| カスタムフック | `use` + 名詞 | `useTasks` |
| 定数 | UPPER_SNAKE_CASE | `STORAGE_KEY` |
| CSS クラス名 | kebab-case | `task-list`, `add-form`, `visually-hidden` |
| 状態を表す CSS クラス | 短い形容詞をベースのクラスに併記する | `task done` |

- コンポーネントは関数コンポーネントで書き、`export default` で公開する。
- 画面に表示する文言は日本語にする。
- `src/` 直下のファイルが増えてきたら、`src/components/` にコンポーネントを分ける。
