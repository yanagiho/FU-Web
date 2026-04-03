# Football Universe Web App

## プロジェクト概要
Cocos Creator 製の `fu-wepapp` (GadeDev/fu-wepapp) を React + Vite + TypeScript に移植したプロジェクト。
サーバーは Cloudflare Pages (フロント) + Cloudflare Workers (APIプロキシ) を使用。

## 移植元
- リポジトリ: `GadeDev/fu-wepapp` (private)
- クローン先: `/Users/yanagiho-mba/Desktop/fu-wepapp-src`
- エンジン: Cocos Creator 3.6.2
- バックエンド API: `http://43.206.56.125:80/api/v1` (既存サーバー、変更なし)

## ディレクトリ構成
```
src/
  interfaces/     # 型定義 (Interface.ts, enum.ts をまとめて移植)
  services/       # APIDef.ts, APIService.ts, api/ 配下
  repositories/   # localStorage アクセス層
  stores/         # Zustand グローバルステート
  pages/          # 画面コンポーネント (title/, lobby/ など)
  components/     # 共通UIコンポーネント
workers/          # Cloudflare Workers (APIプロキシ)
```

## 技術スタック
- フロント: React 18 + Vite + TypeScript
- ルーティング: react-router-dom v6
- 状態管理: Zustand
- デプロイ: Cloudflare Pages
- APIプロキシ: Cloudflare Workers

## 開発コマンド
```bash
npm run dev        # ローカル開発サーバー
npm run build      # ビルド
npm run preview    # ビルドプレビュー
npx wrangler dev   # Workers ローカル実行
```

## 環境変数
`.env.local` に設定:
```
VITE_API_BASE_URL=/api   # 本番はWorkers経由、開発時はプロキシ
```

## 移植方針
- Cocos の `db://assets/` インポートはすべて相対パスに変換済み
- `@ccclass`, `@property` デコレータは削除 (React コンポーネントに置き換え)
- `UIDialog` は React の `<Dialog>` コンポーネントに置き換え
- localStorage のキー定義は `APIDef.ts` で管理（移植元と同じ）
- APIエンドポイントは移植元と完全一致

## 画面一覧 (UI番号 → ページ)
| 元UI番号 | 画面名 |
|---------|--------|
| UI0000 | タイトル |
| UI0010 | ホーム |
| UI0030/0031 | マイページ |
| UI0060-0064 | スカウト |
| UI0120 | プロフィール (オーナー/プレイヤー) |
| UI0300/0310 | リーグ |
| UI0520/0521 | マーケット |
| UI0820/0832 | DM |
| UI0901/0902 | チュートリアル |
