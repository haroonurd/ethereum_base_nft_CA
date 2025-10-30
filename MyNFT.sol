// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyNFT is ERC721URIStorage, Ownable {
    uint256 public nextTokenId;

    constructor(string memory name_, string memory symbol_) ERC721(name_, symbol_) {
        nextTokenId = 1;
    }

    // Owner-only mint: passes tokenURI (pointing to IPFS / JSON metadata)
    function mintTo(address to, string calldata tokenURI_) external onlyOwner returns (uint256) {
        uint256 id = nextTokenId;
        nextTokenId++;
        _safeMint(to, id);
        _setTokenURI(id, tokenURI_);
        return id;
    }

    // Optional: public payable mint with fixed price
    function publicMint(string calldata tokenURI_) external payable returns (uint256) {
        uint256 id = nextTokenId;
        nextTokenId++;
        _safeMint(msg.sender, id);
        _setTokenURI(id, tokenURI_);
        return id;
    }

    // Withdraw any ETH from contract
    function withdraw(address payable to) external onlyOwner {
        to.transfer(address(this).balance);
    }
}
