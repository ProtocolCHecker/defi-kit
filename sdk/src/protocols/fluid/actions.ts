import { fluidFTokens } from "./arb-data"
import { c, Permission } from "zodiac-roles-sdk"
import { allowErc20Approve } from "../../conditions"
import { allow } from "zodiac-roles-sdk/kit"

export const deposit = ({ fToken }: { fToken: `0x${string}` }) => {
    const fluidTokenData = fluidFTokens[fToken]
    if (!fluidTokenData) {
        throw new Error(`Fluid fToken ${fToken} not found in data`)
    }

    const permissions: Permission[] = [
        // Approving the underlying token is necessary for deposits
        // Approving the fToken is necessary for withdrawals
        ...allowErc20Approve([fluidTokenData.fTokenAddress, fluidTokenData.underlyingAddress], [fluidTokenData.fTokenAddress]),
        // Deposit function
        { ...allow.arbitrumOne.fluid.fToken["deposit(uint256,address)"](undefined, c.avatar), targetAddress: fluidTokenData.fTokenAddress },
        // Redeem function (same as withdraw, but seems to be used in Fluid's UI)
        { ...allow.arbitrumOne.fluid.fToken["redeem(uint256,address,address)"](undefined, c.avatar, c.avatar), targetAddress: fluidTokenData.fTokenAddress },
        // Withdraw function
        { ...allow.arbitrumOne.fluid.fToken["withdraw(uint256,address,address)"](undefined, c.avatar, c.avatar), targetAddress: fluidTokenData.fTokenAddress }
    ]

    return permissions
}
