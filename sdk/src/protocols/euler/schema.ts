import { z } from "zod"

export const arb1 = {
  deposit: z.object({vaults: z.string().array()}),
}
