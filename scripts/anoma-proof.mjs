import {createUserKeyring,getPayAddressFromKeyring,isValidPayAddress,decodePayAddress} from "@anomaorg/anoma-app-sdk";
import {buildPlan,sampleWorkers,workerReceipt} from "../src/payroll.js";
const addresses=[1,2,3].map(()=>getPayAddressFromKeyring(createUserKeyring()));
for(const a of addresses){if(!isValidPayAddress(a))throw new Error("invalid pay address");decodePayAddress(a)}
const plan=buildPlan(sampleWorkers(addresses),{budget:1200});
console.log(JSON.stringify({sdk:"@anomaorg/anoma-app-sdk",payAddressesGenerated:addresses.length,payAddressLength:addresses[0].length,allValid:true,planValid:plan.valid,total:plan.total,token:plan.token,receiptExample:workerReceipt(plan,plan.items[0])},null,2));
