import { deposit } from "./actions"

export const arb1 = {
  deposit: async (options: { fTokens: `0x${string}`[] }) => options.fTokens.flatMap((fToken) => deposit({ fToken }))
}
