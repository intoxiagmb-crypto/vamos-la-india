// Loopback-only fixture. Its synthetic recipient is never sent a real message by tests.
import { createServer } from 'node:http';
const settings = {
  brand_name: 'Vamos a La India', logo_url: '', favicon_url: '', whatsapp_country_code: '1', whatsapp_number: '5555550100', whatsapp_full_number: '15555550100',
  email: '', office_address: '', default_language: 'es', google_analytics_id: '', instagram_url: '', facebook_url: '', youtube_url: '',
  whatsapp_template_es: 'Paquete: [TOUR_NAME]\n[DURATION]\n[TRAVEL_DATE]\n[TRAVELERS]\n[SELECTED_ADDONS]',
  whatsapp_template_en: 'Tour: [TOUR_NAME]\n[DURATION]\n[TRAVEL_DATE]\n[TRAVELERS]\n[SELECTED_ADDONS]',
  whatsapp_template_hi: 'पैकेज: [TOUR_NAME]\n[DURATION]\n[TRAVEL_DATE]\n[TRAVELERS]\n[SELECTED_ADDONS]',
  general_message_es: 'Consulta de viaje', general_message_en: 'Tour enquiry', general_message_hi: 'यात्रा की जानकारी',
};
let unpublished = false;
createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:3100');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
  if (req.url?.startsWith('/__test/unpublish')) { unpublished = req.url.includes('enabled=true'); res.end('{}'); return; }
  if (unpublished && req.url?.startsWith('/api/tours/chandigarh-shimla-manali/')) { res.writeHead(404); res.end('{}'); return; }
  if (req.url === '/api/settings/') { res.end(JSON.stringify(settings)); return; }
  if (req.url?.startsWith('/api/whatsapp-clicks/')) { res.writeHead(201); res.end('{"status":"fixture-only"}'); return; }
  res.writeHead(503); res.end('{}');
}).listen(9100, '127.0.0.1', () => console.log('Test API fixture on loopback :9100'));
