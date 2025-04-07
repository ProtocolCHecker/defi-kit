import {
  takeQuote,
} from "./actions"


export const eth = {
  takeQuote: async (
    { underlyingTokens }: { underlyingTokens: (`0x${string}`)[] }
  ) => {
    return takeQuote({ underlyingTokens })
  }
}