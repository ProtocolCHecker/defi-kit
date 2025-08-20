import { deposit, depositArb1 } from "./actions"

export const eth = {
  deposit: async ({ vault, asset }: { vault: `0x${string}`, asset: `0x${string}` }) => {
    return deposit({ vault, asset })
  },
}

export const arb1 = {
  deposit: async ({ vault, asset }: { vault: `0x${string}`, asset: `0x${string}` }) => {
    return depositArb1({ vault, asset })
  },
}


