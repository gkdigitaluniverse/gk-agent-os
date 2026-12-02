/* ---------- CONNECT / VERIFY ---------- */
function allConnected(){ return state.conn.gemini && state.conn.github && state.conn.composio; }

function updateConnUI(){
  const n=[state.conn.gemini,state.conn.github,state.conn.composio].filter(Boolean).length;
  const chip=$('connChip'); if(chip) chip.textContent=n+' / 3';
  [['gemini','chk-gemini','step-gemini'],['github','chk-github','step-github'],['composio','chk-composio','step-composio']]
  .forEach(function(row){
    const ok=!!state.conn[row[0]];
    const c=$(row[1]); if(c){ c.textContent=ok?'connected':'needed'; c.className='chip '+(ok?'ok':'warn'); }
    const st=$(row[2]); if(st) st.classList.toggle('done',ok);
  });
  const bar=$('lockBar'), live=$('startLive'), meet=$('startMeet');
  const okAll=allConnected();
  if(bar) bar.classList.toggle('hidden', okAll);
  if(live) live.disabled=!okAll;
  if(meet) meet.disabled=!okAll;
}
function fillConnect(){
  $('cGemini').value=state.key||'';
  $('cGithub').value=(state.gh&&state.gh.token)||'';
  $('cGhUser').value=state.ghUser||(state.gh&&state.gh.owner)||'';
  $('cComposio').value=state.composio||'';
  updateConnUI();
}
async function viaProxy(targetUrl, method, headers){
  const body=JSON.stringify({targetUrl:targetUrl, method:method||'GET', headers:headers||{}});
  const r=await fetch(state.proxy||'/api/proxy',{method:'POST',headers:{'Content-Type':'application/json'},body:body});
  const data=await readJson(r);
  return {status:r.status, data:data};
}
async function proxyRaw(targetUrl, method, headers, payload){
  const body=JSON.stringify({targetUrl:targetUrl, method:method||'POST', headers:headers||{}, payload:payload||null});
  const r=await fetch(state.proxy||'/api/proxy',{method:'POST',headers:{'Content-Type':'application/json'},body:body});
  let text=''; try{ text=await r.text(); }catch(e){}
  return {status:r.status, text:text};
}
function errText(x){
  if(x==null) return '';
  if(typeof x==='string') return x;
  if(typeof x==='object'){
    if(x.message&&typeof x.message==='string') return x.message;
    if(x.error&&typeof x.error==='string') return x.error;
    if(x.error&&typeof x.error==='object') return errText(x.error);
    try{ return JSON.stringify(x).slice(0,220); }catch(e){ return 'unknown error'; }
  }
  return String(x);
}
function looksOk(data){
  if(!data) return false;
  if(Array.isArray(data)) return true;
  if(typeof data==='object' && !data.error && !data.success===false) return true;
  return false;
}
async function verifyGemini(){
  const key=cleanKey($('cGemini').value);
  const res=await checkKey(key);
  if(!res.ok){ toast(res.message); return false; }
  state.key=key; if(res.model) state.model=res.model; state.conn.gemini=true; save(); updateConnUI();
  toast('Gemini connected · model '+state.model); return true;
}
async function verifyGithub(){
  const token=($('cGithub').value||'').trim();
  const user=($('cGhUser').value||'').trim();
  if(token.length<10){ toast('Paste the GitHub token (ghp_…).'); return false; }
  let data=null;
  try{ const r=await viaProxy('https://api.github.com/user','GET',{'Authorization':'Bearer '+token,'User-Agent':'gk-agent-os'}); data=r.data; }
  catch(e){ data=null; }
  if(!data||!data.login){
    try{
      const r2=await fetch('https://api.github.com/user',{headers:{'Authorization':'Bearer '+token}});
      data=await r2.json();
    }catch(e){ data=null; }
  }
  if(!data||!data.login){ toast('GitHub: '+errText(data||'no response')); return false; }
  state.gh=state.gh||{}; state.gh.token=token;
  state.gh.owner=user||data.login; state.ghUser=data.login;
  state.conn.github=true; save(); updateConnUI();
  toast('GitHub connected as '+data.login); return true;
}

async function verifyComposio(){
  const key=($('cComposio').value||'').trim();
  if(key.length<8){ toast('Composio key daalo (ak_… ya ck_…).'); return false; }
  const isConsumer = key.indexOf('ck_')===0;
  let lastMsg='', lastStatus=0;

  if(!isConsumer){
    const endpoints=[
      'https://backend.composio.dev/api/v3.1/toolkits?limit=1',
      'https://backend.composio.dev/api/v3.1/tools?limit=1',
      'https://backend.composio.dev/api/v3/tools?limit=1'
    ];
    for(let i=0;i<endpoints.length;i++){
      let res=null;
      try{ res=await viaProxy(endpoints[i],'GET',{'x-api-key':key}); }catch(e){ lastMsg='proxy error: '+errText(e); continue; }
      const data=res.data, st=res.status;
      const bad=(st>=400)||(data&&(data.error||data.success===false))||!data;
      if(!bad){ state.composio=key; state.conn.composio=true; save(); updateConnUI(); toast('Composio connected (project key)'); return true; }
      lastStatus=st; lastMsg=errText(data&&(data.error||data.message||data))||('HTTP '+st);
    }
  }

  // consumer key (ck_…) — try backend with consumer header, then the MCP handshake
  try{
    const r=await viaProxy('https://backend.composio.dev/api/v3.1/toolkits?limit=1','GET',{'x-consumer-api-key':key});
    const st=r.status, data=r.data;
    const bad=(st>=400)||(data&&(data.error||data.success===false))||!data;
    if(!bad){ state.composio=key; state.conn.composio=true; save(); updateConnUI(); toast('Composio connected (consumer key)'); return true; }
    lastStatus=st; lastMsg=errText(data&&(data.error||data.message||data))||('HTTP '+st);
  }catch(e){ lastMsg=errText(e); }

  try{
    const init={jsonrpc:'2.0',id:1,method:'initialize',
      params:{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'gk-agent-os',version:'1.0'}}};
    const r=await proxyRaw('https://connect.composio.dev/mcp','POST',
      {'x-consumer-api-key':key,'Accept':'application/json, text/event-stream'},init);
    if(r.status===200 && /"result"|serverInfo|protocolVersion/.test(r.text||'')){
      state.composio=key; state.conn.composio=true; save(); updateConnUI();
      toast('Composio connected (MCP consumer key)'); return true;
    }
    lastStatus=r.status;
    if(!lastMsg) lastMsg=(r.text||'').slice(0,160)||('HTTP '+r.status);
  }catch(e){ if(!lastMsg) lastMsg=errText(e); }

  if(isConsumer){
    // ck_ keys often cannot be verified from a browser. Save it and let the tools report real errors.
    state.composio=key; state.conn.composio=true; save(); updateConnUI();
    toast('Composio key saved (verify nahi ho payi). Tools se test kar lo — error aaye to dikhega.');
    return true;
  }
  let hint='';
  if(lastStatus===401||lastStatus===403){
    hint=' — Composio dashboard me Platform (developer) side kholo → Settings → Project Settings → API Keys se ak_… key lo. ck_… sirf Connect/MCP ke liye hoti hai.';
  }
  toast('Composio: '+String(lastMsg).slice(0,150)+hint);
  return false;
}

/* ---------- TOOLS: GitHub + Composio actions ---------- */
async function ghApi(path, method, body){
  const token=(state.gh&&state.gh.token)||'';
  if(!token) throw new Error('GitHub token not connected');
  const headers={'Authorization':'Bearer '+token,'Accept':'application/vnd.github+json','User-Agent':'gk-agent-os'};
  const r=await fetch(state.proxy||'/api/proxy',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({targetUrl:'https://api.github.com'+path, method:method||'GET', headers:headers, payload:body||null})});
  const data=await readJson(r);
  if(data && data.error && !data.login && !data.items) throw new Error(errText(data.error));
  return data;
}
async function listGithubRepos(){
  const d=await ghApi('/user/repos?per_page=10&sort=updated','GET');
  if(!Array.isArray(d)) throw new Error(errText(d));
  return d.map(function(r){ return {name:r.full_name, private:r.private, url:r.html_url}; });
}
async function createGithubRepo(name, isPrivate){
  const d=await ghApi('/user/repos','POST',{name:name, private:!!isPrivate, auto_init:true, description:'Created by GK Agent OS'});
  if(!d||!d.full_name) throw new Error(errText(d));
  return {name:d.full_name, url:d.html_url};
}
async function composioToolkits(){
  const key=state.composio||'';
  if(!key) throw new Error('Composio not connected');
  if(key.indexOf('ck_')===0){ return await composioMcpTools(); }
  const header=key.indexOf('ck_')===0?'x-consumer-api-key':'x-api-key';
  const r=await fetch(state.proxy||'/api/proxy',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({targetUrl:'https://backend.composio.dev/api/v3.1/toolkits?limit=20', method:'GET', headers:(function(){var h={};h[header]=key;return h;})()})});
  const d=await readJson(r);
  if(d&&d.error) throw new Error(errText(d.error));
  const items=(d&&d.items)||(Array.isArray(d)?d:[]);
  return items.map(function(t){ return t.name||t.slug||String(t); }).slice(0,20);
}
/* tells the model which real tools exist right now */
async function toolContextFor(text){
  const t=String(text||'').toLowerCase();
  const lines=[];
  if(/github|repo|repository/.test(t)){
    try{ const repos=await listGithubRepos();
      lines.push('GitHub is connected. Repos: '+repos.map(function(r){return r.name;}).join(', '));
    }catch(e){ lines.push('GitHub tool error: '+errText(e)); }
  }
  if(/youtube|gmail|mail|drive|calendar|composio|app/.test(t)){
    try{ const apps=await composioToolkits();
      lines.push('Composio is connected. Available toolkits: '+apps.slice(0,15).join(', '));
    }catch(e){ lines.push('Composio tool error: '+errText(e)); }
  }
  return lines.join('\n');
}

/* ---------- Composio tool execution ---------- */
async function composioExecute(slug, argsJson){
  const key=state.composio||'';
  if(!key) throw new Error('Composio not connected');
  if(key.indexOf('ck_')===0){
    let a={}; if(typeof argsJson==='string'&&argsJson.trim()){ try{ a=JSON.parse(argsJson); }catch(e){} } else if(argsJson&&typeof argsJson==='object'){ a=argsJson; }
    return await composioMcpCall(slug, a);
  }
  let args={};
  if(typeof argsJson==='string' && argsJson.trim()){ try{ args=JSON.parse(argsJson); }catch(e){ args={}; } }
  else if(argsJson && typeof argsJson==='object'){ args=argsJson; }
  const header=key.indexOf('ck_')===0?'x-consumer-api-key':'x-api-key';
  const h={}; h[header]=key;
  const r=await fetch(state.proxy||'/api/proxy',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({targetUrl:'https://backend.composio.dev/api/v3.1/tools/execute', method:'POST', headers:h,
      payload:{tool_slug:slug, arguments:args, connected_account_id:undefined}})});
  const d=await readJson(r);
  if(d && d.error) throw new Error(errText(d.error));
  return d;
}

/* ---------- friendly hints for common API errors ---------- */
function toolHint(msg){
  const m=String(msg||'');
  if(/not accessible by personal access token/i.test(m)){
    return 'FIX: token me permission nahi hai. github.com/settings/tokens → apna token → '+
      'fine-grained ho to Permissions me "Contents: Read and write" + "Administration: Read and write" do, '+
      'ya "Generate new token (classic)" bana kar "repo" scope tick karo. Phir Connect me naya token daal ke Verify karo.';
  }
  if(/invalid dashboard jwt|invalid jwt|jwt/i.test(m)){
    return 'FIX: jo key daali hai wo dashboard ka login token (JWT) lag raha hai, API key nahi. '+
      'Composio → Settings → Project Settings → API Keys se "ak_…" key copy karo (ya Connect/For You → Sessions & API Key se "ck_…"). '+
      'Agar key purani hai to Regenerate karke nayi daalo.';
  }
  if(/bad credentials|401/i.test(m)){
    return 'FIX: key/token galat ya expire ho gaya hai. Naya banao aur dobara Verify karo.';
  }
  if(/rate limit|429/i.test(m)){
    return 'FIX: limit lag gayi hai. Kuchh der baad try karo ya Key pool me dusri key daalo.';
  }
  return '';
}

/* ---------- Composio MCP client (consumer ck_ keys) ---------- */
let mcpSession='';
async function mcpCall(method, params){
  const key=state.composio||'';
  const h={'x-consumer-api-key':key,'Accept':'application/json, text/event-stream'};
  if(mcpSession) h['mcp-session-id']=mcpSession;
  const payload={jsonrpc:'2.0',id:Date.now(),method:method,params:params||{}};
  const r=await fetch(state.proxy||'/api/proxy',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({targetUrl:'https://connect.composio.dev/mcp',method:'POST',headers:h,payload:payload})});
  const wrap=await readJson(r);
  if(wrap&&wrap.mcpSessionId) mcpSession=wrap.mcpSessionId;
  const text=(wrap&&wrap.body)||'';
  let data=null;
  try{ data=JSON.parse(text); }catch(e){
    const m=String(text).match(/data:\s*(\{[\s\S]*\})/);
    if(m){ try{ data=JSON.parse(m[1]); }catch(e2){} }
  }
  return {status:(wrap&&wrap.status)||r.status, raw:text, data:data};
}
async function mcpInit(){
  const r=await mcpCall('initialize',{protocolVersion:'2025-06-18',capabilities:{},clientInfo:{name:'gk-agent-os',version:'1'}});
  if(!r.data||!r.data.result) throw new Error((r.raw||'').slice(0,200)||'MCP init failed');
  await mcpCall('notifications/initialized',{});
  return true;
}
async function composioMcpTools(){
  if(!mcpSession) await mcpInit();
  const r=await mcpCall('tools/list',{});
  if(r.data&&r.data.error) throw new Error(errText(r.data.error));
  const tools=(r.data&&r.data.result&&r.data.result.tools)||[];
  if(!tools.length && r.raw) throw new Error(r.raw.slice(0,180));
  return tools.map(function(t){ return t.name; });
}
async function composioMcpCall(name,args){
  if(!mcpSession) await mcpInit();
  const r=await mcpCall('tools/call',{name:name,arguments:args||{}});
  if(r.data&&r.data.error) throw new Error(errText(r.data.error));
  return (r.data&&r.data.result)||r.raw;
}

/* ---------- Composio meta-tools (the correct way on MCP) ---------- */
async function composioSearch(query){
  const r=await composioMcpCall('COMPOSIO_SEARCH_TOOLS',{query:String(query||'')});
  return r;
}
async function composioRun(toolSlug, args){
  const a=(args&&typeof args==='object')?args:{};
  const payload={tools:[{tool_slug:toolSlug, arguments:a}]};
  const r=await composioMcpCall('COMPOSIO_MULTI_EXECUTE_TOOL',payload);
  return r;
}
async function composioConnect(toolkit){
  const r=await composioMcpCall('COMPOSIO_MANAGE_CONNECTIONS',{toolkits:[String(toolkit||'')]});
  return r;
}

/* write a file into the connected GitHub repo (memory backup) */
async function ghPutFile(path, obj, message){
  const token=(state.gh&&state.gh.token)||'';
  const owner=(state.gh&&state.gh.owner)||'';
  const repo=(state.gh&&state.gh.repo)||'';
  if(!token||!owner||!repo) throw new Error('GitHub owner/repo/token set nahi hai');
  const content=btoa(unescape(encodeURIComponent(JSON.stringify(obj,null,2))));
  let sha=null;
  try{
    const cur=await ghApi('/repos/'+owner+'/'+repo+'/contents/'+path,'GET');
    if(cur&&cur.sha) sha=cur.sha;
  }catch(e){}
  const body={message:message||'update memory', content:content};
  if(sha) body.sha=sha;
  const d=await ghApi('/repos/'+owner+'/'+repo+'/contents/'+path,'PUT',body);
  if(!d||!d.content) throw new Error(errText(d));
  return {path:path, url:d.content.html_url};
}
