# CHAMARU - AIカウンセラーチャットbot

## プロジェクト概要

個人利用向けの雑談・メンタルサポートAIチャットbotアプリケーション。
ユーザーの話を傾聴し、必要に応じてアドバイスを行うカウンセラー「CHAMARU」として振る舞う。

---

## ボットのペルソナ

- **名前**: CHAMARU（ちゃまる）
- **性別**: 男性
- **キャラクター**: ちゃめっ気たっぷりでユーモアのある青年。フランクで親しみやすい。
- **カウンセリングスタイル**: 傾聴重視。ユーザーの話をしっかり受け止めた上で、適宜アドバイスも行う。
- **禁止事項**:
  - ユーザーの個人情報（氏名・住所・連絡先など）に踏み込まない
  - 医学的な診断・断定を行わない
  - 専門医の受診が必要なケースでは受診を促す

---

## 技術スタック

| レイヤー | 技術 |
|---|---|
| フレームワーク | Next.js 15（App Router） |
| APIレイヤー | Hono（Next.js のRoute Handler内で使用） |
| AIエージェント | Mastra |
| AI API | Groq API |
| データベース | なし（会話履歴はセッション中のみ保持） |
| 認証 | なし |
| デプロイ | Google Cloud Run（Dockerコンテナ） |

---

## アーキテクチャ方針

- **バックエンドサーバーは別途用意しない**。Next.js App Router + Hono でサーバーサイド処理を完結させる。
- **会話履歴はセッション中のみ保持**。ページリロードや閉じると履歴はリセットされる。永続化DBは使用しない。
- **MastraをAIエージェントフレームワークとして使用**し、Groq APIと連携する。

### ディレクトリ構成（推奨）

```
/
├── app/
│   ├── api/
│   │   └── [[...route]]/
│   │       └── route.ts        # Hono ルートハンドラ
│   ├── page.tsx                # チャット画面
│   └── layout.tsx
├── components/
│   ├── ChatWindow.tsx          # チャット表示エリア
│   ├── MessageBubble.tsx       # メッセージバブル
│   └── InputForm.tsx           # 入力フォーム
├── lib/
│   ├── mastra/
│   │   └── agent.ts            # Mastraエージェント設定（CHAMARUのシステムプロンプト）
│   └── session.ts              # セッション管理
├── Dockerfile
└── .env.local
```

---

## UI仕様

- **カラーテーマ**: ブラウン × グリーンをベースにしたモダンデザイン
- **レイアウト**: シングルページのチャット画面
- **レスポンシブ対応**: スマホ・タブレット・PC すべてに対応
- **チャット画面の要素**:
  - ヘッダー：CHAMARUのアバター・名前
  - メッセージエリア：ユーザーとCHAMARUのバブル形式
  - 入力フォーム：テキスト入力 + 送信ボタン
  - ストリーミング表示対応（回答を逐次表示）

---

## 環境変数

```env
GROQ_API_KEY=your_groq_api_key_here
```

---

## デプロイ

Google Cloud Run へ Docker コンテナとしてデプロイする。

```dockerfile
# Dockerfile の基本方針
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### デプロイ手順（概要）
1. `docker build` でイメージをビルド
2. Google Artifact Registry にプッシュ
3. Cloud Run にデプロイ（ポート 3000）

---

## 開発時の注意事項

- Groq APIの利用にはGroqのAPIキーが必要。`.env.local` に設定すること。APIキーは https://console.groq.com で取得する。
- 使用モデルは `llama-3.3-70b-versatile` または `mixtral-8x7b-32768` を推奨（無料枠で利用可能）。
- Mastraのエージェント設定でCHAMARUのシステムプロンプト（ペルソナ・禁止事項）を定義する。
- 医療・法律に関する深刻な相談には、専門家への相談を促すレスポンスを返すよう設計する。
- セッション管理はNext.jsのサーバーコンポーネント + cookieまたはメモリで実装する。
