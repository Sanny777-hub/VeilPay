import test from "node:test"; import assert from "node:assert/strict";
import {buildPlan,parseCsv,workerReceipt,sampleWorkers} from "../src/payroll.js";
const a="A".repeat(184),b="B".repeat(184),c="C".repeat(184);
test("builds valid private payroll plan",()=>{const p=buildPlan(sampleWorkers([a,b,c]),{budget:1200});assert.equal(p.valid,true);assert.equal(p.total,1050);assert.equal(p.items[0].shieldedTransfer.operation,"transfer")});
test("rejects duplicate and invalid addresses",()=>{const p=buildPlan([{id:1,name:"X",payAddress:a,amount:1},{id:2,name:"Y",payAddress:a,amount:1},{id:3,name:"Z",payAddress:"bad",amount:1}]);assert.equal(p.valid,false);assert.ok(p.errors.length>=2)});
test("parses CSV and receipt hides other workers",()=>{const w=parseCsv(`name,payAddress,amount,note\nSari,${a},450,Dec\nBima,${b},380,Dec`);const p=buildPlan(w);const r=workerReceipt(p,p.items[0]);assert.equal(w.length,2);assert.equal(JSON.stringify(r).includes("Bima"),false)});
