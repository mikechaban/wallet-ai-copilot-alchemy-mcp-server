import { getRecentTransactions, formatTransfer } from "./alchemy.js";
import { explainTransaction } from "./ai.js";

export async function monitorWallet(address: string, count = 5) {
  console.log(`\n🔍 Fetching last ${count} transactions for ${address}...\n`);

  const rawTxs = await getRecentTransactions(address, count);

  if (rawTxs.length === 0) {
    console.log("No recent transactions found.");
    return;
  }

  const transfers = rawTxs.map(formatTransfer);

  for (const tx of transfers) {
    const explanation = await explainTransaction(tx, address);

    const arrow = tx.direction === "OUT" ? "⬆️  SENT" : "⬇️  RECEIVED";
    const value = tx.value !== null ? `${tx.value} ${tx.asset ?? "ETH"}` : "N/A";

    console.log(`${arrow} | ${value}`);
    console.log(`   From: ${tx.from}`);
    console.log(`   To:   ${tx.to}`);
    console.log(`   Time: ${tx.timestamp ?? "unknown"}`);
    console.log(`   Hash: ${tx.hash}`);
    console.log(`   💬 ${explanation}`);
    console.log();
  }
}
