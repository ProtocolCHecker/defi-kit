import { deposit } from "./actions"

export const arb1 = {
  deposit: async (options: { pools: `0x${string}`[] }) => options.pools.flatMap((pool) => deposit({ pool }))
}
