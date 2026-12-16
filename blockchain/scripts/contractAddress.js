const fs = require("fs");
const path = require("path");

/** First TrashBinLog deploy on a fresh `hardhat node` (nonce 0). */
const HARDHAT_DEFAULT_TRASH_BIN_LOG =
  "0x5FbDB2315678afecb367f032d93F642f64180aa3";

function resolveContractAddress() {
  if (process.env.CONTRACT_ADDRESS) {
    return process.env.CONTRACT_ADDRESS;
  }
  const file = path.join(__dirname, "..", "deployed.local.json");
  if (fs.existsSync(file)) {
    try {
      const data = JSON.parse(fs.readFileSync(file, "utf8"));
      if (data.TrashBinLog) return data.TrashBinLog;
    } catch {
      /* ignore malformed file */
    }
  }
  return HARDHAT_DEFAULT_TRASH_BIN_LOG;
}

module.exports = { resolveContractAddress, HARDHAT_DEFAULT_TRASH_BIN_LOG };
