import {allow, apply, exportToSafeTransactionBuilder} from '../eth'
import { encodeBytes32String } from '..'
import {promises as fs } from 'fs'
import path from 'path'




const permissions = [
// TODO: (Un)Wrap stETH - Lido - stETH
// URL: https://stake.lido.fi/wrap
// (Un)Stake ETH - Lido - ETH
// URLs: https://stake.lido.fi/, https://stake.lido.fi/withdrawals/request
// Description: Stake ETH in Lido. Includes claiming.
    allow.lido.deposit(),

// (Un)Stake ETH - Rocket Pool - ETH
// Description: Staking ETH in Rocket Pool. Includes claiming.
    allow.rocket_pool.deposit(),

// (Un)Stake ETH - Stakewise - osETH
// Description: Staking ETH in Stakewise. Includes claiming.
    // allow.stakewise_v3.stake(),

// (Un)Stake ETH - Stader - ETHx
// Description: Staking ETH in Stader. Includes claiming.
    allow.stader.deposit(),

// Description: Lend/Withdraw in Aave v3. Including withdrawing.
    allow.aave_v3.deposit({market: 'Core', targets: ["rETH", "osETH", "ETHx", "WETH", "wstETH", "ETH", "USDS", "USDT", "USDC"]}),

// Description: Lending in Aave Lido Market. Including withdrawing.
    allow.aave_v3.deposit({market:"Prime", targets: ["wstETH", "ETH", "WETH", "USDC"]}),

// TODO: Lend/Withdraw ETH - Compound - (W)ETH

// TODO: Lend/Withdraw USDC - Compound - USDC

// TODO: Lending/Withdraw USDT - Compound - USDT

// Stake/Unstake USDS - Spark/Sky - USDS
    allow.spark.stake(),

// TODO: Stake/Unstake USDe - Ethena - USDe


// TODO: Swap for WETH, ETH - CoW
// Assets: USDC, DAI, USDS, USDT, wstETH, rETH, osETH, ETHx, USDe, sUSDS, sUSDe
// Description: Both-way swap.
    allow.cowswap.swap({buy: ["ETH", "0x35fA164735182de50811E8e2E824cFb9B6118ac2", "0xae78736Cd615f374D3085123A210448E74Fc6393", 
                              "0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84", "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",  
                              "0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0", "0xA35b1B31Ce002FBF2058D22F30f95D405200A15b",
                              "0xCd5fE23C85820F7B72D0926FC9b05b43E359b7ee", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
                              "0xdAC17F958D2ee523a2206206994597C13D831ec7", "0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD",
                              "0xdC035D45d973E3EC169d2276DDab16f1e407384F", "0x6B175474E89094C44Da98b954EedeAC495271d0F",
                              "0x40D16FC0246aD3160Ccc09B8D0D3A2cD28aE6C2f", "0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38",
                              "0x4c9EDD5852cd905f086C759E8383e09bff1E68B3", "0x9D39A5DE30e57443BfF2A8307A4256c8797A3497" ,
                              "0x83F20F44975D03b1b09e64809B757c47f942BEeA"], 
    
                        sell: ["ETH", "0x35fA164735182de50811E8e2E824cFb9B6118ac2", "0xae78736Cd615f374D3085123A210448E74Fc6393", 
                        "0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84", "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",  
                        "0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0", "0xA35b1B31Ce002FBF2058D22F30f95D405200A15b",
                        "0xCd5fE23C85820F7B72D0926FC9b05b43E359b7ee", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
                        "0xdAC17F958D2ee523a2206206994597C13D831ec7", "0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD",
                        "0xdC035D45d973E3EC169d2276DDab16f1e407384F", "0x6B175474E89094C44Da98b954EedeAC495271d0F",
                        "0x40D16FC0246aD3160Ccc09B8D0D3A2cD28aE6C2f", "0xf1C9acDc66974dFB6dEcB12aA385b9cD01190E38",
                        "0x4c9EDD5852cd905f086C759E8383e09bff1E68B3", "0x9D39A5DE30e57443BfF2A8307A4256c8797A3497",
                        "0x83F20F44975D03b1b09e64809B757c47f942BEeA", "0x3301Ee63Fb29F863f2333Bd4466acb46CD8323E6"]}),
// TODO: Swap for WETH, ETH - Curve
// Assets: USDC, DAI, USDS, USDT, wstETH, rETH, osETH, ETHx, USDe, sUSDS, sUSDe
// Description: Both-way swap.

// TODO: Swap for WETH, ETH - Balancer
// Assets: USDC, DAI, USDS, USDT, wstETH, rETH, osETH, ETHx, USDe, sUSDS, sUSDe
// Description: Both-way swap.

// TODO: Swap for WETH, ETH - 1inch
// Assets: USDC, DAI, USDS, USDT, wstETH, rETH, osETH, ETHx, USDe, sUSDS, sUSDe
// Description: Both-way swap.

// TODO: Swap for WETH, ETH - Paraswap
// Assets: USDC, DAI, USDS, USDT, wstETH, rETH, osETH, ETHx, USDe, sUSDS, sUSDe
// Description: Both-way swap.

 // Allowances for Enzyme Blue Vaults (Gitcoin ETH Vault and Gitcoin Stables vault)
  allow.enzymeBlue.deposit({vaults: ["0x684ab039b51d1f0d1711e8f643ce12bab3234a9f", "0x39dd8968b472031ca74b1c68ee4dbf58d4982227"]}),
] 

// Calculates the calls for patching the current role configuration to the new permissions.
const ROLES_MOD = "0x6d00F1F6448dbB1072bDAaC11EB1D4B68a50508e"
const roleKey = encodeBytes32String('test-role-1')
const callsPromise = apply(roleKey, permissions, {
  address: ROLES_MOD,
  mode: 'extend', // keep the current permissions and add the new ones
  log: console.debug
})

// Log the JSON that can be uploaded to the Safe Transaction Builder app for execution
async function logSafeTransactionBuilder(calls: ReturnType<typeof apply>) {
    // Make sure to update this every time. 
    const description = "Add Enzyme Blue deposits"
    const txBuilderJson = exportToSafeTransactionBuilder(await callsPromise, { description })
    const filenameWithoutExtension = path.basename(__filename, path.extname(__filename))
    const filePath = `${__dirname}/json/txBuilder-${filenameWithoutExtension}.json`

    // Write the file
    await fs.writeFile(filePath, JSON.stringify(txBuilderJson, null, 2))
    console.log(`File written successfully to ${filePath}`)
}

logSafeTransactionBuilder(callsPromise)
