/* ---------- LIVE CALL (Gemini Live API, WebSocket) ---------- */
const LIVE_WS = 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';
const LIVE_TOOLS=[{functionDeclarations:[
  {name:'composio_search',description:'Search Composio for the right tool. Call this FIRST for any app task (YouTube, Gmail, Drive, Calendar). Returns tool slugs and their input schema.',parameters:{type:'OBJECT',properties:{query:{type:'STRING'}},required:['query']}},
  {name:'composio_run',description:'Run a Composio tool. Use a tool_slug returned by composio_search. arguments must match that tool schema.',parameters:{type:'OBJECT',properties:{tool_slug:{type:'STRING'},args_json:{type:'STRING'}},required:['tool_slug']}},
  {name:'composio_connect',description:'Start connecting an app (e.g. youtube, gmail, google_drive). Returns an OAuth link the user must open.',parameters:{type:'OBJECT',properties:{toolkit:{type:'STRING'}},required:['toolkit']}},
  {name:'add_agent',description:'Add a specialist agent to this live call when the user asks for one. Pass the agent name.',parameters:{type:'OBJECT',properties:{name:{type:'STRING'}},required:['name']}},
  {name:'github_list_repos',description:'List the user GitHub repositories.',parameters:{type:'OBJECT',properties:{}}},
  {name:'github_create_repo',description:'Create a new private GitHub repository.',parameters:{type:'OBJECT',properties:{name:{type:'STRING'}},required:['name']}}
]}];

const LIVE_MODELS = ['gemini-2.5-flash-native-audio-latest','gemini-2.5-flash-native-audio-preview-12-2025','gemini-3.1-flash-live-preview','gemini-3.8-live'];

let liveWS=null, liveMicCtx=null, liveStream=null, liveNode=null, liveReady=false,
    livePlaying=null, livePlayHead=0, liveSources=[], liveMuted=false, liveModelIdx=0, liveTurnCount=0, liveNoTools=false;

function setLiveStatus(txt, state){
  const st=$('liveStatus'); if(st) st.textContent=txt;
  const dot=$('liveDot');
  if(dot){ dot.className='dot-live'+(state==='on'?' on':state==='err'?' err':''); }
}
function renderLiveAgents(){
  const el=$('liveAgents'); if(!el) return;
  el.innerHTML=state.team.map(function(id){
    const a=agentById(id); if(!a) return '';
    return '<div class="la" id="la-'+a.id+'"><div class="sp">'+sparkSvg()+'</div>'+
      '<div class="n">'+esc(a.name)+'</div></div>';
  }).join('');
  const sf=$('liveSelfName'); if(sf) sf.textContent=state.name||'You';
  const fb=$('liveSelfFb'); if(fb) fb.textContent=(state.name||'You').charAt(0).toUpperCase();
}
function liveSpeakMark(id,on){
  const el=document.getElementById('la-'+id);
  if(el) el.classList.toggle('speaking',on);
}
function appendLiveLine(who, text, me){
  const w=$('liveCapWho'), t=$('liveCapTxt');
  if(w) w.textContent=who||'Team';
  if(t) t.textContent=String(text||'').slice(0,220);
  return;
  const log=$('liveLog'); if(!log||!text) return;
  const last=log.lastElementChild;
  if(last && last.getAttribute('data-who')===who && last.getAttribute('data-live')==='1'){
    const b=last.querySelector('.b'); b.textContent=b.textContent+text; log.scrollTop=log.scrollHeight; return;
  }
  const d=document.createElement('div');
  d.className='lline'+(me?' me':'');
  d.setAttribute('data-who',who); d.setAttribute('data-live','1');
  d.innerHTML='<div class="b"><div class="who">'+esc(who)+'</div><span></span></div>';
  d.querySelector('span').textContent=text;
  log.appendChild(d); log.scrollTop=log.scrollHeight;
}

async function startLive(){
  if(liveWS) return;
  if(!allConnected()){ show('connect'); toast('Connect Gemini, GitHub and Composio first.'); return; }
  show('live');
  renderLiveAgents();
  const capTxt=$('liveCapTxt'); if(capTxt) capTxt.textContent='Bolna shuru karo…';
  $('liveTitle').textContent='Connecting…';
  $('liveSub').textContent='Allow the mic if the browser asks.';
  setLiveStatus('Connecting…','');
  liveTurnCount=0;

  if(!allKeys().length){ setLiveStatus('No API key','err'); toast('Add your Gemini key first.'); return; }
  if(state.micOK===false){ await askPermissions(); }
  try{
    liveStream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    state.micOK=true; refreshPermUI();
  }catch(e){
    state.micOK=false; refreshPermUI();
    setLiveStatus('Mic blocked','err');
    $('liveSub').textContent='Allow microphone: tap the lock icon in the address bar.';
    return;
  }

  try{
    liveMicCtx=new (window.AudioContext||window.webkitAudioContext)({sampleRate:16000});
    if(liveMicCtx.state==='suspended') await liveMicCtx.resume();
  }catch(e){ liveMicCtx=new (window.AudioContext||window.webkitAudioContext)(); }
  livePlaying=new (window.AudioContext||window.webkitAudioContext)();
  livePlayHead=livePlaying.currentTime;

  connectLive();
}

let liveTimer=null;
function connectLive(){
  const model=LIVE_MODELS[Math.min(liveModelIdx,LIVE_MODELS.length-1)];
  const url=LIVE_WS+'?key='+encodeURIComponent(allKeys()[0]);
  setLiveStatus('Connecting… ('+model.replace('gemini-','')+(liveNoTools?' · no tools':'')+')','');
  try{ liveWS=new WebSocket(url); }
  catch(e){ setLiveStatus('WebSocket blocked by browser','err'); return; }

  clearTimeout(liveTimer);
  liveTimer=setTimeout(function(){
    if(!liveReady){
      const why='Model "'+model+'" ne 5 second me jawab nahi diya';
      try{ if(liveWS){ liveWS.onclose=null; liveWS.close(); } }catch(e){}
      liveWS=null;
      if(!liveNoTools){
        liveNoTools=true;
        setLiveStatus('Tools ke bina try kar raha hoon…','');
        connectLive();
      }else if(liveModelIdx<LIVE_MODELS.length-1){
        liveModelIdx++;
        setLiveStatus('Dusra model try kar raha hoon…','');
        connectLive();
      }else{
        setLiveStatus('Connect nahi hua','err');
        showLiveError(why);
      }
    }
  },5000);

  liveWS.onopen=function(){
    const agent=agentById(state.team[0])||AGENTS[0];
    const team=state.team.map(function(id){ const a=agentById(id); return a?a.name+' ('+a.role+')':''; }).filter(Boolean).join(', ');
    const sys='You are a TEAM of AI specialists on one live voice call. Team members: '+team+'. '+
      'RULES: (1) Before answering, always say which agent is speaking, e.g. "Email Agent here —" or "Researcher speaking:". '+
      '(2) Answer as the ONE agent best suited to the question. '+
      '(3) The agents may talk to each other on the call: you can have one agent ask another a short question and the other reply, then summarise for the user. Keep such exchanges to two short turns. '+
      '(4) Speak naturally and briefly, one or two short sentences per turn, like a real meeting. '+
      '(5) Reply in the same language the user speaks. Never mention that you are a model. '+
      '(6) You have REAL TOOLS. For ANY app task (YouTube, Gmail, Drive, Calendar) you MUST: first call composio_search with a query, then call composio_run with the tool_slug it returned and matching arguments. NEVER call a YOUTUBE_* or GMAIL_* slug directly without searching first, and never ask the user for a link or channel name you can fetch. If the tool says no connected account, call composio_connect with the toolkit name and give the user the OAuth link. '+
      'Whenever the user mentions their GitHub, YouTube channel, Gmail or Drive, CALL the matching tool immediately instead of asking for a name, link or ID. '+
      'For YouTube use composio_execute with a YouTube tool slug. Only ask the user if a tool returns an error saying something is missing. Never ask for links you can fetch yourself. '+
      '(7) Remember the conversation: refer back to what was said earlier in this call. '+
      '(8) If the user asks for a new agent / specialist, call add_agent with the closest name, then welcome them and ask what work they want done. '+
      '(9) If a fast model hits its limit, say so briefly and continue with the next model.'+
      (memoryText(12)?('\nMemory of this call:\n'+memoryText(12)):'');
    const setup={ setup:{
      model:'models/'+model,
      generationConfig:{ responseModalities:['AUDIO'],
        speechConfig:{ voiceConfig:{ prebuiltVoiceConfig:{ voiceName:'Kore' } } } },
      systemInstruction:{ parts:[{ text:sys }] },
      inputAudioTranscription:{},
      outputAudioTranscription:{},
      ...(liveNoTools?{}:{tools:LIVE_TOOLS})
    }};
    try{ liveWS.send(JSON.stringify(setup)); }catch(e){}
  };

  liveWS.onmessage=async function(ev){
    let txt;
    if(typeof ev.data==='string') txt=ev.data;
    else { try{ txt=await ev.data.text(); }catch(e){ return; } }
    let msg; try{ msg=JSON.parse(txt); }catch(e){ return; }
    handleLive(msg);
  };

  liveWS.onerror=function(){ setLiveStatus('Connection error','err'); };
  liveWS.onclose=function(ev){
    clearTimeout(liveTimer);
    if(!liveReady){
      const why='Connection band ho gaya (code '+ev.code+(ev.reason?(' — '+ev.reason):'')+')';
      if(!liveNoTools){
        liveNoTools=true;
        setLiveStatus('Tools ke bina try…','');
        setTimeout(connectLive,300);
      }else if(liveModelIdx<LIVE_MODELS.length-1){
        liveModelIdx++;
        setLiveStatus('Dusra model try…','');
        setTimeout(connectLive,300);
      }else{
        setLiveStatus('Connect nahi hua','err');
        showLiveError(why);
      }
    }else{
      setLiveStatus('Call ended','');
    }
    liveReady=false;
  };
}

function showLiveError(txt){
  const t=$('liveCapTxt'); if(t) t.textContent=txt;
  const w=$('liveCapWho'); if(w) w.textContent='Error';
  toast(txt);
}
function handleLive(msg){
  if(msg.error){ showLiveError('Server: '+(msg.error.message||JSON.stringify(msg.error)).slice(0,140)); return; }
  if(msg.setupComplete){
    clearTimeout(liveTimer);
    liveReady=true;
    setLiveStatus('Live','on');
    $('liveTitle').textContent='Listening — just speak';
    $('liveSub').textContent='The team answers out loud. You can interrupt anytime.';
    startMicStream();
    return;
  }
  if(msg.toolCall && msg.toolCall.functionCalls){
    handleToolCalls(msg.toolCall.functionCalls);
    return;
  }
  const sc=msg.serverContent;
  if(!sc) return;

  if(sc.interrupted){ stopLivePlayback(); }

  if(sc.inputTranscription && sc.inputTranscription.text){
    appendLiveLine('You', sc.inputTranscription.text, true);
  }
  if(sc.outputTranscription && sc.outputTranscription.text){
    appendLiveLine('Team', sc.outputTranscription.text, false);
  }
  if(sc.modelTurn && sc.modelTurn.parts){
    for(let i=0;i<sc.modelTurn.parts.length;i++){
      const p=sc.modelTurn.parts[i];
      if(p.inlineData && p.inlineData.data) playLivePcm(p.inlineData.data, p.inlineData.mimeType);
    }
  }
  if(sc.turnComplete){
    liveTurnCount++;
    liveSpeakMark(state.team[0],false);
  }
}

async function handleToolCalls(calls){
  const responses=[];
  for(let i=0;i<calls.length;i++){
    const fc=calls[i];
    let result;
    try{
      if(fc.name==='add_agent') result=await liveAddAgent((fc.args&&fc.args.name)||'');
      else if(fc.name==='composio_search') result=await composioSearch(fc.args&&fc.args.query);
      else if(fc.name==='composio_run') result=await composioRun(fc.args&&fc.args.tool_slug, (function(){ try{ return JSON.parse((fc.args&&fc.args.args_json)||'{}'); }catch(e){ return {}; } })());
      else if(fc.name==='composio_connect') result=await composioConnect(fc.args&&fc.args.toolkit);
      else if(fc.name==='github_list_repos') result=await listGithubRepos();
      else if(fc.name==='github_create_repo') result=await createGithubRepo((fc.args&&fc.args.name)||'gk-agent-repo',true);
      else if(fc.name==='composio_list_apps') result=await composioToolkits();
      else if(fc.name==='composio_execute') result=await composioExecute(fc.args&&fc.args.tool_slug, fc.args&&fc.args.args_json);
      else result={error:'unknown tool '+fc.name};
    }catch(e){ result={error:errText(e)}; }
    appendLiveLine('Tool', fc.name+' → '+(result&&result.error?('error: '+result.error):'ok'), false);
    responses.push({id:fc.id, name:fc.name, response:{result:result}});
  }
  try{ liveWS.send(JSON.stringify({toolResponse:{functionResponses:responses}})); }catch(e){}
}

function findAgentByName(q){
  const t=String(q||'').toLowerCase().trim();
  if(!t) return null;
  const all=AGENTS;
  let hit=all.filter(function(a){ return a.name.toLowerCase()===t; })[0];
  if(hit) return hit;
  hit=all.filter(function(a){ return a.name.toLowerCase().indexOf(t)!==-1; })[0];
  if(hit) return hit;
  const words=t.split(/\s+/).filter(Boolean);
  for(let i=0;i<words.length;i++){
    const w=words[i];
    if(w.length<4) continue;
    hit=all.filter(function(a){ return (a.name+' '+a.role).toLowerCase().indexOf(w)!==-1; })[0];
    if(hit) return hit;
  }
  return null;
}
async function liveAddAgent(name){
  const a=findAgentByName(name);
  if(!a) return {error:'Koi aisa agent nahi mila: '+name};
  if(state.team.indexOf(a.id)!==-1) return {ok:true, message:a.name+' pehle se call me hai'};
  if(state.team.length>=8) return {error:'Call me 8 agents ho gaye hain'};
  state.team.push(a.id); save(); renderLiveAgents();
  appendLiveLine('System', a.name+' call me add ho gaya — ab bolo iska kaam kya hai.', false);
  reconnectLive();
  return {ok:true, added:a.name, note:'Ab user se poochho ki is agent ka kaam kya hai.'};
}
function reconnectLive(){
  try{ if(liveWS){ liveWS.onclose=null; liveWS.close(); } }catch(e){}
  liveWS=null; liveReady=false;
  try{ if(liveNode){ liveNode.disconnect(); liveNode=null; } }catch(e){}
  setTimeout(function(){ connectLive(); },350);
}

function startMicStream(){
  if(!liveMicCtx||!liveStream||liveNode) return;
  const src=liveMicCtx.createMediaStreamSource(liveStream);
  liveNode=liveMicCtx.createScriptProcessor(2048,1,1);
  const gain=liveMicCtx.createGain(); gain.gain.value=0;
  liveNode.onaudioprocess=function(ev){
    if(!liveReady||liveMuted||!liveWS||liveWS.readyState!==1) return;
    const f=ev.inputBuffer.getChannelData(0);
    const pcm=new Int16Array(f.length);
    for(let i=0;i<f.length;i++){ const x=Math.max(-1,Math.min(1,f[i])); pcm[i]=x<0?x*0x8000:x*0x7FFF; }
    const bytes=new Uint8Array(pcm.buffer);
    try{
      liveWS.send(JSON.stringify({ realtimeInput:{ audio:{ data: b64(bytes), mimeType:'audio/pcm;rate=16000' } } }));
    }catch(e){}
  };
  src.connect(liveNode); liveNode.connect(gain); gain.connect(liveMicCtx.destination);
}

function playLivePcm(b64data, mime){
  if(!livePlaying) return;
  let rate=24000;
  const m=String(mime||'').match(/rate=(\d+)/); if(m) rate=Number(m[1]);
  const bytes=Uint8Array.from(atob(b64data), function(c){ return c.charCodeAt(0); });
  const view=new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const n=Math.floor(bytes.length/2);
  if(!n) return;
  const buf=livePlaying.createBuffer(1,n,rate);
  const ch=buf.getChannelData(0);
  for(let i=0;i<n;i++) ch[i]=view.getInt16(i*2,true)/32768;
  const srcNode=livePlaying.createBufferSource();
  srcNode.buffer=buf; srcNode.connect(livePlaying.destination);
  const now=livePlaying.currentTime;
  const at=Math.max(now, livePlayHead||now);
  srcNode.start(at);
  livePlayHead=at+buf.duration;
  liveSources.push(srcNode);
  srcNode.onended=function(){ liveSources=liveSources.filter(function(x){ return x!==srcNode; }); };
}
function stopLivePlayback(){
  liveSources.forEach(function(x){ try{ x.stop(); }catch(e){} });
  liveSources=[];
  if(livePlaying) livePlayHead=livePlaying.currentTime;
}

function endLive(){
  liveReady=false;
  try{ if(liveWS) liveWS.close(); }catch(e){}
  liveWS=null;
  try{ if(liveNode) liveNode.disconnect(); }catch(e){}
  try{ if(liveStream) liveStream.getTracks().forEach(function(t){ t.stop(); }); }catch(e){}
  try{ if(liveMicCtx) liveMicCtx.close(); }catch(e){}
  try{ if(livePlaying) livePlaying.close(); }catch(e){}
  liveNode=null; liveStream=null; liveMicCtx=null; livePlaying=null; liveSources=[]; livePlayHead=0;
  show('home');
}
