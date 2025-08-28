import { z } from "zod"

export const eth = {
  deposit: z.object({
    vault: z.string(),
    asset: z.string(),
  }),
}


