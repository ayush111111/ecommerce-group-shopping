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
  Date, setTimeout: () => {},
};
vm.createContext(context);
vm.runInContext(fs.readFileSync('dist/data.js', 'utf8'), context);
vm.runInContext(fs.readFileSync('dist/real.js', 'utf8'), context);

function click(dataset) {
  handlers.click({ target: { closest: () => ({ dataset }) } });
}
assert.match(phone.innerHTML, /Flat ₹100/);
assert.match(phone.innerHTML, /On orders above ₹399/);
assert.match(phone.innerHTML, /promo-grid/);
assert.match(phone.innerHTML, /home-recommendations/);
assert.match(phone.innerHTML, /class="bottom"/);
assert.equal((phone.innerHTML.match(/<nav class="bottom">/g)||[]).length, 1);
assert.match(phone.innerHTML, /brand\/wallet\.png/);
assert.match(phone.innerHTML, /class="category-strip"/);
assert.match(phone.innerHTML, /Ayush - Bengaluru 560037/);
assert.match(phone.innerHTML, /HP OmniBook 5 OLED/);
assert.match(phone.innerHTML, /HP OmniBook 5 OLED/);
assert.doesNotMatch(phone.innerHTML, /View details|Share with group|Add to group shortlist/);
click({ product: 'L1' });
assert.match(phone.innerHTML, /HP OmniBook 5 OLED/);
assert.match(phone.innerHTML, /Save to List/);
assert.match(phone.innerHTML, /Deliver to Ayush - Bengaluru 560037/);
assert.match(phone.innerHTML, /Inclusive of all taxes/);
assert.doesNotMatch(phone.innerHTML, /Kirti/);
assert.doesNotMatch(phone.innerHTML, /Add to group shortlist|Share with group/);
click({ view: 'account' });
assert.match(phone.innerHTML, /id="searchForm"/);
assert.match(phone.innerHTML, /value="laptop"/);
click({ view: 'product' });
click({ view: 'addList' });
assert.match(phone.innerHTML, /Group Shopping/);
click({ view: 'share' });
assert.match(phone.innerHTML, /Share to Family Laptop/);
click({ selectgroup: 'office' });
assert.match(phone.innerHTML, /Share to Home Office Setup/);
click({ view: 'home' });
click({ product: 'L1' });
assert.match(phone.innerHTML, /HP OmniBook 5 OLED/);
click({ view: 'groups' });
assert.match(phone.innerHTML, /Family Laptop/);
click({ group: 'family' });
assert.match(phone.innerHTML, /Message family/);
handlers.input({ target: { id: 'draft', value: 'I prefer Laptop B because it is lighter.' } });
handlers.submit({ target: { id: 'composer' }, preventDefault() {} });
assert.match(phone.innerHTML, /<strong>You<\/strong><span>I prefer Laptop B because it is lighter\.<\/span>/);
click({ view: 'shortlist' });
assert.match(phone.innerHTML, /HP OmniBook 5 OLED/);
click({ vote: 'L1' });
assert.match(phone.innerHTML, /Vote for HP OmniBook 5 OLED/);
click({ act: 'vote' });
assert.equal(vm.runInContext('!!state.votes["family:L1"]', context), true);
click({ view: 'compare' });
assert.match(phone.innerHTML, /class="compare"/);
assert.doesNotMatch(phone.innerHTML, /View final choice|Vote for A/);
for (const view of vm.runInContext('Object.keys(pages)', context)) {
  vm.runInContext(`state.view=${JSON.stringify(view)}; render()`, context);
  assert.match(phone.innerHTML, /class="bottom"/, `${view} did not render navigation`);
}
console.log('Smoke checks passed: navigation, chat, shortlist, vote, comparison.');

