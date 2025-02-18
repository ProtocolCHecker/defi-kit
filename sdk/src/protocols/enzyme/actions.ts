import { enzymeVaults } from "./data"
import { c, Permission } from "zodiac-roles-sdk"
import { allowErc20Approve } from "../../conditions"
import { allow } from "zodiac-roles-sdk/kit"

export const deposit = ({vault}: {vault: `0x${string}`}) => {
    const enzymeVaultData = enzymeVaults[vault]
    if (!enzymeVaultData) {
        throw new Error(`Enzyme vault ${vault} not found in data`)
    }
    
  const permissions: Permission[] = [
    // Approving the deposit asset is necessary for deposits
    // Approving the vault token is necessary for redemptions
    ...allowErc20Approve([enzymeVaultData.denominationAsset, enzymeVaultData.vaultAddress], [enzymeVaultData.comptrollerAddress]),
    {...allow.mainnet.enzyme.comptrollerProxy.redeemSharesForSpecificAssets(c.avatar , undefined, undefined, undefined), targetAddress: enzymeVaultData.comptrollerAddress},
    {...allow.mainnet.enzyme.comptrollerProxy.redeemSharesInKind(c.avatar , undefined, undefined, undefined), targetAddress: enzymeVaultData.comptrollerAddress},
    {...allow.mainnet.enzyme.comptrollerProxy.buyShares(), targetAddress: enzymeVaultData.comptrollerAddress},
  ]

  return permissions
}
