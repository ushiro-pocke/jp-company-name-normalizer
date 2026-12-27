import assert from 'node:assert/strict';
import { normalizeCompanyName, toMatchKey, groupDuplicates } from './index.mjs';

assert.equal(normalizeCompanyName('（株）サンプル商事'), '株式会社サンプル商事');
assert.equal(normalizeCompanyName('㈱ ｻﾝﾌﾟﾙ商事'), '株式会社サンプル商事');
assert.equal(normalizeCompanyName('（有）アリス　工業'), '有限会社アリス 工業');

assert.equal(toMatchKey('株式会社サンプル・商事'), toMatchKey('㈱ｻﾝﾌﾟﾙ商事'));

const groups = groupDuplicates([
  '株式会社サンプル商事',
  '（株）サンプル商事',
  '㈱ｻﾝﾌﾟﾙ商事',
  '有限会社アリス',
]);
assert.equal(groups.length, 2);
assert.equal(groups[0].isDuplicate, true);
assert.equal(groups[0].count, 3);
assert.equal(groups[1].isDuplicate, false);

console.log('✅ All tests passed (jp-company-name-normalizer)');
