import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const handlers = {};
const phone = {
  innerHTML: '',
  addEventListener(type, fn) { handlers[type] = fn; },
  querySelector() { return { focus() {}, scrollTo() {}, value: 'Updated description' }; }
};
const context = {
  window: {},
  document: { getElementById: () => phone },
  location: { hash: '' },
  structuredClone,
  Date,
};
vm.createContext(context);
vm.runInContext(fs.readFileSync('dist/data.js', 'utf8'), context);
vm.runInContext(fs.readFileSync('dist/real.js', 'utf8'), context);

function click(dataset) {
  handlers.click({ target: { closest: () => ({ dataset }) } });
}
assert.match(phone.innerHTML, /GTA VI/);
assert.match(phone.innerHTML, /Dell Inspiron 15/);
assert.match(phone.innerHTML, /HP OmniBook 5 OLED/);
click({ product: 'A' });
assert.match(phone.innerHTML, /Dell Inspiron 15/);
assert.match(phone.innerHTML, /Add to group shortlist/);
click({ view: 'home' });
click({ product: 'B' });
assert.match(phone.innerHTML, /HP OmniBook 5 OLED/);
click({ view: 'groups' });
assert.match(phone.innerHTML, /Family Laptop/);
click({ group: 'family' });
assert.match(phone.innerHTML, /Message family/);
handlers.input({ target: { id: 'draft', value: 'I prefer Laptop B because it is lighter.' } });
handlers.submit({ target: { id: 'composer' }, preventDefault() {} });
assert.match(phone.innerHTML, /<strong>You<\/strong><span>I prefer Laptop B because it is lighter\.<\/span>/);
click({ view: 'shortlist' });
assert.match(phone.innerHTML, /Laptop B/);
click({ vote: 'B' });
assert.match(phone.innerHTML, /Vote for Laptop B/);
click({ act: 'vote' });
assert.match(phone.innerHTML, /Vote ✓/);
click({ view: 'compare' });
assert.match(phone.innerHTML, /class="compare"/);
console.log('Smoke checks passed: navigation, chat, shortlist, vote, comparison.');
