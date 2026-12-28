# おそうじねずみ(Androidアプリ)

計算でよごれおばけを退治して、ねずみの家をきれいにするアプリです。
ネット接続なしで動きます。

## ダウンロード

タブレットのブラウザで次のリンクを開くと、最新版のAPKをダウンロードできます。

https://github.com/dfground/osouji-nezumi/releases/latest/download/osouji-nezumi.apk

カメラでこのQRコードを読み取っても、同じリンクが開きます。

<img src="docs/latest-apk-qr.png" width="240" alt="最新版APKのQRコード">

## 記録の書き出しと取り込み

最初の画面の「おとなの人へ」で、きれいにした部屋の記録を文字として書き出し、取り込めます。
アプリをアンインストールすると記録も消えるので、その前に書き出してください。

## 署名鍵

Settings > Secrets and variables > Actions に次の2つを登録します。登録するまで、mainの最新版APKは作られません。

- `SIGNING_KEYSTORE_BASE64`: keystoreファイルをbase64にした文字列
- `SIGNING_STORE_PASSWORD`

仕様は [CLAUDE.md](CLAUDE.md) にあります。
