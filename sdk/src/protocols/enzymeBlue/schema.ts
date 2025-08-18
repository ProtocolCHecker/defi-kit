import { z } from "zod"
import { zx } from "../../zx"

// Factory function to create the deposit schema
const createDepositSchema = () => {
  return z.object({
    vaults: z.array(zx.address()),
  })
}

// Define schemas
const deposit = createDepositSchema()

// Export schemas
export const eth = {
  deposit,
}
