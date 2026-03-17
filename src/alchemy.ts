import axios from "axios";

// Uses Alchemy's asset transfers API (same pattern as alchemy-mcp-server)
export async function getRecentTransactions(address: string, maxCount = 5) {
  const API_KEY = process.env.ALCHEMY_API_KEY;
  if (!API_KEY) throw new Error("Missing ALCHEMY_API_KEY");

  const client = axios.create({
    baseURL: `https://eth-mainnet.g.alchemy.com/v2/${API_KEY}`,
    headers: {
      accept: "application/json",
      "content-type": "application/json",
    },
  });

  // Fetch outgoing transfers
  const [sentRes, receivedRes] = await Promise.all([
    client.post("", {
      id: 1,
      jsonrpc: "2.0",
      method: "alchemy_getAssetTransfers",
      params: [
        {
          fromAddress: address,
          category: ["external", "erc20", "erc721"],
          order: "desc",
          maxCount: `0x${maxCount.toString(16)}`,
          withMetadata: true,
        },
      ],
    }),
    client.post("", {
      id: 2,
      jsonrpc: "2.0",
      method: "alchemy_getAssetTransfers",
      params: [
        {
          toAddress: address,
          category: ["external", "erc20", "erc721"],
          order: "desc",
          maxCount: `0x${maxCount.toString(16)}`,
          withMetadata: true,
        },
      ],
    }),
  ]);

  const sent = (sentRes.data.result?.transfers ?? []).map((tx: any) => ({
    ...tx,
    direction: "OUT",
  }));
  const received = (receivedRes.data.result?.transfers ?? []).map(
    (tx: any) => ({ ...tx, direction: "IN" })
  );

  // Merge and sort by block number descending
  const all = [...sent, ...received].sort(
    (a, b) =>
      parseInt(b.blockNum, 16) - parseInt(a.blockNum, 16)
  );

  return all.slice(0, maxCount);
}

export interface TransferInfo {
  hash: string;
  from: string;
  to: string;
  value: number | null;
  asset: string | null;
  category: string;
  direction: string;
  blockNum: string;
  timestamp: string | null;
}

export function formatTransfer(tx: any): TransferInfo {
  return {
    hash: tx.hash,
    from: tx.from,
    to: tx.to,
    value: tx.value,
    asset: tx.asset,
    category: tx.category,
    direction: tx.direction,
    blockNum: tx.blockNum,
    timestamp: tx.metadata?.blockTimestamp ?? null,
  };
}
