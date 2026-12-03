(()=>{"use strict";
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stages=['Capture','Workstation','Model handoff','Verify','Phone approval'];
let step=0,started=false,timer=null,approved=false,mode='buggy',offline=false,moved=false,finished=false,visionTimer=null;
const request="Checkout creates duplicate orders when a request is retried. Fix it. Don't deploy.";
const task='<div class="task-id"><span>● TASK #184 / STOREFRONT</span><span class="status">Deploy denied</span></div>';
const box=(s,c='')=>'<div class="context-block '+c+'">'+esc(s)+'</div>';
const bubble=s=>'<div class="chat-bubble">'+esc(s)+'</div>';
const device=(icon,title)=>'<div class="device-label"><i>'+icon+'</i>'+title+'</div>';
const checklist=rows=>'<div class="checklist">'+rows.map(([a,b])=>'<div><b>'+a+'</b><span>'+b+'</span></div>').join('')+'</div>';
const manual=[
{title:'A new problem in a chat',icon:'▯',where:'PHONE / AI CHAT',body:()=>bubble(request)+box('Chat history: problem and constraint\nProject files: not attached\nTask state: only in this conversation','lost')},
{title:'Open a different machine',icon:'▱',where:'WORKSTATION / NEW SESSION',body:()=>box('Paste #1: original bug description\nPaste #2: repository and release notes\nRebuild #1: previous decisions','lost')+bubble('Which branch and files should I inspect?')},
{title:'Your model quota runs out',icon:'✦',where:'SECOND AI / EMPTY CONTEXT',body:()=>box('Paste #3: current hypothesis and diff\nRebuild #2: permission and task state','lost')+bubble('What has already been tried?')},
{title:'Manually reconcile results',icon:'▱',where:'TERMINAL / CHAT / ISSUE TRACKER',body:()=>box('Run checks in terminal.\nCopy test output into chat.\nCompare suggestions manually.\nNo common evidence record.','lost')},
{title:'Leave the desk and start again',icon:'▯',where:'PHONE / CHAT',body:()=>box('Paste #4: latest status and test output\nAsk which patch was accepted.\nFind the current diff.','lost')+bubble('Can you send me the updated context?')}
];
const doneLabels=['Start task →','Continue on workstation →','Switch to reserve AI →','Run verification →','Review on phone →','Replay story ↻'];
const details=['A single goal, with a hard no-deploy boundary.','The same contract reaches Studio. No re-prompt.','The first model is unavailable. The task is not.','A review catches an edge case; run the actual sample checks.','Approve the reviewed patch from the phone. Deployment remains blocked.'];
function fixture(version){const orders=[];return (tenant,requestId,amount)=>{const key=version==='fixed'?JSON.stringify([tenant,requestId]):requestId;const found=version==='buggy'?null:orders.find(o=>o.key===key);if(found)return found;const o={key,tenant,amount,id:orders.length+1};orders.push(o);return o}}
function tests(version){const cases=[
['Retry returns the original order',f=>f('a','x',10)===f('a','x',10)],
['Distinct request creates another order',f=>f('a','x',10)!==f('a','y',10)],
['Original amount survives a retry',f=>{f('a','x',10);return f('a','x',99).amount===10}],
['Second tenant has its own order',f=>f('a','x',10)!==f('b','x',10)],
['Second tenant keeps correct owner',f=>{f('a','x',10);return f('b','x',20).tenant==='b'}],
['Tenant-specific amount is correct',f=>{f('a','x',10);return f('b','x',20).amount===20}],
['Multiple retries are idempotent',f=>{const a=f('a','x',10);return a===f('a','x',10)&&a===f('a','x',10)}],
['Composite keys do not collide',f=>f('a:b','c',10)!==f('a','b:c',10)]
];return cases.map(([name,run])=>({name,pass:run(fixture(version))}))}
function runTests(v){mode=v;const rows=tests(v),passed=rows.filter(t=>t.pass).length;document.querySelectorAll('[data-test]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.test===v)));$('test-output').innerHTML='<div class="test-summary"><b class="'+(passed===8?'green':'red')+'">'+passed+'/8 passed</b><span class="status">EXECUTED LOCALLY</span></div><div class="test-list">'+rows.map(t=>'<div class="test-case"><span>'+esc(t.name)+'</span><b class="'+(t.pass?'green':'red')+'">'+(t.pass?'PASS':'FAIL')+'</b></div>').join('')+'</div>'}
const storeName="aidford-demo-task-v3"; function save(){try{localStorage.setItem(storeName,JSON.stringify({step,started,approved,mode}))}catch{}} function restore(raw){try{const v=JSON.parse(raw);if(!v||!Number.isInteger(v.step)||v.step<0||v.step>4)return;step=v.step;started=!!v.started;approved=!!v.approved;runTests(["buggy","partial","fixed"].includes(v.mode)?v.mode:"buggy");render(false)}catch{}} function render(persist=true){const m=manual[step];$('stage-nav').innerHTML=stages.map((s,i)=>'<button data-step="'+i+'" aria-current="'+(i===step)+'"><small>0'+(i+1)+'</small>'+s+'</button>').join('');$('before').innerHTML='<div class="scene">'+device(m.icon,m.where)+'<h4>'+m.title+'</h4>'+m.body()+'</div>';
let a='';
if(step===0)a=device('▯','KOTYK / PHONE')+bubble(request)+task+checklist([['Goal','Saved'],['Repo scope','storefront'],['Acceptance','Tests + diff + review'],['Deploy','Denied']]);
if(step===1)a=device('▱','STUDIO / WORKSTATION')+task+'<h4>Context restored automatically</h4>'+box('src/checkout.js → createOrder()\ntests/checkout.test.js → reproduce duplicate\nHypothesis: request ID not checked')+checklist([['Original fixture',tests('buggy').filter(x=>x.pass).length+'/8 passed'],['Next','Prepare scoped patch']]);
if(step===2)a=device('✦','CODE / RESERVE MODEL')+task+'<h4>Primary model unavailable</h4>'+box('MCP handoff: same contract #184\nContext: repo + hypothesis + test results\nScope unchanged. Deploy still denied.')+checklist([['Initial patch','Deduplicate by request ID'],['Review finding','Tenant isolation missing'],['Action','Use tenant + request ID']]);
if(step===3)a=device('▱','STUDIO / VERIFICATION')+task+'<h4>Independent review improved the patch</h4>'+box('- key = requestId\n+ key = JSON.stringify([tenant, requestId])')+checklist([['Initial patch',tests('partial').filter(x=>x.pass).length+'/8 passed'],['Reviewed patch',tests('fixed').filter(x=>x.pass).length+'/8 passed'],['Reviewer finding','Covered'],['Deploy','Not performed']])+'<a class="secondary" href="#evidence">Inspect executed checks ↘</a>';
if(step===4)a=device('▯','KOTYK / PHONE')+task+'<h4>'+(approved?'Patch approved in this demo':'Checkout regression: review ready')+'</h4>'+checklist([['Scope','2 sample files'],['Verification','8/8 browser tests'],['Review','Tenant isolation covered'],['Deploy','Not performed']])+'<div class="fixture-actions"><button id="approve" class="primary" '+(approved?'disabled':'')+'>'+(approved?'✓ Approved':'Approve patch')+'</button><a href="#evidence" class="secondary">Inspect evidence</a></div>';
$('after').innerHTML='<div class="scene">'+a+'</div>';$('story-caption').textContent=stages[step]+' / '+(step+1)+' of 5';$('story-detail').textContent=details[step];$('next').textContent=!started?doneLabels[0]:step===4?doneLabels[5]:doneLabels[step+1];
const rep=[0,2,3,3,4][step],handoffs=[0,1,2,2,3][step],proof=[0,1,2,4,4][step];$('metrics').innerHTML=[['Repeated explanations',rep,0],['Manual handoffs',handoffs,0],['Shared evidence records',0,proof]].map(([label,x,y])=>'<div class="metric"><span>'+label+'</span><b><s>'+x+'</s> → <em>'+y+'</em></b></div>').join('');
const approve=$('approve');if(approve)approve.onclick=()=>{approved=true;render()}; if(persist)save();
}
function stop(){if(timer!==null){clearInterval(timer);timer=null}$('play').textContent='▶ Play story'}
function go(i){started=true;step=i;if(step===0)runTests('buggy');if(step===2)runTests('partial');if(step>=3)runTests('fixed');render()}
$('next').onclick=()=>{stop();if(!started){go(0);return}if(step===4){approved=false;go(0)}else go(step+1)};
$('restart').onclick=()=>{stop();started=false;step=0;approved=false;$('denial').textContent='';runTests('buggy');render()};
$('stage-nav').onclick=e=>{const b=e.target.closest('[data-step]');if(b){stop();go(+b.dataset.step)}};
$('play').onclick=()=>{if(timer!==null){stop();return}approved=false;go(0);$('play').textContent='Ⅱ Pause story';timer=setInterval(()=>{if(step===4){stop();return}go(step+1);if(step===4)stop()},4500)};
document.querySelectorAll('[data-test]').forEach(b=>b.onclick=()=>{runTests(b.dataset.test);save()});
$('deploy').onclick=()=>{$('denial').textContent='BLOCKED · This task has no deploy grant. Patch and evidence remain available. No deployment occurred.'};
function vision(){const rows=[['▱','Laptop',moved?'Checkpoint saved':'Build running',moved?'Transferred':'Active'],['▣','Workstation',offline?'Unavailable':finished?'Verification complete':moved?'Resumed from checkpoint':'Available',offline?'Offline':finished?'Passed':moved?'Running':'Standby'],['▯','Phone',finished?'Result delivered':moved?'Waiting for evidence':'Controller',finished?'Notified':'Connected'],['⌂','Office lights',finished?'Off after successful verification':'On · wait for success',finished?'Off':'On']];$('device-flow').innerHTML=rows.map(([i,n,d,s])=>'<div class="flow-row"><div><b>'+i+' '+n+'</b><small>'+d+'</small></div><span class="status '+(s==='Offline'?'warm':'green')+'">'+s+'</span></div>').join('');$('move').disabled=offline||moved;$('offline').disabled=moved;$('offline').textContent=offline?'Reconnect workstation':'Simulate workstation offline'}
$('move').onclick=()=>{if(offline||moved)return;moved=true;vision();visionTimer=setTimeout(()=>{finished=true;vision()},2200)};
$('offline').onclick=()=>{offline=!offline;vision()};
$('vision-reset').onclick=()=>{clearTimeout(visionTimer);offline=moved=finished=false;vision()};
const products=[['01 / REMEMBER','Core','Keep project knowledge, context and scoped grants together.','core'],['02 / UNDERSTAND','MCP','Bring the same context and tools into compatible AI clients.','mcp'],['03 / ACT','Code','Route engineering tasks to models and collect test evidence.','code'],['04 / VERIFY','Projects','Track task state, acceptance criteria and review evidence.','projects'],['05 / CONTROL','Studio','Inspect work, patches and the execution workspace.','studio'],['06 / CONTINUE','Personal / Kotyk','Bring tasks and supported device actions into personal interfaces.','personal']];
$('products-grid').innerHTML=products.map(([n,t,d,id])=>'<article><span>'+n+'</span><h3>'+t+'</h3><p>'+d+'</p><a href="docs/'+id+'.html">Product status &amp; docs ↗</a></article>').join('');
function feedback(choice){document.querySelectorAll('[data-feedback]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.feedback===choice)));const u='https://github.com/aidford/aidford.github.io/issues/new?title='+encodeURIComponent('Preview feedback: '+choice)+'&body='+encodeURIComponent('The most useful part for me: '+choice+'\n\nMy workflow: ');$('feedback-result').innerHTML='Selected: '+esc(choice)+'. <a href="'+esc(u)+'">Share feedback on GitHub ↗</a>'}
document.querySelectorAll('[data-feedback]').forEach(b=>b.onclick=()=>{try{localStorage.setItem('aidford-preview-feedback',b.dataset.feedback)}catch{}feedback(b.dataset.feedback)});
try{const s=localStorage.getItem('aidford-preview-feedback');if(s&&[...document.querySelectorAll('[data-feedback]')].some(b=>b.dataset.feedback===s))feedback(s)}catch{}
runTests('buggy');render(false);vision();try{restore(localStorage.getItem(storeName))}catch{}window.addEventListener('storage',e=>{if(e.key===storeName){stop();restore(e.newValue)}});if(new URLSearchParams(location.search).has('companion')){document.body.classList.add('companion');document.title='Aidford — Companion window';document.querySelector('.with .compare-head span').textContent='COMPANION / SHARED TASK';}
})();