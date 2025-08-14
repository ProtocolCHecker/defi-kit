import { ProtocolSchema } from "../../types"

export const eth: ProtocolSchema = {
  enzymeBlue: {
    deposit: {
      description: "Deposit assets into Enzyme Blue vaults",
      parameters: {
        vaults: {
          type: "array",
          items: { type: "string", pattern: "^0x[a-fA-F0-9]{40}$" },
          description: "Array of vault addresses to deposit into"
        }
      }
    }
  }
}
