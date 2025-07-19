import { EulerVaultData } from "./types";

// Euler protocol vault data for USDC and USDT deposits on Arbitrum
// Note: These addresses are placeholders and need to be updated with actual Euler protocol addresses
export const eulerVaults: Record<`0x${string}`, EulerVaultData> = {
    // USDC vault on Arbitrum - placeholder address
    '0x0000000000000000000000000000000000000004': {
        vaultAddress: '0x0000000000000000000000000000000000000004',
        eulerAddress: '0x0000000000000000000000000000000000000005', // Euler main contract on Arbitrum
        tokenAddress: '0xaf88d065e77c8cc2239327c5edb3a432268e5831', // USDC on Arbitrum
        name: 'Euler USDC Vault',
        symbol: 'eUSDC'
    },
    // USDT vault on Arbitrum - placeholder address
    '0x0000000000000000000000000000000000000006': {
        vaultAddress: '0x0000000000000000000000000000000000000006',
        eulerAddress: '0x0000000000000000000000000000000000000005', // Euler main contract on Arbitrum
        tokenAddress: '0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9', // USDT on Arbitrum
        name: 'Euler USDT Vault',
        symbol: 'eUSDT'
    }
}
