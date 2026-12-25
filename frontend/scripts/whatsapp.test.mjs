import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

function evaluate(file, env = {}, fetch = async () => { throw new Error('CMS offline'); }) {
  const source = readFileSync(new URL(file, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const imports = {
    './seo/regions': {},
    './seo/translation-availability': {},
    './fallback-data.json': {},
  };
  const context = { exports: {}, process: { env }, fetch, AbortSignal, URLSearchParams,
    require: name => {
      if (name === './agency-contact') return evaluate('../lib/agency-contact.ts');
      assert.ok(Object.hasOwn(imports, name), `Unexpected import: ${name}`);
      return imports[name];
    },
  };
  runInNewContext(outputText, context, { filename: file });
  return context.exports;
}

const { buildWhatsAppUrl, buildWhatsAppMessage } = evaluate('../lib/whatsapp.ts');
const recipient = 'https://wa.me/917579921702';
const response = data => async () => ({ status: 200, ok: true, json: async () => data });

test('frontend works without environment variables or a backend in every language', async () => {
  const settings = await evaluate('../lib/api.ts').getSettings();
  for (const locale of ['es', 'en', 'hi']) {
    const message = buildWhatsAppMessage(settings, { locale, customerMessage: 'Dates & prices? + धन्यवाद' });
    const url = new URL(buildWhatsAppUrl(settings, message, locale));
    assert.equal(url.origin + url.pathname, recipient);
    assert.equal(url.searchParams.get('text'), message);
    assert.match(message, /¡Felicidades/);
    assert.match(message, /Me gustaría recibir información/);
  }
});

test('blank or outdated CMS contact cannot redirect enquiries to a different number', async () => {
  for (const contact of [
    { whatsapp_number: ' ', whatsapp_full_number: '' },
    { whatsapp_full_number: '15555550100' },
    { whatsapp_country_code: '1', whatsapp_number: '5555550100' },
  ]) {
    const cms = { ...contact, email: 'agency@example.test', general_message_es: 'Old copy' };
    const settings = await evaluate('../lib/api.ts', {}, response(cms)).getSettings();
    assert.equal(settings.email, 'agency@example.test');
    assert.equal(new URL(buildWhatsAppUrl(settings, '')).pathname, '/917579921702');
    assert.match(settings.general_message_es, /¡Felicidades/);
  }
});

test('tour enquiries preserve selected details and punctuation in the Spanish message', async () => {
  const settings = await evaluate('../lib/api.ts').getSettings();
  const message = buildWhatsAppMessage(settings, {
    locale: 'hi', tourName: 'India & Nepal $&', tourCode: 'VAI-05', duration: '11 días',
    travelDate: '2027-02-20', travelers: '4', selectedAddons: ['Safari', 'Cocina'],
    customerName: 'Ana María', customerMessage: '¿Disponibilidad? + habitación familiar',
  });
  for (const text of ['¡Felicidades', 'Paquete: India & Nepal $& (VAI-05)', 'Duración: 11 días',
    'Fecha de viaje: 2027-02-20', 'Número de viajeros: 4', 'Safari, Cocina', 'Nombre: Ana María',
    'Comentarios: ¿Disponibilidad? + habitación familiar']) assert.ok(message.includes(text), text);
  assert.doesNotMatch(message, /\[(TOUR_NAME|DURATION|TRAVEL_DATE|TRAVELERS|SELECTED_ADDONS)\]/);
  assert.equal(new URL(buildWhatsAppUrl(settings, message)).searchParams.get('text'), message);
});

test('an empty inquiry still has meaningful Spanish defaults', async () => {
  const settings = await evaluate('../lib/api.ts').getSettings();
  const message = buildWhatsAppMessage(settings, { locale: 'en', tourName: 'India' });
  for (const text of ['Flexible / Por definir', 'Por confirmar', 'Ninguna seleccionada']) assert.ok(message.includes(text));
});

test('URL builder rejects malformed recipients and preserves a formatted international number', () => {
  for (const number of ['', '702', '0000000000', '1234567890123456']) {
    assert.equal(buildWhatsAppUrl({ whatsapp_full_number: number }, '', 'es'), '/es/contacto#contact');
  }
  assert.equal(new URL(buildWhatsAppUrl({ whatsapp_full_number: '+91 75799 21702' }, '')).pathname, '/917579921702');
});
