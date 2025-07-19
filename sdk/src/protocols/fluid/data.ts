import { FluidPoolData } from "./types";

// Fluid protocol pool data for USDC and USDT deposits
// Note: These addresses are placeholders and need to be updated with actual Fluid protocol addresses
export const fluidPools: Record<`0x${string}`, FluidPoolData> = {
    // USDC pool - placeholder address
    '0x0000000000000000000000000000000000000001': {
        poolAddress: '0x0000000000000000000000000000000000000001',
        liquidityLayerAddress: '0x0000000000000000000000000000000000000002', // Fluid Liquidity Layer
        tokenAddress: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48', // USDC
        name: 'Fluid USDC Pool',
        symbol: 'fUSDC'
    },
    // USDT pool - placeholder address  
    '0x0000000000000000000000000000000000000003': {
        poolAddress: '0x0000000000000000000000000000000000000003',
        liquidityLayerAddress: '0x0000000000000000000000000000000000000002', // Fluid Liquidity Layer
        tokenAddress: '0xdac17f958d2ee523a2206206994597c13d831ec7', // USDT
        name: 'Fluid USDT Pool',
        symbol: 'fUSDT'
    }
}
