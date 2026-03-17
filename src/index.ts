import dotenv from "dotenv";
dotenv.config();

const address = process.argv[2];

if (!address) {
  console.error("Usage: npm start -- <wallet-address>");
  console.error("Example: npm start -- 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045");
  process.exit(1);
}

if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
  console.error("Invalid Ethereum address.");
  process.exit(1);
}

if (!process.env.ALCHEMY_API_KEY) {
  console.error("Missing ALCHEMY_API_KEY in .env");
  process.exit(1);
}
if (!process.env.OPENAI_API_KEY) {
  console.error("Missing OPENAI_API_KEY in .env");
  process.exit(1);
}

import { monitorWallet } from "./monitor.js";

console.log("🤖 AI Wallet Copilot (Alchemy MCP)");
console.log("===================================");

monitorWallet(address).catch((err) => {
  console.error("Error:", err.message ?? err);
  process.exit(1);
});
