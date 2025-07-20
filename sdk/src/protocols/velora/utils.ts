import { Chain } from "../../types"

export const getWrappedNativeToken = (chain: Chain): `0x${string}` => {
  switch (chain) {
    case Chain.eth:
      return "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2" // WETH
    case Chain.arb1:
      return "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1" // WETH on Arbitrum
    case Chain.base:
      return "0x4200000000000000000000000000000000000006" // WETH on Base
    case Chain.gno:
      return "0xe91D153E0b41518A2Ce8Dd3D7944Fa863463a97d" // WXDAI on Gnosis
    default:
      throw new Error(`Unsupported chain: ${chain}`)
  }
}

export const getParaSwapRouter = (chain: Chain): `0x${string}` => {
  switch (chain) {
    case Chain.eth:
      return "0xDEF171Fe48CF0115B1d80b88dc8eAB59176FEe57" // ParaSwap V5 Router
    case Chain.arb1:
      return "0xDEF171Fe48CF0115B1d80b88dc8eAB59176FEe57" // ParaSwap V5 Router
    case Chain.base:
      return "0x59C7C832e96D2568bea6db468C1aAdcbbDa08A52" // ParaSwap V5 Router
    case Chain.gno:
      return "0xDEF171Fe48CF0115B1d80b88dc8eAB59176FEe57" // ParaSwap V5 Router
    default:
      throw new Error(`Unsupported chain: ${chain}`)
  }
}

export const getParaSwapTokenTransferProxy = (chain: Chain): `0x${string}` => {
  switch (chain) {
    case Chain.eth:
      return "0x216B4B4Ba9F3e719726886d34a177484278Bfcae" // ParaSwap Token Transfer Proxy
    case Chain.arb1:
      return "0x216B4B4Ba9F3e719726886d34a177484278Bfcae" // ParaSwap Token Transfer Proxy
    case Chain.base:
      return "0x93aAAe79a53759cD164340E4C8766E4Db5331cD7" // ParaSwap Token Transfer Proxy
    case Chain.gno:
      return "0x216B4B4Ba9F3e719726886d34a177484278Bfcae" // ParaSwap Token Transfer Proxy
    default:
      throw new Error(`Unsupported chain: ${chain}`)
  }
}
