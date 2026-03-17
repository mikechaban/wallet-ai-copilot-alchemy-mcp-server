# AI Wallet Copilot (Alchemy MCP)

A minimal CLI tool that monitors an Ethereum wallet, fetches its recent transactions using Alchemy's APIs (the same APIs powering the [Alchemy MCP Server](https://github.com/alchemyplatform/alchemy-mcp)), and uses OpenAI to explain each transaction in plain English. Point it at any wallet address and instantly understand what happened — no block explorer needed.

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and add your keys
cp .env.example .env
# Edit .env with your ALCHEMY_API_KEY and OPENAI_API_KEY

# 3. Build
npm run build

# 4. Run
npm start -- <wallet-address>
# or: node dist/index.js <wallet-address>
```

## Environment Variables

| Variable | Description |
|---|---|
| `ALCHEMY_API_KEY` | Your Alchemy API key ([get one free](https://dashboard.alchemy.com/)) |
| `OPENAI_API_KEY` | Your OpenAI API key ([get one here](https://platform.openai.com/api-keys)) |

## Example

```bash
npm start -- 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
```

Output:

```
🤖 AI Wallet Copilot (Alchemy MCP)
===================================

🔍 Fetching last 5 transactions for 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045...

⬆️  SENT | 0.5 ETH
   From: 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
   To:   0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D
   Time: 2026-03-15T12:34:56Z
   Hash: 0xabc123...
   💬 Wallet sent 0.5 ETH to the Uniswap router contract, likely to swap tokens.

⬇️  RECEIVED | 1000 USDC
   From: 0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D
   To:   0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
   Time: 2026-03-15T12:34:56Z
   Hash: 0xdef456...
   💬 Wallet received 1,000 USDC from the Uniswap router, completing a token swap.
```

## Project Structure

```
src/
  index.ts     - CLI entry point, validates input
  alchemy.ts   - Fetches transactions via Alchemy's asset transfers API
  ai.ts        - Sends transaction data to OpenAI for explanation
  monitor.ts   - Orchestrates fetch → explain → print
```
