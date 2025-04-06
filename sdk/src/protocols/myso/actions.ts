import { c, Permission } from "zodiac-roles-sdk"
import { allow } from "zodiac-roles-sdk/kit"
import { contracts } from "../../../eth-sdk/config"
import { allowErc20Approve } from "../../conditions"

export const takeQuote = ({ underlyingTokens }: { underlyingTokens: `0x${string}`[] }) => {
  const permissions: Permission[] = [
    ...allowErc20Approve(underlyingTokens, [contracts.mainnet.myso.router]),
    {
      ...allow.mainnet.myso.router.takeQuote(
        c.avatar,
        undefined,
        undefined
      ), targetAddress: contracts.mainnet.myso.router
    },
    {
      ...allow.mainnet.myso.router.withdraw(
        undefined,
        c.avatar,
        undefined,
        undefined
      ), targetAddress: contracts.mainnet.myso.router
    }
  ]
  return permissions

}