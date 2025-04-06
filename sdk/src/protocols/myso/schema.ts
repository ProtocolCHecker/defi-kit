import { z } from "zod"


export const eth = {
  takeQuote: z.object({
    underlyingTokens: z.string().array()
  })
}

