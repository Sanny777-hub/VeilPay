export const BNB_CHAIN = { id: 56, name: "BNB Smart Chain", testnetId: 97 };
export function isLikelyPayAddress(v=""){return /^[A-Za-z0-9_-]{170,190}$/.test(v.trim())}
export function parseCsv(text){
 const rows=text.trim().split(/\r?\n/).filter(Boolean); if(!rows.length) return [];
 const head=rows[0].toLowerCase().includes("name")?rows.shift().split(",").map(s=>s.trim().toLowerCase()):["name","payaddress","amount","note"];
 return rows.map((line,i)=>{const c=line.split(",").map(s=>s.trim());const o={};head.forEach((h,j)=>o[h]=c[j]||"");
  return {id:i+1,name:o.name||`Worker ${i+1}`,payAddress:o.payaddress||o.pay_address||o.address||"",amount:Number(o.amount),note:o.note||""}});
}
export function buildPlan(workers,{token="USDT",period="2026-12",budget=0}={}){
 const errors=[]; const seen=new Set();
 const items=workers.map(w=>{const e=[];
  if(!w.name)e.push("name required"); if(!isLikelyPayAddress(w.payAddress))e.push("invalid AnomaPay Pay Address");
  if(!(w.amount>0))e.push("amount must be > 0"); if(seen.has(w.payAddress))e.push("duplicate Pay Address"); seen.add(w.payAddress);
  if(e.length)errors.push({id:w.id,name:w.name,errors:e});
  return {...w,token,period,shieldedTransfer:{operation:"transfer",direction:"shielded → shielded",receiverPayAddress:w.payAddress,amount:w.amount,token,chainId:BNB_CHAIN.id}}});
 const total=items.reduce((s,w)=>s+(Number(w.amount)||0),0);
 if(budget>0&&total>budget)errors.push({id:0,name:"Budget",errors:[`total ${total} exceeds budget ${budget}`]});
 return {app:"VeilPay",track:"AnomaPay — Onchain Privacy Made Easy",chain:BNB_CHAIN,token,period,total,count:items.length,valid:errors.length===0,errors,items,
  privacy:{publicOnChain:["shielding deposit address/amount when minting","unshielding withdrawal address/amount when burning"],
   hiddenInShieldedTransfer:["sender identity","receiver identity","transfer amount"],
   selectiveDisclosure:"Employer exports a per-worker receipt containing only that worker's name, period, amount and Pay Address fingerprint; other salaries stay out of the receipt."},
  executionSteps:["Mint USDT into AnomaPay shielded pool on BNB Smart Chain","For each worker, build shielded → shielded transfer to their Pay Address with AnomaPay SDK ParametersDraftResolver + PayloadBuilder","Submit parameters to AnomaPay proving/transaction backend","Worker burns to their EVM wallet only when they choose"]};
}
export function workerReceipt(plan,item){
 return {receipt:"VeilPay private payroll receipt",worker:item.name,period:plan.period,amount:item.amount,token:plan.token,
  payAddressFingerprint:item.payAddress.slice(0,8)+"…"+item.payAddress.slice(-8),
  note:"This receipt discloses only this worker's payment. It does not reveal other workers or amounts."};
}
export function sampleWorkers(payAddresses){
 return [{id:1,name:"Sari — editor",payAddress:payAddresses[0],amount:450,note:"December retainer"},
 {id:2,name:"Bima — designer",payAddress:payAddresses[1],amount:380,note:"December retainer"},
 {id:3,name:"Rani — moderator",payAddress:payAddresses[2],amount:220,note:"December retainer"}];
}
