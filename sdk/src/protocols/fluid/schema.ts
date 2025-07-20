import { z } from "zod"

export const arb1 = {
  deposit: z.object({ pools: z.string().array() }),
}
