import { Permission } from "zodiac-roles-sdk"
import { allowErc20Approve } from "../../conditions"

const USND_TOKEN = "0x4ecf61a6c2fab8a047ceb3b3b263b401763e9d49"
const WETH_TOKEN = "0x82af49447d8a07e3bd95bd0d56f35241523fbab1"
const WSTETH_TOKEN = "0x5979d7b546e38e414f7e9822514be443a4800529"
const RSETH_TOKEN = "0x4186BFC76E2E237523CBC30FD220FE055156b41F"
const WSTETH_GAS_COMP_ZAPPER = "0x6471b1aef6447ce94c32428809adb3d364faf37e"
const RSETH_GAS_COMP_ZAPPER = "0x5a6fbd7bb05dbec02d8cd4214ecc48ea1c91cbce"
const WSTETH_BORROWER_OPERATIONS = "0xec20127b9db56ed02f64bfa1088a6ce4a6757380"
const RSETH_BORROWER_OPERATIONS = "0xa5556bcefaa317776fa62fcc30e37502a0f95e30"

export const deposit = async ({ pools }: { pools: `0x${string}`[] }): Promise<Permission[]> => {
  const permissions: Permission[] = []
  
  for (const pool of pools) {
    // Allow USND token approval for the stability pool
    permissions.push(...allowErc20Approve([USND_TOKEN], [pool]))
    
    // Allow deposit to stability pool using function selector 0xaeb4b970
    // Based on transaction analysis: deposit(uint256 amount)
    permissions.push({
      targetAddress: pool,
      selector: "0xaeb4b970", // deposit function selector
    })
  }
  
  return permissions
}

export const withdraw = async ({ pools }: { pools: `0x${string}`[] }): Promise<Permission[]> => {
  const permissions: Permission[] = []
  
  for (const pool of pools) {
    // Allow withdrawal from stability pool using function selector 0xcfddf5f5  
    // Based on transaction analysis: withdraw(uint256 amount)
    permissions.push({
      targetAddress: pool,
      selector: "0xcfddf5f5", // withdraw function selector
    })
  }
  
  return permissions
}

export const createTrove = async ({ markets = ["wstETH", "rsETH"] }: { markets?: ("wstETH" | "rsETH")[] } = {}): Promise<Permission[]> => {
  const permissions: Permission[] = []
  
  for (const market of markets) {
    if (market === "wstETH") {
      // Allow wstETH token approval for wstETH GasCompZapper (for collateral)
      permissions.push(...allowErc20Approve([WSTETH_TOKEN], [WSTETH_GAS_COMP_ZAPPER]))
      
      // Allow creating Trove via wstETH GasCompZapper using function selector 0xf926c2d2
      // openTroveWithRawETH(OpenTroveParams calldata _params)
      permissions.push({
        targetAddress: WSTETH_GAS_COMP_ZAPPER,
        selector: "0xf926c2d2", // createTrove function selector
      })
    }
    
    if (market === "rsETH") {
      // Allow rsETH token approval for rsETH GasCompZapper (for collateral)
      permissions.push(...allowErc20Approve([RSETH_TOKEN], [RSETH_GAS_COMP_ZAPPER]))
      
      // Allow creating Trove via rsETH GasCompZapper using function selector 0xf926c2d2
      // openTroveWithRawETH(OpenTroveParams calldata _params)
      permissions.push({
        targetAddress: RSETH_GAS_COMP_ZAPPER,
        selector: "0xf926c2d2", // createTrove function selector
      })
    }
  }
  
  return permissions
}

export const closeTrove = async ({ markets = ["wstETH", "rsETH"] }: { markets?: ("wstETH" | "rsETH")[] } = {}): Promise<Permission[]> => {
  const permissions: Permission[] = []
  
  for (const market of markets) {
    if (market === "wstETH") {
      // Allow USND token approval for debt repayment via wstETH GasCompZapper
      permissions.push(...allowErc20Approve([USND_TOKEN], [WSTETH_GAS_COMP_ZAPPER]))
      
      // Allow closing Trove via wstETH GasCompZapper using function selector 0xa89efd8c
      // closeTroveToRawETH(uint256 _troveId)
      permissions.push({
        targetAddress: WSTETH_GAS_COMP_ZAPPER,
        selector: "0xa89efd8c", // closeTrove function selector
      })
    }
    
    if (market === "rsETH") {
      // Allow USND token approval for debt repayment via rsETH GasCompZapper
      permissions.push(...allowErc20Approve([USND_TOKEN], [RSETH_GAS_COMP_ZAPPER]))
      
      // Allow closing Trove via rsETH GasCompZapper using function selector 0xa89efd8c
      // closeTroveToRawETH(uint256 _troveId)
      permissions.push({
        targetAddress: RSETH_GAS_COMP_ZAPPER,
        selector: "0xa89efd8c", // closeTrove function selector
      })
    }
  }
  
  return permissions
}

export const adjustInterestRate = async ({ markets = ["wstETH", "rsETH"] }: { markets?: ("wstETH" | "rsETH")[] } = {}): Promise<Permission[]> => {
  const permissions: Permission[] = []
  
  for (const market of markets) {
    if (market === "wstETH") {
      // Allow USND token approval for potential fees via wstETH BorrowerOperations
      permissions.push(...allowErc20Approve([USND_TOKEN], [WSTETH_BORROWER_OPERATIONS]))
      
      // Allow adjusting interest rate via wstETH BorrowerOperations using function selector 0x26f4e252
      // adjustTroveInterestRate(uint256 _troveId, uint256 _newAnnualInterestRate, uint256 _upperHint, uint256 _lowerHint, uint256 _maxUpfrontFee)
      permissions.push({
        targetAddress: WSTETH_BORROWER_OPERATIONS,
        selector: "0x26f4e252", // adjustInterestRate function selector
      })
    }
    
    if (market === "rsETH") {
      // Allow USND token approval for potential fees via rsETH BorrowerOperations
      permissions.push(...allowErc20Approve([USND_TOKEN], [RSETH_BORROWER_OPERATIONS]))
      
      // Allow adjusting interest rate via rsETH BorrowerOperations using function selector 0x26f4e252
      // adjustTroveInterestRate(uint256 _troveId, uint256 _newAnnualInterestRate, uint256 _upperHint, uint256 _lowerHint, uint256 _maxUpfrontFee)
      permissions.push({
        targetAddress: RSETH_BORROWER_OPERATIONS,
        selector: "0x26f4e252", // adjustInterestRate function selector
      })
    }
  }
  
  return permissions
}