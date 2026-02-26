import { ethers } from "hardhat";

async function main() {
  const [owner] = await ethers.getSigners();

//   Lisk Sepolia
//   const CONTRACT_ADDRESS = "0xF203F41c8893D1e7FdE19B2f9Ed287278110Aa29";

    // Ethereum Sepolia
  const CONTRACT_ADDRESS = "0xF387C702Bae3d83E97e17d272288609fEAd05Fe4";

  const TOKEN_URI = "ipfs://bafkreigawj4enjxmuniilj2ejghv77wdr4krvzdrj6oiyou642cjixpyb4";

  const nft = await ethers.getContractAt("VisionNFT", CONTRACT_ADDRESS);

  const tx = await nft.mint(owner.address, TOKEN_URI);
  const receipt = await tx.wait();

  console.log("Mint tx:", receipt?.hash);
  console.log("Minted to:", owner.address);
  console.log("TokenURI:", TOKEN_URI);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});