const hre = require("hardhat");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { resolveContractAddress } = require("./contractAddress");

const samples = [
  { binId: "BIN-GERBANG-01", fillPercent: 82, location: "Gerbang Utama" },
  { binId: "BIN-KANTIN-A", fillPercent: 45, location: "Kantin A" },
  { binId: "BIN-PERPUSTAKAAN", fillPercent: 91, location: "Perpustakaan" },
  { binId: "BIN-LAB-TEKNIK", fillPercent: 28, location: "Lab Teknik" },
  { binId: "BIN-PARKIR-B", fillPercent: 67, location: "Parkir Motor B" },
];

function sha256Payload(payload) {
  return crypto.createHash("sha256").update(JSON.stringify(payload)).digest("hex");
}

async function main() {
  const address = resolveContractAddress();
  console.log("using contract:", address);

  const TrashBinLog = await hre.ethers.getContractFactory("TrashBinLog");
  const contract = TrashBinLog.attach(address);

  const exported = [];

  for (const sample of samples) {
    const measuredAt = new Date().toISOString();
    const payload = {
      binId: sample.binId,
      fillPercent: sample.fillPercent,
      location: sample.location,
      source: "esp32-ultrasonic",
      measuredAt,
    };
    const hash = sha256Payload(payload);
    const dataHash = "0x" + hash;
    const tx = await contract.logReading(
      sample.binId,
      sample.fillPercent,
      dataHash,
    );
    const receipt = await tx.wait();
    exported.push({
      binId: sample.binId,
      location: sample.location,
      fillPercent: sample.fillPercent,
      dataHash,
      txHash: tx.hash,
      blockNumber: receipt.blockNumber,
      measuredAt,
    });
    console.log("logged", sample.binId, hash.slice(0, 12) + "...");
  }

  const outPath = path.join(__dirname, "../../web/public/chain-records.json");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    JSON.stringify({ contractAddress: address, records: exported }, null, 2),
  );
  console.log("wrote", outPath);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
