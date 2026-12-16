const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const TrashBinLog = await hre.ethers.getContractFactory("TrashBinLog");
  const trashBinLog = await TrashBinLog.deploy();
  await trashBinLog.waitForDeployment();
  const address = await trashBinLog.getAddress();
  console.log("TrashBinLog deployed to:", address);

  const out = path.join(__dirname, "..", "deployed.local.json");
  fs.writeFileSync(
    out,
    JSON.stringify(
      {
        TrashBinLog: address,
        network: "localhost",
        at: new Date().toISOString(),
      },
      null,
      2,
    ),
  );
  console.log("saved address ->", out);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
