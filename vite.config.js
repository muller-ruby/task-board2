import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages は https://<ユーザー名>.github.io/<リポジトリ名>/ で公開されるため、
// ビルド時のみベースパスをリポジトリ名に合わせる（開発サーバーは / のまま）。
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/task-board2/' : '/',
}));
