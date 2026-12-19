# VeilPay — Private Payroll on AnomaPay

**One payday, nobody's salary on public display.**

VeilPay helps Indonesian remote teams and creator collectives pay workers through AnomaPay shielded transfers on BNB Smart Chain, without publishing every salary on a block explorer.

Built for the **BNB Chain Privacy Hackathon — AnomaPay track: Onchain Privacy Made Easy**.

## Problem
Public payroll leaks who earns what. Workers can compare salaries, employers expose treasury flows, and recipients become targets. Privacy tools are powerful but hard to explain and easy to misuse.

## What VeilPay does
1. Import payroll CSV (`name,payAddress,amount,note`).
2. Validate AnomaPay Pay Addresses and duplicate/invalid rows.
3. Build a shielded-transfer payroll plan with total and budget guard.
4. Explain exactly what is hidden and what remains visible at shield/unshield edges.
5. Export a selective-disclosure receipt per worker that reveals only that worker's payment.

## AnomaPay integration
- Uses official `@anomaorg/anoma-app-sdk`.
- `scripts/anoma-proof.mjs` generates real AnomaPay keyrings, derives Pay Addresses, validates and decodes them, then builds a valid 3-worker payroll plan.
- Execution design follows AnomaPay docs: mint ERC-20 into shielded pool → shielded-to-shielded transfer to worker Pay Address → worker burns to EVM wallet when they choose.
- Demo page is local-only: no wallet connection, signing, or fund movement.

## Privacy model, honestly
Hidden in shielded transfer: sender identity, receiver identity, amount.
Visible at edges: shielding deposit and unshielding withdrawal addresses/amounts. VeilPay surfaces this before payment instead of overpromising invisibility.

## Run
```bash
npm install
npm test
npm run proof
npm run serve
# open http://localhost:4173
```

## Proof
- Tests: 3/3 pass (valid plan, duplicate/invalid rejection, CSV + selective receipt).
- SDK proof: 3 Pay Addresses generated, length 184, all valid and decodable; plan total 1,050 USDT.

## Roadmap
- Wallet-signed keyring derivation and live AnomaPay transfer submission.
- Recurring payroll schedules and approval roles.
- Auditor view with selective disclosure per period.
- Indonesian language mode and WhatsApp receipt delivery.
