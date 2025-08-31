import { enzymeOnyxVaults } from "./data"
import { allowErc20Approve } from "../../conditions"
import { allow } from "zodiac-roles-sdk/kit"
import { c, Permission } from "zodiac-roles-sdk"
import { ManagerAction } from "./types"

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



export const manage = ({vault, actions}: {vault: `0x${string}`; actions: ManagerAction[]}) => {
  const enzymeOnyxVaultData = enzymeOnyxVaults[vault]
  if (!enzymeOnyxVaultData) {
    throw new Error(`Enzyme Onyx vault ${vault} not found in data`)
  }

  const permissions: Permission[] = []

  if (actions.includes("executeDeposits")) {
    // TODO: Execute deposits for all deposit handlers
    permissions.push(...enzymeOnyxVaultData.depositQueues.map(depositQueue => ({
      ...allow.base.enzymeOnyx.erc7540LikeDepositQueue.executeDepositRequests(undefined),
      targetAddress: depositQueue.address
    })))
  }

  if (actions.includes("executeRedeems")) {
    permissions.push(...enzymeOnyxVaultData.depositQueues.map(depositQueue => ({
      ...allow.base.enzymeOnyx.erc7540LikeRedeemQueue.executeRedeemRequests(undefined),
      targetAddress: depositQueue.address
    })))
  }

  if (actions.includes("updateValuation")) {
    permissions.push(allow.base.enzymeOnyx.valuationHandler.setAssetRate(undefined), {targetAddress: enzymeOnyxVaultData.valuationHandler})
    permissions.push(allow.base.enzymeOnyx.valuationHandler.setAssetRatesThenUpdateShareValue(undefined), {targetAddress: enzymeOnyxVaultData.valuationHandler})
    permissions.push(allow.base.enzymeOnyx.valuationHandler.updateShareValue(undefined), {targetAddress: enzymeOnyxVaultData.valuationHandler})
  }

  if (actions.includes("withdrawAssets")) {
      permissions.push(allow.base.enzymeOnyx.shares.withdrawAssetTo(undefined, enzymeOnyxVaultData.managementWallets), {targetAddress: enzymeOnyxVaultData.feeHandler})
  }

  if (actions.includes("claimFees")) {
    permissions.push(allow.base.enzymeOnyx.feeHandler.claimFees(undefined), {targetAddress: enzymeOnyxVaultData.feeHandler})
  }

  return permissions
}
