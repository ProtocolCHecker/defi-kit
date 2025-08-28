import { enzymeOnyxVaults } from "./data"
import { allowErc20Approve } from "../../conditions"
import { allow } from "zodiac-roles-sdk/kit"
import { c, Permission } from "zodiac-roles-sdk"

export const deposit = ({vault}: {vault: `0x${string}`}) => {
  const enzymeOnyxVaultData = enzymeOnyxVaults[vault]
  if (!enzymeOnyxVaultData) {
    throw new Error(`Enzyme Onyx vault ${vault} not found in data`)
  }

  const permissions: Permission[] = [
    ...enzymeOnyxVaultData.depositQueues.flatMap(depositQueue => allowErc20Approve([depositQueue.depositAsset], [depositQueue.address])),
    ...enzymeOnyxVaultData.depositQueues.map(depositQueue => ({
      ...allow.base.enzymeOnyx.erc7540LikeDepositQueue.requestDeposit(undefined, c.avatar, c.avatar), 
      targetAddress: depositQueue.address
    })),
  ]

  return permissions
}

export const redeem = ({vault}: {vault: `0x${string}`}) => {
  const enzymeOnyxVaultData = enzymeOnyxVaults[vault]
  if (!enzymeOnyxVaultData) {
    throw new Error(`Enzyme Onyx vault ${vault} not found in data`)
  }

  const permissions: Permission[] = [
    ...enzymeOnyxVaultData.redeemQueues.flatMap(redeemQueue => allowErc20Approve([enzymeOnyxVaultData.sharesAddress], [redeemQueue.address])),
    ...enzymeOnyxVaultData.redeemQueues.map(redeemQueue => ({
      ...allow.base.enzymeOnyx.erc7540LikeRedeemQueue.requestRedeem(undefined, c.avatar, c.avatar), 
      targetAddress: redeemQueue.address
    })),
  ]

  return permissions
}
