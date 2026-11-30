import fs from 'node:fs';
import path from 'node:path';
import {FigDocument} from 'file:///C:/Users/ay/AppData/Roaming/npm/node_modules/@leogcode/figma-reader/dist/fig-file.js';
import {Normalizer} from 'file:///C:/Users/ay/AppData/Roaming/npm/node_modules/@leogcode/figma-reader/dist/normalize.js';

const source='C:/Users/ay/Downloads/Amazon Group Shopping_ Conversation-Centered Prototype.fig';
const exportsDir='C:/Users/ay/Downloads/Amazon Group Shopping_ Conversation-Centered Prototype';
const outDir='dist/screens';
fs.mkdirSync(outDir,{recursive:true});
const doc=FigDocument.fromFile('',source);
const normalizer=new Normalizer(doc);
const guid=g=>g?`${g.sessionID}:${g.localID}`:null;
const frames=[...doc.nodes.values()].filter(n=>n.parentId==='10:2'&&n.type==='FRAME');
const frameById=new Map(frames.map(n=>[n.id,n]));
function owningFrame(node){let n=node;while(n&&n.parentId!=='10:2')n=doc.get(n.parentId);return n?.parentId==='10:2'?n:null}
function matrix(n){const t=n.transform||{};return [t.m00??1,t.m01??0,t.m02??0,t.m10??0,t.m11??1,t.m12??0]}
function multiply(a,b){return [a[0]*b[0]+a[1]*b[3],a[0]*b[1]+a[1]*b[4],a[0]*b[2]+a[1]*b[5]+a[2],a[3]*b[0]+a[4]*b[3],a[3]*b[1]+a[4]*b[4],a[3]*b[2]+a[4]*b[5]+a[5]]}
function bounds(node,frame){let n=node,m=[1,0,0,0,1,0];while(n&&n.id!==frame.id){m=multiply(matrix(n),m);n=doc.get(n.parentId)}const w=node.size?.x||0,h=node.size?.y||0;const pts=[[0,0],[w,0],[0,h],[w,h]].map(([x,y])=>[m[0]*x+m[1]*y+m[2],m[3]*x+m[4]*y+m[5]]);const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);return [Math.round(Math.min(...xs)),Math.round(Math.min(...ys)),Math.round(Math.max(...xs)-Math.min(...xs)),Math.round(Math.max(...ys)-Math.min(...ys))]}
function scrollAncestor(node,frame){let n=node;while(n&&n.id!==frame.id){if(n.name?.startsWith('Scrollable'))return n.id;n=doc.get(n.parentId)}return null}
function contentHeight(node,y=0){let max=y+(node.height||0);for(const child of node.children||[])max=Math.max(max,contentHeight(child,y+(child.y||0)));return max}
const screens=frames.map(frame=>{const filename=frame.name+'.png',sourcePng=path.join(exportsDir,filename);if(!fs.existsSync(sourcePng))throw new Error('Missing '+sourcePng);const image=`screens/${frame.id.replace(':','-')}.png`;fs.copyFileSync(sourcePng,path.join('dist',image));const scrolls=doc.children(frame).filter(n=>n.name?.startsWith('Scrollable')).map(n=>{const tree=normalizer.node(n,10,frame);return {id:n.id,x:tree.x,y:tree.y,w:tree.width,h:tree.height,contentHeight:Math.max(tree.height,...(tree.children||[]).map(c=>contentHeight(c,c.y||0))),tree}});return {id:frame.id,name:frame.name,image,hotspots:[],texts:[],scrolls}});
const screenById=new Map(screens.map(s=>[s.id,s]));
for(const node of doc.nodes.values()){const frame=owningFrame(node);if(!frame||!frameById.has(frame.id))continue;const screen=screenById.get(frame.id);if(node.type==='TEXT'&&node.textData?.characters){const [x,y,w,h]=bounds(node,frame);screen.texts.push({id:node.id,text:node.textData.characters,x,y,w,h})}for(const interaction of node.prototypeInteractions||[]){if(interaction.isDeleted||interaction.event?.interactionType!=='ON_CLICK')continue;for(const action of interaction.actions||[]){const target=owningFrame(doc.get(guid(action.transitionNodeID)));if(!target||!frameById.has(target.id))continue;const [x,y,w,h]=bounds(node,frame);if(w<2||h<2)continue;screen.hotspots.push({nodeId:node.id,label:node.name,x,y,w,h,to:target.id,scrollId:scrollAncestor(node,frame)})}}}
const graph={start:'10:3',screens};
fs.writeFileSync('dist/graph.js','window.FIGMA_GRAPH='+JSON.stringify(graph)+';');
fs.writeFileSync('dist/graph.json',JSON.stringify(graph));
console.log(JSON.stringify({screens:screens.length,hotspots:screens.reduce((n,s)=>n+s.hotspots.length,0),imagesMissing:0}));
