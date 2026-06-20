# 小学生漢字 書き取り練習

小学校1年生から3年生までの漢字を対象にした、家庭学習用の漢字練習アプリです。
読み練習、書き練習、ミックス練習、にがて練習、問題作成、出題ON/OFF管理、記録・カレンダー機能があります。

## 開発コマンド

```bash
npm install
npm run dev
npm run build
```

Codexブラウザやローカル確認でポートを固定する場合:

```bash
npm run dev -- --host 127.0.0.1 --port 5190 --strictPort
```

## Netlify設定例

`kanji-app` を独立アプリとして公開する場合:

- Base directory: `kanji-app`
- Build command: `npm run build`
- Publish directory: `dist`

Netlifyの設定画面でリポジトリルート基準のpublish directoryを求められる場合は、`kanji-app/dist` を指定してください。
さんすう総復習アプリを上書きしないよう、Base directoryの指定を必ず確認してください。

## GitHubに含めるもの

- `package.json`
- `package-lock.json`
- `index.html`
- `src/`
- `AI_INSTRUCTIONS.md`
- `PROJECT_STATUS.md`
- `README.md`
- `.gitignore`

## GitHubに含めないもの

- `node_modules/`
- `dist/`
- `.env`
- ログや一時ファイル

## 公開前の注意

- `npm run build` が通ることを確認してください。
- iPad実機で、書きキャンバスのタッチ操作とスクロール誤爆がないか確認してください。
- 追加問題や出題ON/OFFはlocalStorage保存です。端末やブラウザを変えると共有されません。
