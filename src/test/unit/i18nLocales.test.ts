import './setup.js';
import assert from 'node:assert';
import { test } from 'node:test';
import { type Catalog, catalogs, LOCALE_CODES, type PluralForms } from '../../i18n/locales';

// PRD-116 RF5: invariantes do barrel. A paridade completa de chaves e as formas
// CLDR já são cobradas em `i18n.test.ts`; aqui o foco é a forma dos valores.

test('i18n/locales: o barrel cobre exatamente LOCALE_CODES', () => {
  assert.strictEqual(LOCALE_CODES.length, 26);
  assert.deepStrictEqual([...new Set(LOCALE_CODES)], [...LOCALE_CODES]);
  assert.deepStrictEqual(Object.keys(catalogs).sort(), [...LOCALE_CODES].sort());
});

test('i18n/locales: todo valor é string não vazia ou plural com other', () => {
  for (const code of LOCALE_CODES) {
    const catalog: Catalog = catalogs[code];
    assert.ok(Object.keys(catalog).length > 0, `${code} vazio`);
    for (const [key, value] of Object.entries(catalog)) {
      if (typeof value === 'string') {
        assert.ok(value.trim().length > 0, `${code}.${key} vazio`);
        continue;
      }
      const forms = value as PluralForms;
      assert.ok(forms.other?.trim(), `${code}.${key} sem other`);
      for (const [category, text] of Object.entries(forms)) {
        assert.ok(text?.trim(), `${code}.${key}.${category} vazio`);
      }
    }
  }
});

test('i18n/locales: pt-br é a base com todas as chaves preenchidas', () => {
  const base = catalogs['pt-br'];
  for (const [key, value] of Object.entries(base)) {
    if (typeof value === 'string') assert.ok(value.trim(), `pt-br.${key} vazio`);
    else assert.ok((value as PluralForms).other, `pt-br.${key} sem other`);
  }
});
