# Development Log

## 2026-05-19

Linux練習サイトPOCの初期実装とDocker化まで実施した。

## Implemented

### Static Frontend POC

原始的なHTML/CSS/JavaScriptだけで動く疑似ターミナル型の練習アプリを作成した。

- 課題パネル
- 疑似ターミナルUI
- コマンド入力
- コマンド履歴表示
- 課題進捗表示
- リセット機能

対応コマンド:

- `pwd`
- `ls`
- `cd`
- `cat`
- `mkdir`
- `touch`

### Project Structure

将来のバックエンド、AWS、コンテナ化を見据えて、直置きファイル構成から以下の構成へ整理した。

```text
LinuxPractice/
├── README.md
├── docs/
├── frontend/
├── backend/
├── infra/
├── compose.yaml
└── .gitignore
```

フロントエンドのJavaScriptは責務ごとに分割した。

- `frontend/js/app.js`: アプリ初期化、DOMイベント、画面更新
- `frontend/js/commands.js`: 疑似Linuxコマンドの実行
- `frontend/js/lessons.js`: 課題定義、進捗判定
- `frontend/js/terminal.js`: ターミナル履歴、プロンプト表示
- `frontend/js/virtual-fs.js`: 仮想ファイルシステム、パス解決

### Docker Setup

Docker Desktopを使って、静的フロントをnginxで配信する構成を追加した。

- `compose.yaml`
- `.dockerignore`
- `infra/docker/frontend.Dockerfile`
- `infra/docker/nginx.conf`

起動コマンド:

```sh
docker compose up --build -d
```

確認URL:

```text
http://localhost:8080
```

停止コマンド:

```sh
docker compose down
```

## Verification

JavaScript構文チェック:

```sh
node --check frontend/js/app.js
node --check frontend/js/commands.js
node --check frontend/js/lessons.js
node --check frontend/js/terminal.js
node --check frontend/js/virtual-fs.js
```

Docker確認:

```sh
docker compose version
docker compose up --build -d
curl -I http://localhost:8080
docker compose ps
```

確認結果:

- `docker compose version`: `v5.1.3`
- `curl -I http://localhost:8080`: `HTTP/1.1 200 OK`
- `docker compose ps`: `frontend` が `8080:80` で起動

## Git History

現在のコミット:

```text
d997686 Add Docker setup for static frontend
5d0d6e1 Initial Linux practice POC
```

## Notes

Docker Desktopのインストール時に、Homebrew caskのCLIプラグインリンク処理で `sudo` が必要になった。最終的にはDocker Desktopが起動し、Docker CLIとComposeプラグインは利用可能になった。

この環境では通常のsandbox内コマンドからDocker daemonへ接続すると権限エラーになる場合があるため、Docker操作は必要に応じて権限付きで実行した。

## Next Candidates

- Docker起動確認をREADMEにもう少し丁寧に書く
- nginx設定にヘルスチェック用パスを追加する
- `compose.yaml` に将来の `backend` サービス枠を追加する
- AWS配信案を `infra/aws/README.md` に具体化する
- フロントの教材データを将来API化しやすい形に分離する
