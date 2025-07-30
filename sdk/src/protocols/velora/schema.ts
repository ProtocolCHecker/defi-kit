import { z } from "zod"
import { zx } from "../../zx"

// Factory function to create the swap schema based on token type
const createSwapSchema = (tokenType: "ETH") => {
  return z.object({
    sell: zx.address().or(z.literal(tokenType)).array(),
    buy: zx.address().or(z.literal(tokenType)).array().optional(),
    feeAmountBp: z.number().int().min(0).max(10000).optional(),
  })
}

// Define schemas for ETH
const swapEth = createSwapSchema("ETH")

// Export schemas
export const eth = {
  swap: swapEth,
}

export const oeth = {
  swap: swapEth,
}

export const arb1 = {
  swap: swapEth,
}

export const base = {
  swap: swapEth,
}
