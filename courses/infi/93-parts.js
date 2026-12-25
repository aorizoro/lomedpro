// parts of a question (alef, bet, ...) that were written in one paragraph go on their own lines
{const L='אבגדהוזח',cut=h=>h.replace(/<p>([\s\S]*?)<\/p>/g,(m,t)=>{let k=0;const r=t.replace(/(^|\s)([א-ח])\.(?= \S)/g,(x,b,c)=>c===L[k]?(k++,'\n'+c+'.'):x).trim();return k>1?r.replace(/\. (?=אילו |מה נכון)/,'.\n').split('\n').map(x=>`<p>${x.trim()}</p>`).join(''):m});
for(const q of Q)if(typeof q.p==='string')q.p=cut(q.p)}
