import { enzymeBlueVaults } from "./data"
import { allowErc20Approve } from "../../conditions"
import { c, Permission } from "zodiac-roles-sdk"
import { allow } from "zodiac-roles-sdk/kit"

export const deposit = ({vault}: {vault: `0x${string}`}) => {
  const enzymeBlueVaultData = enzymeBlueVaults[vault]
  if (!enzymeBlueVaultData) {
    throw new Error(`Enzyme Blue vault ${vault} not found in data`)
  }

  return [
    ...allowErc20Approve([enzymeBlueVaultData.denominationAsset, enzymeBlueVaultData.vaultAddress], [enzymeBlueVaultData.comptrollerAddress]),
    {...allow.mainnet.enzymeBlue.comptrollerProxy.redeemSharesForSpecificAssets(c.avatar , undefined, undefined, undefined), targetAddress: enzymeBlueVaultData.comptrollerAddress},
    {...allow.mainnet.enzymeBlue.comptrollerProxy.redeemSharesInKind(c.avatar , undefined, undefined, undefined), targetAddress: enzymeBlueVaultData.comptrollerAddress},
    {...allow.mainnet.enzymeBlue.comptrollerProxy.buyShares(), targetAddress: enzymeBlueVaultData.comptrollerAddress},
  ]
}
