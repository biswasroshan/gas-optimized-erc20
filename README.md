# Gas-Optimized ERC20 Token (GasToken)

## What is this Project?

This project implements a **gas-optimized ERC20 token** built on Solidity using the Hardhat development framework. The `GasToken` contract extends OpenZeppelin's ERC20 standard with additional features like snapshot functionality and permit approvals (EIP-2612), while incorporating various gas optimization techniques to reduce transaction costs on Ethereum-compatible networks.

The token is designed for decentralized finance (DeFi) applications where gas efficiency is critical, such as high-frequency trading, yield farming, or governance tokens requiring historical balance snapshots.

## Features

- **Standard ERC20 Functionality**: Transfer, approve, transferFrom, balanceOf, totalSupply
- **Minting & Burning**: Owner-controlled minting and user-initiated burning
- **Snapshot Support**: Record historical balances at specific points in time using ERC20Snapshot
- **Permit Approvals**: Gasless approvals via EIP-2612 signatures (ERC20Permit)
- **Ownership Control**: Ownable contract with restricted administrative functions
- **Gas Optimizations**: Unchecked arithmetic, immutable variables, and minimized storage reads

## Prerequisites
Before running this project, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** 
- **Git**

## Installation

1. **Clone the repository**:
   
   git clone <repository-url>
   cd gas-optimized-erc20
   

2. **Install dependencies**:
   
   npm install
   

3. **Compile the contracts**:

   npx hardhat clean
   npx hardhat compile
   

## Running Tests
Execute the test suite to verify contract functionality:

npx hardhat test


## Local Development Network
Start a local Hardhat network for development:

npx hardhat node


## Deployment

Deploy the contract using Hardhat Ignition:

npx hardhat ignition deploy ./ignition/modules/Lock.js


*Note: The deployment script is currently set up for a basic Lock contract. Modify the ignition module to deploy GasToken instead.*

## Contract Details

### GasToken.sol

The main contract inherits from:
- `ERC20`: Core ERC20 functionality
- `ERC20Snapshot`: Enables balance snapshots
- `ERC20Permit`: Supports gasless approvals
- `Ownable`: Provides ownership control

#### Key Functions

- `constructor()`: Initializes the token with name "GasToken" (GST), mints 1,000,000 tokens to the deployer
- `mint(address to, uint256 amount)`: Allows owner to mint new tokens (onlyOwner)
- `burn(uint256 amount)`: Allows users to burn their own tokens
- `snapshot()`: Creates a new snapshot of balances (onlyOwner)
- `_beforeTokenTransfer()`: Override for snapshot integration

#### Gas Optimizations Applied

- **Unchecked Arithmetic**: Used in mint, burn, and constructor to skip overflow checks where safe
- **Immutable Owner**: `tokenOwner` is immutable to avoid storage reads
- **Permit for Approvals**: Eliminates need for separate approve transactions

## Gas Analysis

A detailed gas usage report is available in [`test/report/gas-analysis.md`](test/report/gas-analysis.md). Key findings:

- **Mint**: ~53,040 gas
- **Burn**: ~41,892 gas
- **Transfer**: ~59,867 gas
- **Permit**: ~77,473 gas
- **Snapshot**: ~47,361 gas
- **Deployment**: ~3,052,921 gas

The optimizations result in significant gas savings compared to standard ERC20 implementations, especially for frequent operations.

## Testing

The test suite covers:
- Initial supply allocation
- Minting functionality (owner-only)
- Burning functionality
- Snapshot creation
- Permit signature approvals
- Token transfers

Run tests with gas reporting to monitor optimization effectiveness.



*Built with Hardhat and OpenZeppelin Contracts*
