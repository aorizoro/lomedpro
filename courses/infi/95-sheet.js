// which official formulas help in each question. shown as a small line inside the solution
const U={
'86a2a':'tr_sin2 int_x int_atan1','86a2b':'int_sin int_cos','86b2b':'int_pow der_ln','86b3b':'tr_cos2b int_cos','86c2a':'der_ln int_x','86c2b':'int_sin int_cos','86d2a':'int_x','85a2a':'int_pow der_ln','85a2b':'der_cos int_pow','85b2a':'der_ln int_pow','85b2b':'int_x int_atan','85c4a':'tr_sin2 int_x','85c4b':'int_x int_atan','85d4a':'der_asin int_pow','85d4b':'int_x','84a5a':'int_exp','84a5b':'der_sin int_pow','84b5a':'der_atan int_x','84c4b':'int_x','84d4a':'int_x int_atan','83a2a':'int_pow der_ln','83a2b':'tr_sin2 int_x','83b3b':'int_x int_atan1','83c4a':'tr_sin2 int_sin int_cos','83c4b':'der_ln int_x','82a5a':'der_sin der_ln int_pow','82c2a':'tr_sin2 int_sin int_cos','82c2b':'int_x int_atan1','82b2b':'int_x int_atan1','81a2a':'der_atan int_x','79a4':'int_x int_atan1','79c5':'tr_sin2 int_exp','78a6':'int_x int_atan','78c6':'der_tan int_x int_atan1',
'86a1g':'int_pow','85b5a':'sum2','83d5':'sum1 sum2','83b4b':'sum1 sum2','83d4b':'int_pow','83c5':'der_ln int_pow','82a1b':'int_exp','80a4':'der_ln int_pow','81a6':'int_x',
'86d3':'der_atan int_x','85a5a':'der_ln int_exp','85c5b':'int_x','85d5b':'int_pow','83a5':'int_pow','82c5':'int_pow','82b3':'der_ln int_exp','80a6':'der_atan int_x','79a5':'int_exp','78b7':'int_exp',
'86a1b':'tr_cosm','82a2':'tr_cosm','84c5b':'der_ln der_sin der_cos','84d3':'der_sin','84c3':'der_exp','83d1':'der_ln','82a3':'der_ln','85d2b':'der_cot der_ln','84a4b':'der_atan','84b4b':'der_sin der_cos','86a_3':'der_pow','86b_4':'der_tan','86a_4':'der_ln','86c_6':'der_ln der_cos','86b_5':'der_atan',
'85a1b':'der_ln der_sin','85c1b':'der_ln der_sin','84c2a':'der_sin der_cos','80a2':'der_cos',
'86d1b':'der_ln','83b1':'der_ln der_sin der_cos','84c1':'der_ln der_cos','85c1a':'der_atan','86c3':'der_atan','84a1':'der_ln','82c1':'der_ln','83d6':'der_ln','83c6':'der_ln','83a6':'der_ln',
'85a6':'der_exp','85b6':'der_exp','84c6':'der_exp','86a3':'der_exp','86b3a':'der_exp','83b6':'der_exp','79a7':'der_exp','85d3':'der_ln der_pow','84b1':'der_ln','84a6b':'der_exp der_pow','85c3':'der_pow','86d_6':'der_ln',
'84d2b':'der_ln der_atan','86d2b':'der_asin','83a1b':'der_atan der_exp','83d2b':'der_atan der_exp','86b1b':'der_cos','85b4b':'der_sin','79c6a':'der_atan','84a2a':'der_ln','85a4b':'der_exp','80a3':'der_pow','79d3':'der_ln'};
for(const k in U){const q=Q.find(x=>x.id===k);if(!q)throw new Error('95-sheet: no question '+k);q.fs=U[k]}

// marks in the lessons: by row of "how to write it". x = not on the sheet
const W={'lim.expo':['x'],'lim.trig':['x'],'lim.lop':['','x'],'deriv.slope':['','','x'],'deriv.bydef':['s:tr_cosm','x'],'deriv.rules':['x','x'],'tan.line':['x','x'],'asy.slant':['x','x'],'eq.lag':['x'],
'int.basic':['s:int_pow','s:int_x','s:int_pow','s:int_sin,int_cos','s:int_exp'],'int.which':['','','','s:int_x,int_atan'],'int.sub':['','s:der_sin','','s:int_pow'],'int.parts':['x','s:der_atan','s:int_x'],'int.pf':['','','s:int_x'],'int.sq':['','s:int_x','','s:int_atan'],'defint.riem':['x','x','','s:sum1,sum2'],'area.tanarea':['x']};
for(const k in W){const[c,i]=k.split('.'),x=CH.find(z=>z.k===c).ideas.find(z=>z.id===i);W[k].forEach((m,n)=>{if(m)x.write[n][1]+=' [['+m+']]'})}
// and in the worked solutions: chapter.solution number, then line
const D={'lim.1':{0:'x',1:'s:der_ln,der_cos',2:'x'},'deriv.1':{1:'s:tr_cosm',3:'x'},'tan.0':{3:'x'},'inv.0':{2:'s:der_exp'},'asy.0':{3:'s:der_atan'},'ext.0':{4:'s:der_pow'},'ext.1':{2:'s:der_pow'},'eq.0':{3:'s:der_exp,der_pow'},'eq.1':{1:'s:der_ln,der_exp,der_atan'},
'int.0':{2:'x s:int_exp'},'int.1':{0:'s:tr_sin2',4:'s:int_x,int_atan1'},'int.2':{0:'x s:int_sin,int_cos'},'defint.0':{0:'x',3:'s:sum2',5:'s:int_pow'},'defint.1':{1:'s:int_pow'},'area.0':{3:'s:int_pow'},'area.1':{0:'x s:der_atan',3:'x'}};
for(const k in D){const[c,i]=k.split('.'),d=[].concat(CH.find(z=>z.k===c).demo)[i];for(const n in D[k])d.lines[n][0]+=D[k][n].split(' ').map(m=>' [['+m+']]').join('')}
