'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const h=fs.readFileSync('excel-validation.html','utf8'),js=h.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(js);
const cut=js.indexOf('let results=[], summaries=[];');
assert(cut>0);
const box={};vm.runInNewContext(js.slice(0,cut)+'\nthis.api={compute,expectedFormulas,resolveShared,shiftFormula,T};',box);
const {compute,expectedFormulas,resolveShared,shiftFormula,T}=box.api;
assert.equal(shiftFormula('COUNTA(E22:E31)','E32','F32'),'COUNTA(F22:F31)');
assert.equal(shiftFormula('SQRT(MU!$P$10+E38+E42)','E44','F44'),'SQRT(MU!$P$10+F38+F42)');
const shared=new Map([['E32',{formula:true,formulaText:'COUNTA(E22:E31)',sharedId:'1'}],['F32',{formula:true,formulaText:'',sharedId:'1'}]]);
resolveShared(shared);assert.equal(shared.get('F32').formulaText,'COUNTA(F22:F31)');
assert.equal(T.find(x=>x[0]===60)[1],2);assert.equal(T.at(-1)[1],1.98);
function fixture(){
 const energies=['+P','-P','+Q','-Q'],uc='Uncertainty Component',w={};
 for(const s of ['WorkStdInfo',uc,'MU',...energies,...energies.map(e=>e+' DataEntry'),'STT1','STT2','STT3','STT4'])w[s]=new Map();
 const set=(s,a,value,formulaText)=>w[s].set(a,{value,formula:!!formulaText,formulaText});
 set('WorkStdInfo','A28','Total Error Drift (Ref Std Cal Cert.)');set('WorkStdInfo','B28',0);
 set(uc,'I17','Resolution of Ref. Stnd, R');for(const a of ['O17','O26','O27'])set(uc,a,0);
 set(uc,'O18',0,'O17/2');set(uc,'O22',0,'WorkStdInfo!B28');
 for(const [a,f] of Object.entries({J7:"'Uncertainty Component'!O18",J8:"'Uncertainty Component'!O22",J9:"'Uncertainty Component'!O26*'Uncertainty Component'!O27",K7:'SQRT(3)',K8:'SQRT(3)',K9:'SQRT(3)'}))set('MU',a,a.startsWith('K')?Math.sqrt(3):0,f);
 for(let r=7;r<=9;r++){set('MU','M'+r,0,'J'+r+'/K'+r);set('MU','N'+r,1);set('MU','O'+r,0,'N'+r+'*M'+r);set('MU','P'+r,0,'O'+r+'^2');set('MU','Q'+r,0);}
 set('MU','P10',0,'SUM(P5:P9)');set('MU','Q10',0,'SUM(Q5:Q9)');
 for(const e of energies){const sn=e+' DataEntry';set(sn,'E14',e);set(sn,'D22','Reading 1');set(sn,'D50','MU');}
 const sn='+P DataEntry',den=.02**4/60,values={15:1,16:230,17:1,18:'A',19:1,20:.005,21:.04,32:10,33:9,34:0,35:-.005,36:0,37:1,38:0,39:0,40:.02,41:1,42:.0004,43:den,44:.02,45:.02**4,46:den,47:60,48:2,49:.04,50:.04};
 for(let r=22;r<=31;r++)values[r]=0;
 const f=expectedFormulas('E',5,'+P');for(const [r,v] of Object.entries(values))set(sn,'E'+r,v,f[r]);
 for(const [a,r] of Object.entries({A:15,B:16,C:17,D:19,E:18,F:35,G:50}))set('+P',a+'5',values[r],"'"+sn+"'!E$"+r);
 set('STT1','A40',60,"'+P DataEntry'!E47");set('STT1','B40',60,'VLOOKUP(1,D4:F37,2,FALSE)');set('STT1','C40',2,'VLOOKUP(1,D4:F37,3,FALSE)');
 T.forEach(([df,k],i)=>{set('STT1','A'+(i+4),df);set('STT1','B'+(i+4),k);set('STT1','E'+(i+4),df);set('STT1','F'+(i+4),k);});
 return w;
}
const clean=compute(fixture(),'synthetic.xlsx');
assert.equal(clean.length,1);assert.equal(clean[0].status,'Match',JSON.stringify(clean[0].issues));assert.equal(clean[0].mu,.04);
let w=fixture();w['+P DataEntry'].get('E50').formulaText='ROUNDUP(E49,2)';assert.equal(compute(w,'synthetic.xlsx')[0].status,'Mismatch');
w=fixture();w['+P DataEntry'].get('E50').value=.999;assert.equal(compute(w,'synthetic.xlsx')[0].status,'Mismatch');
w=fixture();w['+P DataEntry'].delete('E22');assert.equal(compute(w,'synthetic.xlsx')[0].status,'Review');
w=fixture();w['+P DataEntry'].delete('D22');assert.throws(()=>compute(w,'synthetic.xlsx'),/Unexpected layout/);
console.log('PASS: Excel module syntax, shared formulas, known answer, stale formula, changed cache, missing input and layout checks.');
