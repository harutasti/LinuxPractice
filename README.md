# LinuxPractice

ブラウザだけで動く、Linuxコマンド練習サイトのPOCです。

## Run

`frontend/index.html` をブラウザで開きます。ビルド、依存関係のインストール、バックエンド起動は不要です。

Dockerを使う場合:

```sh
docker compose up --build
```

起動後、`http://localhost:8080` を開きます。

## Current Scope

- 静的HTML/CSS/JavaScriptのみ
- 疑似ターミナルUI
- 仮想ファイルシステム
- `pwd`, `ls`, `cd`, `cat`, `mkdir`, `touch`
- 初心者向けの課題進捗

## Future Structure

- `frontend/`: ブラウザUI
- `backend/`: 将来のAPI、認証、教材管理
- `infra/`: Docker、AWS、IaC、デプロイ設定
- `docs/`: 設計メモ
