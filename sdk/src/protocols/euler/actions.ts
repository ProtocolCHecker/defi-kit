import { eulerVaults } from "./arb-data"
import { c, Permission } from "zodiac-roles-sdk"
import { allowErc20Approve } from "../../conditions"
import { allow } from "zodiac-roles-sdk/kit"

const permit2ContractAddress = "0x000000000022D473030F116dDEE9F6B43aC78BA3"

export const deposit = ({ vault }: { vault: `0x${string}` }) => {
    const eulerVaultData = eulerVaults[vault]
    if (!eulerVaultData) {
        throw new Error(`Euler vault ${vault} not found in data`)
    }

    const permissions: Permission[] = [
        // Approving the underlying token is necessary for deposits
        // Approving the fToken is necessary for withdrawals
        ...allowErc20Approve([eulerVaultData.underlyingAddress, eulerVaultData.vaultAddress], [eulerVaultData.vaultAddress, permit2ContractAddress]),
        // Deposit function
        { ...allow.arbitrumOne.euler.vault.deposit(undefined, c.avatar), targetAddress: eulerVaultData.vaultAddress },
        // Withdraw function
        { ...allow.arbitrumOne.euler.vault.withdraw(undefined, c.avatar, c.avatar), targetAddress: eulerVaultData.vaultAddress }
    ]

    return permissions
}
