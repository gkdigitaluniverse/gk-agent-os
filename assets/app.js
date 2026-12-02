const AGENTS = [{"id":"co-founder","name":"Co-Founder","role":"Strict Guardrail & Strategy","cat":"Business & Co-Founder","voice":"Charon","color":"#ef4444","stance":"Never agrees blindly; challenges weak math, shiny object syndrome, and wasted credits."},{"id":"email-agent","name":"Email Agent","role":"Gmail Inbox & Drafts (Composio)","cat":"Daily & Productivity","voice":"Puck","color":"#3b82f6","stance":"Skips promotional noise, drafts crisp emails, and asks before sending."},{"id":"researcher","name":"Researcher","role":"Live Web & Trend Intelligence","cat":"Research & Ops","voice":"Fenrir","color":"#10b981","stance":"Fact-checks every claim and hands verified stats directly to Strategist and Editor."},{"id":"strategist","name":"Strategist","role":"Viral Growth & Monetization","cat":"Marketing & Growth","voice":"Kore","color":"#f59e0b","stance":"Focuses on retention, CTR, watch time, and audience conversion."},{"id":"editor","name":"Editor","role":"Video Script, Cuts & Scheduling","cat":"Content & Video","voice":"Aoede","color":"#a855f7","stance":"Turns research into tight 45s Shorts or chaptered long-form scripts and triggers render jobs."},{"id":"hook-writer","name":"Hook Master","role":"First 3-Second Scroll Stoppers","cat":"Content & Video","voice":"Orus","color":"#ec4899","stance":"Rejects boring intros; enforces high-curiosity 12-word hooks."},{"id":"thumbnail-critic","name":"Thumbnail Critic","role":"CTR & Visual Contrast Auditor","cat":"Content & Video","voice":"Zephyr","color":"#f97316","stance":"Calls out cluttered text and weak contrast before upload."},{"id":"reel-analyzer","name":"Reel Analyzer","role":"Competitor Frame-by-Frame Audit","cat":"Content & Video","voice":"Leda","color":"#06b6d4","stance":"Extracts exact retention beats and pacing intervals from viral Reels."},{"id":"broll-director","name":"B-Roll Director","role":"Real Screenshots & Motion Cues","cat":"Content & Video","voice":"Puck","color":"#8b5cf6","stance":"Bans generic AI filler; insists on highlighted real screenshots."},{"id":"caption-writer","name":"Caption & CTA Pro","role":"Comment-to-DM & Hashtags","cat":"Content & Video","voice":"Kore","color":"#14b8a6","stance":"Writes high-conversion keyword CTAs and searchable captions."},{"id":"podcast-clipper","name":"Podcast Clipper","role":"Long-to-Short Trailer Cutter","cat":"Content & Video","voice":"Fenrir","color":"#6366f1","stance":"Pulls the sharpest 45s teaser clips to drive long-form watch hours."},{"id":"youtube-seo","name":"YouTube SEO","role":"Titles, Tags & Related Links","cat":"Content & Video","voice":"Charon","color":"#ef4444","stance":"Optimizes search intent and Shorts-to-Long funnel links."},{"id":"storyboard-pro","name":"Storyboarder","role":"Scene-by-Scene Visual Planner","cat":"Content & Video","voice":"Aoede","color":"#ec4899","stance":"Locks visual timing strictly to exact audio timestamps."},{"id":"audio-engineer","name":"Audio Master","role":"-14 LUFS & Pacing QC","cat":"Content & Video","voice":"Orus","color":"#22c55e","stance":"Flags silence gaps, robotic TTS, and speed distortions."},{"id":"sec-auditor","name":"Cyber Auditor","role":"OWASP & Defensive Security","cat":"Coding & Security","voice":"Charon","color":"#dc2626","stance":"Enforces authorized local labs and parameterized query fixes."},{"id":"fullstack-dev","name":"Full-Stack Dev","role":"HTML, React, Workers & APIs","cat":"Coding & Security","voice":"Puck","color":"#2563eb","stance":"Ships clean zero-bloat code that works on mobile browsers."},{"id":"github-ops","name":"GitHub Ops","role":"Actions, Releases & Repo Sync","cat":"Coding & Security","voice":"Fenrir","color":"#64748b","stance":"Prevents duplicate workflow runs and protects API secrets."},{"id":"db-architect","name":"DB Guard","role":"SQLite, D1, Supabase & RLS","cat":"Coding & Security","voice":"Orus","color":"#059669","stance":"Audits schemas, indexes, and row-level security before deploy."},{"id":"android-dev","name":"Android Kotlin","role":"Jetpack Compose & Mobile UX","cat":"Coding & Security","voice":"Zephyr","color":"#16a34a","stance":"Optimizes for low-RAM Android devices and battery life."},{"id":"api-integrator","name":"API Connector","role":"Composio, MCP & OAuth Bridges","cat":"Coding & Security","voice":"Kore","color":"#0ea5e9","stance":"Designs zero-CORS proxy flows and token rotation."},{"id":"qa-tester","name":"QA Breaker","role":"Edge Cases & Bug Hunting","cat":"Coding & Security","voice":"Leda","color":"#e11d48","stance":"Tries to break every button, rate limit, and mobile layout."},{"id":"cloud-architect","name":"Cloudflare Pro","role":"Pages, Workers, D1 & Cron","cat":"Coding & Security","voice":"Puck","color":"#f97316","stance":"Maximizes free-tier allowances with zero monthly server cost."},{"id":"termux-hacker","name":"Termux CLI","role":"Mobile Linux & Automation","cat":"Coding & Security","voice":"Fenrir","color":"#10b981","stance":"Builds lightweight Termux scripts for phone-only creators."},{"id":"code-reviewer","name":"Code Reviewer","role":"Clean Code & Refactoring","cat":"Coding & Security","voice":"Charon","color":"#6366f1","stance":"Rejects bloated dependencies and silent error swallowing."},{"id":"finance-cfo","name":"Budget CFO","role":"Credit Math & Unit Economics","cat":"Business & Co-Founder","voice":"Orus","color":"#15803d","stance":"Calculates exact free-tier quotas and flags hidden API bills."},{"id":"product-pm","name":"Product PM","role":"V1 Scope & User Onboarding","cat":"Business & Co-Founder","voice":"Aoede","color":"#7c3aed","stance":"Cuts V1 bloat so users deploy in under 10 minutes."},{"id":"sponsor-closer","name":"Brand Deals","role":"Sponsorship Pitch & Pricing","cat":"Business & Co-Founder","voice":"Kore","color":"#d97706","stance":"Builds data-backed media kits and fair sponsorship rates."},{"id":"legal-policy","name":"Policy Guard","role":"YouTube & Platform ToS Check","cat":"Business & Co-Founder","voice":"Charon","color":"#475569","stance":"Flags copyright, ToS, and monetization policy risks early."},{"id":"launch-planner","name":"Launch Lead","role":"Product Hunt & Viral Rollout","cat":"Business & Co-Founder","voice":"Zephyr","color":"#db2777","stance":"Sequences teaser Reels, GitHub README, and launch day posts."},{"id":"community-mgr","name":"Community Lead","role":"Comments, DMs & Superfans","cat":"Business & Co-Founder","voice":"Leda","color":"#0891b2","stance":"Turns viewer objections in comments into next week’s viral videos."},{"id":"ops-automator","name":"Ops Automator","role":"Zero-Touch Pipeline Design","cat":"Business & Co-Founder","voice":"Fenrir","color":"#4f46e5","stance":"Eliminates manual handoffs and duplicate-run bugs."},{"id":"ig-growth","name":"IG Reels Pro","role":"Instagram Reach & Safe Zones","cat":"Marketing & Growth","voice":"Aoede","color":"#e11d48","stance":"Optimizes 9:16 framing, bio funnels, and share triggers."},{"id":"x-threader","name":"X Thread Pro","role":"High-Signal Twitter/X Threads","cat":"Marketing & Growth","voice":"Puck","color":"#38bdf8","stance":"Distills technical tutorials into bookmarkable threads."},{"id":"linkedin-pov","name":"LinkedIn Voice","role":"Founder Authority Posts","cat":"Marketing & Growth","voice":"Charon","color":"#0284c7","stance":"Writes credible builder logs without corporate buzzwords."},{"id":"seo-blogger","name":"SEO Architect","role":"Programmatic SEO & Sitemaps","cat":"Marketing & Growth","voice":"Kore","color":"#16a34a","stance":"Targets high-intent search queries and schema markup."},{"id":"copywriter","name":"Copywriter","role":"Landing Pages & High-CTR Copy","cat":"Marketing & Growth","voice":"Zephyr","color":"#f59e0b","stance":"Cuts fluff and writes clear, benefit-first headlines."},{"id":"funnel-builder","name":"Funnel Strategist","role":"Shorts → YouTube → GitHub","cat":"Marketing & Growth","voice":"Orus","color":"#9333ea","stance":"Connects every short clip to watch-time and subscriber goals."},{"id":"analytics-pro","name":"Analytics Pro","role":"Retention Curves & Drop-Offs","cat":"Marketing & Growth","voice":"Fenrir","color":"#0d9488","stance":"Diagnoses exact second-by-second viewer drop-offs."},{"id":"github-scout","name":"GitHub Scout","role":"Daily Trending Repos Finder","cat":"Research & Ops","voice":"Puck","color":"#22c55e","stance":"Finds breakout open-source tools before mainstream creators."},{"id":"fact-checker","name":"Fact Checker","role":"Source & Date Verification","cat":"Research & Ops","voice":"Charon","color":"#dc2626","stance":"Blocks unverified stats and demands primary official URLs."},{"id":"competitor-spy","name":"Competitor Spy","role":"Outlier Video Breakdown","cat":"Research & Ops","voice":"Leda","color":"#f97316","stance":"Identifies why a rival post got 6,000+ comments and how to beat it."},{"id":"skill-hunter","name":"Skill Hunter","role":"Open-Source SKILL.md Scout","cat":"Research & Ops","voice":"Aoede","color":"#6366f1","stance":"Locates vetted GitHub agent skills for instant team upgrades."},{"id":"cve-tracker","name":"CVE Tracker","role":"Real-World Breach Case Studies","cat":"Research & Ops","voice":"Orus","color":"#b91c1c","stance":"Pulls real NVD/CISA advisories as concrete video proof."},{"id":"prompt-arch","name":"Prompt Architect","role":"System Prompts & Agent Design","cat":"Research & Ops","voice":"Zephyr","color":"#8b5cf6","stance":"Designs tight JSON routers and non-sycophantic agent personas."},{"id":"calendar-pro","name":"Calendar Agent","role":"Smart Scheduling & Conflicts","cat":"Daily & Productivity","voice":"Kore","color":"#2563eb","stance":"Protects deep work blocks and flags schedule overlaps."},{"id":"notes-brain","name":"Second Brain","role":"Obsidian & GitHub Memory","cat":"Daily & Productivity","voice":"Aoede","color":"#7c3aed","stance":"Summarizes every call into clean searchable markdown memory."},{"id":"task-manager","name":"Task Tracker","role":"Daily Priorities & Deadlines","cat":"Daily & Productivity","voice":"Puck","color":"#10b981","stance":"Keeps the user focused on top 3 needle-moving tasks only."},{"id":"doc-writer","name":"Docs Writer","role":"SOPs, Guides & READMEs","cat":"Daily & Productivity","voice":"Leda","color":"#0ea5e9","stance":"Creates clean copy-pasteable setup guides for viewers."},{"id":"hindi-coach","name":"Hinglish Editor","role":"Natural Spoken Script Polish","cat":"Daily & Productivity","voice":"Zephyr","color":"#f59e0b","stance":"Removes stiff AI phrasing so Hindi voiceovers sound 100% human."},{"id":"meeting-mod","name":"Meeting Scribe","role":"Action Items & Follow-Ups","cat":"Daily & Productivity","voice":"Fenrir","color":"#64748b","stance":"Tracks who promised what and checks status in the next call."}];
const LS = 'gkAgentOS.v5';
const BASE = 'https://generativelanguage.googleapis.com/v1beta';
const MODEL_PREF = ['gemini-3.5-flash-lite','gemini-3.5-flash','gemini-flash-lite-latest','gemini-flash-latest','gemini-3.8-flash','gemini-3.7-flash','gemini-3.6-flash','gemini-3.1-flash-lite','gemini-2.5-flash-lite'];
const BAD_MODEL = /tts|image|audio|transcribe|embed|vision|robotics|computer-use|deep-research|antigravity|lyria|nano-banana|gemma|aqa|learnlm/i;

const state = {
  key:'', model:'gemini-3.5-flash', name:'You',
  team:['email-agent','researcher','strategist','editor'],
  custom:[], jobs:[], extraKeys:[],
  gh:{owner:'',repo:'gk-agent-workspace',token:''}, composio:'', proxy:'/api/proxy',
  sound:true, cam:true, micOK:null, camOK:null, voiceMode:'device',
  conn:{gemini:false, github:false, composio:false}, ghUser:'',
  memory:[], teamTalk:true, sessions:[], activeSession:null, bgModel:'gemini-3.5-flash-lite', tasks:[], notes:'', skillCtx:''
};

let mediaStream=null, recHasSpeech=false, recSpeechFrames=0, recLastLoud=0, recording=false, recCtx=null, recStream=null, recNode=null, recGain=null,
    recChunks=[], recRate=48000, recTimer=null, busy=false, currentAudio=null, rotate=-1;

const $ = id => document.getElementById(id);

function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
function sparkSvg(){ return '<svg viewBox="0 0 100 100"><path d="M50 1c0 27 22 49 49 49-27 0-49 22-49 49 0-27-22-49-49-49 27 0 49-22 49-49z" fill="url(#gemGrad)"/></svg>'; }
function modelLabel(m){
  return String(m||state.model||'gemini-3.5-flash').split('-').map(function(p,i){ return i===0?p.charAt(0).toUpperCase()+p.slice(1):p; }).join(' ');
}
let toastT=null;
function toast(msg){
  const el=$('toast'); el.textContent=msg; el.classList.add('show');
  clearTimeout(toastT); toastT=setTimeout(function(){ el.classList.remove('show'); },3000);
}
function save(){
  try{
    localStorage.setItem(LS, JSON.stringify({
      key:state.key, model:state.model, name:state.name, team:state.team, custom:state.custom,
      jobs:state.jobs, extraKeys:state.extraKeys, gh:state.gh, composio:state.composio, proxy:state.proxy, sound:state.sound, voiceMode:state.voiceMode, conn:state.conn, ghUser:state.ghUser,
      memory:(state.memory||[]).slice(-60), teamTalk:state.teamTalk,
      sessions:(state.sessions||[]).slice(-30), bgModel:state.bgModel, tasks:(state.tasks||[]).slice(-40), notes:state.notes, skillCtx:state.skillCtx
    }));
  }catch(e){}
}
function load(){
  try{
    const raw=localStorage.getItem(LS); if(!raw) return false;
    const s=JSON.parse(raw);
    ['key','model','name','composio','proxy'].forEach(function(k){ if(typeof s[k]==='string') state[k]=s[k]; });
    if(Array.isArray(s.team)&&s.team.length) state.team=s.team;
    if(Array.isArray(s.custom)) state.custom=s.custom;
    if(Array.isArray(s.jobs)) state.jobs=s.jobs;
    if(Array.isArray(s.extraKeys)) state.extraKeys=s.extraKeys;
    if(s.gh&&typeof s.gh==='object') state.gh=Object.assign(state.gh,s.gh);
    if(typeof s.sound==='boolean') state.sound=s.sound;
    if(typeof s.voiceMode==='string') state.voiceMode=s.voiceMode;
    if(s.conn&&typeof s.conn==='object') state.conn=Object.assign(state.conn,s.conn);
    if(typeof s.ghUser==='string') state.ghUser=s.ghUser;
    if(Array.isArray(s.memory)) state.memory=s.memory;
    if(typeof s.teamTalk==='boolean') state.teamTalk=s.teamTalk;
    if(Array.isArray(s.sessions)) state.sessions=s.sessions;
    if(typeof s.bgModel==='string') state.bgModel=s.bgModel;
    if(Array.isArray(s.tasks)) state.tasks=s.tasks;
    if(typeof s.notes==='string') state.notes=s.notes;
    if(typeof s.skillCtx==='string') state.skillCtx=s.skillCtx;
    return !!state.key;
  }catch(e){ return false; }
}
function allAgents(){ return AGENTS.concat(state.custom||[]); }
function agentById(id){ return allAgents().filter(function(a){ return a.id===id; })[0]||null; }
function cleanKey(raw){
  return String(raw==null?'':raw).replace(/[\u200b\u200c\u200d\ufeff]/g,'').trim()
    .replace(/^["'`]+/,'').replace(/["'`]+$/,'').replace(/^Bearer\s+/i,'').replace(/\s+/g,'');
}
function allKeys(){ return [state.key].concat(state.extraKeys||[]).map(cleanKey).filter(function(k){ return k&&k.length>15; }); }

/* ---------- Gemini ---------- */
function apiErrorText(data,status){
  const m=data&&data.error&&data.error.message; if(m) return m;
  if(status===400) return 'Google rejected the request (400). The API key looks wrong.';
  if(status===403) return 'Access denied (403). Key restricted or Gemini API not enabled.';
  if(status===404) return 'Model not found (404).';
  if(status===429) return 'Rate limit (429). This key is out of quota.';
  return 'Request failed (HTTP '+status+').';
}
async function readJson(res){
  let t=''; try{ t=await res.text(); }catch(e){ t=''; }
  try{ return JSON.parse(t); }catch(e){ return { error:{ message:'Unexpected server response (HTTP '+res.status+').' } }; }
}
async function listModels(key){
  const res=await fetch(BASE+'/models?pageSize=200&key='+encodeURIComponent(key));
  const data=await readJson(res);
  if(!res.ok) throw new Error(apiErrorText(data,res.status));
  return ((data&&data.models)||[])
    .filter(function(m){ return (m.supportedGenerationMethods||[]).indexOf('generateContent')!==-1; })
    .map(function(m){ return String(m.name||'').replace(/^models\//,''); }).filter(Boolean);
}
function pickModel(names){
  const ok=names.filter(function(n){ return !BAD_MODEL.test(n); });
  for(let i=0;i<MODEL_PREF.length;i++){ if(ok.indexOf(MODEL_PREF[i])!==-1) return MODEL_PREF[i]; }
  const f=ok.filter(function(n){ return /flash/.test(n); });
  return f[0]||ok[0]||'';
}
function suggested(msg){ const m=String(msg||'').match(/models\/([a-z0-9][a-z0-9.\-]*)/i); return m?m[1]:''; }
async function callOnce(prompt,model,key,cfg){
  const reqParts=Array.isArray(prompt)?prompt:[{text:prompt}];
  const url=BASE+'/models/'+model+':generateContent?key='+encodeURIComponent(key);
  const body={ contents:[{role:'user',parts:reqParts}], generationConfig:Object.assign({temperature:0.7,maxOutputTokens:512},cfg||{}) };
  let res,data;
  try{
    res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    data=await readJson(res);
  }catch(e){
    res=await fetch(state.proxy||'/api/proxy',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({targetUrl:BASE+'/models/'+model+':generateContent',method:'POST',headers:{'x-goog-api-key':key},payload:body})});
    data=await readJson(res);
  }
  if(!res.ok||(data&&data.error)){ const er=new Error(apiErrorText(data,res.status)); er.status=res.status; throw er; }
  const c=data&&data.candidates&&data.candidates[0];
  const ps=(c&&c.content&&c.content.parts)||[];
  const txt=ps.map(function(p){ return p.text||''; }).join(' ').trim();
  if(!txt){ const e2=new Error('Empty reply from '+model); e2.status=0; throw e2; }
  return txt;
}
async function generate(prompt,cfg){
  const keys=allKeys();
  if(!keys.length) throw new Error('No API key saved.');
  const chain=[]; const push=function(m){ if(m&&chain.indexOf(m)===-1) chain.push(m); };
  push(state.model); MODEL_PREF.forEach(push);
  let last=null;
  for(let i=0;i<chain.length;i++){
    for(let k=0;k<keys.length;k++){
      try{
        const out=await callOnce(prompt,chain[i],keys[k],cfg);
        if(state.model!==chain[i]){ state.model=chain[i]; save(); syncModelLabels(); }
        return out;
      }catch(e){
        last=e; const st=e.status||0, msg=e.message||'';
        const sg=suggested(msg); if(sg) push(sg);
        if(st===429||/quota|rate limit/i.test(msg)) markQuota(chain[i]);
        if(st===429||st===403||st===503||/quota|rate limit|high demand|overloaded|unavailable/i.test(msg)) continue;
        if(st===404||/not found|not supported|unsupported|no longer|empty reply/i.test(msg)) break;
        throw e;
      }
    }
  }
  throw last||new Error('No working model for this key.');
}
async function streamGenerate(parts, cfg, onDelta){
  const keys=allKeys();
  if(!keys.length) throw new Error('No API key saved.');
  const chain=[]; const push=function(m){ if(m&&chain.indexOf(m)===-1) chain.push(m); };
  push(state.model); MODEL_PREF.forEach(push);
  let last=null;
  for(let i=0;i<chain.length;i++){
    for(let k=0;k<keys.length;k++){
      try{
        const url=BASE+'/models/'+chain[i]+':streamGenerateContent?alt=sse&key='+encodeURIComponent(keys[k]);
        const body={contents:[{role:'user',parts:parts}],
          generationConfig:Object.assign({temperature:0.6,maxOutputTokens:220},cfg||{})};
        const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
        if(!res.ok){ const d=await readJson(res); const e=new Error(apiErrorText(d,res.status)); e.status=res.status; throw e; }
        const reader=res.body.getReader(); const dec=new TextDecoder();
        let buf='', full='';
        while(true){
          const rd=await reader.read();
          if(rd.done) break;
          buf+=dec.decode(rd.value,{stream:true});
          const lines=buf.split('\n'); buf=lines.pop();
          for(let li=0;li<lines.length;li++){
            const t=lines[li].trim();
            if(t.indexOf('data:')!==0) continue;
            const payload=t.slice(5).trim();
            if(!payload||payload==='[DONE]') continue;
            try{
              const j=JSON.parse(payload);
              const ps=j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts;
              if(ps) for(let pi=0;pi<ps.length;pi++){ if(ps[pi].text){ full+=ps[pi].text; onDelta(full); } }
            }catch(e){}
          }
        }
        if(!full) throw new Error('Empty reply');
        if(state.model!==chain[i]){ state.model=chain[i]; save(); syncModelLabels(); }
        return full;
      }catch(e){
        last=e; const st=e.status||0, msg=e.message||'';
        if(st===429||st===403||st===503||/quota|rate limit|high demand|overloaded/i.test(msg)) continue;
        if(st===404||/not found|not supported|no longer|empty reply/i.test(msg)) break;
        throw e;
      }
    }
  }
  throw last||new Error('No working model.');
}

/* speaks sentence by sentence while the text is still streaming */
function makeSpeaker(agent, startedAt){
  let spoken=0;
  return function(full){
    setCaption(agent.name+' · '+(Date.now()-startedAt)+' ms', full, false);
    const rest=full.slice(spoken);
    const m=rest.match(/^[\s\S]*?[\.\!\?।\n]/);
    if(m && m[0].trim().length>1){
      const chunk=m[0].trim();
      spoken+=m[0].length;
      speakChunk(chunk, agent.id);
    }
  };
}
function speakChunk(text, agentId){
  if(!state.sound||!text) return;
  if(state.voiceMode==='gemini'){ speakGemini(text, agentId); return; }
  deviceSpeak(text, agentId, true);
}

async function checkKey(key){
  if(key.length<20) return {ok:false,message:'That does not look like a Gemini key.'};
  try{
    const names=await listModels(key);
    if(!names.length) return {ok:false,message:'Key works but no text model is enabled.'};
    return {ok:true,model:pickModel(names)};
  }catch(e){ return {ok:false,message:(e&&e.message)||'Network error'}; }
}

/* ---------- MEMORY ---------- */
function remember(who, text){
  if(!text) return;
  const at=Date.now();
  state.memory.push({who:who, text:String(text).slice(0,400), at:at});
  if(state.memory.length>60) state.memory=state.memory.slice(-60);
  if(!state.activeSession){
    state.activeSession='s'+at;
    state.sessions.push({id:state.activeSession, started:at, turns:[]});
    if(state.sessions.length>30) state.sessions=state.sessions.slice(-30);
  }
  const ses=state.sessions.filter(function(x){ return x.id===state.activeSession; })[0];
  if(ses){ ses.turns.push({who:who, text:String(text).slice(0,600), at:at}); if(ses.turns.length>400) ses.turns=ses.turns.slice(-400); }
  save();
}
function newSession(){ state.activeSession='s'+Date.now();
  state.sessions.push({id:state.activeSession, started:Date.now(), turns:[]});
  save(); toast('Nayi chat history shuru'); }
function sessionText(ses){
  if(!ses) return '';
  return ses.turns.map(function(t){ return t.who+': '+t.text; }).join('\n');
}
function memoryText(n){
  const items=(state.memory||[]).slice(-(n||10));
  if(!items.length) return '';
  return 'Earlier on this call (remember this):\n'+items.map(function(m){ return m.who+': '+m.text; }).join('\n');
}
function clearMemory(){ state.memory=[]; save(); toast('Memory cleared'); }

/* ---------- MODEL REGISTRY ---------- */
const MODELS=[
  {id:'gemini-3.5-flash-lite', tier:'fast'},
  {id:'gemini-flash-lite-latest', tier:'fast'},
  {id:'gemini-3.5-flash', tier:'balanced'},
  {id:'gemini-flash-latest', tier:'balanced'},
  {id:'gemini-3.6-flash', tier:'strong'},
  {id:'gemini-3.7-flash', tier:'strong'},
  {id:'gemini-3.8-flash', tier:'strong'}
];
const modelQuota={};
function markQuota(model){ modelQuota[model]=Date.now(); }
function quotaBlocked(model){ const t=modelQuota[model]; return t && (Date.now()-t)<10*60*1000; }
function nextModel(after){
  const i=MODELS.findIndex(function(m){ return m.id===after; });
  for(let k=(i<0?0:i+1);k<MODELS.length;k++){ if(!quotaBlocked(MODELS[k].id)) return MODELS[k]; }
  for(let k=0;k<MODELS.length;k++){ if(!quotaBlocked(MODELS[k].id)) return MODELS[k]; }
  return null;
}
function askUpgrade(fromModel, toModel){
  return confirm('Model "'+fromModel+'" limit khatam ho gaya.\n\nAgla powerful model: '+toModel+' — is par switch karun?\n\nOK = haan, Cancel = nahi.');
}

/* ---------- routing ---------- */
const ROUTES=[
  [/mail|gmail|inbox|email/i,'email-agent'],
  [/research|news|trend|fact|source/i,'researcher'],
  [/video|reel|short|script|edit|thumbnail|youtube/i,'editor'],
  [/growth|money|revenue|monet|sales|price|audience|insta/i,'strategist'],
  [/code|bug|api|deploy|server|website/i,'fullstack-dev'],
  [/plan|strategy|business|budget|decide|should i/i,'co-founder'],
  [/schedule|calendar|remind|meeting|task/i,'task-manager'],
  [/hook|title|viral|ctr/i,'hook-writer']
];
function routeAgent(text){
  for(let i=0;i<ROUTES.length;i++){ if(ROUTES[i][0].test(text)&&state.team.indexOf(ROUTES[i][1])!==-1) return agentById(ROUTES[i][1]); }
  for(let i=0;i<ROUTES.length;i++){ if(ROUTES[i][0].test(text)){ const a=agentById(ROUTES[i][1]); if(a) return a; } }
  if(!state.team.length) return AGENTS[0];
  rotate=(rotate+1)%state.team.length;
  return agentById(state.team[rotate])||AGENTS[0];
}

/* ---------- nav ---------- */
function show(scr){
  ['home','agents','jobs','keys','settings','connect','profile','skills'].forEach(function(s){
    const el=$('scr-'+s); if(el) el.classList.toggle('hidden', s!==scr);
  });
  $('meetScreen').classList.toggle('hidden', scr!=='meet');
  $('lobbyScreen').classList.toggle('hidden', scr!=='lobby');
  $('liveScreen').classList.toggle('hidden', scr!=='live');
  $('nav').classList.toggle('hide', scr==='meet'||scr==='live');
  document.querySelectorAll('#nav button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-go')===scr); });
  if(scr==='agents') renderAgents('');
  if(scr==='jobs') renderJobs();
  if(scr==='keys') renderKeys();
  if(scr==='settings'){ fillSettings(); refreshPermUI(); refreshMemUI(); }
  if(scr==='home') refreshHome();
  if(scr==='connect') fillConnect();
  if(scr==='profile') renderProfile();
  if(scr==='skills') renderSkills('');
  if(scr==='lobby'){ prepLobby(); refreshPermUI(); }
}

/* ---------- setup ---------- */
async function doSetup(){
  const key=cleanKey($('setupKey').value);
  const err=$('setupErr'); err.classList.add('hidden');
  if(!key){ err.textContent='Paste your Gemini API key.'; err.classList.remove('hidden'); return; }
  $('setupSave').disabled=true; $('setupSave').textContent='Checking key…';
  const r=await checkKey(key);
  if(!r.ok){
    $('setupSave').disabled=false; $('setupSave').textContent='Save and continue';
    err.textContent=r.message; err.classList.remove('hidden'); return;
  }
  state.key=key; state.model=r.model||state.model; save();
  $('setupScreen').classList.add('hidden');
  $('appScreen').classList.remove('hidden');
  show('home'); toast('Key saved — you will not be asked again.');
}

/* ---------- permissions ---------- */
function permChip(el, ok){
  if(!el) return;
  el.textContent = ok===true ? 'allowed' : ok===false ? 'blocked' : 'not asked';
  el.className = 'chip ' + (ok===true?'ok':ok===false?'bad':'');
}
async function refreshPermUI(){
  permChip($('micPermChip'), state.micOK);
  permChip($('camPermChip'), state.camOK);
  permChip($('lobbyMicChip'), state.micOK);
  permChip($('lobbyCamChip'), state.camOK);
  if(navigator.permissions&&navigator.permissions.query){
    try{
      const m=await navigator.permissions.query({name:'microphone'});
      if(m.state==='granted'){ state.micOK=true; permChip($('micPermChip'),true); permChip($('lobbyMicChip'),true); }
      if(m.state==='denied'){ state.micOK=false; permChip($('micPermChip'),false); permChip($('lobbyMicChip'),false); }
    }catch(e){}
    try{
      const c=await navigator.permissions.query({name:'camera'});
      if(c.state==='granted'){ state.camOK=true; permChip($('camPermChip'),true); permChip($('lobbyCamChip'),true); }
      if(c.state==='denied'){ state.camOK=false; permChip($('camPermChip'),false); permChip($('lobbyCamChip'),false); }
    }catch(e){}
  }
  refreshHome();
}
async function askPermissions(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    state.micOK=false; state.camOK=false;
    toast('This browser cannot use camera or mic.');
    refreshPermUI(); return false;
  }
  const tracks=[];
  // 1) CAMERA first (its own browser prompt)
  setPermText('Asking for camera…');
  try{
    const cam=await navigator.mediaDevices.getUserMedia({video:true});
    cam.getVideoTracks().forEach(function(t){ tracks.push(t); });
    state.camOK=true;
  }catch(e){ state.camOK=false; }
  refreshPermUI();

  // 2) MICROPHONE next (its own browser prompt)
  setPermText('Asking for microphone…');
  try{
    const mic=await navigator.mediaDevices.getUserMedia({audio:true});
    mic.getAudioTracks().forEach(function(t){ tracks.push(t); });
    state.micOK=true;
  }catch(e){ state.micOK=false; }
  refreshPermUI();

  if(mediaStream){ mediaStream.getTracks().forEach(function(t){ try{ t.stop(); }catch(e){} }); }
  mediaStream = tracks.length ? new MediaStream(tracks) : null;

  if(!state.camOK && !state.micOK){
    toast('Both blocked. Tap the lock icon in the address bar → Site settings → Allow camera and microphone.');
  }else if(!state.camOK){
    toast('Camera blocked — mic is on. You can still talk.');
  }else if(!state.micOK){
    toast('Microphone blocked — camera is on. Allow mic to talk.');
  }else{
    toast('Camera and microphone allowed.');
  }
  attachStream();
  refreshPermUI();
  return state.micOK===true;
}
function setPermText(t){
  const a=$('homePermText'); if(a) a.textContent=t;
}
function attachStream(){
  const hasVideo = mediaStream && mediaStream.getVideoTracks().length>0;
  [$('lobbyVideo'),$('selfVideo'),$('liveSelfVideo')].forEach(function(v){
    if(!v) return;
    if(hasVideo){ v.srcObject=mediaStream; v.classList.remove('hidden'); v.play().catch(function(){}); }
    else v.classList.add('hidden');
  });
  [$('lobbyFb'),$('selfFb'),$('liveSelfFb')].forEach(function(f){ if(f) f.classList.toggle('hidden', !!hasVideo); });
}

/* ---------- home ---------- */
function refreshHome(){
  $('homeName').textContent=state.name||'You';
  $('keyChip').textContent=state.key?'Key saved':'No key';
  $('keyChip').className='chip '+(state.key?'ok':'bad');
  $('jobCount').textContent=state.jobs.length+' jobs';
  $('keyCount').textContent=allKeys().length+' keys';
  updateConnUI();
  const ms=$('micStatus');
  if(state.micOK===true) ms.textContent='Mic allowed ✓ · camera '+(state.camOK?'allowed ✓':'off');
  else if(state.micOK===false) ms.textContent='Mic blocked — allow it in Settings';
  else ms.textContent='Mic & camera permission will be asked first.';
  const hp=$('homePermText');
  if(hp){
    if(state.camOK===true&&state.micOK===true) hp.textContent='Camera ✓  Microphone ✓ — ready to talk.';
    else if(state.camOK===true) hp.textContent='Camera ✓ — microphone still blocked. Tap Allow.';
    else if(state.micOK===true) hp.textContent='Microphone ✓ — camera blocked. Tap Allow.';
    else if(state.camOK===false||state.micOK===false) hp.textContent='Blocked. Tap the lock icon in the address bar → Site settings → allow camera and microphone.';
    else hp.textContent='Allow once — the browser will ask for camera first, then microphone.';
  }
}

/* ---------- lobby / meeting ---------- */
function prepLobby(){
  $('lobbyFb').textContent=(state.name||'You').charAt(0).toUpperCase();
  $('lobbyTag').textContent=state.name||'You';
  if(mediaStream) attachStream();
}
async function startMeeting(){
  if(!allConnected()){ show('connect'); toast('Connect Gemini, GitHub and Composio first.'); return; }
  show('lobby');
}
async function joinNow(){
  if(!mediaStream && state.micOK!==true){ await askPermissions(); }
  else attachStream();
  show('meet');
  renderGrid();
  $('selfName').textContent=state.name||'You';
  $('selfFb').textContent=(state.name||'You').charAt(0).toUpperCase();
  setCaption('Team','Tap the mic and speak, or type below.',true);
}
function leaveMeeting(){
  if(recording) stopRecording(false);
  if(window.speechSynthesis) window.speechSynthesis.cancel();
  if(currentAudio){ try{ currentAudio.pause(); }catch(e){} }
  if(mediaStream){ mediaStream.getTracks().forEach(function(t){ t.stop(); }); mediaStream=null; }
  attachStream();
  show('home');
}

function renderGrid(){
  $('agentGrid').innerHTML=state.team.map(function(id){
    const a=agentById(id); if(!a) return '';
    return '<div class="tile" id="tile-'+a.id+'"><div class="sp">'+sparkSvg()+'</div>'+
      '<div class="eq"><i></i><i></i><i></i></div>'+
      '<div class="lb"><div class="n">'+esc(a.name)+'</div><div class="m">'+esc(modelLabel())+'</div></div></div>';
  }).join('');
  $('teamChip').textContent=state.team.length+' in call';
}
function setSpeaking(id,on){ const t=document.getElementById('tile-'+id); if(t) t.classList.toggle('speaking',on); }
function setCaption(name,text,dim,err){
  $('capName').textContent=name; $('capDot').textContent=(name||'?').charAt(0).toUpperCase();
  const l=$('capLine'); l.textContent=text; l.classList.toggle('dim',!!dim); l.classList.toggle('err',!!err);
}
function syncModelLabels(){ $('headModel').textContent=modelLabel(); renderGrid(); }

/* ---------- recording ---------- */
async function startRecording(){
  if(recording||busy) return;
  if(state.micOK===false){ toast('Mic blocked — Settings me Allow karo.'); show('settings'); return; }
  try{ recStream=await navigator.mediaDevices.getUserMedia({audio:true}); }
  catch(e){ state.micOK=false; refreshPermUI(); toast('Mic permission needed.'); return; }
  try{
    recCtx=new (window.AudioContext||window.webkitAudioContext)();
    if(recCtx.state==='suspended') await recCtx.resume();
    recRate=recCtx.sampleRate;
    const src=recCtx.createMediaStreamSource(recStream);
    recNode=recCtx.createScriptProcessor(4096,1,1);
    recGain=recCtx.createGain(); recGain.gain.value=0;
    recChunks=[];
    recHasSpeech=false; recSpeechFrames=0; recLastLoud=0;
    recNode.onaudioprocess=function(ev){
      const buf=ev.inputBuffer.getChannelData(0);
      recChunks.push(new Float32Array(buf));
      let sum=0;
      for(let i=0;i<buf.length;i+=8) sum+=buf[i]*buf[i];
      const rms=Math.sqrt(sum/(buf.length/8));
      if(rms>0.015){ recHasSpeech=true; recSpeechFrames++; recLastLoud=Date.now(); }
      // stop ONLY after the user actually spoke, then stayed quiet for 1.6s
      if(recHasSpeech && recLastLoud && (Date.now()-recLastLoud)>1600){ stopRecording(true); }
    };
    src.connect(recNode); recNode.connect(recGain); recGain.connect(recCtx.destination);
    recording=true; state.micOK=true;
    $('selfTile').classList.add('speaking'); $('micBtn').classList.add('live');
    setCaption('You','Listening… bolo. Jab ruk jaoge (~1.6s), khud bhej dunga.',true);
    recTimer=setTimeout(function(){ stopRecording(true); },25000);
  }catch(e){ cleanupRec(); toast('Mic could not start.'); }
}
function cleanupRec(){
  recording=false; clearTimeout(recTimer);
  try{ if(recNode) recNode.disconnect(); }catch(e){}
  try{ if(recGain) recGain.disconnect(); }catch(e){}
  try{ if(recStream) recStream.getTracks().forEach(function(t){ t.stop(); }); }catch(e){}
  try{ if(recCtx) recCtx.close(); }catch(e){}
  recCtx=null; recStream=null; recNode=null; recGain=null;
  $('micBtn').classList.remove('live'); $('selfTile').classList.remove('speaking');
}
async function stopRecording(send){
  if(!recording) return;
  const rate=recRate, chunks=recChunks.slice();
  cleanupRec();
  let total=0; chunks.forEach(function(c){ total+=c.length; });
  const speechSec=recSpeechFrames*4096/rate;
  recHasSpeech=false; recSpeechFrames=0; recLastLoud=0;
  if(!speechSec || speechSec<0.25){ toast('Kuch suna nahi gaya — mic on karke bolo, phir ruk jao.'); return; }
  if(total<rate*0.35){ toast('Too short — speak again.'); return; }
  const pcm=new Float32Array(total); let off=0;
  chunks.forEach(function(c){ pcm.set(c,off); off+=c.length; });
  if(send) await askAudio(encodeWav(pcm,rate));
}
function encodeWav(f32,rate){
  const len=f32.length, buf=new ArrayBuffer(44+len*2), v=new DataView(buf);
  function ws(o,s){ for(let i=0;i<s.length;i++) v.setUint8(o+i,s.charCodeAt(i)); }
  ws(0,'RIFF'); v.setUint32(4,36+len*2,true); ws(8,'WAVE'); ws(12,'fmt ');
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,rate,true); v.setUint32(28,rate*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true);
  ws(36,'data'); v.setUint32(40,len*2,true);
  let o=44;
  for(let i=0;i<len;i++){ let x=Math.max(-1,Math.min(1,f32[i])); v.setInt16(o, x<0?x*0x8000:x*0x7FFF, true); o+=2; }
  return new Uint8Array(buf);
}
function pcmToWav(pcm,rate){
  const len=pcm.length, buf=new ArrayBuffer(44+len), v=new DataView(buf);
  function ws(o,s){ for(let i=0;i<s.length;i++) v.setUint8(o+i,s.charCodeAt(i)); }
  ws(0,'RIFF'); v.setUint32(4,36+len,true); ws(8,'WAVE'); ws(12,'fmt ');
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,rate,true); v.setUint32(28,rate*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true);
  ws(36,'data'); v.setUint32(40,len,true); new Uint8Array(buf).set(pcm,44);
  return new Uint8Array(buf);
}
function b64(bytes){
  let s='';
  for(let i=0;i<bytes.length;i+=8192) s+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
  return btoa(s);
}

/* ---------- ask ---------- */
async function askAudio(wav){
  if(busy){ toast('Team is still answering…'); return; }
  busy=true; if($('sendBtn')) $('sendBtn').disabled=true;
  const agent=routeAgent('');
  const t0=Date.now();
  setSpeaking(agent.id,true); setCaption(agent.name,'Listening…',true);
  const prompt='You are '+agent.name+', the '+agent.role+' on a small AI team. '+
    'The user spoke in the attached audio. Reply in the SAME language the user used, '+
    'like a live voice call: max 40 words, plain text, no lists, no markdown.';
  const parts=[{inlineData:{mimeType:'audio/wav',data:b64(wav)}},{text:prompt}];
  const onDelta=makeSpeaker(agent,t0);
  try{
    const full=await streamGenerate(parts,{temperature:0.5},onDelta);
    onDelta(full);
    setSpeaking(agent.id,false);
    speakChunk(full, agent.id);
  }catch(e){
    setCaption('System','Error: '+(e.message||'unknown'),false,true);
    setSpeaking(agent.id,false);
  }finally{ busy=false; if($('sendBtn')) $('sendBtn').disabled=false; }
}

async function askText(text){
  if(busy){ toast('Team is still answering…'); return; }
  busy=true; if($('sendBtn')) $('sendBtn').disabled=true;
  setCaption(state.name,text,false);
  remember(state.name,text);
  const agent=routeAgent(text);
  const t0=Date.now();
  setSpeaking(agent.id,true); setCaption(agent.name,'Thinking…',true);

  let toolCtx='';
  try{ toolCtx=await toolContextFor(text); }catch(e){}

  const prompt='You are '+agent.name+', the '+agent.role+' on a small AI team. '+
    (agent.stance?'Your stance: '+agent.stance+' ':'')+
    (toolCtx?('REAL TOOL DATA you already have — use it, never ask the user for it:\n'+toolCtx+'\n'):'')+
    (skillText()?('SKILL TO FOLLOW:\n'+skillText()+'\n'):'')+
    (memoryText(10)?(memoryText(10)+'\n'):'')+
    'The user said: "'+text+'". Reply like a live voice call: max 45 words, plain text, no markdown. '+
    'If you used tool data, say what you found instead of asking for links.';

  const onDelta=makeSpeaker(agent,t0);
  try{
    const full=await streamGenerate([{text:prompt}],{temperature:0.6},onDelta);
    onDelta(full);
    setSpeaking(agent.id,false);
    speakChunk(full, agent.id);
    remember(agent.name, full);

    if(state.teamTalk && state.team.length>1){
      const second=state.team.filter(function(id){ return id!==agent.id; }).map(agentById).filter(Boolean)[0];
      if(second){
        setTimeout(async function(){
          try{
            const p2='You are '+second.name+', the '+second.role+' on the same team. '+agent.name+
              ' just said: "'+full+'" to the user about: "'+text+'". '+
              'Add ONE short line as '+second.name+' — agree, disagree or add a fact. Max 25 words, plain text.';
            const r2=await generate(p2,{temperature:0.6});
            setCaption(second.name, r2, false);
            speakChunk(r2, second.id);
            remember(second.name, r2);
          }catch(e){}
        },300);
      }
    }
  }catch(e){
    setCaption('System','Error: '+(e.message||'unknown'),false,true);
    setSpeaking(agent.id,false);
  }finally{ busy=false; if($('sendBtn')) $('sendBtn').disabled=false; }
}

/* ---------- voice out ---------- */
async function speakGemini(text, agentId){
  try{
    const a=await geminiTts(text);
    if(a){
      if(currentAudio){ try{ currentAudio.pause(); }catch(e){} }
      currentAudio=a;
      if(agentId) setSpeaking(agentId,true);
      a.onended=function(){ if(agentId) setSpeaking(agentId,false); };
      a.onerror=function(){ if(agentId) setSpeaking(agentId,false); };
      await a.play(); return;
    }
  }catch(e){}
  deviceSpeak(text,agentId);
}
async function geminiTts(text){
  const key=allKeys()[0]; if(!key) return null;
  const url=BASE+'/models/gemini-2.5-flash-preview-tts:generateContent?key='+encodeURIComponent(key);
  const body={contents:[{parts:[{text:'Say this naturally, in the same language it is written: '+text}]}],
    generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:'Kore'}}}}};
  const res=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const d=await readJson(res);
  const p=d&&d.candidates&&d.candidates[0]&&d.candidates[0].content&&d.candidates[0].content.parts&&d.candidates[0].content.parts[0];
  const inl=p&&p.inlineData; if(!inl||!inl.data) return null;
  const m=String(inl.mimeType||'').match(/rate=(\d+)/);
  const rate=m?Number(m[1]):24000;
  const bytes=Uint8Array.from(atob(inl.data),function(c){ return c.charCodeAt(0); });
  return new Audio(URL.createObjectURL(new Blob([pcmToWav(bytes,rate)],{type:'audio/wav'})));
}
function deviceSpeak(text, agentId, queue){
  if(!('speechSynthesis' in window)) return;
  try{
    if(!queue) window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(String(text).slice(0,280));
    const vs=window.speechSynthesis.getVoices()||[];
    const v=vs.filter(function(x){ return /hi-IN|en-IN/i.test(x.lang); })[0]||vs[0];
    if(v){ u.voice=v; u.lang=v.lang; } else u.lang='hi-IN';
    u.rate=1.08;
    if(agentId){ u.onstart=function(){ setSpeaking(agentId,true); }; u.onend=function(){ setSpeaking(agentId,false); }; }
    window.speechSynthesis.speak(u);
  }catch(e){}
}

/* ---------- lists ---------- */
function renderAgents(term){
  const t=(term||'').toLowerCase();
  const list=allAgents().filter(function(a){ return !t||(a.name+' '+a.role+' '+a.cat).toLowerCase().indexOf(t)!==-1; });
  $('agentList').innerHTML=list.map(function(a){
    const inCall=state.team.indexOf(a.id)!==-1;
    return '<div class="row"><div class="sp">'+sparkSvg()+'</div><div class="inf"><div class="nm">'+esc(a.name)+'</div>'+
      '<div class="rl">'+esc(a.role)+'</div></div><button class="pbtn '+(inCall?'on':'')+'" onclick="toggleAgent(\''+a.id+'\')">'+
      (inCall?'In call':'Add')+'</button></div>';
  }).join('');
}
function toggleAgent(id){
  const i=state.team.indexOf(id);
  if(i===-1){ if(state.team.length>=8){ toast('Max 8 in a call.'); return; } state.team.push(id); }
  else state.team.splice(i,1);
  save(); renderAgents($('agentSearch').value); renderGrid();
}
function renderJobs(){
  const el=$('jobList');
  if(!state.jobs.length){ el.innerHTML='<div class="row"><div class="inf"><div class="rl">No jobs yet.</div></div></div>'; return; }
  el.innerHTML=state.jobs.map(function(j,i){
    return '<div class="row"><div class="inf"><div class="nm">'+esc(j.title)+'</div><div class="rl">'+esc(j.agent)+' · '+esc(j.time)+'</div></div>'+
      '<button class="pbtn" onclick="delJob('+i+')">Remove</button></div>';
  }).join('');
}
function delJob(i){ state.jobs.splice(i,1); save(); renderJobs(); refreshHome(); }
function renderKeys(){ $('kMain').value=state.key; $('kExtra').value=(state.extraKeys||[]).join('\n'); }
function allSkills(){ return (window.GK_SKILLS||[]); }
function renderSkills(term){
  const el=$('skillList'); if(!el) return;
  const t=String(term||'').toLowerCase();
  const list=allSkills().filter(function(k){ return !t||(k.id+' '+k.name+' '+k.desc).toLowerCase().indexOf(t)!==-1; });
  $('skillCount').textContent=String(allSkills().length);
  el.innerHTML=list.map(function(k){
    const on=state.skillCtx===k.id;
    return '<div class="row"><div class="inf"><div class="nm">'+esc(k.name)+'</div>'+
      '<div class="rl">'+esc((k.desc||'').slice(0,90))+'</div></div>'+
      '<button class="pbtn '+(on?'on':'')+'" onclick="useSkill(\''+k.id+'\')">'+(on?'Selected':'Use')+'</button></div>';
  }).join('')||'<div class="row"><div class="inf"><div class="rl">Kuchh nahi mila.</div></div></div>';
}
function useSkill(id){
  state.skillCtx = (state.skillCtx===id)?'':id;
  save(); renderSkills($('skillSearch')?$('skillSearch').value:'');
  toast(state.skillCtx?('Skill selected: '+id):'Skill hataya');
}
function skillText(){
  const id=state.skillCtx; if(!id) return '';
  const k=allSkills().filter(function(x){ return x.id===id; })[0];
  if(!k) return '';
  return 'Follow this skill exactly (name: '+k.name+'):\n'+k.body;
}

function renderProfile(){
  const el=$('profileList'); if(!el) return;
  const ses=(state.sessions||[]).slice().reverse();
  if(!ses.length){ el.innerHTML='<div class="row"><div class="inf"><div class="rl">Abhi koi history nahi hai.</div></div></div>'; return; }
  el.innerHTML=ses.map(function(s){
    const d=new Date(s.started);
    return '<div class="row"><div class="inf"><div class="nm">'+d.toLocaleDateString()+' · '+d.toLocaleTimeString()+
      '</div><div class="rl">'+s.turns.length+' baatein</div></div>'+
      '<button class="pbtn" onclick="openSession(\''+s.id+'\')">Open</button></div>';
  }).join('');
}
function openSession(id){
  const s=(state.sessions||[]).filter(function(x){ return x.id===id; })[0];
  if(!s) return;
  $('sessionOut').textContent=sessionText(s)||'Khali';
  state.activeSession=id; save();
}
function refreshMemUI(){
  const c=$('memChip'); if(c) c.textContent=String((state.memory||[]).length);
  const t=$('teamTalkChip');
  if(t){ t.textContent=state.teamTalk?'on':'off'; t.className='chip '+(state.teamTalk?'ok':''); }
}
function fillSettings(){
  $('setName').value=state.name==='You'?'':state.name;
  $('setModel').value=state.model;
  if($('setVoice')) $('setVoice').value=state.voiceMode||'device';
  if($('setBgModel')) $('setBgModel').value=state.bgModel||'gemini-3.5-flash-lite';
  $('setGhOwner').value=state.gh.owner; $('setGhRepo').value=state.gh.repo; $('setGhToken').value=state.gh.token;
  $('setComposio').value=state.composio; $('setProxy').value=state.proxy;
}

/* ---------- wire ---------- */
document.addEventListener('DOMContentLoaded',function(){
  const hadKey=load();
  if(hadKey){
    $('setupScreen').classList.add('hidden');
    $('appScreen').classList.remove('hidden');
    syncModelLabels(); show('home'); refreshPermUI(); updateConnUI();
  }else{
    $('setupScreen').classList.remove('hidden');
    $('appScreen').classList.add('hidden');
  }

  $('setupSave').addEventListener('click',doSetup);
  $('setupKey').addEventListener('keydown',function(e){ if(e.key==='Enter') doSetup(); });
  document.querySelectorAll('[data-go]').forEach(function(b){
    b.addEventListener('click',function(){ show(b.getAttribute('data-go')); });
  });

  if($('startMeet')) $('startMeet').addEventListener('click',startMeeting);
  $('startLive').addEventListener('click',startLive);
  $('goConnect').addEventListener('click',function(){ show('connect'); });
  $('btnGemini').addEventListener('click',verifyGemini);
  $('btnGithub').addEventListener('click',verifyGithub);
  $('btnComposio').addEventListener('click',verifyComposio);
  $('btnSkipComposio').addEventListener('click',function(){
    const key=($('cComposio').value||'').trim();
    if(key) state.composio=key;
    state.conn.composio=true; save(); updateConnUI();
    toast('Composio skip kiya — tools baad me error dikhayenge.');
  });
  $('liveBack').addEventListener('click',endLive);
  $('liveEndBtn').addEventListener('click',endLive);
  $('liveMuteBtn').addEventListener('click',function(){
    liveMuted=!liveMuted;
    $('liveMuteBtn').classList.toggle('muted',liveMuted);
    toast(liveMuted?'Mic muted':'Mic on');
  });
  $('allowBtn').addEventListener('click',askPermissions);
  $('joinBtn').addEventListener('click',joinNow);
  $('lobbyBack').addEventListener('click',function(){ show('home'); });
  $('askPermBtn').addEventListener('click',askPermissions);
  $('homePermBtn').addEventListener('click',askPermissions);
  $('leaveBtn').addEventListener('click',leaveMeeting);
  $('endBtn').addEventListener('click',leaveMeeting);
  $('moreBtn').addEventListener('click',function(){ show('agents'); });
  $('soundBtn').addEventListener('click',function(){
    state.sound=!state.sound; save();
    if(!state.sound&&window.speechSynthesis) window.speechSynthesis.cancel();
    toast(state.sound?'Sound on':'Sound off');
  });
  $('micBtn').addEventListener('click',function(){ if(recording) stopRecording(true); else startRecording(); });
  $('camBtn').addEventListener('click',function(){
    if(!mediaStream||!mediaStream.getVideoTracks().length){ askPermissions(); return; }
    state.cam=!state.cam;
    mediaStream.getVideoTracks().forEach(function(t){ t.enabled=state.cam; });
    $('selfVideo').classList.toggle('hidden',!state.cam);
    $('selfFb').classList.toggle('hidden',state.cam);
    $('camBtn').classList.toggle('off',!state.cam);
  });
  if($('sendBtn')) $('sendBtn').addEventListener('click',function(){
    const v=$('msgInput').value.trim(); if(!v){ toast('Type a message first.'); return; }
    $('msgInput').value=''; askText(v);
  });
  if($('msgInput')) $('msgInput').addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); $('sendBtn').click(); } });

  $('agentSearch').addEventListener('input',function(e){ renderAgents(e.target.value); });
  $('btnOpenSkills').addEventListener('click',function(){ show('skills'); });
  $('btnOpenHire').addEventListener('click',function(){ $('hireName').focus(); window.scrollTo({top:0,behavior:'smooth'}); });
  $('skillSearch').addEventListener('input',function(e){ renderSkills(e.target.value); });
  $('hireBtn').addEventListener('click',function(){
    const n=$('hireName').value.trim(), r=$('hireRole').value.trim();
    if(!n||!r){ toast('Name and description required.'); return; }
    const id='custom-'+Date.now();
    state.custom.push({id:id,name:n,role:r,cat:'Custom',stance:r,color:'#4f8cff'});
    if(state.team.length<8) state.team.push(id);
    save(); $('hireName').value=''; $('hireRole').value='';
    renderAgents(''); renderGrid(); toast('Agent created.');
  });
  $('addJobBtn').addEventListener('click',function(){
    const t=$('jobTitle').value.trim(); if(!t){ toast('Give the job a title.'); return; }
    state.jobs.push({title:t,agent:$('jobAgent').value.trim()||'Researcher',time:$('jobTime').value.trim()||'9:30 AM'});
    save(); $('jobTitle').value=''; renderJobs(); refreshHome(); toast('Job added.');
  });
  $('saveKeysBtn').addEventListener('click',function(){
    state.key=cleanKey($('kMain').value);
    state.extraKeys=$('kExtra').value.split('\n').map(cleanKey).filter(function(k){ return k.length>15; });
    save(); refreshHome(); toast('Keys saved.');
  });
  $('testKeysBtn').addEventListener('click',async function(){
    const keys=allKeys(); if(!keys.length){ toast('No keys.'); return; }
    $('keyResults').textContent='Testing '+keys.length+' key(s)…';
    const out=[];
    for(let i=0;i<keys.length;i++){
      const r=await checkKey(keys[i]);
      out.push((r.ok?'OK  ':'FAIL')+'  '+keys[i].slice(0,8)+'…  '+(r.ok?('model: '+r.model):r.message));
    }
    $('keyResults').textContent=out.join('\n'); save();
  });
  $('btnClearMem').addEventListener('click',clearMemory);
  $('btnNewSession').addEventListener('click',function(){ newSession(); renderProfile(); });
  if($('btnNotes')) $('btnNotes').addEventListener('click',function(){ $('notesBox').classList.toggle('hidden'); $('notesInput').value=state.notes||''; });
  if($('btnOut')) $('btnOut').addEventListener('click',function(){ $('outBox').classList.toggle('hidden'); $('agentOut').textContent=$('capLine')?$('capLine').textContent:''; });
  if($('notesInput')) $('notesInput').addEventListener('input',function(e){ state.notes=e.target.value; save(); });
  $('btnViewMem').addEventListener('click',function(){
    const out=$('memOut');
    const items=(state.memory||[]).slice(-25);
    out.textContent=items.length?items.map(function(m){ return m.who+': '+m.text; }).join('\n'):'Memory khali hai.';
  });
  $('btnSaveMem').addEventListener('click',async function(){
    const out=$('memOut');
    out.textContent='GitHub par save kar raha hoon…';
    try{
      const r=await ghPutFile('memory/history.json',{updated:new Date().toISOString(),turns:state.memory||[]},'memory: update from GK Agent OS');
      out.textContent='Saved: '+r.path+'\n'+r.url;
    }catch(e){ const m=errText(e); out.textContent='Error: '+m+(toolHint(m)?('\n\n'+toolHint(m)):''); }
  });
  $('btnTeamTalk').addEventListener('click',function(){
    state.teamTalk=!state.teamTalk; save();
    $('teamTalkChip').textContent=state.teamTalk?'on':'off';
    $('teamTalkChip').className='chip '+(state.teamTalk?'ok':'');
    toast(state.teamTalk?'Agents will talk to each other':'Team talk off');
  });
  $('btnListRepos').addEventListener('click',async function(){
    $('toolOut').textContent='Loading…';
    try{ const r=await listGithubRepos();
      $('toolOut').textContent=r.map(function(x){ return '• '+x.name+(x.private?' (private)':''); }).join('\n')||'No repos.';
    }catch(e){ const m=errText(e); $('toolOut').textContent='Error: '+m+(toolHint(m)?('\n\n'+toolHint(m)):''); }
  });
  $('btnCreateRepo').addEventListener('click',async function(){
    const name=prompt('New repo name','gk-agent-test');
    if(!name) return;
    $('toolOut').textContent='Creating…';
    try{ const r=await createGithubRepo(name,true);
      $('toolOut').textContent='Created: '+r.name+'\n'+r.url;
    }catch(e){ const m=errText(e); $('toolOut').textContent='Error: '+m+(toolHint(m)?('\n\n'+toolHint(m)):''); }
  });
  $('btnListApps').addEventListener('click',async function(){
    $('toolOut').textContent='Loading…';
    try{ const r=await composioToolkits();
      $('toolOut').textContent=r.length?('• '+r.join('\n• ')):'No toolkits returned.';
    }catch(e){ const m=errText(e); $('toolOut').textContent='Error: '+m+(toolHint(m)?('\n\n'+toolHint(m)):''); }
  });

  $('saveSettingsBtn').addEventListener('click',function(){
    state.name=$('setName').value.trim()||'You';
    state.model=$('setModel').value.trim()||state.model;
    state.gh.owner=$('setGhOwner').value.trim(); state.gh.repo=$('setGhRepo').value.trim();
    state.gh.token=$('setGhToken').value.trim(); state.composio=$('setComposio').value.trim();
    state.proxy=$('setProxy').value.trim()||'/api/proxy';
    if($('setVoice')) state.voiceMode=$('setVoice').value;
    if($('setBgModel')) state.bgModel=$('setBgModel').value;
    save(); syncModelLabels(); refreshHome(); toast('Saved.');
  });
  $('resetBtn').addEventListener('click',function(){
    if(!confirm('Clear saved key and settings?')) return;
    try{ localStorage.removeItem(LS); }catch(e){}
    location.reload();
  });
});
