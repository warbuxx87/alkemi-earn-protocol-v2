# Alkemi Earn Protocol v2

> Gas-optimised v2 of the Alkemi Earn contracts, targeting Ethereum and Polygon, with upgradeable proxies and Chainlink feeds.

<p>
<img src="https://img.shields.io/badge/Solidity-363636?style=flat-square&logo=solidity&logoColor=white" alt="Solidity" />
<img src="https://img.shields.io/badge/Truffle-5E464D?style=flat-square&logo=truffle&logoColor=white" alt="Truffle" />
<img src="https://img.shields.io/badge/Polygon-7B3FE4?style=flat-square&logo=polygon&logoColor=white" alt="Polygon" />
<img src="https://img.shields.io/badge/Chainlink-375BD2?style=flat-square&logo=chainlink&logoColor=white" alt="Chainlink" />
</p>

A refactored, gas-optimised v2 of the [Earn protocol](https://github.com/warbuxx87/alkemi-earn-protocol) with separate builds for Ethereum and Polygon PoS.

## How it works

- `contracts/ethereum` and `contracts/polygon` hold the chain-specific contract sets.
- Deploys use OpenZeppelin Truffle upgrades, and contract size is checked with `truffle-contract-size`.

## Stack

Solidity, Truffle, Polygon, Chainlink

## Running locally

```bash
npm install
npx truffle compile
npx truffle migrate --config truffle-config.polygon.js --network <network>
```

## Credits

Built at Alkemi by Preethi Senthil and Elliott Brown (2021).

---
<sub>Part of <a href="https://github.com/warbuxx87">Ryan Breen's</a> work · <a href="https://www.linkedin.com/in/breen-ryan/">LinkedIn</a></sub>
