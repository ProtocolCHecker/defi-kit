import { z } from "zod"
import { zx } from "../../zx"

// Factory function to create the swapExactAmountOut schema
const createSwapExactAmountOutSchema = () => {
  return z.object({
    srcToken: zx.address(),
    destToken: zx.address(),
  })
}

// Define schemas
const swapExactAmountOut = createSwapExactAmountOutSchema()

// Export schemas
export const eth = {
  swap: swapExactAmountOut,
}

export const oeth = {
  swap: swapExactAmountOut,
}

export const arb1 = {
  swap: swapExactAmountOut,
}

export const base = {
  swap: swapExactAmountOut,
}
