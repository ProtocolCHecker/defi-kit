import { fluidPools } from "./data"
import { c, Permission } from "zodiac-roles-sdk"
import { allowErc20Approve } from "../../conditions"
import { allow } from "zodiac-roles-sdk/kit"

export const deposit = ({pool}: {pool: `0x${string}`}) => {
    const fluidPoolData = fluidPools[pool]
    if (!fluidPoolData) {
        throw new Error(`Fluid pool ${pool} not found in data`)
    }
    
    const permissions: Permission[] = [
        // Approving the deposit token is necessary for deposits
        // Approving the pool token is necessary for withdrawals
        ...allowErc20Approve([fluidPoolData.tokenAddress, fluidPoolData.poolAddress], [fluidPoolData.liquidityLayerAddress]),
        // Note: These are placeholder function calls - need to be updated with actual Fluid protocol functions
        // Deposit function - placeholder
        {
            targetAddress: fluidPoolData.liquidityLayerAddress,
            signature: "operate(uint256,int256,uint256,address,address,bytes)"
        },
        // Withdraw function - placeholder
        {
            targetAddress: fluidPoolData.liquidityLayerAddress,
            signature: "operate(uint256,int256,uint256,address,address,bytes)"
        }
    ]

    return permissions
}
