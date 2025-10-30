// Usage: node scripts/upload-to-ipfs.js ./path/to/image.png "My NFT Title" "A short description"
const fs = require("fs");
const path = require("path");
const { NFTStorage, File } = require("nft.storage");
require("dotenv").config();

const NFT_STORAGE_KEY = process.env.NFT_STORAGE_KEY;
if (!NFT_STORAGE_KEY) {
  console.error("Set NFT_STORAGE_KEY in .env");
  process.exit(1);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 3) {
    console.error("Usage: node scripts/upload-to-ipfs.js <imagePath> <title> <description>");
    process.exit(1);
  }
  const [imagePath, title, description] = args;
  const imageData = await fs.promises.readFile(imagePath);
  const client = new NFTStorage({ token: NFT_STORAGE_KEY });

  const metadata = await client.store({
    name: title,
    description: description,
    image: new File([imageData], path.basename(imagePath), { type: "application/octet-stream" }),
    properties: { createdBy: "MyNFTProject" }
  });

  console.log("Stored metadata at:", metadata.url); // ipfs://...
  console.log("Metadata CID:", metadata.ipnft);
}

main();
