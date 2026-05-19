# Architecture

## POC

POCは静的フロントのみで動作します。バックエンド、永続化、認証、デプロイ設定はまだ持ちません。

## Frontend Responsibilities

- `app.js`: アプリ初期化、DOMイベント、画面更新
- `terminal.js`: ターミナル履歴、プロンプト、入力表示
- `virtual-fs.js`: 仮想ファイルシステム、パス解決
- `commands.js`: 疑似Linuxコマンドの実行
- `lessons.js`: 課題定義と進捗判定

## Future Direction

バックエンドを追加する場合は、課題定義、ユーザー進捗、教材管理を `backend/` に移せるようにする。AWSやコンテナ構成は `infra/` に追加する。

## Docker

POCのDocker構成は、`frontend/` をnginxコンテナで静的配信する。`compose.yaml` はローカル確認用で、`http://localhost:8080` に公開する。
