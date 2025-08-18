import { EnzymeOnyxVaultData } from "./types";

// TODO
export const enzymeOnyxVaults: Record<`0x${string}`, EnzymeOnyxVaultData> = {
  // Example vault - you can add more vaults here
  '0x0000000000000000000000000000000000000000': {
    sharesAddress: '0x0000000000000000000000000000000000000000',
    depositQueues: [
      {
        address: '0x7cbf3bce21c4570393feb1887bcab21a52f157ed',
        depositAsset: '0x0000000000000000000000000000000000000000'
      }
    ],
    redeemQueues: [
      {
        address: '0x34b2abf140fdb79f127d262c3ab23c2c2f892be9',
        redeemAsset: '0x0000000000000000000000000000000000000000'
      }
    ],
    valuationHandler: '0x0000000000000000000000000000000000000000'
  }
}

