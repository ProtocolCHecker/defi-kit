import { deposit } from "./actions"

export const arb1 = {
  deposit: async (options: {vaults: `0x${string}`[]}) => options.vaults.flatMap((vault) => deposit({vault}))
}
