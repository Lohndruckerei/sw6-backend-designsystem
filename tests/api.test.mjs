// Tests für vorlage/api.js (ohne Browser): node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const source = fs.readFileSync(new URL('../vorlage/api.js', import.meta.url), 'utf8').replace(/^export /gm, '');
const snippets = (lang) => JSON.parse(fs.readFileSync(new URL(`../vorlage/snippet/${lang}.json`, import.meta.url), 'utf8'));
const Shopware = { Snippet: { t: (key) => key } };
const { apiError, apiErrorText } = new Function('Shopware', 'window', `${source}; return { apiError, apiErrorText };`)(Shopware, {});

test('Zeitüberschreitung wird erkannt und bekommt eigenen Text', () => {
    for (const code of ['ECONNABORTED', 'ETIMEDOUT']) {
        const error = { code, message: 'timeout of 30000ms exceeded' };
        assert.equal(apiError(error).timeout, true);
        assert.equal(apiError(error).status, 0);
        assert.equal(apiErrorText(error, 'x'), 'ldd-design.api.timeout');
    }
});

test('echter Verbindungsfehler bleibt „offline“', () => {
    const error = { code: 'ERR_NETWORK', message: 'Network Error' };
    assert.equal(apiError(error).timeout, false);
    assert.equal(apiErrorText(error, 'x'), 'ldd-design.api.offline');
});

test('detail ist bei Zeitüberschreitung und Netzfehler übersetzt, eigene Fehler behalten ihren Text', () => {
    assert.equal(apiError({ code: 'ECONNABORTED', message: 'timeout of 30000ms exceeded' }).detail, 'ldd-design.api.timeout');
    assert.equal(apiError({ code: 'ERR_NETWORK', message: 'Network Error' }).detail, 'ldd-design.api.offline');
    assert.equal(apiError(new Error('Bitte eine Menge angeben.')).detail, 'Bitte eine Menge angeben.');
    assert.equal(apiError({ code: 'ERR_CANCELED', message: 'canceled' }).detail, 'canceled');
});

test('Antwort vom Server ist nie eine Zeitüberschreitung', () => {
    const error = { code: 'ECONNABORTED', response: { status: 500, data: { errors: [{ code: 'A', detail: 'kaputt' }] } } };
    assert.equal(apiError(error).timeout, false);
    assert.equal(apiErrorText(error), 'kaputt');
});

test('Text in beiden Sprachen vorhanden', () => {
    for (const lang of ['de-DE', 'en-GB']) {
        assert.ok(snippets(lang)['ldd-design'].api.timeout);
    }
});
