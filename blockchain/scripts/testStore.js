const hre = require("hardhat");
const crypto = require("crypto");
const { resolveContractAddress } = require("./contractAddress");

function sha256Payload(payload) {
  const json = JSON.stringify(payload);
  const hash = crypto.createHash("sha256").update(json).digest("hex");
  return { json, hash };
}

async function main() {
  const address = resolveContractAddress();
  console.log("using contract:", address);

  const TrashBinLog = await hre.ethers.getContractFactory("TrashBinLog");
  const contract = TrashBinLog.attach(address);

  const payload = {
    binId: "BIN-GERBANG-01",
    fillPercent: 82,
    source: "esp32-ultrasonic",
    measuredAt: new Date().toISOString(),
  };

  const { json, hash } = sha256Payload(payload);
  const dataHash = "0x" + hash;
  console.log("payload:", json);
  console.log("sha256:", hash);

  const tx = await contract.logReading(
    payload.binId,
    payload.fillPercent,
    dataHash,
  );
  console.log("tx sent:", tx.hash);
  const receipt = await tx.wait();
  console.log("tx mined in block", receipt.blockNumber);

  const total = await contract.count();
  console.log("count:", total.toString());

  const record = await contract.getReading(Number(total) - 1);
  console.log("record[last]:", {
    binId: record[0],
    fillPercent: Number(record[1]),
    dataHash: record[2],
    timestamp: Number(record[3]),
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
