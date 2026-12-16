const hre = require("hardhat");

async function main() {
  const TrashBinLog = await hre.ethers.getContractFactory("TrashBinLog");
  const trashBinLog = await TrashBinLog.deploy();
  await trashBinLog.waitForDeployment();
  const address = await trashBinLog.getAddress();
  console.log("TrashBinLog deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
