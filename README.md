# jp-company-name-normalizer

日本の法人名・取引先リストの**表記ゆれ統一＆名寄せ（重複検出）**を、依存パッケージゼロの JavaScript（ESM）で行うミニライブラリです。

- `㈱` / `(株)` / `（株）` / `株式会社` の表記ゆれ正規化
- 全角英数・記号・空白の NFKC 正規化
- 名寄せキー生成による重複候補の自動グルーピング

## インストール不要で使えるブラウザ版ツール（うしろぽっけ）

コードを書かずに Excel / CSV のコピペだけで法人名クレンジング・重複削除を行いたい場合は、サーバー送信ゼロで動く無料Webツール版を公開しています。

- [エクセル重複削除・法人名表記ゆれ統一＆名寄せツール【無料・送信ゼロ】](https://ushiro-pocke.com/lp/company-name-cleansing-dedupe/)
- [その他の無料業務Webツール一覧（うしろぽっけ）](https://ushiro-pocke.com/toolbox/)

## 使い方

```js
import { normalizeCompanyName, toMatchKey, groupDuplicates } from './index.mjs';

console.log(normalizeCompanyName('（株）テスト・ホールディングス　東京'));
// => "株式会社テスト・ホールディングス 東京"

console.log(toMatchKey('㈱ﾃｽﾄﾎｰﾙﾃﾞｨﾝｸﾞｽ'));
// => "テストホールディングス"

const groups = groupDuplicates([
  '株式会社サンプル商事',
  '（株）サンプル商事',
  '㈱ｻﾝﾌﾟﾙ商事',
  '有限会社アリス',
]);
console.log(groups);
```

## テスト実行

```bash
node test.mjs
```

## ライセンス

MIT License
