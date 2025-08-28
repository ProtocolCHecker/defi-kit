import { Chain } from "../../types"
import { allowErc20Approve } from "../../conditions"
import { Permission } from "zodiac-roles-sdk"
import { getParaSwapV6AugustusSwapper } from "./utils"
import { allow } from "zodiac-roles-sdk/kit"
import { c } from "zodiac-roles-sdk"

export const swapExactAmountOut = async (
  options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  },
  chain: Chain
) => {
  const { srcToken, destToken } = options
  const permissions: Permission[] = []

  const paraSwapV6AugustusSwapper = getParaSwapV6AugustusSwapper(chain)

  // Allow ERC20 approvals for srcToken to ParaSwap V6 Augustus Swapper
  permissions.push(
    ...allowErc20Approve([srcToken], [paraSwapV6AugustusSwapper])
  )
  // Restrict srcToken, destToken, and beneficiary, allow everything else to be undefined
  permissions.push({
    ...allow.arbitrumOne.velora.augustusSwapperV6.swapExactAmountOut(
      undefined, // executor - allow any
      {
        srcToken: srcToken,
        destToken: destToken,
        fromAmount: undefined, // allow any amount
        toAmount: undefined, // allow any amount
        quotedAmount: undefined, // allow any amount
        metadata: undefined, // allow any metadata
        beneficiary: c.avatar, // restrict to avatar safe
      },
      undefined, // partnerAndFee - allow any
      undefined, // permit - allow any
      undefined // executorData - allow any
    ),
    targetAddress: paraSwapV6AugustusSwapper,
  })

  return permissions
}

export const swapExactAmountIn = async (
  options: {
    srcToken: `0x${string}`
    destToken: `0x${string}`
  },
  chain: Chain
) => {
  const { srcToken, destToken } = options
  const permissions: Permission[] = []

  const paraSwapV6AugustusSwapper = getParaSwapV6AugustusSwapper(chain)

  // Allow ERC20 approvals for srcToken to ParaSwap V6 Augustus Swapper
  permissions.push(
    ...allowErc20Approve([srcToken], [paraSwapV6AugustusSwapper])
  )
  // Restrict srcToken, destToken, and beneficiary, allow everything else to be undefined
  permissions.push({
    ...allow.arbitrumOne.velora.augustusSwapperV6.swapExactAmountIn(
      undefined, // executor - allow any
      {
        srcToken: srcToken,
        destToken: destToken,
        fromAmount: undefined, // allow any amount
        toAmount: undefined, // allow any amount
        quotedAmount: undefined, // allow any amount
        metadata: undefined, // allow any metadata
        beneficiary: c.avatar, // restrict to avatar safe
      },
      undefined, // partnerAndFee - allow any
      undefined, // permit - allow any
      undefined // executorData - allow any
    ),
    targetAddress: paraSwapV6AugustusSwapper,
  })

  return permissions
}
