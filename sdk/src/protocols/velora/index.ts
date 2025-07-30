import { Chain } from "../../types"
import { swapExactAmountOut } from "./actions"

export const eth = {
  swap: (options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  }) => swapExactAmountOut(options, Chain.eth),
}

export const gno = {
  swap: (options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  }) => swapExactAmountOut(options, Chain.gno),
}

export const arb1 = {
  swap: (options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  }) => swapExactAmountOut(options, Chain.arb1),
}

export const base = {
  swap: (options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  }) => swapExactAmountOut(options, Chain.base),
}
