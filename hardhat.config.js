require("dotenv").config();
require("@nomiclabs/hardhat-ethers");
require("@nomiclabs/hardhat-etherscan");

const { PRIVATE_KEY, ETHEREUM_RPC, BASE_RPC, ETHERSCAN_API_KEY } = process.env;

module.exports = {
  solidity: "0.8.20",
  networks: { 
    localhost: { url: "http://127.0.0.1:8545" },
    ethereum: { url: ETHEREUM_RPC || "https://eth.llamarpc.com", accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [] },
    base: { url: BASE_RPC || "https://mainnet.base.org", accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [] }
  },
  etherscan: {
    apiKey: ETHERSCAN_API_KEY || ""
  }
};
