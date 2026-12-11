'use strict';
// Offline deterministic baseline; ChatGPT can produce the same scene contract.
function compileScript(script, seconds=24){
 const lines=script.trim().split(/\n+/).map(x=>x.trim()).filter(Boolean);
 if(!lines.length)throw Error('Enter a script first.');
 const beats=lines.length>1?lines:script.match(/[^.!?。！？]+[.!?。！？]*/gu)||lines;
 const selected=beats.slice(0,12), duration=Math.max(1,Math.min(120,seconds/selected.length));
 return selected.map((line,i)=>({title:'Shot '+String(i+1).padStart(2,'0'),duration,action:/walk|run|đi |bước|chạy/i.test(line)?'walk':/reach|open|knock|mở|gõ|chạm|vươn/i.test(line)?'reach':'idle',camera:['wide','medium','close'][i%3],dialogue:line.slice(0,180)}));
}
if(typeof module!=='undefined')module.exports={compileScript};
