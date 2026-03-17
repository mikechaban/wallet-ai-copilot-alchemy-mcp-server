import OpenAI from "openai";
import type { TransferInfo } from "./alchemy.js";

let _openai: OpenAI;
function getClient() {
  if (!_openai) _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return _openai;
}

export async function explainTransaction(
  tx: TransferInfo,
  walletAddress: string
): Promise<string> {
  const prompt = `You are a blockchain analyst. Explain this Ethereum transaction in ONE short sentence a non-technical person would understand. Be specific about what happened.

Wallet being monitored: ${walletAddress}

Transaction:
- Direction: ${tx.direction} (${tx.direction === "OUT" ? "sent from wallet" : "received by wallet"})
- From: ${tx.from}
- To: ${tx.to}
- Value: ${tx.value ?? "0"} ${tx.asset ?? "ETH"}
- Type: ${tx.category}
- Time: ${tx.timestamp ?? "unknown"}
- Hash: ${tx.hash}

One-sentence explanation:`;

  const res = await getClient().chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 100,
    temperature: 0.3,
  });

  return res.choices[0]?.message?.content?.trim() ?? "Could not explain transaction.";
}
