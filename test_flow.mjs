import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

class Element {
  constructor(tag='div'){this.tag=tag;this.children=[];this.attributes={};this.style={};}
  appendChild(node){this.children.push(node);return node}
  replaceChildren(...nodes){this.children=nodes}
  setAttribute(key,value){this.attributes[key]=value}
  querySelector(){return new Element('button')}
}
const phone=new Element(),stage=new Element();
const context=vm.createContext({
  window:{innerWidth:800,addEventListener(){}},document:{getElementById:()=>phone,querySelector:()=>stage,createElement:tag=>new Element(tag)},
  history:{pushState(_state,_title,hash){context.location.hash=hash}},location:{hash:''},console
});
vm.runInContext(fs.readFileSync('dist/graph.js','utf8'),context);
vm.runInContext(fs.readFileSync('dist/app.js','utf8'),context);
function frame(){return vm.runInContext('state.frame',context)}
function all(node){return [node,...node.children.flatMap(all)]}
function click(label){const matches=all(phone).filter(e=>e.attributes['aria-label']===label&&typeof e.onclick==='function');assert(matches.length,`${frame()}: missing ${label}`);matches.at(-1).onclick()}
function type(label,value){const input=all(phone).find(e=>['input','textarea'].includes(e.tag)&&e.attributes['aria-label']===label);assert(input,`${frame()}: missing input ${label}`);input.oninput({target:{value}})}
click('HomeIcon / you');assert.equal(frame(),'18:2');
click('Open 22 — Your Lists');assert.equal(frame(),'18:3');
click('Open 02 — Groups');assert.equal(frame(),'10:16');
click('Open 03 — Create Group');assert.equal(frame(),'10:29');
click('Name field');assert.equal(frame(),'203:2');
type('Group name','Family Laptop');click('Save group details');assert.equal(frame(),'203:59');
click('Create group and invite');assert.equal(frame(),'10:42');
click('Send invitation');assert.equal(frame(),'79:51');
click('Open 25 — New Group Conversation');assert.equal(frame(),'54:2');
vm.runInContext("go('10:16')",context);
click('Open 05 — Chat');assert.equal(frame(),'10:55');
click('+ Message family...');assert.equal(frame(),'132:14');
type('Message','I prefer Laptop B');click('Send');assert.equal(frame(),'10:554');
const sentBubble=all(phone).find(e=>e.className==='sent-bubble');assert(sentBubble);assert.equal(sentBubble.children[0].textContent,'You');assert.equal(sentBubble.children[1].textContent,'I prefer Laptop B');
click('3 Products');assert.equal(frame(),'10:107');
click('Vote B');assert.equal(frame(),'155:275');
click('Submit single vote');assert.equal(frame(),'161:93');
click('Add B to Cart');assert.equal(frame(),'10:185');
console.log('Figma main path passed');
vm.runInContext("go('10:107')",context);
click('Vote B');type('Reason (optional)','Lighter laptop');click('Submit single vote');assert.equal(frame(),'155:457');
console.log('Vote with reason passed');
vm.runInContext("go('10:107')",context);
click('Add product by link');assert.equal(frame(),'176:2');
type('Amazon product link','https://www.amazon.in/dp/B0EXAMPLE');click('Preview added product');assert.equal(frame(),'176:93');
click('Submit Add Product');assert.equal(frame(),'155:184');
console.log('Product link path passed');
vm.runInContext("go('10:107')",context);click('Vote C');assert.equal(frame(),'156:105');
vm.runInContext("go('10:198')",context);click('Invite members');assert.equal(frame(),'83:2');click('Send invitation');assert.equal(frame(),'83:32');
console.log('Scrolled product and settings invite paths passed');

const graph=JSON.parse(fs.readFileSync('dist/graph.json','utf8'));
const ids=new Set(graph.screens.map(s=>s.id));
assert.equal(graph.screens.length,112);
assert.equal(graph.screens.reduce((n,s)=>n+s.hotspots.length,0),1861);
for(const screen of graph.screens){assert(fs.existsSync(`dist/${screen.image}`));for(const h of screen.hotspots)assert(ids.has(h.to),`${screen.name} -> ${h.to}`)}
const added=vm.runInContext('addedRoutes',context);
const links=new Map(graph.screens.map(s=>[s.id,s.hotspots.map(h=>h.to).concat((added[s.id]||[]).map(route=>route[5]))]));
const reached=new Set([graph.start]),queue=[graph.start];
while(queue.length)for(const target of links.get(queue.shift())||[])if(!reached.has(target)){reached.add(target);queue.push(target)}
assert.equal(reached.size,112);
console.log('All 112 screens reachable; 1,861 Figma links resolve');
