import { z } from "zod"
import { zx } from "../../zx"

// Factory function to create the deposit schema
const createDepositSchema = () => {
  return z.object({
    vaults: z.array(zx.address()),
  })
}

// Factory function to create the redeem schema
const createRedeemSchema = () => {
  return z.object({
    vaults: z.array(zx.address()),
  })
}

// Define schemas
const deposit = createDepositSchema()
const redeem = createRedeemSchema()

// Export schemas
export const base = {
  deposit,
  redeem,
}
