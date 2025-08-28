import { deposit, redeem } from "./actions"

export const arb1 = {
  deposit: async (options: {vaults: `0x${string}`[]}) => options.vaults.flatMap((vault) => deposit({vault})),
  redeem: async (options: {vaults: `0x${string}`[]}) => options.vaults.flatMap((vault) => redeem({vault})),
}

export const base = {
  deposit: async (options: {vaults: `0x${string}`[]}) => options.vaults.flatMap((vault) => deposit({vault})),
  redeem: async (options: {vaults: `0x${string}`[]}) => options.vaults.flatMap((vault) => redeem({vault})),
}

