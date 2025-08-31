export type EnzymeOnyxVaultData = {
  sharesAddress: `0x${string}`
  feeHandler: `0x${string}`
  depositQueues: {
    address: `0x${string}`
    depositAsset: `0x${string}`
  }[]
  // This is the wallet where asset management happens. 
  // Only used for restricting where to withdraw assets from the shares contract
  managementWallets: `0x${string}` 
  redeemQueues: {
    address: `0x${string}`
    redeemAsset: `0x${string}`
  }[]
  valuationHandler: `0x${string}`
}

export type ManagerAction = "executeDeposits" | "executeRedeems" | "updateValuation" | "withdrawAssets" | "claimFees"
