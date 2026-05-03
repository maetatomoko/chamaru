# CHAMARU 実装 To-Do リスト

## Phase 1: プロジェクト初期設定

- [x] Next.js プロジェクト作成（App Router）
- [x] 必要パッケージのインストール
  - [x] `hono` / `@hono/node-server`
  - [x] `@mastra/core`
  - [x] `@ai-sdk/groq`
  - [x] `ai`（Vercel AI SDK）
- [x] 環境変数ファイル（`.env.local`）の作成
- [x] `.gitignore` の確認（`.env.local` が含まれていること）

## Phase 2: バックエンド実装

- [x] Hono をNext.js の Route Handler に組み込む（`app/api/[[...route]]/route.ts`）
- [x] Mastra エージェント設定（`lib/mastra/agent.ts`）
  - [x] CHAMARUのシステムプロンプト定義（ペルソナ・禁止事項）
  - [x] Groq APIとの接続設定
  - [x] 使用モデルの指定（`llama-3.3-70b-versatile`）
- [x] チャットAPIエンドポイントの実装（`POST /api/chat`）
  - [x] セッション中の会話履歴管理
  - [x] ストリーミングレスポンス対応

## Phase 3: フロントエンド実装

- [x] チャット画面の作成（`app/page.tsx`）
- [x] コンポーネント実装
  - [x] `ChatWindow.tsx`（メッセージ表示エリア）
  - [x] `MessageBubble.tsx`（ユーザー・CHAMARU のメッセージバブル）
  - [x] `InputForm.tsx`（テキスト入力 + 送信ボタン）
- [x] ストリーミング表示の実装（回答を逐次表示）
- [x] セッション中の会話履歴をUIに反映
- [x] 日本語IME変換中のEnterキー誤送信を防止（`isComposing` チェック）

## Phase 4: UIデザイン

- [x] カラーテーマ設定（ブラウン × グリーン）
- [x] グローバルスタイル定義（Tailwind CSS v4）
- [x] CHAMARUのヘッダー（アバター・名前）
- [ ] レスポンシブ対応の確認・調整（スマホ・タブレット・PC）
- [ ] `fieldSizing: content` 非対応ブラウザ（Safari等）へのフォールバック実装
  - 現在この非標準CSSプロパティが使えない環境でテキストエリアが自動リサイズされない

## Phase 5: ローカル動作確認

- [ ] 開発サーバーで起動確認（`npm run dev`）
- [ ] CHAMARUとの会話テスト
  - [ ] 通常の問い合わせが機能するか
  - [ ] ペルソナ（丁寧・真摯・カスタマーサービス）が反映されているか
  - [ ] 禁止事項（怒らない・感情的にならない）が守られているか
  - [ ] カスタマーハラスメント発言時に冷静に対応できるか
- [ ] セッション中の会話履歴が正しく保持されるか確認
- [ ] スマホ表示の確認

## Phase 6: デプロイ準備

- [ ] `Dockerfile` の作成
- [ ] `.dockerignore` の作成（`node_modules`、`.env.local` などを除外）
- [ ] ローカルで Docker ビルド・動作確認
- [ ] Google Cloud プロジェクトの準備
  - [ ] Google Cloud アカウント確認
  - [ ] `gcloud` CLI のインストール・認証
  - [ ] Artifact Registry リポジトリの作成
- [ ] Makefile の `PROJECT_ID` / `REGION` / `REPO` を実際の値に書き換え

## Phase 7: Google Cloud Run デプロイ

- [ ] Docker イメージを Artifact Registry にプッシュ（`make deploy`）
- [ ] Cloud Run サービスのデプロイ
- [ ] 環境変数（`GROQ_API_KEY`）を Cloud Run に設定
- [ ] 本番URLでの動作確認

---

## 修正・改善タスク（実装中に発見）

### コンテンツ不整合
- [ ] `app/layout.tsx` のタイトル・description が旧カウンセラー設定のまま → カスタマーサービス向けに更新
- [ ] `ChatWindow.tsx` の空状態メッセージ「CHAMARUに話しかけてみよう！」→ カスタマーサービス向けの文言に変更
- [ ] `app/page.tsx` のエラーメッセージがカジュアルすぎる → 丁寧な敬語に変更
- [ ] `package.json` の `name` が `chamaru-init` のまま → `chamaru` に修正

### 堅牢性・セキュリティ
- [ ] APIエンドポイントの入力バリデーション追加（空メッセージ・極端な長文の拒否）
- [ ] セッションの件数上限・有効期限の設定（現状は無制限でメモリが増え続ける）
- [ ] Groq API のレートリミット・障害時のエラーハンドリング改善（現在は汎用エラーのみ）
- [ ] Cloud Run 複数インスタンス起動時のセッション非共有問題の対応検討
  - 現状: インスタンスをまたいだ会話継続ができない（インメモリのため）
  - 対策案: Cloud Run の `--min-instances 1` + `--max-instances 1` 指定、またはセッションストアの外部化

### UX改善
- [ ] 会話リセットボタンの実装（新しい会話を始めるUI）
- [ ] メッセージ送信後に入力欄へフォーカスを自動で戻す
- [ ] `MessageBubble.tsx` の `key={i}`（配列インデックス）をメッセージIDに変更

### その他
- [ ] `.env.local.example` ファイルの作成（環境変数テンプレート、チーム共有用）
- [ ] favicon をデフォルトのNext.jsロゴからCHAMARU用に変更

---

## 備考

- `node_modules` はデプロイ完了後にローカルから削除可能（容量節約）
- 再開発時は `npm install` で復元できる
- Groq APIキーは https://console.groq.com で取得する
- Cloud Run のセッション問題を許容する場合は `--max-instances 1` で運用回避可能（スケールしない代わりにセッションが保たれる）
