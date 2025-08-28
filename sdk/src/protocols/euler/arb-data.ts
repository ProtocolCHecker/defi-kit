import { EulerVaultData } from "./types";

// Euler protocol vault data for USDC and USDT0 deposits on Arbitrum
export const eulerVaults: Record<`0x${string}`, EulerVaultData> = {
    // USDC vault
    '0x0a1eCC5Fe8C9be3C809844fcBe615B46A869b899': {
        vaultAddress: '0x0a1eCC5Fe8C9be3C809844fcBe615B46A869b899',
        underlyingAddress: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
    },
    // USDT0 vault
    '0x37512F45B4ba8808910632323b73783Ca938CD51': {
        vaultAddress: '0x37512F45B4ba8808910632323b73783Ca938CD51',
        underlyingAddress: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
    }
}
