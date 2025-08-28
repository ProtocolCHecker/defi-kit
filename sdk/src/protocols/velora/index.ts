import { Chain } from "../../types"
import { swapExactAmountIn } from "./actions"

export const eth = {
  swap: (options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  }) => swapExactAmountIn(options, Chain.eth),
}

export const gno = {
  swap: (options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  }) => swapExactAmountIn(options, Chain.gno),
}

export const arb1 = {
  swap: (options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  }) => swapExactAmountIn(options, Chain.arb1),
}

export const base = {
  swap: (options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  }) => swapExactAmountIn(options, Chain.base),
}
