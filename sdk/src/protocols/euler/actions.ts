import { eulerVaults } from "./data"
import { c, Permission } from "zodiac-roles-sdk"
import { allowErc20Approve } from "../../conditions"
import { allow } from "zodiac-roles-sdk/kit"

export const deposit = ({vault}: {vault: `0x${string}`}) => {
    const eulerVaultData = eulerVaults[vault]
    if (!eulerVaultData) {
        throw new Error(`Euler vault ${vault} not found in data`)
    }
    
    const permissions: Permission[] = [
        // Approving the deposit token is necessary for deposits
        // Approving the vault token is necessary for withdrawals
        ...allowErc20Approve([eulerVaultData.tokenAddress, eulerVaultData.vaultAddress], [eulerVaultData.eulerAddress]),
        // Note: These are placeholder function calls - need to be updated with actual Euler protocol functions
        // Deposit function - placeholder for Euler v2
        {
            targetAddress: eulerVaultData.eulerAddress,
            signature: "deposit(uint256,address)"
        },
        // Withdraw function - placeholder for Euler v2
        {
            targetAddress: eulerVaultData.eulerAddress,
            signature: "withdraw(uint256,address,address)"
        }
    ]

    return permissions
}
