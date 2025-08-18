export type EnzymeOnyxVaultData = {
  sharesAddress: `0x${string}`
  depositQueues: {
    address: `0x${string}`
    depositAsset: `0x${string}`
  }[]
  redeemQueues: {
    address: `0x${string}`
    redeemAsset: `0x${string}`
  }[]
  valuationHandler: `0x${string}`
}

