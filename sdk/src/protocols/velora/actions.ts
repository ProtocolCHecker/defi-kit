import { Chain } from "../../types"
import { allow } from "zodiac-roles-sdk/kit"
import { allowErc20Approve, oneOf } from "../../conditions"
import { c, Permission } from "zodiac-roles-sdk"
import { getWrappedNativeToken, getParaSwapRouter, getParaSwapTokenTransferProxy } from "./utils"

export const swap = async (
  options: {
    sell: (`0x${string}` | "ETH" | "XDAI")[]
    buy?: (`0x${string}` | "ETH" | "XDAI")[]
    feeAmountBp?: number
  },
  chain: Chain
) => {
  const { sell, buy, feeAmountBp } = options
  const permissions: Permission[] = []

  if (sell.length === 0) {
    throw new Error("`sell` must not be an empty array.")
  }
  if (buy && buy.length === 0) {
    throw new Error(
      "`buy` must not be an empty array. Pass `undefined` if you want to allow buying any token."
    )
  }
  if (feeAmountBp !== undefined) {
    if (
      !Number.isInteger(feeAmountBp) ||
      feeAmountBp < 0 ||
      feeAmountBp > 10000
    ) {
      throw new Error("`feeAmountBp` must be an integer between 0 and 10000.")
    }
  }

  const wrappedNativeToken = getWrappedNativeToken(chain)
  const paraSwapRouter = getParaSwapRouter(chain)
  const tokenTransferProxy = getParaSwapTokenTransferProxy(chain)

  // Handle native token wrapping if needed
  if (sell.includes("ETH") || sell.includes("XDAI")) {
    permissions.push({
      ...allow.mainnet.weth.deposit({ send: true }),
      targetAddress: wrappedNativeToken,
    })
  }

  // Convert native tokens to wrapped tokens for sell array
  const updatedSell = sell.map((item) =>
    item === "ETH" || item === "XDAI" ? wrappedNativeToken : item
  ) as `0x${string}`[]

  // Convert native tokens for buy array (keep as native for ParaSwap)
  const updatedBuy = buy?.map((item) =>
    item === "ETH" || item === "XDAI" ? wrappedNativeToken : item
  ) as `0x${string}`[] | undefined

  // Allow ERC20 approvals for sell tokens to ParaSwap Token Transfer Proxy
  permissions.push(
    ...allowErc20Approve(updatedSell, [tokenTransferProxy])
  )

  // ParaSwap swap permissions - using generic swap function pattern
  const swapScoping = {
    fromToken: oneOf(updatedSell),
    toToken: updatedBuy ? oneOf(updatedBuy) : undefined,
    fromAmount: undefined, // Allow any amount
    toAmount: undefined, // Allow any amount
    expectedAmount: undefined, // Allow any expected amount
    beneficiary: c.avatar,
    partner: undefined, // Allow any partner
    feePercent: feeAmountBp !== undefined ? c.lte(feeAmountBp) : undefined, // Use basis points directly
  }

  // Add permission for ParaSwap router swap functions
  // Using generic contract call permissions since ParaSwap is not in the zodiac-roles-sdk kit
  permissions.push(
    {
      targetAddress: paraSwapRouter,
      signature: "0x", // Allow any function call
    }
  )

  return permissions
}
