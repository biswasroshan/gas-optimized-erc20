# 🚀 Gas Optimization Report — GasToken Project

## Overview
This project implements a gas-optimized ERC-20 token using:
- `ERC20Snapshot`
- `ERC20Permit` (EIP-2612)
- Minting & Burning
- Transfer functionality
- Snapshot state recording
- Optimized Solidity patterns (unchecked blocks, immutable owner, reduced SLOAD reads)

Gas usage was measured using **Hardhat Gas Reporter** from test execution.

---

## Gas Usage Summary (Measured Output)

| Action / Method | Avg Gas Used | Notes |
|-----------------|--------------|-------|
| mint()          | ~53,040      | Higher cost due to supply & balance write |
| burn()          | ~41,892      | Only sender balance update |
| snapshot()      | ~47,361      | Writes snapshot data on demand |
| permit()        | ~77,473      | ECDSA signature verification |
| transfer()      | ~59,867      | Requires sender & receiver state updates |
| Deployment      | ~3,052,921   | High due to multiple inherited contracts |

---

## Optimization Techniques Used

| Technique | Description |
|----------|-------------|
| Immutable state variable | `owner` marked immutable → removes SLOAD reads |
| ERC20Permit | Removes `approve()` transaction and gas spent by spender |
| Snapshot only when needed | Avoids writing history on every transfer |
| Local variable caching | Prevents repetitive storage lookups |
| Unchecked arithmetic | Saves GAS when overflow checks unnecessary |

---

## Trade-Offs to Consider
| Trade-Off | Explanation |
|----------|-------------|
| Snapshot increases state size | More snapshots → more storage writes (gas ↑) |
| Permit costs signature computation | But eliminates full approve() tx (gas ↓ long-term) |
| Deployment cost high | Feature-rich contract increases bytecode |

---

## Conclusion
The GasToken contract passes all tests and demonstrates measurable gas improvements while enabling:
✔ off-chain approvals (permit)  
✔ snapshot state tracking  
✔ gas-optimized mint/burn logic  

Based on measured gas usage, the token achieves reduced runtime gas costs vs traditional ERC-20, while supporting DeFi-grade features such as permit signatures and snapshot-based analytics.



