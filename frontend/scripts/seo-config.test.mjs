import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

// Evaluate the actual configuration modules against isolated deployment environments.
function evaluate(path, env) {
  const source = readFileSync(new URL(path, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const context = { exports: {}, process: { env }, URL };
  runInNewContext(outputText, context, { filename: path });
  return context.exports;
}
const config = env => evaluate('../lib/seo/config.ts', env);

test('Vercel production builds without manually supplied SEO variables', () => {
  const env = { VERCEL_ENV: 'production' };
  assert.ok(evaluate('../next.config.ts', env).default.images);
  assert.equal(config(env).SITE_URL, 'https://www.vamosalaindia.com');
  assert.equal(config(env).INDEXABLE, true);
});

test('each missing production setting uses its default independently', () => {
  assert.equal(config({ VERCEL_ENV: 'production', SEO_INDEXABLE: 'true' }).INDEXABLE, true);
  assert.equal(config({ VERCEL_ENV: 'production', NEXT_PUBLIC_SITE_URL: 'https://www.vamosalaindia.com' }).INDEXABLE, true);
});

test('explicit production opt-out is respected', () => {
  assert.equal(config({ VERCEL_ENV: 'production', SEO_INDEXABLE: 'false' }).INDEXABLE, false);
});

for (const environment of ['preview', 'development']) {
  test(`${environment} stays noindex with either default or explicit activation`, () => {
    for (const flag of [undefined, 'true', 'false']) {
      assert.equal(config({ VERCEL_ENV: environment, SEO_INDEXABLE: flag }).INDEXABLE, false);
    }
  });
}

test('custom Vercel staging environments cannot be indexed', () => {
  assert.equal(config({ VERCEL_ENV: 'production', VERCEL_TARGET_ENV: 'staging', SEO_INDEXABLE: 'true' }).INDEXABLE, false);
});

test('local/non-Vercel defaults remain noindex and allow deliberate activation', () => {
  assert.equal(config({}).INDEXABLE, false);
  assert.equal(config({ SEO_INDEXABLE: 'true' }).INDEXABLE, true);
});

test('local and placeholder origins cannot become indexable', () => {
  for (const origin of ['http://localhost:3000', 'http://127.0.0.1:3000', 'https://example.com']) {
    assert.equal(config({ VERCEL_ENV: 'production', NEXT_PUBLIC_SITE_URL: origin, SEO_INDEXABLE: 'true' }).INDEXABLE, false);
  }
});

test('blank settings are absent; valid overrides are normalized', () => {
  assert.equal(config({ VERCEL_ENV: 'production', NEXT_PUBLIC_SITE_URL: ' ', SEO_INDEXABLE: ' ' }).INDEXABLE, true);
  const result = config({ NEXT_PUBLIC_SITE_URL: ' https://www.vamosalaindia.com/ ', SEO_INDEXABLE: ' true ' });
  assert.equal(result.SITE_URL, 'https://www.vamosalaindia.com');
  assert.equal(result.absoluteUrl('/es'), 'https://www.vamosalaindia.com/es');
  assert.equal(result.INDEXABLE, true);
});

test('invalid supplied values still fail instead of silently publishing wrong metadata', () => {
  assert.throws(() => config({ SEO_INDEXABLE: 'yes' }), /SEO_INDEXABLE must be true or false/);
  for (const origin of ['https://www.vamosalaindia.com/es', 'https://www.vamosalaindia.com/?q=1', 'https://name:password@www.vamosalaindia.com', 'ftp://www.vamosalaindia.com']) {
    assert.throws(() => config({ NEXT_PUBLIC_SITE_URL: origin }), /must be an http\(s\) origin/);
  }
});
