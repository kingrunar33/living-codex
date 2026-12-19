/* Universal Shell data engine: independent of the UI. */
(function(root){
function createCore(){
 const VERSION=4,KEY="living-codex-awakening-v4",PREVIOUS_KEY="living-codex-journey-v3",SHELL_KEY="living-codex-shell-v2",LEGACY_KEY="living-codex-v1";
 const clean=(v,max)=>{if(typeof v!=="string")throw new Error("Expected text");v=v.trim();if(v.length>max)throw new Error("Text exceeds "+max+" characters");return v;};
 const required=(v,max)=>{v=clean(v,max);if(!v)throw new Error("Enter a title");return v};
 const uid=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
 const now=()=>new Date().toISOString();
 const date=v=>{if(typeof v!=="string"||!Number.isFinite(Date.parse(v)))throw new Error("Invalid date");return v};
 const amount=v=>{if(typeof v!=="number"||!Number.isInteger(v)||v<0||v>10000)throw new Error("XP must be a whole number from 0 to 10,000");return v};
 const tags=v=>{if(!Array.isArray(v)||v.length>30)throw new Error("Invalid tags");return [...new Set(v.map(x=>required(x,60)))];};
 const array=(v,max)=>{if(!Array.isArray(v)||v.length>max)throw new Error("Invalid record list");return v;};
 function empty(){return {version:VERSION,profile:profile({name:"",archetype:"",identity:""}),quests:[],entries:[],journeys:[],forms:[],activeFormId:null,archetypeHistory:[]};}
 function profile(v){return {name:clean(v.name,80),archetype:clean(v.archetype,120),identity:clean(v.identity,3000),roles:clean(v.roles??"",500),checkupIndex:Number.isInteger(v.checkupIndex)?Math.max(0,Math.min(8,v.checkupIndex)):0,interests:clean(v.interests??"",500),skills:clean(v.skills??"",500),values:clean(v.values??"",500),aspiration:clean(v.aspiration??"",1000),symbols:clean(v.symbols??"",500),signatureLore:clean(v.signatureLore??"",3000),awakened:v.awakened===true};}
 function quest(v){return {id:required(v.id,100),title:required(v.title,160),objective:clean(v.objective,2000),xp:amount(v.xp),journeyId:v.journeyId==null?null:required(v.journeyId,100),createdAt:date(v.createdAt),completedAt:v.completedAt===null?null:date(v.completedAt)};}
 function entry(v){return {id:required(v.id,100),title:required(v.title,160),kind:clean(v.kind,80),body:clean(v.body,15000),tags:tags(v.tags),journeyId:v.journeyId==null?null:required(v.journeyId,100),links:[...new Set(array(v.links,100).map(x=>required(x,100)))],createdAt:date(v.createdAt)};}
 function milestone(v){return {id:required(v.id,100),title:required(v.title,160),note:clean(v.note,2000),createdAt:date(v.createdAt),completedAt:v.completedAt===null?null:date(v.completedAt)};}
 function journey(v){return {id:required(v.id,100),title:required(v.title,160),purpose:clean(v.purpose,3000),createdAt:date(v.createdAt),milestones:array(v.milestones,1000).map(milestone)};}
 function form(v){return {id:required(v.id,100),title:required(v.title,120),lore:clean(v.lore,3000),questIds:[...new Set(array(v.questIds,100).map(x=>required(x,100)))],createdAt:date(v.createdAt)};}
 function history(v){return {title:required(v.title,120),lore:clean(v.lore,3000),retiredAt:date(v.retiredAt)};}
 function canUnlock(s,f){const map=new Map(s.quests.map(q=>[q.id,q.completedAt]));return f.questIds.every(id=>!!map.get(id));}
 function validate(v){
 if(v?.version===2)v={...v,version:3,journeys:[],quests:array(v.quests,10000).map(q=>({...q,journeyId:null})),entries:array(v.entries,10000).map(e=>({...e,journeyId:null}))};
 if(v?.version===3)v={...v,version:VERSION,forms:[],activeFormId:null,archetypeHistory:[]};
 if(!v||v.version!==VERSION||!v.profile)throw new Error("This is not a compatible Codex backup. Genesis saves remain separate.");
 const s={version:VERSION,profile:profile(v.profile),quests:array(v.quests,10000).map(quest),entries:array(v.entries,10000).map(entry),journeys:array(v.journeys,1000).map(journey),forms:array(v.forms,1000).map(form),activeFormId:v.activeFormId==null?null:required(v.activeFormId,100),archetypeHistory:array(v.archetypeHistory,1000).map(history)};
 const ids=[...s.quests,...s.entries].map(x=>x.id);
 const idSet=new Set(ids);if(idSet.size!==ids.length)throw new Error("Duplicate record ID");
 if(s.entries.some(e=>e.links.some(id=>!idSet.has(id)||id===e.id)))throw new Error("Invalid record relationship");
 const journeyIds=new Set(s.journeys.map(j=>j.id));const allIds=[...ids,...s.journeys.flatMap(j=>[j.id,...j.milestones.map(m=>m.id)]),...s.forms.map(f=>f.id)];if(new Set(allIds).size!==allIds.length)throw new Error("Duplicate journey or checkpoint ID");if([...s.quests,...s.entries].some(x=>x.journeyId!==null&&!journeyIds.has(x.journeyId)))throw new Error("Unknown journey");
 const questIds=new Set(s.quests.map(q=>q.id));if(s.forms.some(f=>f.questIds.some(id=>!questIds.has(id))))throw new Error("Unknown form prerequisite");if(s.activeFormId!==null&&!s.forms.some(f=>f.id===s.activeFormId&&canUnlock(s,f)))throw new Error("Active form must be available");
 return s;
 }
 function setProfile(s,v){const next=profile({...s.profile,...v,archetype:s.profile.archetype,signatureLore:s.profile.signatureLore,awakened:s.profile.awakened});return {...s,profile:next}}
 function addQuest(s,v){return {...s,quests:[...s.quests,quest({...v,id:uid(),createdAt:now(),completedAt:null})]}}
 function setCompletion(s,id,completed){let n={...s,quests:s.quests.map(q=>q.id===id?{...q,completedAt:completed?(q.completedAt||now()):null}:q)};if(n.activeFormId&&!canUnlock(n,n.forms.find(f=>f.id===n.activeFormId)))n.activeFormId=null;return n;}
 function addEntry(s,v){const e=entry({...v,id:uid(),createdAt:now()});return validate({...s,entries:[...s.entries,e]})}
 function remove(s,id){if(s.forms.some(f=>f.questIds.includes(id)))throw new Error("This quest is part of a form path. Remove that form first to preserve its requirements.");return {...s,quests:s.quests.filter(x=>x.id!==id),entries:s.entries.filter(x=>x.id!==id).map(e=>({...e,links:e.links.filter(x=>x!==id)}))}}
 function stats(s){const completed=s.quests.filter(q=>q.completedAt);return {xp:completed.reduce((n,q)=>n+q.xp,0),completed:completed.length,active:s.quests.length-completed.length,entries:s.entries.length};}

 // Derived only from the player's records; this is not AI or a trained model.
 function learn(s){
  const normal=v=>v.trim().toLocaleLowerCase();
  const types=new Map(),tagCounts=new Map();
  const count=(m,val)=>{const k=normal(val);if(!k)return;const item=m.get(k);if(item)item.count++;else m.set(k,{label:val,count:1});};
  for(const e of s.entries){count(types,e.kind);const seen=new Set();for(const tag of e.tags){const k=normal(tag);if(!seen.has(k)){seen.add(k);count(tagCounts,tag);}}}
  const ordered=m=>[...m.values()].sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label));
  const recent=s.entries.slice(-100).reverse().map(e=>({e,t:new Set(e.tags.map(normal)),linked:new Set(e.links)}));
  const suggestions=[];
  for(let i=0;i<recent.length;i++){const a=recent[i];if(a.linked.size>=100)continue;for(let j=i+1;j<recent.length;j++){const b=recent[j];if(a.linked.has(b.e.id)||b.linked.has(a.e.id))continue;const shared=[...a.t].filter(t=>b.t.has(t));if(shared.length)suggestions.push({from:a.e.id,to:b.e.id,fromTitle:a.e.title,toTitle:b.e.title,shared:shared.map(t=>tagCounts.get(t).label)});}}
  suggestions.sort((a,b)=>b.shared.length-a.shared.length);
  return {types:ordered(types),tags:ordered(tagCounts),suggestions:suggestions.slice(0,5)};
 }
 function connect(s,from,to){
  const a=s.entries.find(e=>e.id===from),b=s.entries.find(e=>e.id===to);
  if(!a||!b||from===to)throw new Error("Select two different Codex records");
  if(a.links.includes(to)||b.links.includes(from))return s;
  if(a.links.length>=100)throw new Error("This record has reached its link limit");
  return validate({...s,entries:s.entries.map(e=>e.id===from?{...e,links:[...e.links,to]}:e)});
 }

 function addJourney(s,v){return validate({...s,journeys:[...s.journeys,journey({...v,id:uid(),createdAt:now(),milestones:[]})]});}
 function addMilestone(s,id,v){if(!s.journeys.some(j=>j.id===id))throw new Error("Choose a journey");return validate({...s,journeys:s.journeys.map(j=>j.id===id?{...j,milestones:[...j.milestones,milestone({...v,id:uid(),createdAt:now(),completedAt:null})]}:j)});}
 function completeMilestone(s,id,mid,completed){const j=s.journeys.find(j=>j.id===id);if(!j?.milestones.some(m=>m.id===mid))throw new Error("Checkpoint unavailable");return validate({...s,journeys:s.journeys.map(j=>j.id===id?{...j,milestones:j.milestones.map(m=>m.id===mid?{...m,completedAt:completed?(m.completedAt||now()):null}:m)}:j)});}
 function removeMilestone(s,id,mid){return validate({...s,journeys:s.journeys.map(j=>j.id===id?{...j,milestones:j.milestones.filter(m=>m.id!==mid)}:j)});}
 function journeyStats(s,id){const j=s.journeys.find(j=>j.id===id);if(!j)return null;const complete=j.milestones.filter(m=>m.completedAt).length;const moments=s.entries.filter(e=>e.journeyId===id);const quests=s.quests.filter(q=>q.journeyId===id);return {complete,total:j.milestones.length,moments:moments.length,quests:quests.length,completedQuests:quests.filter(q=>q.completedAt).length,xp:quests.filter(q=>q.completedAt).reduce((n,q)=>n+q.xp,0)};}
 function addMoment(s,id,v){if(!s.journeys.some(j=>j.id===id))throw new Error("Choose a journey");return addEntry(s,{...v,journeyId:id,links:v.links||[],kind:v.kind||"",tags:v.tags||[]});}


 // Character discovery is deterministic local composition. No external AI is implied.
 const phrases=v=>String(v||"").split(/[,\n;]+/).map(x=>x.trim()).filter(Boolean);
 const short=v=>String(v||"").trim().split(/\s+/).slice(0,5).join(" ").slice(0,48).replace(/[.!?]+$/,"");
 const capital=v=>v? v.slice(0,1).toUpperCase()+v.slice(1):"";
 function suggestArchetypes(s,{round=0,includeHistory=false}={}){
  const p=s.profile,roles=phrases(p.roles),interests=phrases(p.interests),skills=phrases(p.skills),values=phrases(p.values),symbols=phrases(p.symbols);
  const learned=includeHistory?learn(s).tags.map(x=>x.label):[], pool=[...interests,...skills,...roles,...values,...symbols,...learned].map(short).filter(Boolean);
  const unique=[...new Map(pool.map(x=>[x.toLocaleLowerCase(),x])).values()];
  if(!unique.length)return [];
  const r=Math.max(0,Math.trunc(Number(round)||0)),pick=(offset)=>unique[(r+offset)%unique.length], endings=["Weaver","Wanderer","Architect","Forger","Seeker","Chronicler","Keeper","Explorer"];
  return [0,1,2].map(i=>{
   const a=pick(i),b=pick(i+1),stem=unique.length>1?capital(a)+" "+capital(b):capital(a);
   const title=(stem+" "+endings[(r+i)%endings.length]).slice(0,120);
   const lore=[p.name? p.name+"'s path": "A personal path", "shaped by "+a+(a===b?"":" and "+b)+".",p.aspiration?"Aspiration: "+p.aspiration+".":"",p.values?"Values: "+p.values+".":""].filter(Boolean).join(" ").slice(0,3000);
   return {title,lore,influences:[...new Set([a,b])],source:"local composition"};
  });
 }
 function adoptArchetype(s,v){
  const title=required(v.title,120),lore=clean(v.lore??"",3000),p=s.profile;
  const recordPrevious=p.archetype&& (p.archetype!==title||p.signatureLore!==lore);
  const h=recordPrevious?[...s.archetypeHistory,{title:p.archetype,lore:p.signatureLore,retiredAt:now()}].slice(-1000):s.archetypeHistory;
  return validate({...s,profile:{...p,archetype:title,signatureLore:lore,awakened:true},archetypeHistory:h});
 }
 function skipAwakening(s){return validate({...s,profile:{...s.profile,awakened:true}});}
 function proposalRequest(s,includeHistory=false){
  const p=s.profile;
  return {version:1,goal:"Suggest three distinct, original signature archetypes. Use only player-provided context; don't infer private traits, guarantee global uniqueness, or apply changes. Return title, short lore, and grounded influences. The player may edit, combine or reject every suggestion.",profile:{name:p.name,identity:p.identity,roles:p.roles,interests:p.interests,skills:p.skills,values:p.values,aspiration:p.aspiration,symbols:p.symbols,currentArchetype:p.archetype},recordThemes:includeHistory?learn(s).tags.slice(0,12).map(x=>x.label):[],responseFormat:'Return JSON only: {"proposals":[{"title":"original title","lore":"brief lore","influences":["player input"]}]}'};
 }
 function parseArchetypeResponse(raw){const parsed=JSON.parse(clean(raw,30000).replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,""));const list=Array.isArray(parsed)?parsed:parsed?.proposals;if(!Array.isArray(list)||!list.length||list.length>6)throw new Error("Use JSON containing one to six proposals");return list.map(p=>({title:required(p.title,120),lore:clean(p.lore,3000),influences:array(p.influences??[],12).map(x=>required(x,120)),source:"player-imported proposal"}));}
 function addForm(s,v){return validate({...s,forms:[...s.forms,form({...v,id:uid(),createdAt:now()})]});}
 function activateForm(s,id){if(id===null)return validate({...s,activeFormId:null});const f=s.forms.find(x=>x.id===id);if(!f||!canUnlock(s,f))throw new Error("Complete the form's quest requirements first");return validate({...s,activeFormId:id});}
 function removeForm(s,id){return validate({...s,forms:s.forms.filter(f=>f.id!==id),activeFormId:s.activeFormId===id?null:s.activeFormId});}
 function formProgress(s,f){const done=f.questIds.filter(id=>s.quests.some(q=>q.id===id&&q.completedAt)).length;return {done,total:f.questIds.length,available:done===f.questIds.length};}

 return {VERSION,KEY,PREVIOUS_KEY,SHELL_KEY,LEGACY_KEY,empty,validate,setProfile,addQuest,setCompletion,addEntry,remove,stats,learn,connect,addJourney,addMilestone,completeMilestone,removeMilestone,journeyStats,addMoment,suggestArchetypes,adoptArchetype,skipAwakening,proposalRequest,parseArchetypeResponse,addForm,activateForm,removeForm,formProgress};
}
root.CodexCore=createCore();
})(typeof globalThis !== "undefined" ? globalThis : window);
