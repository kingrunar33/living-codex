/* Universal Shell data engine: independent of the UI. */
(function(root){
function createCore(){
 const VERSION=2,KEY="living-codex-shell-v2",LEGACY_KEY="living-codex-v1";
 const clean=(v,max)=>{if(typeof v!=="string")throw new Error("Expected text");v=v.trim();if(v.length>max)throw new Error("Text exceeds "+max+" characters");return v;};
 const required=(v,max)=>{v=clean(v,max);if(!v)throw new Error("Enter a title");return v};
 const uid=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
 const now=()=>new Date().toISOString();
 const date=v=>{if(typeof v!=="string"||!Number.isFinite(Date.parse(v)))throw new Error("Invalid date");return v};
 const amount=v=>{if(typeof v!=="number"||!Number.isInteger(v)||v<0||v>10000)throw new Error("XP must be a whole number from 0 to 10,000");return v};
 const tags=v=>{if(!Array.isArray(v)||v.length>30)throw new Error("Invalid tags");return [...new Set(v.map(x=>required(x,60)))];};
 const array=(v,max)=>{if(!Array.isArray(v)||v.length>max)throw new Error("Invalid record list");return v;};
 function empty(){return {version:VERSION,profile:{name:"",archetype:"",identity:""},quests:[],entries:[]};}
 function profile(v){return {name:clean(v.name,80),archetype:clean(v.archetype,120),identity:clean(v.identity,3000)};}
 function quest(v){return {id:required(v.id,100),title:required(v.title,160),objective:clean(v.objective,2000),xp:amount(v.xp),createdAt:date(v.createdAt),completedAt:v.completedAt===null?null:date(v.completedAt)};}
 function entry(v){return {id:required(v.id,100),title:required(v.title,160),kind:clean(v.kind,80),body:clean(v.body,15000),tags:tags(v.tags),links:[...new Set(array(v.links,100).map(x=>required(x,100)))],createdAt:date(v.createdAt)};}
 function validate(v){
 if(!v||v.version!==VERSION||!v.profile)throw new Error("This is not a Universal Shell backup. Older saves remain separate.");
 const s={version:VERSION,profile:profile(v.profile),quests:array(v.quests,10000).map(quest),entries:array(v.entries,10000).map(entry)};
 const ids=[...s.quests,...s.entries].map(x=>x.id);
 const idSet=new Set(ids);if(idSet.size!==ids.length)throw new Error("Duplicate record ID");
 if(s.entries.some(e=>e.links.some(id=>!idSet.has(id)||id===e.id)))throw new Error("Invalid record relationship");
 return s;
 }
 function setProfile(s,v){return {...s,profile:profile(v)}}
 function addQuest(s,v){return {...s,quests:[...s.quests,quest({...v,id:uid(),createdAt:now(),completedAt:null})]}}
 function setCompletion(s,id,completed){return {...s,quests:s.quests.map(q=>q.id===id?{...q,completedAt:completed?(q.completedAt||now()):null}:q)}}
 function addEntry(s,v){const e=entry({...v,id:uid(),createdAt:now()});return validate({...s,entries:[...s.entries,e]})}
 function remove(s,id){return {...s,quests:s.quests.filter(x=>x.id!==id),entries:s.entries.filter(x=>x.id!==id).map(e=>({...e,links:e.links.filter(x=>x!==id)}))}}
 function stats(s){const completed=s.quests.filter(q=>q.completedAt);return {xp:completed.reduce((n,q)=>n+q.xp,0),completed:completed.length,active:s.quests.length-completed.length,entries:s.entries.length};}
 return {VERSION,KEY,LEGACY_KEY,empty,validate,setProfile,addQuest,setCompletion,addEntry,remove,stats};
}
root.CodexCore=createCore();
})(typeof globalThis !== "undefined" ? globalThis : window);
