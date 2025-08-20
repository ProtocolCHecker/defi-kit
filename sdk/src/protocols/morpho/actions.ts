import { c, Permission } from "zodiac-roles-sdk"
import { allow } from "zodiac-roles-sdk/kit"
import { allowErc20Approve } from "../../conditions"

// Morpho Vaults conform to ERC4626.
// This action permits depositing an arbitrary ERC20 asset into a given Morpho vault and redeeming/withdrawing shares back to the Avatar.
export const deposit = ({ vault, asset }: { vault: `0x${string}`, asset: `0x${string}` }) => {
  const permissions: Permission[] = [
    // Approve underlying asset for deposits and approve shares token (vault) for withdrawals/redeems
    ...allowErc20Approve([asset, vault], [vault]),
    // ERC4626 deposit(uint256 assets, address receiver)
    { ...allow.mainnet.morpho.vault["deposit(uint256,address)"](undefined, c.avatar), targetAddress: vault },
    // ERC4626 withdraw(uint256 assets, address receiver, address owner)
    { ...allow.mainnet.morpho.vault["withdraw(uint256,address,address)"](undefined, c.avatar, c.avatar), targetAddress: vault },
    // ERC4626 redeem(uint256 shares, address receiver, address owner)
    { ...allow.mainnet.morpho.vault["redeem(uint256,address,address)"](undefined, c.avatar, c.avatar), targetAddress: vault },
  ]

  return permissions
}

export const depositArb1 = ({ vault, asset }: { vault: `0x${string}`, asset: `0x${string}` }) => {
  const permissions: Permission[] = [
    // Approve underlying asset for deposits and approve shares token (vault) for withdrawals/redeems
    ...allowErc20Approve([asset, vault], [vault]),
    // ERC4626 deposit(uint256 assets, address receiver)
    { ...allow.arbitrumOne.morpho.vault["deposit(uint256,address)"](undefined, c.avatar), targetAddress: vault },
    // ERC4626 withdraw(uint256 assets, address receiver, address owner)
    { ...allow.arbitrumOne.morpho.vault["withdraw(uint256,address,address)"](undefined, c.avatar, c.avatar), targetAddress: vault },
    // ERC4626 redeem(uint256 shares, address receiver, address owner)
    { ...allow.arbitrumOne.morpho.vault["redeem(uint256,address,address)"](undefined, c.avatar, c.avatar), targetAddress: vault },
  ]

  return permissions
}


