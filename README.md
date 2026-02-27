# 🌌 Vision NFT — ERC721 NFT Collection

Vision NFT is a smart contract project that demonstrates the full lifecycle of creating and deploying an NFT using **Solidity**, **OpenZeppelin**, **Hardhat (TypeScript)**, and **IPFS via Pinata**.

This project showcases how NFTs can store decentralized metadata and images while being deployable across multiple EVM networks such as **Ethereum Sepolia** and **Lisk Sepolia**.

---

## 🚀 Project Vision

The goal of Vision NFT is to:

- Learn and implement the **ERC721 NFT standard**
- Store NFT images permanently using **IPFS**
- Understand **metadata structure** for NFTs
- Deploy NFTs across multiple blockchain networks
- Practice real-world Web3 development workflows

---

## 🧱 Tech Stack

- **Solidity** — Smart contract development
- **OpenZeppelin** — Secure ERC721 implementation
- **Hardhat (TypeScript)** — Development & deployment framework
- **IPFS (Pinata)** — Decentralized storage
- **Ethers.js** — Blockchain interaction
- **Ethereum Sepolia** — Testnet deployment
- **Lisk Sepolia** — Cross-chain deployment testing

---

## 🖼 NFT Architecture

The NFT follows the standard ERC721 metadata flow:


- Image → Upload to Pinata → IMAGE CID
                ↓
- Create metadata.json referencing image
                ↓
- Upload metadata.json → METADATA CID
                ↓
- Mint NFT using tokenURI = METADATA CID

---

## ⚙️ Smart Contract

The NFT contract is built using OpenZeppelin’s ERC721 implementation.

Features

- ERC721 Standard Compliance

- Owner-controlled minting

- IPFS metadata support

- Incremental Token IDs

- Cross-network deployment

## 🧪 Installation

Clone the repository:

git clone https://github.com/OperaCode/ERC721-VisionNFT.git
cd vision-nft

Install dependencies:

npm install