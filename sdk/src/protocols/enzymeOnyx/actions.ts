import { enzymeOnyxVaults } from "./data"
import { allowErc20Approve } from "../../conditions"
import { allow } from "zodiac-roles-sdk/kit"
import { c } from "zodiac-roles-sdk"

// TODO: Replace denomination asset with the depositAsset. 
// Also, could be multiple deposit queues with multiple deposit assets
// TODO: Add shares address and approve that also.
export const deposit = ({vault}: {vault: `0x${string}`}) => {
  const enzymeOnyxVaultData = enzymeOnyxVaults[vault]
  if (!enzymeOnyxVaultData) {
    throw new Error(`Enzyme Onyx vault ${vault} not found in data`)
  }

  return [
    ...enzymeOnyxVaultData.depositQueues.flatMap(depositQueue => allowErc20Approve([depositQueue.depositAsset], [depositQueue.address])),
    {...allow.base.enzymeOnyx.erc7540LikeDepositQueue.requestDeposit(undefined, c.avatar, c.avatar), targetAddress: enzymeOnyxVaultData.depositQueues.map(depositQueue => depositQueue.address)},
  ]
}

export const redeem = ({vault}: {vault: `0x${string}`}) => {
  const enzymeOnyxVaultData = enzymeOnyxVaults[vault]
  if (!enzymeOnyxVaultData) {
    throw new Error(`Enzyme Onyx vault ${vault} not found in data`)
  }

  return [
    ...enzymeOnyxVaultData.redeemQueues.flatMap(redeemQueue => allowErc20Approve([enzymeOnyxVaultData.sharesAddress], [redeemQueue.address])),
    {...allow.base.enzymeOnyx.erc7540LikeRedeemQueue.requestRedeem(undefined, c.avatar, c.avatar), targetAddress: enzymeOnyxVaultData.redeemQueues.map(redeemQueue => redeemQueue.address)},
  ]
}
