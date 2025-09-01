import { z } from "zod"
import { zx } from "../../zx"

const poolSchema = zx.address()
const marketSchema = z.enum(["wstETH", "rsETH"]).describe("Nerite market (wstETH or rsETH)")

export const arb1 = {
  deposit: z.object({
    pools: z.array(poolSchema).min(1).describe("Array of Nerite stability pool addresses"),
  }),
  withdraw: z.object({
    pools: z.array(poolSchema).min(1).describe("Array of Nerite stability pool addresses"), 
  }),
  createTrove: z.object({
    markets: z.array(marketSchema).min(1).optional().describe("Nerite markets to create Troves for (default: both wstETH and rsETH)"),
  }).describe("Create new Troves for wstETH and/or rsETH collateral"),
  closeTrove: z.object({
    markets: z.array(marketSchema).min(1).optional().describe("Nerite markets to close Troves for (default: both wstETH and rsETH)"),
  }).describe("Close existing Troves and repay debt"),
  adjustInterestRate: z.object({
    markets: z.array(marketSchema).min(1).optional().describe("Nerite markets to adjust interest rates for (default: both wstETH and rsETH)"),
  }).describe("Adjust interest rate on existing Troves"),
}