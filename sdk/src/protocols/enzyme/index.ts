import { deposit } from "./actions"

export const eth = {
  deposit: async (options: {vaults: `0x${string}`[]}) =>  options.vaults.flatMap((vault) => deposit({vault}))
}