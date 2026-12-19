# VeilPay — Private Payroll on AnomaPay

**One payday, nobody's salary on public display.**

VeilPay helps Indonesian remote teams and creator collectives pay workers through AnomaPay shielded transfers on BNB Smart Chain, without publishing every salary on a block explorer.

Built for the **BNB Chain Privacy Hackathon — AnomaPay track: Onchain Privacy Made Easy**.

## Links

- Live demo: https://sanny777-hub.github.io/VeilPay/
- Codebase: https://github.com/Sanny777-hub/VeilPay
- HackQuest project (pitch video plays on this page): https://www.hackquest.io/projects/VeilPay-9uKREi
- X post: https://x.com/SannyAven/status/2134236806161830328

## Problem

Public payroll leaks who earns what. Workers can compare salaries, employers expose treasury flows, and recipients become targets. Privacy tools are powerful but hard to explain and easy to misuse.

## What VeilPay does

1. Import payroll CSV (`name,payAddress,amount,note`).
2. Validate AnomaPay Pay Addresses and duplicate/invalid rows.
3. Build a shielded-transfer payroll plan with total and budget guard.
4. Explain exactly what is hidden and what remains visible at shield/unshield edges.
5. Export a selective-disclosure receipt per worker that reveals only that worker's payment.

## Architecture (short)

```text
Employer CSV
  -> VeilPay planner (src/payroll.js: parse, validate, budget guard, receipts)
  -> AnomaPay SDK (@anomaorg/anoma-app-sdk: keyrings, Pay Addresses)
  -> Shielded-transfer plan (one shielded -> shielded transfer per worker)
  -> [next step] AnomaPay proving / transaction backend on BNB Smart Chain
  -> Worker burns to an EVM wallet when they choose
```

- `index.html` — static live demo (GitHub Pages). Builds and validates the plan locally in the browser; the two buttons build the plan and export the first worker's receipt. No wallet, no signing, no fund movement.
- `src/payroll.js` — payroll plan logic: CSV parsing, duplicate/invalid checks, budget guard, per-worker selective-disclosure receipts.
- `scripts/anoma-proof.mjs` — runnable proof against the official AnomaPay SDK (see below).
- `test/` — Node tests for the planner.

## Run the SDK proof locally

Requires Node.js 18+.

```bash
npm install
node scripts/anoma-proof.mjs
```

Expected output (JSON): `payAddressesGenerated: 3`, `payAddressLength: 184`,
`allValid: true`, `planValid: true`, `total: 1050`, `token: "USDT"`, plus an
example selective-disclosure receipt for the first worker.

Other commands:

```bash
npm test        # planner tests (3/3)
npm run proof   # same as node scripts/anoma-proof.mjs
npm run serve   # local demo at http://localhost:4173
```

## What is real vs. simulated — honestly

Real, working today:

- Official `@anomaorg/anoma-app-sdk` integration in `scripts/anoma-proof.mjs`:
  it creates real AnomaPay user keyrings, derives Pay Addresses from them, and
  validates and decodes those addresses with the SDK (`isValidPayAddress`,
  `decodePayAddress`).
- Payroll planning: CSV import, duplicate/invalid row rejection, budget guard,
  shielded-transfer plan construction, and per-worker receipts that disclose
  only that worker's payment.
- Live demo page: the sample CSV is pre-filled with real-format Pay Addresses;
  the Build and Receipt buttons run the same planning flow locally. In the
  browser, address checking is format-level; full SDK validation runs in the
  proof script above.

Simulated / not yet executed on-chain:

- No funds have been moved. VeilPay does not yet mint (shield) USDT into the
  AnomaPay pool, submit shielded-to-shielded transfers to the AnomaPay
  proving/transaction backend, or burn (unshield) to worker EVM wallets.
- There is no wallet connection or signing in the demo, and VeilPay deploys no
  smart contract of its own — execution is designed to go through AnomaPay's
  contracts and backend on BNB Smart Chain.
- The intended execution flow follows the AnomaPay docs: mint ERC-20 into the
  shielded pool -> shielded-to-shielded transfer to each worker Pay Address ->
  worker burns to an EVM wallet when they choose. Wiring wallet-signed keyring
  derivation and live transfer submission is the first roadmap item.

## Privacy model, honestly

Hidden in shielded transfer: sender identity, receiver identity, amount.
Visible at edges: shielding deposit and unshielding withdrawal addresses/amounts. VeilPay surfaces this before payment instead of overpromising invisibility.

## Proof

- Tests: 3/3 pass (valid plan, duplicate/invalid rejection, CSV + selective receipt).
- SDK proof: 3 Pay Addresses generated, length 184, all valid and decodable; plan total 1,050 USDT.

## Roadmap

- Wallet-signed keyring derivation and live AnomaPay transfer submission.
- Recurring payroll schedules and approval roles.
- Auditor view with selective disclosure per period.
- Indonesian language mode and WhatsApp receipt delivery.
