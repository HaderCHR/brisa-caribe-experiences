import { test } from 'node:test';
import assert from 'node:assert/strict';
import { composeInquiry, contactLink } from '../src/scripts/inquiry.ts';

const base = { name: '  Ana ', interests: ['Mar adentro', 'Agua dulce'], people: '4', dates: '', message: '' };

test('composeInquiry incluye nombre, intereses y personas, y omite lo vacío', () => {
  assert.equal(
    composeInquiry(base, 'Brisa Caribe Experiences'),
    'Hola, Brisa Caribe Experiences. Soy Ana.\nMe interesa: Mar adentro, Agua dulce.\nPersonas: 4.',
  );
});

test('composeInquiry añade fechas y mensaje cuando existen', () => {
  assert.equal(
    composeInquiry({ ...base, interests: [], dates: ' marzo ', message: ' Viajamos con niños. ' }, 'X'),
    'Hola, X. Soy Ana.\nPersonas: 4.\nFechas aproximadas: marzo.\n\nViajamos con niños.',
  );
});

test('contactLink sin canales devuelve null: modo demostración, no se envía nada', () => {
  assert.equal(contactLink({ whatsapp: '', email: '' }, 'hola', 'Consulta'), null);
  assert.equal(contactLink({}, 'hola', 'Consulta'), null);
});

test('contactLink usa solo los dígitos del WhatsApp y codifica el texto', () => {
  assert.equal(
    contactLink({ whatsapp: '+12 3456 7890' }, 'Hola, ¿qué tal?', 'x'),
    'https://wa.me/1234567890?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F',
  );
});

test('contactLink prefiere WhatsApp y recurre al correo si el número no es válido', () => {
  assert.match(contactLink({ whatsapp: '12345678', email: 'hola@negocio.test' }, 't', 's') ?? '', /^https:\/\/wa\.me\/12345678\?/);
  assert.equal(
    contactLink({ whatsapp: '123', email: ' hola@negocio.test ' }, 'a b', 'Consulta web'),
    'mailto:hola@negocio.test?subject=Consulta%20web&body=a%20b',
  );
});

test('contactLink ignora correos mal formados y números demasiado largos', () => {
  assert.equal(contactLink({ email: 'no-es-un-correo' }, 't', 's'), null);
  assert.equal(contactLink({ whatsapp: '1234567890123456' }, 't', 's'), null);
});
