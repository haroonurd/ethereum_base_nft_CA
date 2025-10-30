# Ethereum + Base ERC-721 NFT (Hardhat)

Ready-to-use Hardhat project to deploy an ERC-721 NFT contract to **Ethereum** and **Base** networks.
Includes:
- Solidity contract (`contracts/MyNFT.sol`) — owner minting + optional public mint
- Scripts to deploy, mint, and upload assets/metadata to IPFS via `nft.storage`
- GitHub Actions workflow (manual dispatch) to deploy using repository secrets
- `.env.example` to configure keys and RPC URLs

---

## Quick start

1. Clone this repo locally or upload the zip to GitHub and clone.
2. Copy `.env.example` to `.env` and fill values:
   - `PRIVATE_KEY` — deployer private key (keep it safe)
   - `ETHEREUM_RPC` — Ethereum RPC (Alchemy/Infura/other)
   - `BASE_RPC` — Base RPC provider URL
   - `NFT_STORAGE_KEY` — API key from https://nft.storage
   - Optionally: `CONTRACT_ADDRESS`, `TO_ADDRESS`, `TOKEN_URI`
3. Install dependencies:
   ```bash
   npm ci
   ```
4. Compile:
   ```bash
   npx hardhat compile
   ```
5. Deploy:
   - To Ethereum:
     ```bash
     NETWORK=ethereum npx hardhat run scripts/deploy.js --network ethereum
     ```
   - To Base:
     ```bash
     NETWORK=base npx hardhat run scripts/deploy.js --network base
     ```
   The deploy script prints the deployed contract address — copy it to `.env` as `CONTRACT_ADDRESS`.
6. Upload an image + metadata to IPFS:
   ```bash
   node scripts/upload-to-ipfs.js ./assets/image.png "My NFT Title" "Description here"
   ```
   The script prints an `ipfs://` metadata URL. Copy that into `.env` as `TOKEN_URI`.
7. Mint (owner-only mint):
   ```bash
   npx hardhat run scripts/mint.js --network ethereum
   ```
   Or use `--network base` for Base.

---

## Project structure

```
/contracts
  MyNFT.sol
/scripts
  deploy.js
  mint.js
  upload-to-ipfs.js
.env.example
hardhat.config.js
package.json
.github/workflows/deploy.yml
README.md
```

---

## Notes & best practices

- **Test before mainnet**: Use testnets (Sepolia / Goerli-equivalent) and faucets before spending real ETH.
- **Secrets**: Use GitHub Actions secrets to store PRIVATE_KEY and RPC URLs. Never commit `.env`.
- **IPFS persistence**: `nft.storage` pins for you. You can also use Pinata or your own IPFS node.
- **Verification**: Add `ETHERSCAN_API_KEY` to `.env` and use `hardhat-etherscan` to verify contracts.
- **Security**: Keep your deployer key secure. Consider a multisig for production.

---

If you want me to:
- add a simple React web UI for uploading + minting,
- add royalty support (EIP-2981),
- switch to ERC-1155,
- or generate a ready GitHub repo with secrets instructions,

tell me and I will add it.
