import { FluidLendingData } from "./types";

// Fluid protocol data for lending
// Src: https://github.com/Instadapp/fluid-contracts-public/blob/main/deployments/deployments.md
export const fluidFTokens: Record<`0x${string}`, FluidLendingData> = {
    // USDC pool
    '0x1A996cb54bb95462040408C06122D45D6Cdb6096': {
        fTokenAddress: '0x1A996cb54bb95462040408C06122D45D6Cdb6096',
        underlyingAddress: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831', // USDC
        name: 'Fluid USDC',
        symbol: 'fUSDC'
    },
    // USDT pool
    '0x4A03F37e7d3fC243e3f99341d36f4b829BEe5E03': {
        fTokenAddress: '0x4A03F37e7d3fC243e3f99341d36f4b829BEe5E03',
        underlyingAddress: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', // USDT
        name: 'Fluid USDT',
        symbol: 'fUSDT'
    }
}
