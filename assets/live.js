/* ---------- LIVE CALL (Gemini Live API, WebSocket) ---------- */
const LIVE_WS = 'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';
const LIVE_MODELS = ['gemini-2.5-flash-native-audio-latest','gemini-2.5-flash-native-audio-preview-12-2025','gemini-3.1-flash-live-preview','gemini-3.8-live'];

let liveWS=null, liveMicCtx=null, liveStream=null, liveNode=null, liveReady=false,
    livePlaying=null, livePlayHead=0, liveSources=[], liveMuted=false, liveModelIdx=0, liveTurnCount=0;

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
}
function liveSpeakMark(id,on){
  const el=document.getElementById('la-'+id);
  if(el) el.classList.toggle('speaking',on);
}
function appendLiveLine(who, text, me){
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
  $('liveLog').innerHTML='';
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

function connectLive(){
  const model=LIVE_MODELS[Math.min(liveModelIdx,LIVE_MODELS.length-1)];
  const url=LIVE_WS+'?key='+encodeURIComponent(allKeys()[0]);
  setLiveStatus('Connecting…','');
  try{ liveWS=new WebSocket(url); }
  catch(e){ setLiveStatus('WebSocket blocked','err'); return; }

  liveWS.onopen=function(){
    const agent=agentById(state.team[0])||AGENTS[0];
    const team=state.team.map(function(id){ const a=agentById(id); return a?a.name+' ('+a.role+')':''; }).filter(Boolean).join(', ');
    const sys='You are a TEAM of AI specialists on one live voice call. Team members: '+team+'. '+
      'RULES: (1) Before answering, always say which agent is speaking, e.g. "Email Agent here —" or "Researcher speaking:". '+
      '(2) Answer as the ONE agent best suited to the question. '+
      '(3) The agents may talk to each other on the call: you can have one agent ask another a short question and the other reply, then summarise for the user. Keep such exchanges to two short turns. '+
      '(4) Speak naturally and briefly, one or two short sentences per turn, like a real meeting. '+
      '(5) Reply in the same language the user speaks. Never mention that you are a model. '+
      '(6) You have real tools: GitHub is connected (you can list repos and create repos), Composio is connected (Gmail, Drive, YouTube and 1500+ apps). Never ask the user for a link or an API key — use the tools you already have. '+
      '(7) Remember the conversation: refer back to what was said earlier in this call. '+
      '(8) If a fast model hits its limit, say so briefly and continue with the next model.'+
      (memoryText(12)?('\nMemory of this call:\n'+memoryText(12)):'');
    const setup={ setup:{
      model:'models/'+model,
      generationConfig:{ responseModalities:['AUDIO'],
        speechConfig:{ voiceConfig:{ prebuiltVoiceConfig:{ voiceName:'Kore' } } } },
      systemInstruction:{ parts:[{ text:sys }] },
      inputAudioTranscription:{},
      outputAudioTranscription:{}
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
    if(liveReady){ setLiveStatus('Call ended',''); }
    liveReady=false;
  };
}

function handleLive(msg){
  if(msg.setupComplete){
    liveReady=true;
    setLiveStatus('Live','on');
    $('liveTitle').textContent='Listening — just speak';
    $('liveSub').textContent='The team answers out loud. You can interrupt anytime.';
    startMicStream();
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
