const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const [caller] = await hre.ethers.getSigners();
  console.log("Using account", caller.address);
 
  const contractAddress = process.env.CONTRACT_ADDRESS;
  const toAddress = process.env.TO_ADDRESS || caller.address;
  const tokenURI = process.env.TOKEN_URI || "ipfs://YOUR_METADATA_CID";

  if (!contractAddress) {
    console.error("Set CONTRACT_ADDRESS in .env to the deployed MyNFT address.");
    process.exit(1);
  }

  const MyNFT = await hre.ethers.getContractFactory("MyNFT");
  const nft = MyNFT.attach(contractAddress);

  const tx = await nft.mintTo(toAddress, tokenURI);
  const receipt = await tx.wait();
  console.log("Mint tx hash:", receipt.transactionHash);

  const tokenId = (await nft.nextTokenId()).sub(1);
  console.log("Minted tokenId:", tokenId.toString());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
