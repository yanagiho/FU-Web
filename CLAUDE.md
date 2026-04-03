# Football Universe Web App

## プロジェクト概要
Cocos Creator 製の `fu-wepapp` (GadeDev/fu-wepapp) を React + Vite + TypeScript に移植したプロジェクト。
サーバーは Cloudflare Pages (フロント) + Cloudflare Workers (APIプロキシ) を使用。

## リポジトリ
- GitHub: https://github.com/yanagiho/FU-Web

## 移植元
- リポジトリ: `GadeDev/fu-wepapp` (private)
- クローン先: `/Users/yanagiho-mba/Desktop/fu-wepapp-src`
- エンジン: Cocos Creator 3.6.2
- バックエンド API: `http://43.206.56.125:80/api/v1` (今後 Cloudflare Workers で構築予定)

## ディレクトリ構成
```
src/
  interfaces/     # 型定義
  services/       # APIDef.ts, APIService.ts
  repositories/   # localStorage アクセス層
  stores/         # Zustand グローバルステート
  pages/          # 画面コンポーネント
    title/        # タイトル・ログイン
    lobby/        # ホーム
    mypage/       # マイページ
    scout/        # スカウト
    league/       # リーグ
    market/       # マーケット
    dm/           # ダイレクトメッセージ
    user-search/  # ユーザー検索
    testmatch/    # テストマッチ
    items/        # アイテム
  components/     # 共通UIコンポーネント (Button, Card, Input)
workers/          # Cloudflare Workers (APIプロキシ / モック)
```

## 技術スタック
- フロント: React 19 + Vite + TypeScript
- ルーティング: react-router-dom v7
- 状態管理: Zustand
- デプロイ: Cloudflare Pages
- APIプロキシ: Cloudflare Workers

## 開発コマンド
```bash
# フロント + Workers を両方起動してから使う
npx wrangler dev --port 8787   # Workers（別ターミナルで先に起動）
npm run dev                     # フロント（localhost:5173）

npm run build      # ビルド
npm run preview    # ビルドプレビュー
```

## ローカル開発の注意
- `workers/src/index.ts` は**モックモード**になっている
- `BACKEND_URL` 環境変数が未設定（またはデフォルト値）の場合、バックエンドなしでダミーデータを返す
- 本番バックエンドが完成したら `wrangler.toml` の `BACKEND_URL` を実際のURLに変更する

## 環境変数
`.env.local` に設定:
```
VITE_API_BASE_URL=/api   # 本番はWorkers経由、開発時はviteプロキシ経由
```

## 画面一覧
| パス | 画面名 | 状態 |
|------|--------|------|
| `/` | タイトル・ログイン | 実装済み |
| `/home` | ホーム | 実装済み |
| `/scout` | スカウト（ガチャ） | 実装済み |
| `/league` | リーグ（スケジュール・順位表） | 実装済み |
| `/mypage` | マイページ | 実装済み |
| `/market` | マーケット（選手売却） | 実装済み |
| `/dm` | ダイレクトメッセージ | 実装済み |
| `/user-search` | ユーザー検索 | 実装済み |
| `/testmatch` | テストマッチ | 実装済み |
| `/items` | アイテム管理 | 実装済み |

## 残課題
- ローカルでのモック動作確認（Workers起動後の新規登録フローが不安定）
- バックエンドAPI（Cloudflare Workers製）の構築
- Cloudflare Pages へのデプロイ設定
- 画像・アイコン素材の反映（移植元データの確認が必要）
