import { ethers } from "hardhat";

async function main() {
  const MyNFT = await ethers.getContractFactory("VisionNFT");
  const myNFT = await MyNFT.deploy();
  await myNFT.waitForDeployment();

  console.log("VisionNFT deployed to:", await myNFT.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});