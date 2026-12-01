import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

function app() {
  const handlers = {};
  const root = {
    innerHTML: '',
    addEventListener(type, fn) { handlers[type] = fn; },
    querySelector() { return { value: 'A revised group description', focus() {}, scrollTo() {} }; }
  };
  const ctx = { window: {}, document: { getElementById: () => root }, location: { hash: '' }, structuredClone, Date, setTimeout: () => {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('dist/data.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync('dist/real.js', 'utf8'), ctx);
  return {
    root,
    click: dataset => handlers.click({ target: { closest: () => ({ dataset }) } }),
    input: (id, value) => handlers.input({ target: { id, value } }),
    send: () => handlers.submit({ target: { id: 'composer' }, preventDefault() {} }),
    state: () => vm.runInContext('state', ctx)
  };
}

const a = app();
const { click, input, send, state } = a;
click({ product: 'B' });
click({ view: 'addList' });
click({ view: 'share' });
click({ selectgroup: 'office' });
click({ act: 'shareConfirm' });
assert.equal(state().view, 'chat');
assert.equal(state().groupId, 'office');
assert.equal(state().groups.find(g => g.id === 'office').messages.at(-1).productId, 'B');
assert.match(a.root.innerHTML, /You added Laptop B/);
input('draft', 'I prefer Laptop B because it is lighter.');
send();
assert.equal(state().groups.find(g => g.id === 'office').messages.at(-1).text, 'I prefer Laptop B because it is lighter.');
assert.match(a.root.innerHTML, /<strong>You<\/strong><span>I prefer Laptop B because it is lighter\.<\/span>/);
click({ view: 'shortlist' });
click({ vote: 'B' });
input('reason', 'Lighter');
click({ act: 'vote' });
assert.equal(state().votes["office:B"].reason, 'Lighter');
assert.match(a.root.innerHTML, /You: Lighter/);
assert.match(a.root.innerHTML, />Voted<\/button>/);
click({ remove: 'B' });
click({ act: 'confirmRemove' });
assert.equal(state().groups.find(g => g.id === 'office').products.includes('B'), false);
click({ sheet: 'add' });
input('link', 'https://www.amazon.in/example');
click({ act: 'addLink' });
assert.equal(state().groups.find(g => g.id === 'office').products.includes('D'), true);
click({ view: 'invite' });
input('invitee', 'Sam');
click({ act: 'invite' });
assert.equal(state().invites.office.includes('Sam'), true);
assert.match(a.root.innerHTML, /Invitation sent to Sam/);
click({ view: 'settings' });
click({ sheet: 'edit' });
click({ act: 'saveDescription' });
assert.equal(state().groups.find(g => g.id === 'office').description, 'A revised group description');
click({ sheet: 'icon' });
click({ icon: '★' });
click({ act: 'saveIcon' });
assert.equal(state().groups.find(g => g.id === 'office').icon, '★');
click({ member: 'Alex' });
click({ act: 'confirmMember' });
assert.equal(state().groups.find(g => g.id === 'office').members.includes('Alex'), false);

const b = app();
b.click({ view: 'create' });
b.input('groupName', 'New laptop group');
b.click({ act: 'create' });
assert.equal(b.state().view, 'invite');
assert.equal(b.state().groups.at(-1).name, 'New laptop group');
b.click({ view: 'chat' });
assert.equal(b.state().view, 'chat');
assert.match(b.root.innerHTML, /Your conversation is ready/);
const c = app();
c.click({ product: 'B' });
c.click({ view: 'addList' });
c.click({ view: 'share' });
c.click({ view: 'create' });
c.input('groupName', 'Group for Laptop B');
c.click({ act: 'create' });
assert.equal(c.state().groups.at(-1).products.includes('B'), true);
c.click({ view: 'chat' });
assert.match(c.root.innerHTML, /You shared Laptop B/);
assert.equal(c.state().groups.at(-1).messages[0].productId, 'B');
console.log('Flow checks passed: share, send, vote reason, remove/add link, invite, settings, create group.');

