import { Chain } from "../../types"
import { contracts } from "../../../eth-sdk/config"


/**
 * Get ParaSwap V6 Augustus Swapper address for the specified chain
 * 
 * ParaSwap V6 uses the Augustus Swapper contract for executing swaps.
 * This contract supports both swapExactAmountIn and swapExactAmountOut methods.
 * 
 * @param chain - The blockchain network
 * @returns The ParaSwap V6 Augustus Swapper contract address
 */
export const getParaSwapV6AugustusSwapper = (chain: Chain): `0x${string}` => {
  switch (chain) {
    case Chain.eth:
      return contracts.mainnet.velora.augustusSwapperV6
    case Chain.arb1:
      return contracts.arbitrumOne.velora.augustusSwapperV6
    case Chain.base:
      return contracts.base.velora.augustusSwapperV6
    case Chain.gno:
      return contracts.gnosis.velora.augustusSwapperV6
    default:
      throw new Error(`Unsupported chain: ${chain}`)
  }
}
