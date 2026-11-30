const phone = document.getElementById('phone');
const stage = document.querySelector('.stage');
const graph = window.FIGMA_GRAPH;
const screens = new Map(graph.screens.map(screen => [screen.id, screen]));
const state = {
  frame: graph.start,
  groupName: '', description: '', invitee: 'Mom',
  message: 'I prefer Laptop B because it is lighter.',
  sentMessage: '', voteReason: '', productLink: '',
  error: ''
};
const addedRoutes={
  '10:29':[[20,694,353,51,'Create group and invite','10:42']],
  '203:59':[[20,694,353,51,'Create group and invite','10:42']],
  '10:42':[[20,402,353,45,'Send invitation','79:51']],
  '55:3':[[20,694,353,51,'Create group and invite','55:54']],
  '203:173':[[20,694,353,51,'Create group and invite','55:54']],
  '55:54':[[20,402,353,45,'Send invitation','79:102']],
  '10:198':[[20,482,260,32,'Manage members','10:211'],[283,482,91,32,'Invite members','83:2']],
  '10:211':[[19,363,355,71,'Remove Mom','188:58']],
  '83:2':[[20,402,353,45,'Send invitation','83:32']],
  '86:71':[[20,588,353,43,'Invite more people','89:68']],
  '89:68':[[20,402,353,45,'Send invitation','89:96']],
  '89:96':[[20,593,353,46,'Continue to conversation','89:120']]
};

const frameNumber = screen => Number(screen.name.match(/^\d+/)?.[0] || 0);
const destination = id => screens.get(id);
function go(id) {
  if (!screens.has(id)) return;
  state.frame = id;
  state.error = '';
  history.pushState({ frame: id }, '', `#${id.replace(':', '-')}`);
  render();
}
function alert(message) { state.error = message; render(); }
function handleAction(hotspot) {
  const from = destination(state.frame), to = destination(hotspot.to);
  if (!to) return;
  const fromNo = frameNumber(from), toNo = frameNumber(to);
  if ([3,27,121,123].includes(fromNo) && [4,5,28,38].includes(toNo) && !state.groupName.trim()) return alert('Enter a group name before creating the group.');
  if(fromNo===90&&toNo===91&&!state.productLink.trim())return alert('Paste a product link first.');
  if (/Inline Draft/.test(from.name) && /Message Sent/.test(to.name) && !state.message.trim()) return alert('Write a message before sending.');
  if (/Link Pasted/.test(from.name) && /Product Added|Two Products/.test(to.name) && !state.productLink.trim()) return alert('Paste a product link first.');
  if (/Inline Draft/.test(from.name) && /Message Sent/.test(to.name)) state.sentMessage = state.message.trim();
  if (/^Vote [A-D]$/.test(hotspot.label)&&/Vote Reason|Vote .* Sheet/.test(to.name))state.voteReason='';
  if(state.voteReason.trim()&&/Submit.*vote/i.test(hotspot.label)&&/Vote Reason|Vote .* Sheet/.test(from.name)){
    const withReason=from.hotspots.find(h=>/Optional reason input|Reason text/i.test(h.label)&&/With Reason/.test(destination(h.to)?.name||''));
    const submit=destination(withReason?.to)?.hotspots.find(h=>/Submit single vote/i.test(h.label));
    if(submit)return go(submit.to);
  }
  go(hotspot.to);
}
function createHotspot(h,parent=phone,ox=0,oy=0,maxW=393,maxH=852) {
  const rawX=h.x-ox,rawY=h.y-oy;
  const x=Math.max(0,rawX), y=Math.max(0,rawY);
  const w=Math.min(h.w-(x-rawX),maxW-x), ht=Math.min(h.h-(y-rawY),maxH-y);
  if(w<3||ht<3||x>=maxW||y>=maxH)return;
  const button=document.createElement('button');
  button.type='button';button.className='hotspot';
  const target=destination(h.to);
  button.setAttribute('aria-label',h.label==='Rectangle'||h.label==='Frame'?`Open ${target.name}`:h.label);
  button.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${ht}px`;
  button.onclick=()=>handleAction(h);
  parent.appendChild(button);
}
function addRoute(x,y,w,h,label,to){createHotspot({x,y,w,h,label,to})}
function renderLayer(node,parent){
  if(node.visible===false)return;
  const el=document.createElement('div');el.className='layer '+(node.type||'').toLowerCase();
  const s=el.style;s.left=(node.x||0)+'px';s.top=(node.y||0)+'px';s.width=(node.width||0)+'px';s.height=(node.height||0)+'px';
  const fill=node.fills?.find(p=>p.type==='SOLID');if(fill)s.backgroundColor=fill.color;
  const image=node.fills?.find(p=>p.type==='IMAGE'&&p.imageHash);if(image){s.backgroundImage=`url(assets/${image.imageHash}.png)`;s.backgroundSize='cover';s.backgroundPosition='center'}
  const stroke=node.strokes?.find(p=>p.type==='SOLID');if(stroke)s.border=`${node.strokeWeight||1}px solid ${stroke.color}`;
  if(node.cornerRadius)s.borderRadius=Array.isArray(node.cornerRadius)?node.cornerRadius.map(v=>v+'px').join(' '):node.cornerRadius+'px';
  if(node.clipsContent)s.overflow='hidden';
  if(node.type==='TEXT'){el.textContent=node.characters||'';s.backgroundColor='transparent';s.color=fill?.color||'#111';s.fontFamily=(node.text?.fontFamily||'Inter')+',Arial,sans-serif';s.fontSize=(node.text?.fontSize||14)+'px';s.fontWeight=/bold/i.test(node.text?.fontStyle||'')?'700':/medium/i.test(node.text?.fontStyle||'')?'500':'400';s.whiteSpace='pre-wrap'}
  if(node.type==='VECTOR')return;
  parent.appendChild(el);for(const child of node.children||[])renderLayer(child,el);
}
function addScroll(screen,scroll){
  const box=document.createElement('div');box.className='figma-scroll';box.style.cssText=`left:${scroll.x}px;top:${scroll.y}px;width:${scroll.w}px;height:${scroll.h}px`;
  const inner=document.createElement('div');inner.className='figma-scroll-inner';inner.style.height=scroll.contentHeight+'px';
  for(const child of scroll.tree.children||[])renderLayer(child,inner);
  const preview=document.createElement('div');preview.className='scroll-preview';preview.style.cssText=`width:${scroll.w}px;height:${scroll.h}px;background-image:url(${screen.image});background-size:393px 852px;background-position:${-scroll.x}px ${-scroll.y}px`;inner.appendChild(preview);
  for(const h of screen.hotspots.filter(h=>h.scrollId===scroll.id).sort((a,b)=>(b.w*b.h)-(a.w*a.h)))createHotspot(h,inner,scroll.x,scroll.y,scroll.w,scroll.contentHeight);
  box.appendChild(inner);phone.appendChild(box);
}
function field(rect,key,placeholder,multiline=false) {
  const el=document.createElement(multiline?'textarea':'input');
  el.className='mock-input'+(multiline?' multiline':'');
  if(!multiline)el.type='text';
  el.setAttribute('aria-label',placeholder);
  el.placeholder=placeholder;el.value=state[key]||'';
  el.style.cssText=`left:${rect[0]}px;top:${rect[1]}px;width:${rect[2]}px;height:${rect[3]}px`;
  el.oninput=e=>{state[key]=e.target.value;state.error=''};
  if(key==='productLink'&&frameNumber(destination(state.frame))===90){el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(state.productLink.trim())go('176:93');else alert('Paste a product link first.')}}}
  phone.appendChild(el);
}
function overlay(x,y,w,h,lines,bg='#fff',size=13) {
  const box=document.createElement('div');box.className='state-overlay';
  box.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};font-size:${size}px`;
  for(const [content,bold] of lines){const node=document.createElement(bold?'strong':'span');node.textContent=content;box.appendChild(node)}
  phone.appendChild(box);
}
function sentBubble(message){
  const bubble=document.createElement('div');bubble.className='sent-bubble';bubble.style.cssText='left:76px;top:627px;width:299px;min-height:60px';
  const author=document.createElement('strong');author.textContent='You';
  const body=document.createElement('span');body.textContent=message;
  bubble.appendChild(author);bubble.appendChild(body);phone.appendChild(bubble);
}
function addDynamicFields(screen) {
  const n=frameNumber(screen), name=screen.name;
  if(n===120||n===122){
    field([32,475,329,45],'groupName','Group name');
    field([32,584,329,75],'description','Description',true);
  }
  if(n===4||/Invite from|Invite for|Invite Members/.test(name))field([33,342,325,34],'invitee','Name or email');
  if(/Inline Draft/.test(name))field([34,703,276,36],'message','Message');
  if(/Vote Reason|Vote .* Sheet/.test(name))field([34,578,324,57],'voteReason','Reason (optional)',true);
  if(/Add Product Bottom Sheet|Product Link Pasted Sheet|Add Link Sheet|Link Pasted/.test(name))field([34,519,324,41],'productLink','Amazon product link');
  if(/Edit Group Description|Home Office Edit Description/.test(name))field([34,540,325,100],'description','Group description',true);
}
function addDynamicResults(screen) {
  const n=frameNumber(screen), name=screen.name;
  if(state.groupName.trim()&&n===121){overlay(34,404,324,23,[[state.groupName,false]],'#fff');if(state.description.trim())overlay(34,508,329,46,[[state.description,false]],'#fff')}
  if(state.description.trim()&&[93,115].includes(n))overlay(34,414,325,48,[[state.description,false]],'#f7f8f8');
  if(state.groupName.trim()&&state.groupName!=='Family Laptop'&&[5,19,25,26,49,53,14,16,17].includes(n))
    overlay(20,151,305,30,[[state.groupName,true]],'#f7f8f8',21);
  if(state.invitee.trim()&&state.invitee!=='Mom'&&/Invitation Sent/.test(name)){
    overlay(19,238,355,86,[[`✓ Invitation sent to ${state.invitee}`,true],[`${state.invitee} can join using the shared invitation.`,false]],'#dff3e6');
    overlay(33,496,300,47,[[state.invitee,true],['Invitation sent · Awaiting acceptance',false]]);
  }
  if(state.sentMessage&&n===19)sentBubble(state.sentMessage);
  if(state.voteReason.trim()&&/Vote Recorded|Vote Without Reason/.test(name))
    overlay(28,392,330,29,[[`You: ${state.voteReason.trim()}`,false]]);
}
function render() {
  const screen=destination(state.frame);if(!screen)return;
  phone.replaceChildren();
  const img=document.createElement('img');img.src=screen.image;img.alt=screen.name;img.className='screen-image';img.width=393;img.height=852;img.draggable=false;phone.appendChild(img);
  for(const scroll of screen.scrolls||[])addScroll(screen,scroll);
  for(const h of screen.hotspots.filter(h=>!h.scrollId).sort((a,b)=>(b.w*b.h)-(a.w*a.h)))createHotspot(h);
  for(const route of addedRoutes[screen.id]||[])addRoute(...route);
  addDynamicFields(screen);addDynamicResults(screen);
  if(frameNumber(screen)===90)createHotspot({x:23,y:686,w:347,h:48,label:'Preview added product',to:'176:93'});
  if(state.error){const box=document.createElement('div');box.className='prototype-alert';box.setAttribute('role','alert');box.textContent=state.error;phone.appendChild(box)}
}
function fit(){const scale=Math.min(1,window.innerWidth/393);stage.style.width=(393*scale)+'px';stage.style.height=(852*scale)+'px';phone.style.transform=`scale(${scale})`;phone.style.transformOrigin='top left'}
window.onpopstate=()=>{const id=location.hash.slice(1).replace('-',':');state.frame=screens.has(id)?id:graph.start;render()};
const initial=location.hash.slice(1).replace('-',':');if(screens.has(initial))state.frame=initial;
render();fit();window.addEventListener('resize',fit);
