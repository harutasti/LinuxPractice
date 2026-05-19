# Docker

コンテナ設定用ディレクトリです。

POCでは `frontend/` をnginxで静的配信します。

## Run

リポジトリルートで実行します。

```sh
docker compose up --build
```

ブラウザで `http://localhost:8080` を開きます。

## Files

- `frontend.Dockerfile`: 静的フロント配信用イメージ
- `nginx.conf`: nginxの配信設定
