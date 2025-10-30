async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with", deployer.address);

  const MyNFT = await ethers.getContractFactory("MyNFT");
  const nft = await MyNFT.deploy("MyNFTProject", "MNFT");
  await nft.deployed();

  console.log("MyNFT deployed to>:", nft.address);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
